'use client';

import React, { useState } from 'react';
import { MOCK_CLIENTS } from '@/mock/ClientsData';
import Link from 'next/link';
import { PATHS } from '@/utils/router.helper';
import ClientsNavigation from './ClientsNavigation';
// import { useRouter } from 'next/navigation';
import ClientProfile from './ClientProfile';
import ClientMobileCard from './ClientCard';
import { IClients } from '@/interfaces/Clients';
import './clients.css';

import ClientTable, { COLUMNS_DATA_CLIENT } from './ClientTable';

const Clients = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);

  const handleOpenProfile = (client: IClients) => {
    setSelectedClientId(client.id);
    setIsProfileOpen(true);
  };

  const COLUMNS_CLIENTS = () // handleEdit: (id?: string) => void,
  // handleDelete: (id?: string) => void
  : COLUMNS_DATA_CLIENT[] => [
    {
      key: 'id',
      title: 'ID',
    },
    {
      key: 'classification',
      title: 'Classification',
    },
    {
      key: 'totalProjects',
      title: 'Total Projects',
    },
    {
      key: 'country',
      title: 'Country',
    },
    {
      key: 'identityNo',
      title: 'No. Identity',
    },
    {
      key: 'preCooperation',
      title: 'Pre-Cooperation',
      render: (client) => (
        <div className="flex justify-center">
          <span className={`font-bold ${client?.preCooperation === 'yes' ? 'text-[#22c55e]' : 'text-[#f87171]'}`}>
            {client?.preCooperation}
          </span>
        </div>
      ),
    },
    {
      key: 'action',
      title: '',
      render: () => (
        <button className="bg-[#f3f4f6] text-gray-400 p-2 rounded-lg transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      ),
    },
  ];

  const handleEdit = (id?: string) => {
    console.log(id);
  };

  const handleDelete = (id?: string) => {
    console.log(id);
  };

  return (
    <div className="min-h-screen py-6 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-[#111827]">Total Clients</h1>
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <ClientsNavigation />
            <Link
              href={PATHS.CLIENTSID}
              className="bg-[#4f928d] text-white-default px-4 py-2.5 rounded-lg font-medium hover:bg-[#3d736f] transition flex items-center justify-center gap-2 flex-1 sm:flex-none"
            >
              <span className="text-xl leading-none">+</span> New Client
            </Link>
          </div>
        </div>

        <div className="hidden lg:block w-full overflow-x-auto">
          <ClientTable
            columns={COLUMNS_CLIENTS(handleEdit, handleDelete)}
            data={MOCK_CLIENTS}
            onRowClick={handleOpenProfile}
          />
        </div>

        <div className="card__list lg:hidden">
          {MOCK_CLIENTS.map((client) => (
            <ClientMobileCard key={client.id} client={client} onCardClick={() => handleOpenProfile(client)} />
          ))}
        </div>
      </div>
      {isProfileOpen && selectedClientId && (
        <ClientProfile id={selectedClientId} isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
        <ClientProfile id={selectedClientId} isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
      )}
    </div>
  );
};

export default Clients;

