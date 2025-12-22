// app/clients/create/page.tsx
import ClientForm from '@/components/pages/clients/ClientForm';
import PageHeader from '@/components/ui/navigation/PageHeader';
import React from 'react';

const ClientCreatePage = () => (
  <>
    <PageHeader title="Add Client" addBackButton={true} />
    <ClientForm />
  </>
);

export default ClientCreatePage;
