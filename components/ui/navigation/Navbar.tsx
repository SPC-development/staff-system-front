'use client';
import React, { SetStateAction, useEffect, useState } from 'react';
// import search from "@/public/employeesLayout/search.svg";
// import sun from "@/public/employeesLayout/sun.svg";
// import Image from "next/image";
import UserMenu from './UserMenu';
import LightModeIcon from '@mui/icons-material/LightMode';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsMenu from './NotificationsMenu';
import { CloseFullscreen, DarkMode, Menu } from '@mui/icons-material';
import Image from 'next/image';
import Ellipse from '@/public/images/users/avatar.jpeg';
import './navbar.css';

enum THEME {
  LIGHT = 'light',
  DARK = 'dark',
}

const Navbar = () => {
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<THEME>(THEME.LIGHT);
  useEffect(() => {
    setIsMobile(window.innerWidth <= 676);
  }, []);

  useEffect(() => {
    const action = () => setIsMobile(window.innerWidth <= 676);
    window.addEventListener('resize', action);
    return () => window.removeEventListener('resize', action);
  }, []);

  const handleIsOpen = () => {
    setIsOpen((prev: SetStateAction<boolean>) => !prev);
    console.log(isOpen);
  };

  const handleTheme = () => {
    setTheme((prev: SetStateAction<THEME>) => (prev === THEME.LIGHT ? THEME.DARK : THEME.LIGHT));
  };

  return (
    <nav className="flex items-center justify-between w-full gap-1">
      {/* left  */}
      <p className="text-primary-dark font-bold text-3xl w-1/4 nav__hero">Dashboard</p>

      {/* search  */}
      <div className="relative w-1/2 flex items-center rounded-xl p-2 bg-white-default nav__search">
        {/* <Image src="/images/users/avatar.jpeg" alt="" width={25} height={20} /> */}
        <SearchIcon fontSize="small" style={{ color: 'gray' }} />
        <input type="text" placeholder={'Search'} className="h-5 text-lg px-2 w-full outline-none" />
        {/* {<>{moment('2024-01-01')}</>} */}
      </div>

      {/* icons  */}
      <div className="flex gap-4 items-center justify-evenly w-2/4 nav__notification__profile">
        <div className="cursor-pointer">
          <NotificationsMenu />
        </div>
        <UserMenu />
        {/* <Image src={sun} alt="" className="cursor-pointer" /> */}
      </div>

      {isOpen && isMobile && (
        <div
          className="bg-primary-default z-10 h-[100vh] p-[2rem] pt-[5rem] flex items-center flex-col gap-4"
          style={{ position: 'absolute', top: '0', width: '40%', right: '0' }}
        >
          {/* icons  */}
          <div className="flex gap-4 items-center justify-evenly w-2/4 nav__notification__profile__mobile">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Image src={Ellipse} alt="" width={50} height={50} className="rounded-full" />
              <div className="flex flex-col gap-1 items-center">
                <h1 className="font-medium text-white-default text-center leading-4 ">Ali Mohamed</h1>
                <p className="text-medium border-white-default border-1 py-1 px-2 rounded-full text-white-default leading-3">
                  Admin
                </p>
              </div>
            </div>
            {/* <Image src={sun} alt="" className="cursor-pointer" /> */}
          </div>
          <button onClick={handleTheme} className="rounded-full p-1 border-1 border-white-default" name="theme">
            <div className=" w-8 h-8 rounded-full flex items-center justify-center">
              {theme === THEME.LIGHT ? (
                <DarkMode fontSize="medium" className="text-white-default" />
              ) : (
                <LightModeIcon fontSize="medium" className="text-white-default" />
              )}
            </div>
          </button>
          <div className="relative cursor-pointer flex items-center rounded-full p-2 bg-white-default nav__search__mobile">
            <SearchIcon fontSize="small" style={{ color: 'gray' }} />
          </div>
        </div>
      )}

      {/* Theme Button */}
      <button onClick={handleTheme} className="rounded-full p-1 bg-primary-default nav__theme" name="theme">
        <div className=" w-8 h-8 rounded-full flex items-center justify-center">
          {theme === THEME.LIGHT ? (
            <DarkMode fontSize="medium" className="text-white-default" />
          ) : (
            <LightModeIcon fontSize="medium" className="text-white-default" />
          )}
        </div>
      </button>

      <div className="rounded-full" onClick={handleIsOpen}>
        {isOpen ? (
          <CloseFullscreen className={`nav__menu__icon relative z-50 border-1 border-white-default`} />
        ) : (
          <Menu className={`nav__menu__icon relative bg-primary-default`} />
        )}
      </div>
    </nav>
  );
};

export default Navbar;
