"use client";

import type {LucideIcon} from "lucide-react";


interface MenuItemProps {
    icon: LucideIcon;
    label: string;
    isActive: boolean;
    onClick: () => void;
}

export default function MenuItem({icon: Icon, label, isActive, onClick}: MenuItemProps) {
    return (
        <button type="button" onClick={onClick} aria-current={isActive ? "page" : undefined}
            className={`flex w-full items-center justify-center p-[8px] gap-[8px] transition-colors hover:bg-[#F5F7FA] hover:cursor-pointer hover:rounded-[8px]  transition'`}
        >
            <Icon size={16} aria-hidden="true" className="max-w-[16px]"/>
            <span className="min-w-[58px] text-sm text-left">{label}</span>
        </button>
    )
}