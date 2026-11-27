import { Children, ReactNode } from "react";

interface UserDropdownProps {
    children: ReactNode;
}

export default function UserDropdown({ children }: UserDropdownProps) {
    return (
        <div className="absolute right-0 top-full z-50 mt-2 rounded-[8px] border border-[1px] border-[#E5E5E5] bg-white transition-all shadow-xl flex flex-col py-[12px] px-[8px] w-auto h-auto select-none">
            {children}
        </div>
    )
}