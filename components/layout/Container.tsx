export default function Container({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		// outer container
		<div className="w-full flex items-center justify-center ">
			{/* the white card */}
			<div className="h-screen w-4/5 bg-white-100 p-[30px] pr-[80px] border rounded-[12px] ">
				{children}
			</div>
		</div>
	);
}
