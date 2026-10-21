import Navbar from "@/components/Navbar";
import React from "react";

export default function ProfileLayout({children,}: Readonly<{children: React.ReactNode;}>) {
    return (
        <>
            <Navbar />
            {children}
        </>
    )
}