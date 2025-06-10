import ClientForm from '@/components/pages/clients/ClientForm';
import PageHeader from '@/components/ui/navigation/PageHeader';
import React from 'react';

const ClientUpdatePage = ({ params: { id } }: { params: { id: string } }) => (
  <>
    <PageHeader title="Edit Client" addBackButton={true} />
    <ClientForm id={id} />
  </>
);

export default ClientUpdatePage;
