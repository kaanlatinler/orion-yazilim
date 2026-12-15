import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

// JWT_SECRET zorunludur: varsayılan bir anahtara düşmek, herkesin bildiği bir
// anahtarla sahte yönetici oturumu üretilebilmesi anlamına gelir.
let cachedSecretKey: Uint8Array | null = null;

function getSecretKey(): Uint8Array {
  if (cachedSecretKey) return cachedSecretKey;
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.trim().length < 32) {
    throw new Error(
      'JWT_SECRET ortam değişkeni tanımlı değil veya 32 karakterden kısa. ' +
        'Örn: `openssl rand -base64 48` ile üretip .env dosyasına ekleyin.'
    );
  }
  cachedSecretKey = new TextEncoder().encode(secret);
  return cachedSecretKey;
}

export const COOKIE_NAME = 'orion_admin_token';

export interface AdminPayload {
  userId: number;
  email: string;
  name: string;
  role: string;
}

export async function signAdminToken(payload: AdminPayload): Promise<string> {
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSecretKey());
}

export async function verifyAdminToken(token: string): Promise<AdminPayload | null> {
  const secretKey = getSecretKey();
  try {
    const { payload } = await jwtVerify(token, secretKey);
    return payload as unknown as AdminPayload;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}