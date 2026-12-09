// src/utils/password.js
import { argon2, randomBytes, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url))});


const randomBytesAsync = promisify(randomBytes);
const argon2Async = promisify(argon2);

const PEPPER = process.env.PEPPER;
const NORM = 'NFC';
const ARGON2_OPTIONS = {
    memory: 2 ** 16, // 64 MiB (65536 KiB)
    passes: 3,
    parallelism: 4,
};
const DK_LEN = 32;
const SALT_LEN = 16;

export class Password {
    static async hash(senha) {
        if (!PEPPER) {
            throw new Error('Variável de ambiente PEPPER não configurada.');
        }
        
        const salt = await randomBytesAsync(SALT_LEN);
        const dk = await argon2Async('argon2id', {
            message: senha.normalize(NORM),
            nonce: salt,
            secret: PEPPER,
            tagLength: DK_LEN,
            ...ARGON2_OPTIONS,
        });
        
        const { memory, passes, parallelism } = ARGON2_OPTIONS;
        return (
            `argon2id$v=1$norm=${NORM}$m=${memory},t=${passes},p=${parallelism}` +
            `$${salt.toString('hex')}$${dk.toString('hex')}`
        );
    }
    
    static parse(passwordHash) {
        const [, , norm, options, storedSaltHex, storedDkHex] =
        passwordHash.split('$');
        
        const storedSalt = Buffer.from(storedSaltHex, 'hex');
        const storedDk = Buffer.from(storedDkHex, 'hex');
        const storedNorm = norm.replace('norm=', '');
        
        const { m, t, p } = Object.fromEntries(
            options.split(',').map((kv) => {
                const [k, v] = kv.split('=');
                return [k, Number(v)];
            })
        );
        
        return {
            storedOptions: { memory: m, passes: t, parallelism: p },
            storedNorm,
            storedSalt,
            storedDk,
        };
    }
    
    static async verify(senha, passwordHash) {
        if (!PEPPER) {
            throw new Error('Variável de ambiente PEPPER não configurada.');
        }
        
        const { storedOptions, storedNorm, storedSalt, storedDk } =
        this.parse(passwordHash);
        
        const dk = await argon2Async('argon2id', {
            message: senha.normalize(storedNorm),
            nonce: storedSalt,
            secret: PEPPER,
            tagLength: storedDk.length,
            ...storedOptions,
        });
        
        return timingSafeEqual(dk, storedDk);
    }
}