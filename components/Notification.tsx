"use client";

import { CircleCheck, CircleX, Info, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";

export type NotificationType = "success" | "info" | "error";

interface NotificationProps {
    title?: string;
    message: string;
    type?: NotificationType;
}

// 三种通知类型对应的图标与配色，由后端返回的 type 字段驱动渲染
const typeStyles: Record<NotificationType, { icon: LucideIcon; iconClass: string;}> = {
    success: {icon: CircleCheck, iconClass: "text-[#1DBA6B]"},
    info: {icon: Info, iconClass: "text-[#46B9F5]"},
    error: {icon: CircleX, iconClass: "text-[#E32E44]"},
};

export default function Notification({
    title = "系统信息",
    message,
    type = "success",
}: NotificationProps) {

    // shown 控制可见状态的 class（触发进/出场过渡），render 控制 DOM 是否存在
    const [shown, setShown] = useState(false);
    const [render, setRender] = useState(true);

    useEffect(() => {
        // 等浏览器完成首次渲染（隐藏态）后再切入可见态，从而触发过渡动画
        const enterTimer = setTimeout(() => setShown(true), 20);
        const leaveTimer = setTimeout(() => setShown(false), 5020);
        const removeTimer = setTimeout(() => setRender(false), 5320);

        return () => {
            clearTimeout(enterTimer);
            clearTimeout(leaveTimer);
            clearTimeout(removeTimer);
        };
    }, []);

    if (!render) {
        return null;
    }

    // 手动关闭：先切回隐藏态播放出场动画，300ms 过渡结束后再从 DOM 移除
    function handleClose() {
        setShown(false);
        setTimeout(() => setRender(false), 300);
    }

    const {icon: TypeIcon, iconClass} = typeStyles[type];

    return (
        <div
            className={`fixed top-5 right-5 z-50 px-[36px] py-[8px] rounded-full shadow-lg bg-white border-[#DDDDDD] border-[1px] transition-all duration-300 ease-out flex flex-row gap-[24px] justify-center items-center ${shown ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
                }`}
        >

            <div>
                <TypeIcon size={32} className={iconClass} />
            </div>

            <div className="flex flex-col select-none">
                <span className="font-bold text-sm">{title}</span>
                <span className="font-light text-sm">{message}</span>
                
            </div>

            <div>
                <button type="button" onClick={handleClose} className="bg-[#f8f8f8] rounded-full p-[8px] hover:bg-[#DDD] hover:cursor-pointer transition-colors">
                    <X />
                </button>
            </div>

        </div>
    );
}
