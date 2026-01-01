// import Client from '@/interfaces/Client';
import { IClients } from '@/interfaces/Clients';
import React, { ReactNode } from 'react';

type COLUMNS_KEY =
  | 'id'
  | 'name'
  | 'classification'
  | 'totalProjects'
  | 'country'
  | 'identityNo'
  | 'preCooperation'
  | 'image'
  | 'action';

export type COLUMNS_DATA_CLIENT =  {
  key: COLUMNS_KEY;
  title: string;
  render?: (client: IClients) => ReactNode;
};

interface ClientTableProps {
  columns: COLUMNS_DATA_CLIENT[];
  data: IClients[];
  onRowClick: (row: IClients) => void
}

const ClientTable = ({ columns, data, onRowClick }: ClientTableProps) => {
  return (
    <table className='w-full table-fixed'>
      <thead>
        <tr className="bg-[#F8F9FA] text-[#939393] tracking-wider overflow-hidden">
          {columns.map((col, i) => (
            <th className={`px-4 py-3.5 font-semibold text-left rounded-s-xl`} key={col.key}>{col.title}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr className="hover:bg-[#F8F9FA] transition-all group cursor-pointer text-secondary-dark font-semibold" key={row.id} onClick={() => onRowClick(row)}>
            {columns.map((col, i) => (
              <td className='px-4 py-5' key={col.key + i}>{col.render ? col.render(row) : row[col.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ClientTable;
// import Client from '@/interfaces/Client';
import { IClients } from '@/interfaces/Clients';
import React, { ReactNode } from 'react';

type COLUMNS_KEY =
  | 'id'
  | 'name'
  | 'classification'
  | 'totalProjects'
  | 'country'
  | 'identityNo'
  | 'preCooperation'
  | 'image'
  | 'action';

export type COLUMNS_DATA_CLIENT = {
  key: COLUMNS_KEY;
  title: string;
  render?: (client: IClients) => ReactNode;
};

interface ClientTableProps {
  columns: COLUMNS_DATA_CLIENT[];
  data: IClients[];
  onRowClick: (row: IClients) => void;
}

const ClientTable = ({ columns, data, onRowClick }: ClientTableProps) => {
  return (
    <table className="w-full table-fixed">
      <thead>
        <tr className="bg-[#F8F9FA] text-[#939393] tracking-wider overflow-hidden">
          {columns.map((col) => (
            <th className={`px-4 py-3.5 font-semibold text-left rounded-s-xl`} key={col.key}>
              {col.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr
            className="hover:bg-[#F8F9FA] transition-all group cursor-pointer text-secondary-dark font-semibold"
            key={row.id}
            onClick={() => onRowClick(row)}
          >
            {columns.map((col, i) => (
              <td className="px-4 py-5" key={col.key + i}>
                {col.render ? col.render(row) : row[col.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ClientTable;
