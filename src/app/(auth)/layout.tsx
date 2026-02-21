'use client';
import React, { ReactNode } from 'react'
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const Layout = ({ children }: { children: ReactNode }) => {

    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/?error=unauthenticated");
        }
    }, [status, router]);

    if (status === "loading") return <p>Loading...</p>;

    return (

        <div>
            {children}

        </div>
    )
}

export default Layout;


