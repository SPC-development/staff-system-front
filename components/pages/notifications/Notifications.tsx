'use client';
import NotificationCard from '@/components/ui/display/NotificationCard';
import PageHeader from '@/components/ui/navigation/PageHeader';
import DynamicTabs from '@/components/ui/navigation/Tabs';
import { notifications } from '@/mock/notifications';
import React from 'react';

const Notifications = () => {
  const Notifications = () => {
    return (
      <section className="flex flex-col gap-5">
        <div>
          <span className="block mb-3 text-secondary-100">Today</span>
          {notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              id={notification.id}
              userName={notification.userName}
              companyName={notification.companyName}
              time={notification.time}
              image={notification.image}
              isNew={notification.isNew}
              type={notification.type}
            />
          ))}
        </div>
      </section>
    );
  };

  const UnReadNotifications = () => {
    return <section className="flex flex-col gap-20">Unread Notifications</section>;
  };
  return (
    <>
      <PageHeader title="Notifications" addBackButton={true} />
      <div className="mt-10">
        <DynamicTabs
          tabs={[
            { label: 'All', content: <Notifications /> },
            { label: 'Unread (12)', content: <UnReadNotifications /> },
          ]}
        />
      </div>
    </>
  );
};

export default Notifications;
