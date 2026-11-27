"use client";

import Link from "next/link";
import type {LucideIcon} from "lucide-react";


interface MenuItemProps {
    icon: LucideIcon;
    label: string;
    isActive: boolean;
    href?: string;
    onClick?: () => void;
}

export default function MenuItem({icon: Icon, label, isActive, href, onClick}: MenuItemProps) {
    const className = `flex w-full items-center justify-center p-[8px] gap-[8px] transition-colors hover:bg-[#F5F7FA] hover:cursor-pointer hover:rounded-[8px]`;

    if (href) {
        return (
            <Link href={href} aria-current={isActive ? "page" : undefined} className={className + (isActive ? " bg-[#F5F7FA] rounded-[8px]" : "")}>
                <Icon size={16} aria-hidden="true" className="max-w-[16px]"/>
                <span className="min-w-[58px] text-sm text-left">{label}</span>
            </Link>
        );
    }

    return (
        <button type="button" onClick={onClick} aria-current={isActive ? "page" : undefined} className={className}>
            <Icon size={16} aria-hidden="true" className="max-w-[16px]"/>
            <span className="min-w-[58px] text-sm text-left">{label}</span>
        </button>
    );
}