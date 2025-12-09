
import React from 'react';
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm';

const ForgotPassword: React.FC = () => {
    return (
        <div className="min-h-screen bg-muted/30 flex flex-col items-center justify-center p-4">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold">CareerSync</h1>
                <p className="text-muted-foreground">Recover your account access</p>
            </div>
            <ForgotPasswordForm />
        </div>
    );
};

export default ForgotPassword;
