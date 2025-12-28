'use client';

import React from 'react';
import Link from 'next/link';
import { Button, Container, Typography, Box } from '@mui/material';
import { PATHS } from '@/utils/router.helper';

export default function UnauthorizedPage() {
    return (
        <Container maxWidth="sm">
            <Box sx={{ mt: 10, textAlign: 'center' }}>
                <Typography variant="h2" color="error" gutterBottom>
                    403
                </Typography>
                <Typography variant="h4" gutterBottom>
                    Unauthorized Access
                </Typography>
                <Typography variant="body1" color="textSecondary" paragraph>
                    You do not have permission to view this page. Please contact your administrator if you believe this is an error.
                </Typography>
                <Link href={PATHS.HOME.ROOT} passHref legacyBehavior>
                    <Button variant="contained" color="primary">
                        Return to Dashboard
                    </Button>
                </Link>
            </Box>
        </Container>
    );
}
