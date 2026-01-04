'use client';

import SendModel from '@/components/common/SendModel';
import React, { useState } from 'react';
import Button from '@/components/ui/buttons/Button';
import ButtonGroup from '@/components/ui/buttons/ButtonGroup';

const SupportPage = () => {
  const [isOpenModel, setIsOpenModal] = useState<boolean>(false);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsOpenModal(true);
    setTitle('');
    setSubject('');

    //API
    console.log('Data to send:', { title, subject });
  };

  return (
    <>
      <SendModel isOpen={isOpenModel} onClose={() => setIsOpenModal(false)} />
      <div className="w-full max-w-4xl mt-[32px] px-4">
        {/* Title */}
        <h1 className="text-2xl font-bold text-[#111111] mb-6">Support</h1>

        {/* Info Box */}
        <div className="bg-[#468585]/10 p-3 rounded-lg mb-8">
          <p className="text-[#495057] text-[14px] font-light">
            Any Problems Faced You On The Dashboard Or The Problems Will Be Solved By The Company's Management
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Input */}
          <div>
            <label className="block text-3xl font-medium text-[#495057] mb-3">The Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Problem Title"
              className="w-full p-4 bg-[#468585]/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#468585] focus:bg-white transition-all placeholder:text-[#495057]/50"
            />
          </div>

          {/* Subject Textarea */}
          <div className="flex flex-col">
            <label className="block text-2xl font-medium text-[#495057] mb-3">The Subject</label>
            <textarea
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Problem Description"
              rows={6}
              className="w-full px-4 py-3 bg-[#468585]/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#468585] placeholder:text-[#495057]/50"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <ButtonGroup>
              <Button
                type="submit"
                bgColor="primary"
                width="medium"
                textWeight="semibold"
                disabled={!title || !subject || !subject}
              >
                Send
              </Button>
            </ButtonGroup>
          </div>
        </form>
      </div>
    </>
  );
};

export default SupportPage;
