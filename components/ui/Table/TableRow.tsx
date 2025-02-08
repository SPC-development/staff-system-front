import { TableCell, TableRow } from '@mui/material';
import { ReactNode } from 'react';

interface TableRowComponentProps {
  row: ReactNode[];
}

export default function TableRowComponent({ row }: TableRowComponentProps) {
  return (
    <TableRow>
      {/* mapping through each cell in the row to display it (converting the values to a list first) */}

      {row.map((column) => (
        <TableCell key={row.indexOf(column)}>{column}</TableCell>
      ))}
    </TableRow>
  );
}
