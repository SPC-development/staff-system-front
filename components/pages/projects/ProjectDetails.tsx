'use client';

import Button from '@/components/ui/buttons/Button';
import Badge from '@/components/ui/display/Badge';
import Card from '@/components/ui/display/Card';
import ProgressBar from '@/components/ui/display/ProgressBar';
import PageHeader from '@/components/ui/navigation/PageHeader';
import DynamicTabs from '@/components/ui/navigation/Tabs';
import { H1 } from '@/components/ui/typography/Heading';
import Text from '@/components/ui/typography/Text';
import { TASKS } from '@/mock/Tasks';
import { STATUS_COLORS } from '@/utils/constants';
import { PATHS, generateUrl } from '@/utils/router.helper';
import { Colors } from '@/utils/types';
import { Edit, Schedule, Visibility } from '@mui/icons-material';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
const ProjectDetails = ({ id }: { id: string }) => {
  const router = useRouter();

  const Detail = () => {
    // const DetailItem: React.FC<{ title: string; value: ReactNode }> = ({ title, value }) => (
    //   <div className="flex gap-1 text-xl">
    //     <p className="font-medium">{title}:</p>
    //     <p className="text-secondary-default">{value}</p>
    //   </div>
    // );

    return (
      <section className="flex flex-col gap-5">
        <header className="flex items-center gap-gap-4">
          <H1 className="text-3xl">Law Website</H1>
          <Badge variant="default" textColor="white" bgColor={STATUS_COLORS['in_progress']} className="h-9 text-xl">
            In progress
          </Badge>
        </header>
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-4">
            <Text size="xl" weight="medium">
              Project Progress
            </Text>
            <Text size="xl" weight="medium" className="text-secondary-default">
              25%
            </Text>
          </div>
          <ProgressBar value={25} color={STATUS_COLORS['in_progress']} />

          <div>
            <div className="flex items-center justify-between mb-4">
              <Text size="xl" weight="medium">
                Project Period
              </Text>
              <Button bgColor="primary" textColor="white" disabled>
                <Edit />
              </Button>
            </div>
            <div className="flex items-center gap-8">
              <div className="bg-secondary-light flex-1 rounded-lg p-4">
                <Text size="xl" className="text-secondary-default">
                  01/05/2024
                </Text>
              </div>
              <div className="w-8 h-1 bg-primary-default rounded-md"></div>
              <div className="bg-secondary-light flex-1 rounded-lg p-4">
                <Text size="xl" className="text-secondary-default">
                  22/06/2024
                </Text>
              </div>
              <div className="bg-orange-light rounded-lg p-4">
                <Text size="xl" className="text-secondary-dark">
                  Remining : 37 Days
                </Text>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <Text size="xl" weight="medium">
                Puplic Note
              </Text>
              <Button bgColor="primary" textColor="white" disabled>
                <Visibility />
              </Button>
            </div>
            <div className="bg-secondary-light p-4 rounded-lg">
              <Text size="lg" className="text-secondary-default">
                Write A Public Note To All Member
              </Text>
            </div>
          </div>

          <div>
            <Text size="xl" weight="medium" className="mb-4">
              Project Members
            </Text>
            <div className="grid grid-cols-4 gap-6">
              <ProjectMember
                projectId={id}
                memberId="1"
                name="Mohammed Eltawil"
                role="Front-End Developer"
                progress={80}
                color="primary"
                avatar="/images/users/avatar.jpeg"
              />
              <ProjectMember
                projectId={id}
                memberId="2"
                name="Mohammed Eltawil"
                role="Front-End Developer"
                progress={65}
                color="orange"
                avatar="/images/users/avatar.jpeg"
              />
              <ProjectMember
                projectId={id}
                memberId="3"
                name="Mohammed Eltawil"
                role="Front-End Developer"
                progress={45}
                color="blue"
                avatar="/images/users/avatar.jpeg"
              />
              <ProjectMember
                projectId={id}
                memberId="4"
                name="Mohammed Eltawil"
                role="Front-End Developer"
                progress={15}
                color="purple"
                avatar="/images/users/avatar.jpeg"
              />
            </div>
          </div>
        </div>
      </section>
    );
  };

  const ProjectMember = ({
    projectId,
    memberId,
    name,
    role,
    progress,
    color,
    avatar,
  }: {
    projectId: string;
    memberId: string;
    name: string;
    role: string;
    progress: number;
    color: Colors;
    avatar: string;
  }) => {
    return (
      <Card
        className="p-4 cursor-pointer transition-all hover:shadow-lg"
        onClick={() => router.push(generateUrl(PATHS.PROJECTS.MEMBER_TASKS, { id: projectId, memberId }))}
      >
        <div className="flex flex-row gap-2 mt-2 mb-2">
          <Image
            src={avatar}
            alt="User Avatar"
            className="w-12 h-12 rounded-full object-cover"
            width={48}
            height={48}
          />
          <div className="flex flex-col gap-2">
            <Text size="base">{role}</Text>
            <Text size="sm" className="text-secondary-default">
              {name}
            </Text>
          </div>
        </div>
        <ProgressBar value={progress} color={color} />
      </Card>
    );
  };

  const TaskProgress = () => {
    const tasks = [
      {
        id: 1,
        name: 'UIUX Design',
        progress: 100,
        color: 'purple',
        startWeek: 1,
        duration: 2,
        avatar: '/images/users/avatar.jpeg',
      },
      {
        id: 2,
        name: 'Front-End',
        progress: 75,
        color: 'orange',
        startWeek: 2,
        duration: 2.5,
        avatar: '/images/users/avatar.jpeg',
      },
      {
        id: 3,
        name: 'Testing',
        progress: 50,
        color: 'primary',
        startWeek: 2.5,
        duration: 1,
        avatar: '/images/users/avatar.jpeg',
      },
      {
        id: 4,
        name: 'Back-End',
        progress: 35,
        color: 'blue',
        startWeek: 4,
        duration: 1,
        avatar: '/images/users/avatar.jpeg',
      },
    ];

    return (
      <section className="flex flex-col gap-6">
        {/* Weeks Header */}
        <div className="relative w-full">
          <div className="flex justify-between mb-8">
            <Text size="xl" weight="medium">
              Week 1
            </Text>
            <Text size="xl" weight="medium">
              Week 2
            </Text>
            <Text size="xl" weight="medium" className="bg-primary-default text-white-default px-4 py-2 rounded-lg">
              Week 3
            </Text>
            <Text size="xl" weight="medium">
              Week 4
            </Text>
          </div>

          {/* Timeline line with dashed borders */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-secondary-light">
            <div className="absolute top-0 left-1/4 h-full border-l-2 border-dashed border-secondary-light"></div>
            <div className="absolute top-0 left-1/2 h-full border-l-2 border-dashed border-secondary-light"></div>
            <div className="absolute top-0 left-3/4 h-full border-l-2 border-dashed border-secondary-light"></div>
          </div>

          {/* Tasks */}
          <div className="space-y-12 relative">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center gap-4">
                <Text size="xl" weight="medium" className="w-32">
                  {task.name}
                </Text>
                <div className="flex-1 relative h-12">
                  <div
                    className={`absolute flex items-center rounded-full bg-${task.color}-light h-full`}
                    style={{
                      left: `${(task.startWeek - 1) * 25}%`,
                      width: `${task.duration * 25}%`,
                    }}
                  >
                    <Image
                      src={task.avatar}
                      alt={task.name}
                      className="w-12 h-12 rounded-full object-cover absolute -left-2"
                      width={48}
                      height={48}
                    />
                    <div
                      className={`h-full bg-${task.color}-default rounded-full`}
                      style={{ width: `${task.progress}%` }}
                    >
                      {task.progress > 0 && (
                        <Text
                          size="base"
                          weight="medium"
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-white-default"
                        >
                          {task.progress}%
                        </Text>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const TaskSummaryCard = ({
    count,
    title,
    color,
    bgColor,
  }: {
    count: number;
    title: string;
    color: Colors;
    bgColor: string;
  }) => (
    <div className={`p-4 rounded-lg ${bgColor}`}>
      <Text size="4xl" weight="bold" className={`text-${color}-default`}>
        {count}
      </Text>
      <Text size="xl">{title}</Text>
    </div>
  );

  const TaskCard = ({
    title,
    date,
    status,
    daysInfo,
    department,
  }: {
    title: string;
    date: string;
    status: string;
    daysInfo: string;
    department: string;
  }) => (
    <Card className="p-4">
      <Badge textColor="purple" variant="light" className="mb-2">
        {department}
      </Badge>
      <Text size="xl" weight="medium" className="mb-2">
        {title}
      </Text>
      <div className="flex items-center gap-2 mb-2">
        <Schedule className="text-secondary-default" />
        <Text size="base" className="text-secondary-default">
          {date}
        </Text>
        <Text size="base" className="ml-auto">
          2
        </Text>
      </div>
      <Text
        size="base"
        className={`text-${status === 'On Time' ? 'primary' : status === '1 Day in Advance' ? 'primary' : 'red'}-default`}
      >
        {daysInfo}
      </Text>
      <div
        className={`h-1 w-full mt-2 rounded-full bg-${status === 'On Time' ? 'primary' : status === '1 Day in Advance' ? 'primary' : 'red'}-default`}
      />
    </Card>
  );

  const ProjectTasks = () => {
    const tasks = TASKS.length > 0 ? TASKS : null;

    if (!tasks) {
      return (
        <div className="flex flex-col items-center justify-center gap-4 py-12">
          <Image src="/images/empty-tasks.svg" alt="No tasks" className="w-32 h-32" width={128} height={128} />
          <Text size="xl" weight="medium" className="text-center">
            Empty Tasks , Assign Tasks
            <br />
            To Project Employees
          </Text>
          <Button
            bgColor="primary"
            onClick={() => router.push(generateUrl(PATHS.PROJECTS.MEMBER_TASKS, { id: '1', memberId: '1' }))}
          >
            Assign Tasks
          </Button>
        </div>
      );
    }

    return (
      <div className="space-y-8">
        <div className="grid grid-cols-3 gap-6">
          <TaskSummaryCard count={6} title="Completed Tasks" color="primary" bgColor="bg-primary-light" />
          <TaskSummaryCard count={6} title="UnCompleted Tasks" color="orange" bgColor="bg-orange-light" />
          <TaskSummaryCard count={1} title="Overdue Tasks" color="red" bgColor="bg-red-light" />
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="space-y-4">
            <Text size="xl" weight="medium">
              Completed Tasks
            </Text>
            <TaskCard department="UIUX Design" title="Sketch" date="13/05/2024" status="On Time" daysInfo="On Time" />
            <TaskCard
              department="UIUX Design"
              title="Wireframe"
              date="20/05/2024"
              status="1 Day in Advance"
              daysInfo="1 Day in Advance"
            />
          </div>

          <div className="space-y-4">
            <Text size="xl" weight="medium">
              UnCompleted Tasks
            </Text>
            <TaskCard
              department="UIUX Design"
              title="Prototype"
              date="13/05/2024"
              status="pending"
              daysInfo="1 Day Left"
            />
            <TaskCard
              department="Front-End"
              title="Prototype"
              date="13/05/2024"
              status="pending"
              daysInfo="2 Days Left"
            />
          </div>

          <div className="space-y-4">
            <Text size="xl" weight="medium">
              Overdue Tasks
            </Text>
            <TaskCard
              department="UIUX Design"
              title="UI Design"
              date="13/05/2024"
              status="overdue"
              daysInfo="2 Days Late"
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <PageHeader title="Project progress" addBackButton={true} />
      <div className="mt-10">
        <DynamicTabs
          tabs={[
            { label: 'Project Details', content: <Detail /> },
            { label: 'Tasks Progress', content: <TaskProgress /> },
            { label: 'Project Tasks', content: <ProjectTasks /> },
            { label: 'My Tasks', content: <ProjectTasks /> },
          ]}
        />
      </div>
    </div>
  );
};

export default ProjectDetails;
