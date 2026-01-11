import PageHeader from '@/components/organisms/PageHeader';
import FollowUpForm from './FollowUpForm';

const FollowUpPage = () => {
  return (
    <>
      <PageHeader title="Follow-Up Employees" addBackButton={false} />
      <FollowUpForm />
    </>
  );
};

export default FollowUpPage;
