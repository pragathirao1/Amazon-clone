'use client';

import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Link from 'next/link';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const { login } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate login success for any input
        if (name && email) {
            login(name, email);
            // Redirect happens in logout currently, but here we probably want to redirect back 
            // or to home. Let's redirect to home manually or let the context handle it if updated.
            // For this simpler version, we'll manually redirect after login call.
            window.location.href = '/';
        }
    };

    return (
        <div style={{ backgroundColor: '#fff', minHeight: '100vh', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Link href="/" style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '20px', textDecoration: 'none', color: '#000' }}>
                Amazon Clone
            </Link>

            <div style={{ width: '100%', maxWidth: '350px', border: '1px solid #ddd', borderRadius: '4px', padding: '25px' }}>
                <h1 style={{ fontSize: '28px', fontWeight: '400', marginBottom: '20px' }}>Sign in</h1>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', marginBottom: '5px' }}>Your name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            style={{ width: '100%', padding: '8px', borderRadius: '3px', border: '1px solid #a6a6a6', boxShadow: '0 1px 0 rgba(255,255,255,.5), 0 1px 0 rgba(0,0,0,.07) inset' }}
                        />
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', marginBottom: '5px' }}>Mobile phone number or email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{ width: '100%', padding: '8px', borderRadius: '3px', border: '1px solid #a6a6a6', boxShadow: '0 1px 0 rgba(255,255,255,.5), 0 1px 0 rgba(0,0,0,.07) inset' }}
                        />
                    </div>

                    <button
                        type="submit"
                        style={{ width: '100%', backgroundColor: '#f0c14b', border: '1px solid #a88734', borderRadius: '3px', padding: '8px', cursor: 'pointer', boxShadow: '0 1px 0 rgba(255,255,255,.4) inset' }}
                    >
                        Sign in
                    </button>
                </form>

                <div style={{ fontSize: '12px', marginTop: '20px', lineHeight: '1.5' }}>
                    By continuing, you agree to Amazon Clone's <span style={{ color: '#0066c0' }}>Conditions of Use</span> and <span style={{ color: '#0066c0' }}>Privacy Notice</span>.
                </div>
            </div>

            <div style={{ marginTop: '20px', width: '100%', maxWidth: '350px', textAlign: 'center' }}>
                <div style={{ color: '#767676', fontSize: '12px', marginBottom: '10px' }}>New to Amazon?</div>
                <button style={{ width: '100%', backgroundColor: '#e7e9ec', border: '1px solid #adb1b8', borderRadius: '3px', padding: '8px', fontSize: '13px', boxShadow: '0 1px 0 rgba(255,255,255,.4) inset' }}>
                    Create your Amazon account
                </button>
            </div>
        </div>
    );
}
