export default function Container({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // outer container
    <div className="w-full flex items-center justify-center ">
      {/* the white card */}
      <div className="min-h-screen w-4/5 bg-white-100 p-gap-13 pr-gap-30 border rounded-xl">
        {children}
      </div>
    </div>
  );
}
