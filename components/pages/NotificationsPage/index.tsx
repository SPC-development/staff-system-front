'use client';
import DynamicTabs from '@/components/molecules/Tabs';
import NotificationCard from '@/components/organisms/NotificationCard';
import PageHeader from '@/components/organisms/PageHeader';
import { NOTIFICATIONS } from '@/mock/Notifications';
import React from 'react';

const NotificationsPage = () => {
  const Notifications = () => {
    return (
      <section className="flex flex-col gap-5">
        <div>
          <span className="block mb-3 text-secondary-100">Today</span>
          {NOTIFICATIONS.map((notification) => (
            <NotificationCard
              key={notification.id}
              id={notification.id}
              userName={notification.username}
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

export default NotificationsPage;
