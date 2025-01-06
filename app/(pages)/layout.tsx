import Container from '@/components/layout/Container';
import Navbar from '@/components/ui/navigation/Navbar';
import SideBar from '@/components/ui/navigation/Sidebar';

export default function PagesLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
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
	);
}
