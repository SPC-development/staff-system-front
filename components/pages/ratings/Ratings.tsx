'use client';

import { useState } from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import Text from '@/components/ui/typography/Text';
import Rating from '@/components/ui/display/Rating';
import { H3 } from '@/components/ui/typography/Heading';
import Accordion from '@/components/ui/display/Accordion';
import Project from '@/interfaces/Project';
import { PROJECTS } from '@/mock/Projects';
import { Rating as RatingObject } from '@/interfaces/Rating';
import Employee from '@/interfaces/Employee';
import { getEmployees } from '@/utils/project.helpers';
import { RATINGS } from '@/mock/Ratings';
import RatingItem from './RatingItem';

const Ratings = () => {
  const [ownerRating] = useState(4.5);

  const [projects] = useState<Project[]>(PROJECTS);

  const [ratings] = useState<RatingObject[]>(RATINGS);

  const renderProjectRatings = (project: Project) => {
    const employees = getEmployees(project);

    const generateRating = (employee: Employee): RatingObject => {
<<<<<<< HEAD
      const rating = ratings.find((rating) => 
        rating.employee.id ===  employee.id && rating.project.id === project.id);
      const { id, value } = rating ?? {};

      return {
        id: rating?.id ?? '',
        value: rating?.value ?? 0,
=======
      const rating = ratings.find((rating) => rating.employee.id === employee.id && rating.project.id === project.id);
      const { id, value } = rating ?? {};

      return {
        id: id,
        value: value,
>>>>>>> company/develop
        employee: employee,
        project: project,
      };
    };

    return (
      <div className="flex flex-col gap-4">
        {employees.map((employee) => (
          <RatingItem key={project.id + employee.id} project={project} rating={generateRating(employee)} />
        ))}
      </div>
    );
  };

  return (
    <>
      <PageHeader title="Ratings" addBackButton={false} />

      <div className="flex justify-between bg-secondary-light mt-7 p-3 rounded-sm">
        <Text weight="medium" size="2xl">
          Owner Rating
        </Text>
        <Rating value={ownerRating} />
      </div>

      <H3 className="text-primary-default mt-7 mb-6">My Rating</H3>

      <Accordion
        data={projects.map((project) => ({
          title: project.title,
          content: renderProjectRatings(project),
        }))}
      />
    </>
  );
};

export default Ratings;
