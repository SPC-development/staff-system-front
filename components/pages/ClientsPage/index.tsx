'use client';

import React, { useState } from 'react';
import { CLIENTS } from '@/mock/ClientsData';
import { IClient } from '@/interfaces/Client';
import Link from 'next/link';
import { PATHS } from '@/utils/router.helper';
import ClientsNavigation from './ClientsNavigation';
import ClientMobileCard from './ClientCard';
import Table, { Column } from '../../organisms/ITable';
import Image from 'next/image';
import ClientProfile from './ClientProfile';

const ClientsPage = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);

  const handleOpenProfile = (client: IClient) => {
    if (client.id) setSelectedClientId(client.id);
    setIsProfileOpen(true);
  };

  const clientColumns: Column<Omit<IClient, 'evaluation'>>[] = [
    {
      key: 'id',
      title: 'ID',
    },
    {
      key: 'image',
      title: '#',
      render: (client) => (
        <Image width={50} className="rounded-full" height={50} alt="profile" src={client.image}></Image>
      ),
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
  ];

  return (
    <div className="min-h-screen py-6 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-[#111827]">Total Clients</h1>
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <ClientsNavigation />
            <Link
              href={PATHS.CLIENTS.CLIENT_ID}
              className="bg-[#4f928d] text-white-default px-4 py-2.5 rounded-lg font-medium hover:bg-[#3d736f] transition flex items-center justify-center gap-2 flex-1 sm:flex-none"
            >
              <span className="text-xl leading-none">+</span> New Client
            </Link>
          </div>
        </div>
        <div className="hidden lg:block w-full overflow-x-auto">
          <Table<Required<IClient>> columns={clientColumns} data={CLIENTS} onRowClick={handleOpenProfile} />
        </div>

        <div
          className="card__list lg:hidden"
          style={{
            display: 'grid',
            gridTemplateColumns: ' repeat(auto-fit, minmax(230px, 1fr))',
            border: '1px solid hsl(250, 80, 20)',
            gap: '1rem',
          }}
        >
          {CLIENTS.map((client) => (
            <ClientMobileCard
              key={client.id}
              client={client}
              onCardClick={() => {
                if (client.id) handleOpenProfile(client);
              }}
            />
          ))}
        </div>
      </div>
      {isProfileOpen && selectedClientId && (
        <ClientProfile id={selectedClientId} onClose={() => setIsProfileOpen(false)} />
      )}
    </div>
  );
};

export default ClientsPage;
