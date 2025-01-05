import Layout from '@/components/ui/Layout';

export default function PagesLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return <Layout children={children} />;
}
