import React, { Suspense } from 'react';
import RatingDetails from '@/components/pages/ratings/RatingDetails';

const RatingCreatePage = () => (
  <Suspense>
    <RatingDetails mode="create" />
  </Suspense>
);

export default RatingCreatePage;
