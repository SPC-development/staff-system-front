import React, { ReactNode } from 'react';

// type COLUMNS_KEY = keyof Omit<IClient, 'evaluation'>;

export type Column<T> = {
  key: keyof T;
  title: string;
  render?: (data: T) => ReactNode;
};

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  onRowClick: (row: T) => void;
}

const Table = <T,>({ columns, data, onRowClick }: TableProps<T>) => {
  return (
    <table className="w-full table-fixed">
      <thead>
        <tr className="bg-[#F8F9FA] text-[#939393] tracking-wider overflow-hidden">
          {columns.map((col, i) => (
            <th className={`px-4 py-3.5 font-semibold text-left`} key={String(col.key) + i}>
              {col.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr
            className="hover:bg-[#F8F9FA] transition-all group cursor-pointer text-secondary-dark font-semibold"
            key={i}
            onClick={() => onRowClick(row)}
          >
            {columns.map((col, i) => (
              <td className="p-2 " key={String(col.key) + i}>
                {col.render ? col.render(row) : String(row[col.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
