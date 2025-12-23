import ClientForm from '@/components/pages/clients/ClientForm';
import PageHeader from '@/components/ui/navigation/PageHeader';

const ClientEditPage = ({ params }: { params: { id: string } }) => (
    <>
        <PageHeader title="Edit Client" addBackButton={true} backPath="/clients"/>
        <ClientForm  id={params.id} />
    </>
);

export default ClientEditPage;
