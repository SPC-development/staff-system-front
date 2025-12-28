'use client';

import Clients from '@/components/pages/clients/Clients';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

const ClientsPage = () => (
    <ProtectedRoute roles={['owner', 'pm']}>
        <Clients />
    </ProtectedRoute>
);

export default ClientsPage;
