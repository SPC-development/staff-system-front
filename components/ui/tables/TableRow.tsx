'use client';

import { ReactNode } from 'react';
import Card from '../display/Card';

interface TableRowPorps {
	children: ReactNode;
}

export default function TableRow({ children }: TableRowPorps) {
	return (
		<Card
			color="secondary"
			variant="light"
		>
			<div className="flex justify-between px-gap-2">{children}</div>
		</Card>
	);
}
