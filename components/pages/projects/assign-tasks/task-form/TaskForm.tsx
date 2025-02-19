'use client';
import React from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import Button from '@/components/ui/buttons/Button';
import { FormRow, Label, TextInput, SelectInput } from '@/components/ui/forms';
import TableComponent from '@/components/ui/Table/Table';
import CreateIcon from '@mui/icons-material/Create';
import DeleteIcon from '@mui/icons-material/Delete';

// const LabelOption = (color: string, title: string) => {
//   return (
//     <>
//       <span style={{ width: '5px', height: '5px', backgroundColor: color, display: 'inline-block' }}></span>
//       <span>{title}</span>
//     </>
//   );
// };
export default function TaskForm(props: { params: { title: string } }) {
  const tableHeadData = ['Task No.', 'Task Name', 'Start Date', 'End Date', ''];
  const tableData = [
    [
      '1',
      'sketch',
      '01/05/2024',
      '20/05/2024',
      <>
        <CreateIcon color="secondary" />
        <DeleteIcon color="secondary" />
      </>,
    ],
  ];

  return (
    <>
      <PageHeader title={props.params.title} addBackButton />
      <div className="grid grid-cols-2 gap-4">
        {/* period input */}
        <FormRow>
          <Label className="flex" htmlFor="period">
            Period
          </Label>
          <TextInput id={'period'} type={'number'} placeholder="week"></TextInput>
        </FormRow>
        {/* color input */}
        <FormRow>
          <Label className="flex" htmlFor="Color">
            Color
          </Label>
          <SelectInput
            id={'Color'}
            options={[
              {
                value: '#2fb896',
                label: 'Primary',
              },
              {
                value: '#6c757d',
                label: 'Secondary',
              },
              {
                value: '#111111',
                label: 'Dark',
              },
              {
                value: '#f03b24',
                label: 'red',
              },
              {
                value: '#44C1EF',
                label: 'blue',
              },
              {
                value: '#9747FF',
                label: 'purple',
              },
              {
                value: '#ffb800',
                label: 'orange',
              },
              {
                value: '#EEE7CA',
                label: 'beige',
              },
            ]}
          ></SelectInput>
        </FormRow>
        {/* No. task input */}
        <FormRow>
          <Label className="flex" htmlFor="No-task">
            No. task :
          </Label>
          <TextInput id={'No-task'} type={'number'}></TextInput>
        </FormRow>
        {/* Task name input */}
        <FormRow>
          <Label className="flex" htmlFor="task-name">
            Task name :
          </Label>
          <TextInput id={'task-name'} type={'number'}></TextInput>
        </FormRow>
        {/* Start date input */}
        <FormRow>
          <Label className="flex" htmlFor="start-date">
            Start date :
          </Label>
          <TextInput id={'start-date'} type={'date'} placeholder="DD/MM/YYYY"></TextInput>
        </FormRow>
        {/* End date input */}
        <FormRow>
          <Label className="flex" htmlFor="end-date">
            End date :
          </Label>
          <TextInput id={'end-date'} type={'date'} placeholder="DD/MM/YYYY"></TextInput>
        </FormRow>
        <div className="col-span-2 mb-3">
          <Button type="submit">Add</Button>
        </div>
      </div>
      <TableComponent tableHeadData={tableHeadData} tableData={tableData} />
    </>
  );
}
