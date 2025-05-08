'use client';

import { Avatar } from '@mui/material';
import PageHeader from '@/components/ui/navigation/PageHeader';
import { useEffect, useState } from 'react';
import Project from '@/interfaces/Project';
import Employee from '@/interfaces/Employee';
import { Rating } from '@/interfaces/Rating';
import { PROJECTS } from '@/mock/Projects';
import { EMPLOYEES } from '@/mock/EmployeeData';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { RATINGS } from '@/mock/Ratings';
import { generateUrl, PATHS } from '@/utils/router.helper';
import Text from '@/components/ui/typography/Text';
import Link from 'next/link';
import Loader from '@/app/loader';
import RatingForm from './RatingForm';
import TasksList from './TasksList';

interface RatingFormProps {
  mode: 'create' | 'edit';
}

const RatingDetails: React.FC<RatingFormProps> = ({ mode }) => {
  const searchParams = useSearchParams();
  const params = useParams();
  const router = useRouter();

  const [project, setProject] = useState<Pick<Project, 'id' | 'title'> | null>(null);
  const [employee, setEmployee] = useState<Partial<Employee> | null>(null);
  const [rating, setRating] = useState<Rating | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        if (mode === 'create') {
          const project = PROJECTS.find((project) => searchParams.get('projectId') === project.id) ?? null;
          const employee = EMPLOYEES.find((employee) => searchParams.get('employeeId') === employee.id) ?? null;

          if (project === null || employee === null) {
            router.replace(PATHS.RATINGS.ROOT);
            return;
          }

          setProject(project);
          setEmployee(employee);
          setRating({
            employee: employee,
            project: project,
          });
        } else {
          const rating = RATINGS.find((rating) => params.id === rating.id) ?? null;
          if (rating === null) {
            router.replace(PATHS.RATINGS.ROOT);
            return;
          }

          setRating(rating);
          setProject(rating.project);
          setEmployee(rating.employee);
        }
      } catch (error) {
        console.log(error);
      }
    }
  }, [mode, params, searchParams, router]);
  const handleSaveRating = (value: number) => {
    console.log('Saving rating:', value);
  };

  return (
    <>
      {project === null || employee === null || rating === null ? (
        <Loader />
      ) : (
        <>
          <PageHeader title={employee.role} addBackButton={true} />

          <div className="flex justify-between mt-7">
            <div className="flex gap-3 items-center w-1/4 mb-7">
              <Avatar alt={employee?.firstname + ' ' + employee?.lastname} src={employee?.avatar} />
              <Text size="xl" className="text-secondary-default">
                {employee?.firstname + ' ' + employee?.lastname}
              </Text>
            </div>
            <Link href={generateUrl(PATHS.PROJECTS.DETAILS, { id: project.id })} className="text-primary-default">
              {project.title}
            </Link>
          </div>

          <TasksList />

          <RatingForm onSubmit={handleSaveRating} defaultValue={rating?.value ?? 0} />
        </>
      )}
    </>
  );
};

export default RatingDetails;
