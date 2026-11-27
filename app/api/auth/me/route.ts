import {getSession} from "@/lib/auth";
import {prisma} from "@/lib/prisma";

// 返回当前登录用户信息，供前端判断登录状态并渲染用户菜单
export async function GET() {
    const session = await getSession();

    if (!session) {
        return Response.json(
            {message: "未登录"},
            {status: 401}
        );
    }

    // JWT 中只存 id/username/role，邮箱与头像需要从数据库读取
    const user = await prisma.user.findUnique({
        where: {
            id: session.id,
        },
        select: {
            id: true,
            username: true,
            email: true,
            phone: true,
            avatar: true,
            role: true,
        },
    });

    if (!user) {
        return Response.json(
            {message: "未登录"},
            {status: 401}
        );
    }

    return Response.json({user});
}
