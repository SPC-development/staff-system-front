import ClientProfile from '@/components/pages/Clients/ClientProfile';
import { use } from 'react';

const Page = ({ params }: { params: Promise<{ id: string }> }) => {
  const useResolvedParams = use(params);
  const id = useResolvedParams.id;

  return (
    <ClientProfile
      id={id}
      onClose={() => {
        window.history.back();
      }}
    />
  );
};

export default Page;
