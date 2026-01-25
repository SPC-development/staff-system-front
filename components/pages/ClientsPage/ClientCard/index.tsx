'use client';

import { IClient } from '@/interfaces/Client';

interface IClientMobileCardProps {
  client: IClient;
  onCardClick: (client: IClient) => void;
}

const ClientMobileCard = ({ client, onCardClick }: IClientMobileCardProps) => {
  return (
    <div
      onClick={() => onCardClick(client)}
      className="card border lg:hidden border-gray-100 rounded-xl p-4 shadow-sm
      active:bg-gray-50 transition-all flex justify-between items-center"
    >
      <div className="flex flex-col gap-1">
        <h3 className="font-bold text-[#111827] text-xl">
          {client.firstName} {client.lastName}
        </h3>
        <p className="text-medium text-gray-500">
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

      <div className="flex flex-col items-center gap-2">
        <div className="text-gray-300 mt-1 inline-block">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
          </svg>
        </div>
        <p className="text-medium text-gray-400">Projects</p>
        <p className="text-lg font-bold text-[#4f928d]">{client.totalProjects}</p>
      </div>
    </div>
  );
};

export default ClientMobileCard;
