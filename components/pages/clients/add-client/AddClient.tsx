'use client';

import PageHeader from '@/components/ui/navigation/PageHeader';
import ClientForm from '../ClientForm';

const AddClient = () => (
  <>
    <PageHeader title="Add Client" addBackButton={true} />
    <ClientForm />
  </>
);
export default AddClient;
