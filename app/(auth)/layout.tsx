"use client";

import { ReactNode } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import logo from "@/public/images/Logo.svg";

const AuthLayout = ({ children }: { children: ReactNode }) => {
	const pathname = usePathname();

	const shouldShowLogo = () => {
		return pathname !== "/splash";
	};

	// Function to get container class based on current page
	const getContainerClass = () => {
		const baseClass = "auth-bg flex flex-col max-h-screen";

		if (pathname === "/splash") {
			return `${baseClass} splash-bg`;
		}

		return baseClass;
	};

	return (
		<div className={`${getContainerClass()} `}>
			{/* Logo - Hidden on splash screen */}
			{shouldShowLogo() && (
				<div className="p-4 ">
					<Image src={logo} width={200} alt="logo" priority />
				</div>
			)}

			{/* Main Content */}
			<main className="flex items-center justify-center ">{children}</main>
		</div>
	);
};

export default AuthLayout;
