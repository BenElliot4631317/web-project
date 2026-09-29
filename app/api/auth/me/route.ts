import {getSession} from "@/lib/auth";

// 返回当前登录用户信息，供前端判断登录状态
export async function GET() {
    const session = await getSession();

    if (!session) {
        return Response.json(
            {message: "未登录"},
            {status: 401}
        );
    }

    return Response.json({
        user: {
            id: session.id,
            username: session.username,
            role: session.role,
        },
    });
}
