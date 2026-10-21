"use client";

import Button from "@/components/Button";
import Input from "@/components/Input";
import {Search} from "lucide-react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {useEffect, useState} from "react";

interface CurrentUser {
    id: number;
    username: string;
    role: string;
}

function Navbar() {
    const router = useRouter();
    const [user, setUser] = useState<CurrentUser | null>(null);
    const [loading, setLoading] = useState(true);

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

    async function handleLogout() {
        await fetch("/api/auth/logout", {method: "POST"});
        setUser(null);
        router.push("/login");
        router.refresh();
    }

    return (
        <div className="flex w-full h-auto px-[24px] py-[9px] bg-white border-b-[0.5px] border-[#CACACA] justify-between">
            <div className="flex flex-row items-center">
                <div className="bg-gray-500 w-[50px] h-[50px]"></div>
                <div className="ml-[24px] text-[24px] font-normal">
                    高校实习信息管理平台
                </div>
            </div>
            <div className="flex items-center w-[200px] h-[50px]">
                <Input type="search" placeholder="搜索..." bgColor="#F2F2F7" bordered={false}
                       leftIcon={<Search size={20} className="text-black"/>}/>
            </div>

            {/* 右侧：登录态加载中时占位，避免按钮闪烁导致布局抖动 */}
            <div className="flex items-center min-h-[50px]">
                {loading ? null : user ? (
                    <div className="flex items-center gap-[20px]">
                        <Link
                            href="/profile"
                            className="text-sm text-[#5A5A5A] hover:underline underline-offset-3"
                        >
                            {user.username}
                        </Link>
                        <Button variant="secondary" onClick={handleLogout}>
                            退出登录
                        </Button>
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
