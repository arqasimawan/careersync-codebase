
import React from 'react';
import RegisterForm from '@/components/auth/RegisterForm';

const Register: React.FC = () => {
  return (
    <div className="min-h-screen bg-muted/30 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">Join CareerSync</h1>
        <p className="text-muted-foreground">Create an account to start tracking your IT skills</p>
      </div>
      <RegisterForm />
    </div>
  );
};

export default Register;
