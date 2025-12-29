"use client"; 

import React, { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';

const SupportPage = () => {

  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // (Action)
    if (title.trim() === '' || subject.trim() === '') {
      toast.error('Please fill in all fields');
      return;
    }

    toast.success('Thank you for your message we\'ll look into it!', {
      duration: 3000,
      position: 'top-center',
      style: {
        background: '#468585',
        color: '#fff',
        borderRadius: '8px',
        fontSize: '16px',
      },
    });

    setTitle('');
    setSubject('');

    //API
    console.log("Data to send:", { title, subject });
  };

  return (
      <div className="w-full max-w-4xl mt-[32px] px-4">
        <Toaster />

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
            <label className="block text-3xl font-medium text-[#495057] mb-3">
              The Title
            </label>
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
            <label className="block text-2xl font-medium text-[#495057] mb-3">
              The Subject
            </label>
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
            <button 
              type="submit"
              className="bg-[#468585] mt-20 hover:bg-[#3d6b68] text-white-default text-3xl px-[36px] py-[17.5px] rounded-lg font-semibold transition-all active:scale-95 shadow-lg"
            >
              Send
            </button>
          </div>
        </form>
      </div>
  )
}

export default SupportPage