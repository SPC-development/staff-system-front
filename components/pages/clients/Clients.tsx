'use client';

import React, { useState } from 'react';
import { MOCK_CLIENTS } from '@/mock/ClientsData';
import { IClient } from '@/interfaces/Client';
import Link from 'next/link';
import { PATHS } from '@/utils/router.helper';
import ClientsNavigation from './ClientsNavigation';
import ClientProfile from './ClientProfile';

const Clients = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);

  const handleOpenProfile = (id: string) => {
    setSelectedClientId(id);
    setIsProfileOpen(true);
  };
  const colWidths = {
    name: 'w-[20%]',
    classification: 'w-[15%]',
    projects: 'w-[15%]',
    country: 'w-[15%]',
    identity: 'w-[15%]',
    cooperation: 'w-[15%]',
    action: 'w-[50px]',
  };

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

        <div className="hidden md:block w-full overflow-x-auto">
          <table className="w-full table-fixed">
            <thead>
              <tr className="bg-[#F8F9FA] text-[#939393] tracking-wider overflow-hidden">
                <th className={`px-4 py-3.5 font-semibold text-left rounded-s-xl ${colWidths.name}`}>Name</th>
                <th className={`px-4 py-3.5 font-semibold text-left ${colWidths.classification}`}>Classification</th>
                <th className={`px-4 py-3.5 font-semibold text-center ${colWidths.projects}`}>Total Projects</th>
                <th className={`px-4 py-3.5 font-semibold text-left ${colWidths.country}`}>Country</th>
                <th className={`px-4 py-3.5 font-semibold text-left ${colWidths.identity}`}>No. Identity</th>
                <th className={`px-0 py-3.5 font-semibold ${colWidths.cooperation}`}>Pre-Cooperation</th>
                <th className={`px-4 py-4 rounded-e-xl ${colWidths.action}`}></th>
              </tr>
            </thead>
            <tbody>
              <tr className="h-[29px]">
                <td colSpan={7}></td>
              </tr>
              {MOCK_CLIENTS.map((client) => (
                <ClientRow
                  key={client._id}
                  client={client}
                  colWidths={colWidths}
                  onRowClick={() => {
                    if (client._id) handleOpenProfile(client._id);
                  }}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="md:hidden flex flex-col gap-4">
          {MOCK_CLIENTS.map((client) => (
            <ClientMobileCard
              key={client._id}
              client={client}
              onCardClick={() => {
                if (client._id) handleOpenProfile(client._id);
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

function ClientRow({ client, colWidths, onRowClick }: { client: IClient; colWidths: any; onRowClick: () => void }) {
  return (
    <React.Fragment>
      <tr
        onClick={onRowClick}
        className="hover:bg-[#F8F9FA] transition-all group cursor-pointer text-secondary-dark font-semibold"
      >
        <td className={`px-4 py-5 first:rounded-l-2xl ${colWidths.name}`}>
          {client.firstName} {client.lastName}
        </td>
        <td className={`px-4 py-5 ${colWidths.classification}`}>{client.classification}</td>
        <td className={`px-4 py-5 text-center ${colWidths.projects}`}>{client.totalProjects}</td>
        <td className={`px-4 py-5 ${colWidths.country}`}>{client.country}</td>
        <td className={`px-4 py-5 font-mono ${colWidths.identity}`}>{client.identityNo}</td>
        <td className={`px-4 py-5 ${colWidths.cooperation}`}>
          <div className="flex justify-center">
            <span className={`font-bold ${client.preCooperation === 'yes' ? 'text-[#22c55e]' : 'text-[#f87171]'}`}>
              {client.preCooperation}
            </span>
          </div>
        </td>
        <td className={`py-5 pr-2 last:rounded-r-2xl text-right ${colWidths.action}`}>
          <button className="bg-[#f3f4f6] text-gray-400 p-2 rounded-lg transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </td>
      </tr>
      <tr className="h-2">
        <td colSpan={7}></td>
      </tr>
    </React.Fragment>
  );
}

function ClientMobileCard({ client, onCardClick }: { client: IClient; onCardClick: () => void }) {
  return (
    <div
      onClick={onCardClick}
      className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm active:bg-gray-50 transition-all flex justify-between items-center"
    >
      <div className="flex flex-col gap-1">
        <h3 className="font-bold text-[#111827]">
          {client.firstName} {client.lastName}
        </h3>
        <p className="text-sm text-gray-500">
          {client.classification} • {client.country}
        </p>
        <div className="flex gap-2 mt-2">
          <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-600">ID: {client.identityNo}</span>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded ${client.preCooperation === 'yes' ? 'bg-green-50 text-[#22c55e]' : 'bg-red-50 text-[#f87171]'}`}
          >
            Coop: {client.preCooperation}
          </span>
        </div>
      </div>

      <div className="text-right">
        <p className="text-[10px] text-gray-400">Projects</p>
        <p className="text-lg font-bold text-[#4f928d]">{client.totalProjects}</p>
        <div className="text-gray-300 mt-1 inline-block">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default Clients;
