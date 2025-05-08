'use client';

import React from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import FollowUpForm from './FollowUpForm';
import AlertComponent from '@/components/ui/display/Alert';

const FollowUp = () => {

  return (
    <>
      <PageHeader
        title="Follow-Up Employees"
        addBackButton={false}
      />
      <div className="mt-10 mb-4">
        <AlertComponent icon={false} severity="success" message='You can contact with any employee via Email' />
      </div>
      <FollowUpForm />
    </>
  );
};

export default FollowUp;
