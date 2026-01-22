
export default function PublicLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
            <div className="w-100" style={{ maxWidth: '400px' }}>
                {children}
            </div>
        </div>
    );
}
