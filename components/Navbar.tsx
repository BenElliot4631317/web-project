"use client";

import Button from "@/components/Button";
import Input from "@/components/Input";
import { Moon, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { User, LogOut } from "lucide-react";
import UserDropdown from "@/components/UserDropdown";
import DropdownMenuItem from "@/components/DropdownMenuItem";

interface CurrentUser {
    id: number;
    username: string;
    email: string;
    phone: string | null;
    avatar: string | null;
    role: string;
}

// 用户尚未上传头像时使用的占位图
const DEFAULT_AVATAR = "/uploads/avatars/photography-mahi-mvex7qgK1zA-unsplash.jpg";

function Navbar() {
    const router = useRouter();
    const [user, setUser] = useState<CurrentUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // 组件挂载时从服务端读取登录态（httpOnly Cookie 前端无法直接读取）
    useEffect(() => {
        fetch("/api/auth/me")
            .then(async (res) => {
                if (res.ok) {
                    const data = await res.json();
                    setUser(data.user);
                }
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (!isMenuOpen) return;

        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };

    }, [isMenuOpen]);

    async function handleLogout() {
        await fetch("/api/auth/logout", { method: "POST" });
        setUser(null);
        router.push("/login");
        router.refresh();
    }

    const avatarSrc = user?.avatar || DEFAULT_AVATAR;

    return (
        <div className="flex w-full h-auto px-[24px] py-[9px] bg-white border-b-[0.5px] border-[#CACACA] justify-between">
            <Link href={"/"} className="flex flex-row items-center hover:cursor-pointer">
                <div className="bg-gray-500 w-[50px] h-[50px]"></div>
                <div className="ml-[24px] text-[24px] font-normal select-none">
                    高校实习信息管理平台
                </div>
            </Link>
            <div className="flex items-center w-[200px] h-[50px] self-center">
                <Input type="search" placeholder="搜索..." bgColor="#F2F2F7" bordered={false}
                    leftIcon={<Search size={20} className="text-black" />} />
            </div>

            {/* 右侧：登录态加载中时占位，避免按钮闪烁导致布局抖动 */}
            <div className="flex items-center min-h-[50px]">
                {loading ? null : user ? (
                    <div className="flex items-center gap-[20px]">
                        <div className="relative" ref={menuRef}>
                            <button
                                type="button"
                                onClick={() => setIsMenuOpen((open) => !open)}
                                aria-label="打开用户菜单"
                                aria-expanded={isMenuOpen}
                                className="block rounded-[8px]">
                                <img src={avatarSrc} alt="avatar" className="w-[60px] h-[60px] object-cover rounded-full border-[#CACACA] hover:brightness-80 active:brightness-50 transition-all duration-300 hover:cursor-pointer" />
                            </button>

                            {isMenuOpen && (
                                <UserDropdown>
                                    <div className="flex flex-col justify-center items-center gap-[4px]">
                                        <img src={avatarSrc} alt="avatar" className="w-[55px] h-[55px] object-cover rounded-full border-[#CACACA]" />
                                        <span className="text-sm font-bold">{user.username}</span>
                                        <span className="text-sm font-light">{user.email}</span>
                                    </div>
                                    <div></div>
                                    <div className="flex flex-col px-[8px] py-[8px] w-auto h-auto gap-[2px]">
                                        <hr className="w-full border-[#E5E5E5] border-0 border-t-[0.3px] mx-[4px]"/>
                                        <DropdownMenuItem icon={User} label="个人中心" href="/user" />
                                        <DropdownMenuItem icon={Moon} label="切换主题" />
                                        <DropdownMenuItem icon={LogOut} label="登出" onClick={handleLogout} />
                                    </div>
                                </UserDropdown>
                            )}

                        </div>



                    </div>

                ) : (
                    <div className="flex">
                        <div className="mr-[28px]">
                            <Link href="/login">
                                <Button variant="primary">登录</Button>
                            </Link>
                        </div>
                        <Link href="/register">
                            <Button variant="secondary">注册</Button>
                        </Link>
                    </div>
                )}
            </div>


        </div>
    );
}

export default Navbar;
