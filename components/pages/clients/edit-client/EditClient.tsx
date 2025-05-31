'use client';

import PageHeader from '@/components/ui/navigation/PageHeader';
import ClientForm from '../ClientForm';
import Client from '@/interfaces/Client';

const EditClient = ({ client }: { client: Client }) => {
  return (
    <>
      <PageHeader title="Edit Client" addBackButton={true} />
      <ClientForm client={client} />
    </>
  );
};
export default EditClient;
