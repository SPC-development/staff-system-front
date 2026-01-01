export default function Container({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // outer container
    <div className="w-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* the white card */}
      <div className="h-screen w-full max-w-7xl bg-white-100 p-4 sm:p-gap-13 lg:pr-gap-30 border rounded-xl">
        {children}
      </div>
    </div>
  );
}
