import { cache } from "react";
import { getSession } from "../auth";
import { prisma } from "../prisma";
import { redirect } from "next/navigation";

export const getCurrentUser = cache(async () => {
    const session = await getSession();
    if(!session) return null;
    return prisma.user.findUnique({
        where: {id: session.id},
        select: {
            id: true,
            username: true,
            email: true,
            phone: true,
            avatar: true,
            role: true
        },
    });

});
export const requireUser = async () => {
    const user = await getCurrentUser();
    if (!user) redirect("/login");
    return user;
}