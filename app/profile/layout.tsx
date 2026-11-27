import Navbar from "@/components/Navbar";
import ProfileSidebar from "@/components/ProfileSidebar";
import React from "react";

export default function ProfileLayout({children,}: Readonly<{children: React.ReactNode;}>) {
    return (
        <>
            <Navbar />
            <div className="w-full h-screen flex flex-row">
                <ProfileSidebar />
                <div className="w-full p-[24px]">
                    {children}
                </div>
            </div>
        </>
    );
}
