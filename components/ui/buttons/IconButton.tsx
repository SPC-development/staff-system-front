'use client';
import { ReactNode } from 'react';
import Button, { ButtonProps } from './Button';

interface IconButtonProps extends ButtonProps {
	icon: ReactNode;
}

function IconButton({
	children,
	icon,
	iconPosition = 'left',
	buttonWidth = 'fit',
	bgColor = 'primary',
	bgVariant = 'default',
	textColor = 'white',
	textSize = 'xl',
	textWeight = 'medium',
	borderRadius = 'md',
	borderColor = 'secondary',
	borderWidth = 'none',
	onClick,
}: IconButtonProps) {
	return (
		<Button
			iconPosition={iconPosition}
			buttonWidth={buttonWidth}
			bgColor={bgColor}
			bgVariant={bgVariant}
			textColor={textColor}
			textSize={textSize}
			textWeight={textWeight}
			borderRadius={borderRadius}
			borderColor={borderColor}
			borderWidth={borderWidth}
			onClick={onClick}
		>
			{icon} {children}
		</Button>
	);
}

export default IconButton;
