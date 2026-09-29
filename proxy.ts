import {NextResponse, type NextRequest} from "next/server";
import {verifyToken, TOKEN_COOKIE} from "@/lib/auth";

// 需要登录才能访问的路径前缀
const protectedPrefixes = ["/profile", "/admin"];
// 已登录用户不应再访问的页面（登录/注册页）
const authPages = ["/login", "/register"];

export async function proxy(request: NextRequest) {
    const {pathname} = request.nextUrl;

    // 只做乐观检查：验证 Cookie 中的 JWT，不查数据库
    const session = await verifyToken(
        request.cookies.get(TOKEN_COOKIE)?.value
    );

    // 未登录访问受保护页面 → 跳转登录页
    const isProtected = protectedPrefixes.some((prefix) =>
        pathname.startsWith(prefix)
    );
    if (isProtected && !session) {
        return NextResponse.redirect(new URL("/login", request.nextUrl));
    }

    // 已登录还访问登录/注册页 → 跳转首页
    if (authPages.includes(pathname) && session) {
        return NextResponse.redirect(new URL("/", request.nextUrl));
    }

    return NextResponse.next();
}

export const config = {
    // 排除 API 路由、静态资源（API 各自在内部校验登录态）
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
