'use client';

import ReceiptVoucher from '@/components/pages/receiptVoucher/ReceiptVoucher';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

const ReceiptVoucherPage = () => (
    <ProtectedRoute roles={['owner']}>
        <ReceiptVoucher />
    </ProtectedRoute>
);

export default ReceiptVoucherPage;
