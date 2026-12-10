import crypto from 'node:crypto';
import tls from 'node:tls';

// Enforce TLS 1.3 minimum globally for outbound HTTPS calls (e.g., Supabase)
tls.DEFAULT_MIN_VERSION = 'TLSv1.3';

/**
 * Crypto-Agile Password Hashing (memory-hard scrypt, 512-bit / 64-byte derived key).
 * Resistant to Grover's algorithm (256-bit post-quantum margin) with random 16-byte salt.
 */
export function hashPasswordPqc(plainPassword) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(plainPassword, salt, 64, { N: 16384, r: 8, p: 1 }).toString('hex');
  return `scrypt$${salt}$${derivedKey}`;
}
