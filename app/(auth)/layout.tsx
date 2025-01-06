import React, { ReactNode } from 'react';

//Main layout for all the authentication pages

const AuthLayout = ({ children }: { children: ReactNode }) => {
	return (
		<html lang="en">
			<body className={`antialiased`}>
			<div className="flex h-screen bg-gray-100">
			<main className="flex-1 flex flex-col">
					{children}
			</main>
		</div>
			</body>
		</html>
	);
};

export default AuthLayout;
