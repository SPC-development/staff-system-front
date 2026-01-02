<<<<<<< HEAD
'use client';

import React, { useState } from 'react';
import True from '@/components/icons/True';
import DropDown from '@/components/icons/DropDown';
import RatingStars from '@/components/icons/RatingStars';

const ClientsNavigation = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="relative">
      <div className="flex gap-4 border-[#376BB2] border-1 rounded-lg">
        <div className="flex flex-col cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          <div className="flex gap-16 px-2.5 py-2.5 items-center">
            <span className="fontWeight-normal text-[14px] text-secondary-dark">All</span>
            <DropDown />
          </div>
        </div>
      </div>

      {isOpen && (
        <>
          <div className="bg-white-default rounded-xl absolute top-12 -right-3 w-[234px] shadow-[-2px_4px_10px_0px_rgba(0,0,0,0.07)] z-50">
            <div className="flex items-center justify-between p-3 gap-2 mt-2 mb-2">
              <h1>All</h1>
              <span>
                <True />
              </span>
            </div>
            <hr className="mb-[27px]" />
            <div className="px-3">
              <h1 className="fontWeight-light text-[#6C757D] mb-3">Employment</h1>
              <div className="flex items-center justify-between  gap-2 mb-2">
                <h1>Offical</h1>
                <span>
                  <True />
                </span>
              </div>
            </div>
            <hr />
            <div className="flex items-center justify-between px-3 pt-2 gap-2 mb-2">
              <h1>Freelance</h1>
              <span>
                <True />
              </span>
            </div>
            <hr className="mb-[27px]" />
            <div className="px-3">
              <h1 className="fontWeight-light text-[#6C757D] mb-3">Employment Status</h1>
              <div className="flex items-center justify-between  gap-2 mb-2">
                <h1>Full Time</h1>
                <span>
                  <True />
                </span>
              </div>
            </div>
            <hr />
            <div className="flex items-center justify-between px-3 pt-2 gap-2 mb-2">
              <h1>Part Time</h1>
              <span>
                <True />
              </span>
            </div>
            <hr className="mb-[27px]" />
            <div className="px-3">
              <h1 className="fontWeight-light text-[#6C757D] mb-3">Experience</h1>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h1>Senior</h1>
                <span>
                  <True />
                </span>
              </div>
            </div>
            <hr />
            <div className="flex items-center justify-between px-3 pt-2 gap-2 mb-2">
              <h1>Junior</h1>
              <span>
                <True />
              </span>
            </div>
            <hr className="mb-[27px]" />
            <div className="px-3">
              <h1 className="fontWeight-light text-[#6C757D] mb-3">Rating</h1>
              <div className="flex items-center justify-between  gap-2 mb-2">
                <RatingStars rating={5} />
                <span>
                  <True />
                </span>
              </div>
            </div>
            <hr />
            <div className="flex items-center justify-between px-3 pt-2 gap-2 mb-2">
              <RatingStars rating={4} />
              <span>
                <True />
              </span>
            </div>
            <hr />
            <div className="flex items-center justify-between mb-[10px] px-3 pt-2 gap-2">
              <RatingStars rating={3} />
              <span>
                <True />
              </span>
            </div>
            <hr className="mb-8" />
          </div>
        </>
      )}
    </div>
  );
};

export default ClientsNavigation;
=======
'use client';

import React, { useState } from 'react';
import True from '@/components/icons/True';
import DropDown from '@/components/icons/DropDown';
import RatingStars from '@/components/icons/RatingStars';

const ClientsNavigation = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="relative">
      <div className="flex gap-4 border-[#376BB2] border-1 rounded-lg">
        <div className="flex flex-col cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          <div className="flex gap-16 px-2.5 py-2.5 items-center">
            <span className="fontWeight-normal text-[14px] text-secondary-dark">All</span>
            <DropDown />
          </div>
        </div>
      </div>

      {isOpen && (
        <>
          <div className="bg-white-default rounded-xl absolute top-12 -right-3 w-[234px] shadow-[-2px_4px_10px_0px_rgba(0,0,0,0.07)] z-50">
            <div className="flex items-center justify-between p-3 gap-2 mt-2 mb-2">
              <h1>All</h1>
              <span>
                <True />
              </span>
            </div>
            <hr className="mb-[27px]" />
            <div className="px-3">
              <h1 className="fontWeight-light text-[#6C757D] mb-3">Employment</h1>
              <div className="flex items-center justify-between  gap-2 mb-2">
                <h1>Offical</h1>
                <span>
                  <True />
                </span>
              </div>
            </div>
            <hr />
            <div className="flex items-center justify-between px-3 pt-2 gap-2 mb-2">
              <h1>Freelance</h1>
              <span>
                <True />
              </span>
            </div>
            <hr className="mb-[27px]" />
            <div className="px-3">
              <h1 className="fontWeight-light text-[#6C757D] mb-3">Employment Status</h1>
              <div className="flex items-center justify-between  gap-2 mb-2">
                <h1>Full Time</h1>
                <span>
                  <True />
                </span>
              </div>
            </div>
            <hr />
            <div className="flex items-center justify-between px-3 pt-2 gap-2 mb-2">
              <h1>Part Time</h1>
              <span>
                <True />
              </span>
            </div>
            <hr className="mb-[27px]" />
            <div className="px-3">
              <h1 className="fontWeight-light text-[#6C757D] mb-3">Experience</h1>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h1>Senior</h1>
                <span>
                  <True />
                </span>
              </div>
            </div>
            <hr />
            <div className="flex items-center justify-between px-3 pt-2 gap-2 mb-2">
              <h1>Junior</h1>
              <span>
                <True />
              </span>
            </div>
            <hr className="mb-[27px]" />
            <div className="px-3">
              <h1 className="fontWeight-light text-[#6C757D] mb-3">Rating</h1>
              <div className="flex items-center justify-between  gap-2 mb-2">
                <RatingStars rating={5} />
                <span>
                  <True />
                </span>
              </div>
            </div>
            <hr />
            <div className="flex items-center justify-between px-3 pt-2 gap-2 mb-2">
              <RatingStars rating={4} />
              <span>
                <True />
              </span>
            </div>
            <hr />
            <div className="flex items-center justify-between mb-[10px] px-3 pt-2 gap-2">
              <RatingStars rating={3} />
              <span>
                <True />
              </span>
            </div>
            <hr className="mb-8" />
          </div>
        </>
      )}
    </div>
  );
};

export default ClientsNavigation;
>>>>>>> company/develop
