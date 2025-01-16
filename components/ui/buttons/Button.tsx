'use client';

import {
	borderWidth,
	ButtonTypes,
	Colors,
	FontWeight,
	radiusDegree,
	TextSize,
	Variants,
} from '@/utils/types';
import { ReactNode } from 'react';

export interface ButtonProps {
	type?: ButtonTypes;
	children: ReactNode;
	iconPosition?: 'right' | 'left';
	canBeClicked?: boolean;
	buttonWidth?: 'fit' | 'medium' | 'full';
	bgColor?: Colors;
	bgVariant?: Variants;
	textColor?: Colors;
	textSize?: TextSize;
	textWeight?: FontWeight;
	borderRadius?: radiusDegree;
	borderColor?: Colors;
	borderWidth?: borderWidth;
	onClick?: () => void;
}

function Button({
	children,
	onClick,
	type = 'button',
	canBeClicked = true,
	iconPosition,
	buttonWidth = 'fit',
	bgColor = 'primary',
	bgVariant = 'dark',
	textColor = 'white',
	textSize = 'xl',
	textWeight = 'medium',
	borderRadius = 'md',
	borderColor = 'secondary',
	borderWidth = 'none',
}: ButtonProps) {
	const normalStyle = `text-${textColor}-default  
      bg-${bgColor}-${bgVariant} 
      border-${borderColor}-default border-${borderWidth}
      hover:bg-${bgColor}-${bgVariant == 'default' ? 'dark' : 'default'} 
	  hover:text-${textColor}-dark hover:border-${borderColor}-dark`;

	const unClickableStyle =
		'cursor-not-allowed bg-secondary-default text-white-default';

	return (
		<button
			type={type}
			onClick={onClick}
			className={`w-${buttonWidth} px-gap-4 py-1 flex items-center justify-center gap-1 flex-row${
				iconPosition == 'right' ? '-reverse' : ''
			} text-${textSize} font-${textWeight} rounded-${borderRadius}
        ${canBeClicked ? normalStyle : unClickableStyle}
      `}
		>
			{children}
		</button>
	);
}

export default Button;