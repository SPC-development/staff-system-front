'use client';
import { classNames } from '@/utils/utils';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
  OnChangeFn,
  PaginationState,
} from '@tanstack/react-table';

interface TableProps<TData> {
  columns: ColumnDef<TData, any>[];
  data: TData[];
  pageCount?: number;
  onPaginationChange?: OnChangeFn<PaginationState>;
  pagination?: PaginationState;
  className?: string;
}

const Table = <TData,>({
  columns,
  data,
  pageCount,
  onPaginationChange,
  pagination = { pageIndex: 0, pageSize: 10 },
  className = '',
}: TableProps<TData>) => {
  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    pageCount,
    onPaginationChange,
    state: {
      pagination,
    },
  });

  return (
<<<<<<< HEAD
    <div className={classNames('w-full', className)}>
      <table className="w-full">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header, index) => (
                <th
                  className={classNames(
                    'bg-secondary-light py-2 px-2 md:py-4 md:px-6 text-start text-sm md:text-xl font-normal',
                    index === 0 ? 'first:rounded-tl-lg' : '',
                    index === headerGroup.headers.length - 1 ? 'last:rounded-tr-lg' : ''
                  )}
                  colSpan={header.colSpan}
                  key={header.column.id}
                >
                  <div className="truncate">{flexRender(header.column.columnDef.header, header.getContext())}</div>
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
                  className="py-2 px-2 md:py-4 md:px-6 text-start text-sm md:text-xl font-normal border-b-1 border-x-secondary-light"
                >
                  <div className="max-w-full overflow-hidden">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {onPaginationChange && (
        <div className="flex flex-col sm:flex-row justify-center items-center gap-2 mt-4">
          <button
            className="px-3 py-1 text-sm border rounded disabled:opacity-50 w-full sm:w-auto"
=======
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header, index) => (
                  <th
                    className={classNames(
                      'bg-secondary-light py-3 px-4 sm:py-4 sm:px-6 text-start text-base sm:text-xl font-normal',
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
                    className="py-3 px-4 sm:py-4 sm:px-6 text-start text-base sm:text-xl font-normal border-b-1 border-x-secondary-light"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {onPaginationChange && (
        <div className="flex flex-col sm:flex-row justify-center items-center mt-4 gap-2">
          <button
            className="px-3 py-1 sm:px-4 sm:py-2 border rounded disabled:opacity-50 text-sm sm:text-base"
>>>>>>> 7b349d3 ((refactor): implement responsive layout for all pages)
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </button>
<<<<<<< HEAD
          <span className="px-3 py-1 text-sm text-center">
            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </span>
          <button
            className="px-3 py-1 text-sm border rounded disabled:opacity-50 w-full sm:w-auto"
=======
          <span className="px-3 py-1 sm:px-4 text-sm sm:text-base">
            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </span>
          <button
            className="px-3 py-1 sm:px-4 sm:py-2 border rounded disabled:opacity-50 text-sm sm:text-base"
>>>>>>> 7b349d3 ((refactor): implement responsive layout for all pages)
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
