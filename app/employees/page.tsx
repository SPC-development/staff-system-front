'use client';

import Employees from '@/components/pages/employees/Employees';
import React from 'react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

const EmployeesPage = () => (
    <ProtectedRoute roles={['owner', 'pm']}>
        <Employees />
    </ProtectedRoute>
);

export default EmployeesPage;
