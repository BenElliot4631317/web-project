import {cookies} from "next/headers";
import {SignJWT, jwtVerify} from "jose";

const secret = process.env.JWT_SECRET;

if (!secret) {
    throw new Error("JWT_SECRET is not defined");
}

const secretKey = new TextEncoder().encode(secret);

export const TOKEN_COOKIE = "token";

export interface TokenPayload {
    id: number;
    username: string;
    role: string;
}

// 签发 JWT
export async function createToken(payload: TokenPayload) {
    return await new SignJWT({...payload})
        .setProtectedHeader({alg: "HS256"})
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(secretKey);
}

// 验证 JWT，过期或被篡改时返回 null
export async function verifyToken(
    token: string | undefined = ""
): Promise<TokenPayload | null> {
    try {
        const {payload} = await jwtVerify(token, secretKey, {
            algorithms: ["HS256"],
        });

        return {
            id: payload.id as number,
            username: payload.username as string,
            role: payload.role as string,
        };
    } catch {
        return null;
    }
}

// 从请求 Cookie 中读取当前登录用户，未登录返回 null
export async function getSession(): Promise<TokenPayload | null> {
    const token = (await cookies()).get(TOKEN_COOKIE)?.value;
    return verifyToken(token);
}
