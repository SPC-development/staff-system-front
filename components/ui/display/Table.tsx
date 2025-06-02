import { classNames } from '@/utils/utils';
import { 
  useReactTable, 
  getCoreRowModel, 
  flexRender, 
  ColumnDef,
  OnChangeFn,
  PaginationState
} from '@tanstack/react-table';
interface TableProps<TData> {
  columns: ColumnDef<TData, any>[];
  data: TData[];
  pageCount?: number;
  onPaginationChange?: OnChangeFn<PaginationState>;
  pagination?: PaginationState;
}

const Table = <TData,>({ 
  columns, 
  data, 
  pageCount,
  onPaginationChange,
  pagination = { pageIndex: 0, pageSize: 10 }
}: TableProps<TData>) => {
  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    pageCount,
    onPaginationChange,
    state: {
      pagination
    },
  });

  return (
    <div>
      <table className="w-full">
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
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  className="py-4 px-6 text-start text-xl font-normal border-b-1 border-x-secondary-light"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {onPaginationChange && (
        <div className="flex justify-center mt-4 gap-2">
          <button
            className="px-4 py-1 border rounded disabled:opacity-50"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </button>
          <span className="px-4 py-1">
            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </span>
          <button
            className="px-4 py-1 border rounded disabled:opacity-50"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Table;