import { classNames } from '@/utils/utils';
import { useReactTable, getCoreRowModel, flexRender, ColumnDef } from '@tanstack/react-table';

interface TableProps {
  columns: ColumnDef<any, any>[];
  data: any[];
}

const Table: React.FC<TableProps> = ({ columns, data }) => {
  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <table>
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header, index) => (
              <th
                className={classNames(
                  'bg-secondary-light py-4 px-6 text-start text-xl font-normal',
                  index === 0 ? 'first:rounded-tl-lg' : '',
                  index === headerGroup.headers.length - 1 ? 'last:rounded-tr-lg' : ''
                )}
                colSpan={header.colSpan}
                key={header.column.id}
              >
                {flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getVisibleCells().map((cell) => {
              console.log(cell);

              return (
                <td
                  key={cell.id}
                  className="py-4 px-6 text-start text-xl font-normal border-b-1 border-x-secondary-light"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
