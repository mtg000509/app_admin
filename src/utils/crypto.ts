import CryptoJS, { enc } from 'crypto-js';

/**
 * 使用MD5算法对输入的消息进行哈希处理。
 */
const md5Hash = (message: string): string => CryptoJS.MD5(message).toString();

/**
 * 使用SHA-256算法对输入的消息进行哈希处理。
 */
const sha256Hash = (message: string): string => CryptoJS.SHA256(message).toString();

/**
 * 使用AES算法加密数据，并附带IV信息。
 */
const aesEncrypt = (data: object, secretKey: string): string => {
  const key = CryptoJS.enc.Utf8.parse(secretKey);
  const iv = CryptoJS.lib.WordArray.random(16);
  const encrypted = CryptoJS.AES.encrypt(JSON.stringify(data), key, { iv }).toString();
  return `${iv.toString()}$${encrypted}`;
};

/**
 * 使用AES算法解密数据。
 */
const aesDecrypt = <T extends object>(ciphertext: string, secretKey: string): T => {
  const [iv, encrypted] = ciphertext.split('$');
  if (!iv || !encrypted) throw new Error('Invalid ciphertext format.');
  const key = CryptoJS.enc.Utf8.parse(secretKey);
  const decrypted = CryptoJS.AES.decrypt(encrypted, key, { iv: CryptoJS.enc.Base64.parse(iv) });
  return JSON.parse(decrypted.toString(CryptoJS.enc.Utf8)) as T;
};

/**
 * 使用HMAC-SHA256算法对消息和密钥进行哈希处理。
 */
const hmacSha256 = (message: string, secret: string): string => CryptoJS.HmacSHA256(message, secret).toString();

/**
 * 对输入的消息进行Base64编码。
 */
const base64Encode = (message: string): string => enc.Base64.stringify(enc.Utf8.parse(message));

/**
 * 对Base64编码的字符串进行解码。
 */
const base64Decode = (base64String: string): string => enc.Base64.parse(base64String).toString(enc.Utf8);

export { md5Hash, sha256Hash, aesEncrypt, aesDecrypt, hmacSha256, base64Encode, base64Decode };
