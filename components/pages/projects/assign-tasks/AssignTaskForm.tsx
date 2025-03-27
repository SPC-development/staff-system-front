'use client';

import Button from '@/components/ui/buttons/Button';
import IconButton from '@/components/ui/buttons/IconButton';
import Table from '@/components/ui/display/Table';
import { SelectInput, TextInput } from '@/components/ui/forms';
import PageHeader from '@/components/ui/navigation/PageHeader';
import Text from '@/components/ui/typography/Text';
import { Delete, Edit } from '@mui/icons-material';
import { useState } from 'react';

interface Task {
  no: string;
  name: string;
  startDate: string;
  endDate: string;
}

const AssignTaskForm = () => {
  const [period, setPeriod] = useState('6');
  const [color, setColor] = useState('purple');
  const [tasks, setTasks] = useState<Task[]>([
    {
      no: '1',
      name: 'Sketch',
      startDate: '01/05/2024',
      endDate: '20/05/2024',
    },
  ]);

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
      <PageHeader title="UXUI Designer" addBackButton={true} />

      <div className="grid grid-cols-2 gap-8">
        <div className="flex items-center gap-4">
          <Text size="xl" weight="medium">
            Period
          </Text>
          <div className="w-32">
            <TextInput
              id="period"
              type="number"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              required={true}
            />
          </div>
          <Text size="xl">Weeks</Text>
        </div>

        <div className="flex items-center gap-4">
          <Text size="xl" weight="medium">
            Color
          </Text>
          <div className="w-48">
            <SelectInput
              id="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              required={true}
              options={[
                { value: 'purple', label: 'Purple' },
                { value: 'orange', label: 'Orange' },
                { value: 'blue', label: 'Blue' },
                { value: 'primary', label: 'Green' },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="bg-white-default p-8 rounded-lg space-y-8">
        <div className="grid grid-cols-2 gap-8">
          <div className="flex items-center gap-4">
            <Text size="xl" weight="medium">
              No. Task :
            </Text>
            <div className="w-32">
              <TextInput id="taskNo" type="number" placeholder="2" required={true} />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Text size="xl" weight="medium">
              Task Name :
            </Text>
            <div className="flex-1">
              <TextInput id="taskName" type="text" placeholder="WireFr" required={true} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="flex items-center gap-4">
            <Text size="xl" weight="medium">
              Start Date :
            </Text>
            <div className="flex-1">
              <TextInput id="startDate" type="date" required={true} />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Text size="xl" weight="medium">
              End Date :
            </Text>
            <div className="flex-1">
              <TextInput id="endDate" type="date" required={true} />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button bgColor="primary">Add</Button>
        </div>
      </div>

      {tasks.length > 0 && <Table columns={columns} data={tasks} />}
    </div>
  );
};

export default AssignTaskForm;
