<<<<<<< HEAD
import ClientProfile from '@/components/pages/clients/ClientProfile';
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
=======
import ClientProfile from '@/components/pages/clients/ClientProfile';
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
>>>>>>> company/develop
