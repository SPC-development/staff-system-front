'use client';

import Contract from '@/components/pages/contract/Contract';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

const ContractPage = () => (
    <ProtectedRoute roles={['owner']}>
        <Contract />
    </ProtectedRoute>
);

export default ContractPage;
