import Header from "../../components/common/Header";
import Footer from "../../components/common/Footer";
import Link from "next/link";

export default function AuthenticatedLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <Header />
            <div className="flex gap-4">
                <div className="p-4">
                    <Link href={'/manager/users'}>Users</Link>
                </div>
                <div className="flex-1">
                    {children}
                </div>
            </div>
            <Footer />
        </>
    );
}
