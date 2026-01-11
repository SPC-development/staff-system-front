import React from 'react';
import CameCloser from './CameCloser';
import WorkIntegrations from './WorkIntegrations';
import MeetingReminder from './MeetingReminder';
import ModernBarChart from './ModernBarChart';
import Card from '@/components/atoms/Card';
const DashboardPage = () => {
  return (
    <div className="w-full flex flex-col lg:flex-row gap-4 sm:gap-7">
      <div className="flex flex-col gap-4 sm:gap-7 w-full lg:w-[75%]">
        <Card color="white" variant="default">
          <ModernBarChart />
        </Card>

        <div className="w-full flex flex-col md:flex-row justify-between gap-4 sm:gap-6">
          <div className="w-full md:w-[60%] h-full">
            <MeetingReminder />
          </div>
          <div className="w-full md:w-[40%] h-full">
            <WorkIntegrations />
          </div>
        </div>
      </div>

      <div className="w-full lg:w-[25%]">
        <CameCloser />
      </div>
    </div>
  );
};

export default DashboardPage;
