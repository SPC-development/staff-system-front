import type { Metadata } from 'next';
import './globals.css';
import Layout from '@/components/ui/Layout';

export const metadata: Metadata = {
	title: 'SPC',
	description: 'Staff Management System',
	icons: {
		icon: '/images/logo.png',
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`antialiased`}>{children}</body>
		</html>
	);
}
