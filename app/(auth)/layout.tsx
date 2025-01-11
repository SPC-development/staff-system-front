"use client";

import { ReactNode } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import logo from "@/public/images/logo.svg";
import { PATHS } from "@/constants/paths";

const AuthLayout = ({ children }: { children: ReactNode }) => {
	const pathname = usePathname();

	return (
		<div className={`auth-bg flex flex-col max-h-screen ${pathname === PATHS.SPLASH && 'splash-bg'}`}>
			{/* Logo - Hidden on splash screen */}
			{pathname !== PATHS.SPLASH && (
				<div className="absolute top-8 left-8">
					<Image src={logo} width={200} alt="Company Logo" priority />
				</div>
			)}

			{/* Main Content */}
			<main className="flex items-center justify-center min-h-screen">{children}</main>
		</div>
	);
};

export default AuthLayout;
