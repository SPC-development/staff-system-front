<<<<<<< HEAD
import ClientForm from '@/components/pages/clients/ClientForm';
import PageHeader from '@/components/ui/navigation/PageHeader';

const ClientEditPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return (
    <>
      <PageHeader title="Edit Client" addBackButton={true} backPath="/clients" />
      <ClientForm id={id} />
    </>
  );
};

export default ClientEditPage;
=======
import ClientForm from '@/components/pages/clients/ClientForm';
import PageHeader from '@/components/ui/navigation/PageHeader';

const ClientEditPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return (
    <>
      <PageHeader title="Edit Client" addBackButton={true} backPath="/clients" />
      <ClientForm id={id} />
    </>
  );
};

export default ClientEditPage;
>>>>>>> company/develop
