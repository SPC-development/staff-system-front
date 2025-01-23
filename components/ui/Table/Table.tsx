'use client';

import {
  Table,
  TableBody,
  TableContainer,
  TablePagination,
} from '@mui/material';
import TableHeadComponent from './TableHead';
import TableRowComponent from './TableRow';
import { ReactNode, useState } from 'react';

interface TableComponentProps {
  tableHeadData: ReactNode[];
  tableData: ReactNode[][];
}

export default function TableComponent({
  tableHeadData,
  tableData,
}: TableComponentProps) {
  const [page, setPage] = useState(0);
  const rowsPerPage = 5;

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  return (
    <TableContainer>
      <Table>
        <TableHeadComponent tableHeadData={tableHeadData} />
        <TableBody>
          {/* mapping through each row to dispaly it */}

          {tableData
            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            .map((row) => (
              <TableRowComponent row={row} key={tableData.indexOf(row)} />
            ))}
        </TableBody>
      </Table>
      <TablePagination
        rowsPerPageOptions={[]}
        component="div"
        count={tableData.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
      />
    </TableContainer>
  );
}
