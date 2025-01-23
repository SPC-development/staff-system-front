import { TableHead } from '@mui/material';
import { ReactNode } from 'react';
import TableRowComponent from './TableRow';

interface TableHeadComponentProps {
  tableHeadData: ReactNode[];
}

export default function TableHeadComponent({
  tableHeadData,
}: TableHeadComponentProps) {
  return (
    <TableHead>
      {/* displaying the head as a row */}

      <TableRowComponent row={tableHeadData} />
    </TableHead>
  );
}
