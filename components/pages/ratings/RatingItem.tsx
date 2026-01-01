'use client';
import Card from '@/components/ui/display/Card';
import { Avatar, Rating } from '@mui/material';
import { ArrowForwardIos } from '@mui/icons-material';
import BorderColorTwoToneIcon from '@mui/icons-material/BorderColorTwoTone';
import IconButton from '@/components/ui/buttons/IconButton';
import { countTasksByEmployee } from '@/utils/project.helpers';
import Project from '@/interfaces/Project';
import { Rating as RatingObject } from '@/interfaces/Rating';
import Text from '@/components/ui/typography/Text';
import Link from 'next/link';
import { generateUrl, PATHS } from '@/utils/router.helper';

const RatingItem: React.FC<{ project: Project; rating: RatingObject }> = ({ project, rating }) => {
  return (
    <Card className="flex items-center justify-between px-5 py-4">
      <div className="flex gap-3 items-center w-1/4">
        <Avatar alt={rating.employee.firstname + ' ' + rating.employee.lastname} src={rating.employee.avatar} />
        <div>
          <Text size="xl" weight="bold">
            {rating.employee.position}
          </Text>
          <Text size="xl" className="text-secondary-default">
            {rating.employee.firstname + ' ' + rating.employee.lastname}
          </Text>
        </div>
      </div>
      <Text size="xl">{countTasksByEmployee(project, rating.employee.id)} tasks</Text>
      <Rating value={rating.value ?? 0} readOnly={true} />
      {rating.id ? (
        <Link href={generateUrl(PATHS.RATINGS.UPDATE, { id: rating.id })}>
          <IconButton icon={<BorderColorTwoToneIcon color="warning" />} className="bg-transparent"></IconButton>
        </Link>
      ) : (
        <Link
          href={generateUrl(PATHS.RATINGS.CREATE, {
            employeeId: rating.employee.id,
            projectId: rating.project.id,
          })}
        >
          <IconButton icon={<ArrowForwardIos />} iconPosition="right" bgVariant="dark" className="!py-1">
            Rate
          </IconButton>
        </Link>
      )}
    </Card>
  );
};

export default RatingItem;
