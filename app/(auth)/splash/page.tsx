'use client';

import Image from 'next/image';

import { useEffect, useRef, useState } from 'react';

import splashLogo from '@/public/images/splash/splash-logo.svg';
import logo from '@/public/images/logo.svg';
import empLogo from '@/public/images/splash/emp-logo.svg';
import ownerLogo from '@/public/images/splash/owner-logo.svg';
import { H1, H2 } from '@/components/ui/typography/Heading';

const SplashScreen: React.FC<{ progress: number; opacity: number }> = ({
  progress,
  opacity,
}) => (
  <section className="h-screen w-full" style={{ scrollSnapAlign: 'start' }}>
    <div
      className="flex justify-center items-center h-screen w-full flex-col bg-[#2D3E50]"
      style={{
        transition: 'opacity 0.3s ease-in-out',
        opacity: opacity === 1 ? '1' : '0',
      }}
    >
      <div className="w-full max-w-md px-4 flex flex-col items-center">
        <Image src={splashLogo} width={250} height={200} alt="SPC Logo" />
        <div className="w-[50%] bg-secondary-80 rounded-full h-2 mt-2">
          <div
            className={`h-full rounded-full bg-primary-default transition-all duration-300`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  </section>
);

const SplashPage: React.FC = () => {
  const [opacity, setOpacity] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToContent = () => {
    if (containerRef.current) {
      setIsScrolling(true);
      containerRef.current.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth',
      });
      setTimeout(() => setShowSplash(false), 500);
    }
  };

  useEffect(() => {
    setTimeout(() => setOpacity(1), 200);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(scrollToContent, 200);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-screen overflow-y-auto scroll-smooth scrollbar-hide"
      style={{
        scrollSnapType: 'y mandatory',
        msOverflowStyle: 'none',
        scrollbarWidth: 'none',
      }}
    >
      {showSplash && <SplashScreen opacity={opacity} progress={progress} />}

      <section
        className="h-screen w-full relative"
        style={{ scrollSnapAlign: 'start' }}
      >
        <div className="absolute top-0 left-0 ">
          <Image src={logo} alt="SPC Logo" width={200} height={200} />
        </div>
        <div
          className={`h-full flex flex-col items-center justify-center transition-opacity duration-300 opacity-${isScrolling ? '100' : '0'}`}
        >
          <div className="flex flex-col items-center gap-6">
            <H1 className="mb-4 text-secondary-dark tracking-wide">
              Who Are You?
            </H1>
            <div className="flex gap-10">
              <button className="flex flex-col justify-center items-center gap-2 w-[230px] h-[150px] border-2 border-primary-default hover:bg-primary-default hover:text-white-default text-secondary-dark font-bold rounded-lg group">
                <Image
                  className="transition-all duration-400 group-hover:brightness-0 group-hover:invert"
                  src={ownerLogo}
                  width={50}
                  height={50}
                  alt="Project Manager"
                />
                <H2 className="transition-all duration-400 group-hover:text-white-default">
                  Project Manager
                </H2>
              </button>
              <button className="flex flex-col justify-center items-center gap-2 w-[230px] h-[150px] border-2 border-primary-default hover:bg-primary-default hover:text-white-default text-secondary-dark font-bold rounded-lg group">
                <Image
                  className="transition-all duration-400 group-hover:brightness-0 group-hover:invert"
                  src={empLogo}
                  width={50}
                  height={50}
                  alt="Employee Logo"
                />
                <H2 className="transition-all duration-400 group-hover:text-white-default">
                  Employee
                </H2>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SplashPage;
