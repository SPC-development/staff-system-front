import PageHeader from '@/components/organisms/PageHeader';
import FollowUpForm from './FollowUpForm';

const FollowUp = () => {
  return (
    <>
      <PageHeader title="Follow-Up Employees" addBackButton={false} />
      <FollowUpForm />
    </>
  );
};

export default FollowUp;
