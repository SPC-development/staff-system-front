import { ReactNode } from 'react';
import SideBar from './navigation/Sidebar';
import Navbar from './navigation/Navbar';
import Container from '../layout/Container';

export default function Layout({ children }: { children: ReactNode }) {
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
