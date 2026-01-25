import ClientForm from '@/components/pages/ClientsPage/ClientForm';
import PageHeader from '@/components/organisms/PageHeader';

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
