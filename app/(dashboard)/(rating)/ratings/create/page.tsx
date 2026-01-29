import RatingDetails from '@/components/pages/RatingsPage/RatingDetails';
import RoleGuard from '@/guards/roleGuard';
import React from 'react';

const RatingCreatePage = () => (
  <RoleGuard allowedRoles={['owner', 'pm']}>
    <RatingDetails mode="create" />
  </RoleGuard>
);

export default RatingCreatePage;
