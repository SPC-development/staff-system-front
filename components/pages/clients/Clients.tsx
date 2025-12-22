  "use client";

  import React from 'react';
  import { EXTENDED_MOCK_CLIENTS } from '@/mock/ClientsData';
  import { Client } from '@/interfaces/Clients';
  import Link from 'next/link';
  import { PATHS } from '@/utils/router.helper';
  import ClientsNavigation from './ClientsNavigation';
import { useRouter } from 'next/navigation';

  const Clients = () => {
    const colWidths = {
      name: "w-[20%]",
      classification: "w-[15%]",
      projects: "w-[15%]",
      country: "w-[15%]",
      identity: "w-[15%]",
      cooperation: "w-[15%]",
      action: "w-[50px]"
    };

    return (
      <div className="min-h-screen py-6 px-4 md:px-8">
        <div className="max-w-7xl mx-auto"> 
          
          {/* Header Section */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-[#111827]">Total Clients</h1>
            <div className="flex items-center gap-4">
              <ClientsNavigation />
              <Link 
                href={PATHS.CLIENTSID.replace('[id]', 'new')} 
                className="bg-[#4f928d] text-white-default px-5 py-2.5 rounded-lg font-medium hover:bg-[#3d736f] transition flex items-center gap-2"
              >
                <span className='text-2xl leading-none'>+</span> New Client
              </Link>
            </div>
          </div>

          {/* Table Wrapper */}
          <div className="w-full overflow-x-auto">
            <table className="w-full  table-fixed">
              <thead>
                <tr className="bg-[#F8F9FA] text-[#939393] tracking-wider overflow-hidden">
                  <th className={`px-4 py-3.5 font-semibold text-left rounded-s-xl ${colWidths.name}`}>Name</th>
                  <th className={`px-4 py-3.5 font-semibold text-left  ${colWidths.classification}`}>Classification</th>
                  <th className={`px-4 py-3.5 font-semibold text-center ${colWidths.projects}`}>Total Projects</th>
                  <th className={`px-4 py-3.5 font-semibold text-left ${colWidths.country}`}>Country</th>
                  <th className={`px-4 py-3.5 font-semibold text-left ${colWidths.identity}`}>No. Identity</th>
                  <th className={`px-0 py-3.5 font-semibold  ${colWidths.cooperation}`}>Pre-Cooperation</th>
                  <th className={`px-4 py-4 rounded-e-xl ${colWidths.action}`}></th>
                </tr>
              </thead>

              <tbody>
                <tr className="h-[29px]"><td colSpan={7}></td></tr>
                {EXTENDED_MOCK_CLIENTS.map((client) => (
                  <ClientRow key={client.id} client={client} colWidths={colWidths} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  function ClientRow({ client, colWidths }: { client: Client, colWidths: any }) {
    const router = useRouter();
    return (
      <React.Fragment>
        <tr 
          onClick={() => router.push(`/clients/${client.id}`)}
          className="hover:bg-[#F8F9FA] transition-all group cursor-pointer text-secondary-dark font-semibold"
          >
          <td className={`px-4 py-5 first:rounded-l-2xl ${colWidths.name}`}>
            {client.name}
          </td>
          <td className={`px-4 py-5 ${colWidths.classification}`}>
            {client.classification}
          </td>
          <td className={`px-4 py-5 text-center ${colWidths.projects}`}>
            {client.totalProjects}
          </td>
          <td className={`px-4 py-5 ${colWidths.country}`}>
            {client.country}
          </td>
          <td className={`px-4 py-5 font-mono ${colWidths.identity}`}>
            {client.identityNo}
          </td>
          <td className={`px-4 py-5 ${colWidths.cooperation}`}>
            <div className="flex justify-center">
              <span className={`font-bold ${client.preCooperation === 'yes' ? 'text-[#22c55e]' : 'text-[#f87171]'}`}>
                {client.preCooperation}
              </span>
            </div>
          </td>
          <td className={`py-5 pr-2 last:rounded-r-2xl  text-right ${colWidths.action}`}>
            <button className="bg-[#f3f4f6] text-gray-400 p-2 rounded-lg transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </td>
        </tr>
        <tr className="h-2"><td colSpan={7}></td></tr>
      </React.Fragment>
    );
  }

  export default Clients;