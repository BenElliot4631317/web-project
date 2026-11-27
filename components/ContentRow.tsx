import { ReactNode } from "react";

export interface ContentRowProps {
    label: string;
    children: ReactNode;
    buttonText?: string;
    onAction?: () => void;
    showDivider?: boolean;
}

export default function ContentRow({
    label,
    children,
    buttonText = "修改",
    onAction,
    showDivider = true
}: ContentRowProps) {

    return (
        <>

            <div className="flex flex-row justify-between items-center min-h-[60px]">
                <span className="text-sm shrink-0">
                    {label}
                </span>

                <div className="w-1/2 h-auto flex flex-row justify-between">
                    {children}
                    <button
                        className="text-sm bg-[#F5F7FA] px-[10px] py-[4px] rounded-[8px] self-center hover:bg-[#DDDDDD] transition-colors active:bg-[#CACACA] hover:cursor-pointer">
                        {buttonText}
                    </button>
                </div>
            </div>

            {showDivider && (
                <hr className="w-full border-[#CACACA] border-0 border-t-[0.3px]" />
            )}


        </>



    )
}
