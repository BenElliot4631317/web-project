"use client";

import MenuItem from "@/components/MenuItem";
import {UserRound, FilePenLine, ArrowUpToLine, LogOut} from "lucide-react";
import {useState} from "react";

const menuItems = [
    {id: "profile", icon: UserRound, label: "我的信息"},
    {id: "resume", icon: FilePenLine, label: "简历"},
    {id: "posts", icon: ArrowUpToLine, label: "我的投递"},
    {id: "logout", icon: LogOut, label: "登出"},
] as const;

type ProfileTab = (typeof menuItems)[number]["id"];

function page() {
    //activeTab:当前选中的菜单ID
    //setActiveTab:修改当前菜单的方法
    const [activeTab, setActiveTab] = useState<ProfileTab>("profile");
    return (
        <div>
            <div className="w-full h-screen flex flex-row">
                <aside className="px-[24px] py-[18px] bg-[#ffffff] w-[200px] border-r-[0.3px] border-[#CACACA]">
                    <nav>
                        {menuItems.map((item) => (
                            <MenuItem key={item.id} icon={item.icon} label={item.label} isActive={activeTab === item.id}
                                      onClick={() => setActiveTab(item.id)}/>
                        ))}
                    </nav>
                </aside>
                <div className=" w-full">
                    {
                        activeTab === "profile" && (
                            <section>
                                <h1>基础信息</h1>
                            </section>
                        )
                    }
                    {
                        activeTab === "resume" && (
                            <section>
                                <h1>我的简历</h1>
                            </section>
                        )
                    }
                    {
                        activeTab === "posts" && (
                            <section>
                                <h1>我的投递</h1>
                            </section>
                        )
                    }
                    {
                        activeTab === "logout" && (
                            <h1>你需要退出账号吗？</h1>
                        )
                    }
                </div>
            </div>
        </div>
    );
}

export default page;
