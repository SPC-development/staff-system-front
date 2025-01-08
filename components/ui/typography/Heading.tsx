'use client';

import React, { ReactNode } from "react";

interface HeadingProps {
  children: ReactNode;
}

export const H1: React.FC<HeadingProps> = ({children})=> {

  return <h1 className={''}>{children}</h1>;
}

export const H2: React.FC<HeadingProps> = ({children})=> {

  return <h2 className='font-bold text-3xl color-dark-100'>{children}</h2>
}