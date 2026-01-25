import ClientProfilePage from '@/components/pages/ClientsPage/ClientProfile';

interface IClientDetailsProps {
  params: Promise<{ id: string }>;
}

const ClientDetails = async ({ params }: IClientDetailsProps) => {
  const { id } = await params;

  return (
    <ClientProfilePage
      id={id}
      onClose={() => {
        window.history.back();
      }}
    />
  );
};

export default ClientDetails;
