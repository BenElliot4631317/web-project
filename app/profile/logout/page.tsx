"use client";

import { CircleCheck, Loader, LoaderCircle } from "lucide-react";
import {useRouter} from "next/navigation";
import {useState} from "react";
import Notification from "@/components/Notification";

export default function LogoutPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    async function handleLogout() {
        setLoading(true);
        await fetch("/api/auth/logout", {method: "POST"});
        router.push("/login");
        router.refresh();
    }

    return (
        <section>
            <h1>你需要退出账号吗？</h1>
            <LoaderCircle size={32} className="animate-spin"/>
            <Loader size={32} className="animate-spin"/>
            <CircleCheck size={32} />
            <Notification title="系统信息" message="退出成功" />
        </section>
    );
}
