'use client';

import Button from '@/components/ui/buttons/Button';
import IconButton from '@/components/ui/buttons/IconButton';
import Card from '@/components/ui/display/Card';
import Table from '@/components/ui/display/Table';
import PageHeader from '@/components/ui/navigation/PageHeader';
import Text from '@/components/ui/typography/Text';
import { PATHS, generateUrl } from '@/utils/router.helper';
import { Delete, Edit } from '@mui/icons-material';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface Task {
  no: string;
  name: string;
  startDate: string;
  endDate: string;
}

interface Employee {
  id: string;
  name: string;
  role: string;
  avatar: string;
  tasks: Task[];
}

const AssignTasks = ({ projectId }: { projectId: string }) => {
  const router = useRouter();

  const employees: Employee[] = [
    {
      id: '1',
      name: 'Mohammed Eltawil',
      role: 'UIUX designer',
      avatar: '/images/users/avatar.jpeg',
      tasks: [
        {
          no: '1',
          name: 'Sketch',
          startDate: '01/05/2024',
          endDate: '20/05/2024',
        },
        {
          no: '1',
          name: 'Sketch',
          startDate: '01/05/2024',
          endDate: '20/05/2024',
        },
      ],
    },
    {
      id: '2',
      name: 'Mohammed Eltawil',
      role: 'UIUX designer',
      avatar: '/images/users/avatar.jpeg',
      tasks: [],
    },
    {
      id: '3',
      name: 'Mohammed Eltawil',
      role: 'UIUX designer',
      avatar: '/images/users/avatar.jpeg',
      tasks: [],
    },
  ];

  const columns = [
    {
      header: 'NO. Task',
      accessorKey: 'no',
    },
    {
      header: 'Task Name',
      accessorKey: 'name',
    },
    {
      header: 'Start Date',
      accessorKey: 'startDate',
    },
    {
      header: 'End Date',
      accessorKey: 'endDate',
    },
    {
      id: 'actions',
      cell: () => (
        <div className="flex gap-2 justify-end">
          <IconButton icon={<Edit className="text-orange-default" />} />
          <IconButton icon={<Delete className="text-red-default" />} />
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Assign Tasks" addBackButton={true} />

      <Text size="xl" weight="medium" className="text-secondary-default">
        Assign Tasks To Project Employees
      </Text>

      <div className="space-y-6">
        {employees.map((employee) => (
          <Card key={employee.id} className="p-6 border-1 border-primary-default">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <Image
                  src={employee.avatar}
                  alt={employee.name}
                  className="w-12 h-12 rounded-full object-cover"
                  width={48}
                  height={48}
                />
                <div>
                  <Text size="xl">{employee.role}</Text>
                  <Text size="base" className="text-secondary-default">
                    {employee.name}
                  </Text>
                </div>
              </div>
              <Button
                bgColor="primary"
                onClick={() =>
                  router.push(
                    generateUrl(PATHS.PROJECTS.ASSIGN_TASK, {
                      id: projectId,
                      employeeId: employee.id,
                    })
                  )
                }
              >
                Tasks
              </Button>
            </div>

            {employee.tasks.length > 0 && <Table columns={columns} data={employee.tasks} />}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AssignTasks;
