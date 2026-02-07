import RatingsPage from '@/components/pages/RatingsPage';
import RoleGuard from '@/guards/roleGuard';
import React from 'react';

const Ratings = () => (
  <RoleGuard allowedRoles={['owner', 'employee', 'pm']}>
    <RatingsPage />
  </RoleGuard>
);

export default Ratings;
