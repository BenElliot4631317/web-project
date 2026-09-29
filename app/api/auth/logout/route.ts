import {cookies} from "next/headers";
import {TOKEN_COOKIE} from "@/lib/auth";

export async function POST() {
    const cookieStore = await cookies();
    cookieStore.delete(TOKEN_COOKIE);

    return Response.json({message: "退出成功"});
}
