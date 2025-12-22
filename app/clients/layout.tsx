// app/clients/layout.tsx
export default function ClientsLayout({
    children,
    modal
    }: {
    children: React.ReactNode;
    modal: React.ReactNode;
    }) {
    return (
        <div className="relative">
            {children}
            {modal}
        </div>
    );
}