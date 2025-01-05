import React, { ReactNode } from 'react';
import Layout from '@/components/ui/Layout';

const EmployeesLayout = ({ children }: { children: ReactNode }) => {
	return <Layout children={children} />;
};

export default React.memo(EmployeesLayout);
