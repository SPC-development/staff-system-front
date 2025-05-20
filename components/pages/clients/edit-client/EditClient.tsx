'use client';

import PageHeader from '@/components/ui/navigation/PageHeader';
import ClientForm from '../ClientForm';
import Client from '@/interfaces/Client';

/* Placeholder Data */
const mockClient: Client = {
  classification: 'vip',
  country: 'ps',
  evaluation: 'excellent',
  firstName: 'Hassan',
  lastName: 'Naser',
  noId: '234234234',
  preCoop: 'yes',
  totalProjects: '2',
  image: '',
};

const EditClient = (client: Client) => {
  client = mockClient; //DELETE THIS LINE WHEN YOU PASS THE CLIENT DATA FROM CLIENT LIST
  return (
    <>
      <PageHeader title="Edit Client" addBackButton={true} />
      <ClientForm client={client} />
    </>
  );
};
export default EditClient;
