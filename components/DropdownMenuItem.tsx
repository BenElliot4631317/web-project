"use client"

import { LucideIcon } from "lucide-react";
import Link from "next/link";


interface DropdownMenuItemProps {
    href?: string;
    onClick?: () => void;
    icon: LucideIcon;
    label: string;
}

export default function DropdownMenuItem({icon: Icon, label, href, onClick}: DropdownMenuItemProps) {
    const className = `flex flex-row justify-center items-center h-auto transition-all hover:bg-[#E5E5E5] rounded-full gap-[15px] px-[32px] py-[8px] w-[200px]`;

    return (
        <Link href={href || ""} onClick={onClick} className={className}>
            <Icon size={16} aria-hidden="true" className="max-w-[16px]" />
            <span className="min-w-[58px] text-sm">{label}</span>
        </Link>
    );

    
}