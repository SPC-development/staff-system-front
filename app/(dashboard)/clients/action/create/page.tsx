import ClientForm from '@/components/pages/Clients/ClientForm';
import PageHeader from '@/components/organisms/PageHeader';
import React from 'react';

const ClientCreatePage = () => (
  <>
    <PageHeader title="Add Client" addBackButton={true} />
    <ClientForm />
  </>
);

export default ClientCreatePage;
