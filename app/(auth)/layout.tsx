import React, { ReactNode } from 'react';

//Main layout for all the authentication pages

const AuthLayout = ({ children }: { children: ReactNode }) => {
	return (
		<div>
			<div>{children}</div>
		</div>
	);
};

export default AuthLayout;
