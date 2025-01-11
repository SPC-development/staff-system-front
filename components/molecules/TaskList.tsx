import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

import { Task } from "@/mock/DesignerTasks";

interface TaskListProps {
  tasks: Task[];
}

export default function TaskList({ tasks }: TaskListProps) {
  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{ bgcolor: "transparent" }}
    >
      <Table>
        <TableHead>
          <TableRow sx={{ bgcolor: "rgba(236, 243, 243, 1)" }}>
            <TableCell sx={{ fontWeight: 500 }}>Task</TableCell>
            <TableCell sx={{ fontWeight: 500 }}>Date</TableCell>
            <TableCell sx={{ fontWeight: 500 }}>Deliver State</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task.name}>
              <TableCell>{task.name}</TableCell>
              <TableCell>{task.date}</TableCell>
              <TableCell>
                <span
                  style={{
                    color:
                      task.deliverState === "On Time" ? "#22c55e" : "#2563eb",
                  }}
                >
                  {task.deliverState}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
