import React from 'react';
import CameCloser from './CameCloser';
import WorkIntegrations from './WorkIntegrations';
import MeetingReminder from './MeetingReminder';
import ModernBarChart from './ModernBarChart';
import Card from '@/components/ui/display/Card';
const Dashboard = () => {
  return (
    <div className="w-full flex flex-row gap-7">
      <div className="flex flex-col gap-7 w-[75%]">
        <Card color="white" variant="default">
          <ModernBarChart />
        </Card>

        <div className="w-full flex justify-between gap-6">
          <div className="w-[60%] h-full">
            <MeetingReminder />
          </div>
          <div className="w-[40%] h-full">
            <WorkIntegrations />
          </div>
        </div>
      </div>

      <div className="w-[25%]">
        <CameCloser />
      </div>
    </div>
  );
};

export default Dashboard;
