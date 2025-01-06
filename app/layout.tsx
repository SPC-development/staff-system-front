import type { Metadata } from 'next';
import React, { ReactNode } from 'react';
import './globals.css';
import SideBar from '@/components/ui/navigation/Sidebar';
import Navbar from '@/components/ui/navigation/Navbar';
import Container from '@/components/layout/Container';

export const metadata: Metadata = {
	title: 'SPC',
	description: 'Staff Management System',
	icons: {
		icon: '/images/logo.png',
	},
};


const RootLayout = ({ children }: Readonly<{ children: ReactNode }>) => {

	return (
		<html lang="en">
			<body className={`antialiased`}>
			<div className="flex h-screen bg-gray-100">
			<aside className="w-1/6 bg-white">
				<SideBar />
			</aside>
			<main className="flex-1 flex flex-col">
				<Navbar />
				<section className="flex-1 p-5">
					<Container>{children}</Container>
				</section>
			</main>
		</div>
			</body>
		</html>
	);
};

export default RootLayout;
