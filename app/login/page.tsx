"use client"

import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import Input from "@/components/Input";
import CustomLink from "@/components/Link";
import Link from "next/link";
import Notification, {type NotificationType} from "@/components/Notification";
import {useRouter} from "next/navigation";
import {useState} from "react";

export default function LoginPage() {

    const [form, setForm] = useState({
        username: "",
        password: ""
    })

    const [notice, setNotice] = useState<{
        message: string;
        type: NotificationType;
    } | null>(null);

    const [notificationKey, setNotificationKey] = useState(0);

    const router = useRouter();

    const showNotification = (
        message: string,
        type: NotificationType
    )=> {
        setNotice({
            message,
            type,
        });
        setNotificationKey((prev)=> prev + 1);
    }

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement>
    ) {
        const {name, value} = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();

        try {
            const res = await fetch(
                "/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(form)
                }
            );
            const data = await res.json();

            // 优先使用后端返回的 type 渲染对应样式的通知，缺失时按状态码兜底
            const type: NotificationType =
                data?.type === "success" || data?.type === "info" || data?.type === "error"
                    ? data.type
                    : res.ok ? "success" : "error";

            if(res.ok) {
                showNotification(data?.message || "登陆成功", type);
                // 短暂展示成功通知后跳转首页，由服务端 Cookie 保持登录态
                setTimeout(() => {
                    router.push("/");
                    router.refresh();
                }, 1000);
            } else {
                showNotification(data?.message || "登陆失败", type);
            }

            console.log(data);
        } catch (error) {
            console.error("login error:", error);
        }
    }

    return (
        <div>
            <div>{notice && <Notification title="系统信息" key={notificationKey} message={notice.message} type={notice.type}/>}</div>
            <Navbar/>
            <div className="flex row w-full h-screen">
                <div className="bg-[#d9d9d9] w-full h-full flex-1"></div>
                <div className="w-full h-full flex-1 flex justify-center items-center">
                    <div className="w-[300px] h-auto">
                        <form onSubmit={handleLogin}>
                            <Input
                                placeholder="请输入您的用户名或邮箱"
                                name="username"
                                className="mt-[24px]"
                                value={form.username}
                                onChange={handleChange}
                            ></Input>
                            <Input
                                placeholder="请输入您的密码"
                                name="password"
                                className="mt-[24px]"
                                type="password"
                                value={form.password}
                                onChange={handleChange}
                            ></Input>
                            <div className="text-right mr-[8px] mt-[18px]">
                                <CustomLink href="/reset-password"
                                      className="hover:underline underline-offset-3">忘记密码</CustomLink>
                            </div>
                            <div className="flex row justify-center gap-[48px] mt-[18px]">
                                <div>
                                    <Button type={"submit"}>登录</Button>
                                </div>
                                <Link href="/register">
                                    <Button variant="secondary">注册</Button>
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
