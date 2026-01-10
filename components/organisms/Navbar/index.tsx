'use client';
import React from 'react';
import UserMenu from '../UserMenu';
import LightModeIcon from '@mui/icons-material/LightMode';
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsMenu from '../NotificationsMenu';

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  return (
    <div className="flex flex-col w-full gap-4">
      {/* Main Navbar row */}
      <div className="flex items-center justify-between w-full gap-2 sm:gap-4">
        {/* Hamburger menu for mobile */}
        <button onClick={onMenuClick} className="lg:hidden text-primary-dark p-2" aria-label="Open menu">
          <MenuIcon fontSize="large" />
        </button>

        {/* Dashboard title */}
        <p className="text-primary-dark font-bold text-xl sm:text-2xl lg:text-3xl truncate"> Dashboard</p>

        {/* Desktop search */}
        <div className="hidden sm:flex relative flex-1 max-w-md items-center rounded-xl p-2 bg-white-default">
          <SearchIcon fontSize="small" style={{ color: 'gray' }} />
          <input type="text" placeholder="Search" className="h-5 text-base sm:text-lg px-2 w-full outline-none" />
        </div>

        {/* Icons */}
        <div className="flex gap-2 sm:gap-4 items-center">
          <NotificationsMenu />
          <UserMenu />
        </div>

        {/* Theme button */}
        <button className="hidden sm:flex bg-white-default rounded-3xl py-2 px-3 shadow-default" name="theme">
          <div className="bg-orange-default w-8 h-8 rounded-full flex items-center justify-center">
            <LightModeIcon fontSize="medium" className="text-white-default" />
          </div>
        </button>
      </div>

      {/* Mobile search */}
      <div className="flex sm:hidden relative w-full items-center rounded-xl p-2 bg-white-default">
        <SearchIcon fontSize="small" style={{ color: 'gray' }} />
        <input type="text" placeholder="Search" className="h-5 text-base px-2 w-full outline-none" />
      </div>
    </div>
  );
};

export default Navbar;
