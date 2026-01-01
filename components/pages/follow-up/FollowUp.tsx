import PageHeader from '@/components/ui/navigation/PageHeader';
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
