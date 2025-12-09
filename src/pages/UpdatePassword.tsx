
import React, { useEffect, useState } from 'react';
import UpdatePasswordForm from '@/components/auth/UpdatePasswordForm';
import { supabase, SUPABASE_ENABLED } from '@/services/supabaseClient';
import { useNavigate } from 'react-router-dom';

const UpdatePassword: React.FC = () => {
    const navigate = useNavigate();
    const [verifying, setVerifying] = useState(true);

    useEffect(() => {
        if (SUPABASE_ENABLED) {
            // Allow time for the supabase client to process the hash
            const checkSession = async () => {
                const { data: { session } } = await supabase.auth.getSession();
                if (!session) {
                    // Wait a bit more or check hash
                    // If the hash contains access_token, supabase client will process it.
                    // We'll give it a moment.
                    const hash = window.location.hash;
                    if (hash && hash.includes('access_token')) {
                        // Let the AuthProvider or Supabase client handle it
                    } else {
                        // No session and no hash? redirect to login
                        // But maybe we are in local dev mock?
                    }
                }
                setVerifying(false);
            };
            checkSession();
        } else {
            setVerifying(false);
        }
    }, []);

    return (
        <div className="min-h-screen bg-muted/30 flex flex-col items-center justify-center p-4">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold">CareerSync</h1>
                <p className="text-muted-foreground">Secure your account</p>
            </div>
            {verifying ? <div>Verifying link...</div> : <UpdatePasswordForm />}
        </div>
    );
};

export default UpdatePassword;
