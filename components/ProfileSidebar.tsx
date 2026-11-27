"use client";

import {usePathname} from "next/navigation";
import MenuItem from "@/components/MenuItem";
import {UserRound, FilePenLine, ArrowUpToLine, LogOut} from "lucide-react";

const menuItems = [
    {href: "/profile/userinfo", icon: UserRound, label: "我的信息"},
    {href: "/profile/studentresume", icon: FilePenLine, label: "简历"},
    {href: "/profile/internapply", icon: ArrowUpToLine, label: "我的投递"},
    {href: "/profile/logout", icon: LogOut, label: "登出"},
] as const;

export default function ProfileSidebar() {
    const pathname = usePathname();

    return (
        <aside className="px-[24px] py-[18px] bg-[#ffffff] w-[200px] border-r-[0.3px] border-[#CACACA] select-none">
            <nav>
                {menuItems.map((item) => (
                    <MenuItem
                        key={item.href}
                        icon={item.icon}
                        label={item.label}
                        isActive={pathname === item.href}
                        href={item.href}
                    />
                ))}
            </nav>
        </aside>
    );
}