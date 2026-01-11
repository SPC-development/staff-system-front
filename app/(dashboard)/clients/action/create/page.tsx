import ClientForm from '@/components/pages/ClientsPage/ClientForm';
import PageHeader from '@/components/organisms/PageHeader';
import React from 'react';

const ClientCreate = () => (
  <>
    <PageHeader title="Add Client" addBackButton={true} />
    <ClientForm />
  </>
);

export default ClientCreate;
