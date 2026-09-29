import Link from "next/link";

interface CustomLinkProps {
    href: string;
    children: React.ReactNode;
    className?: string;
}

export default function CustomLink({
    href,
    children,
    className = "",
}: CustomLinkProps) {
    return (
        <Link
            href={href}
            className={`hover:underline underline-offset-3 text-sm ${className}`}
        >
            {children}
        </Link>
    )
}