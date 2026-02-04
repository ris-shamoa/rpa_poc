import React from 'react';

const Hero = () => {
    return (
        <section className="container" style={{
            minHeight: '80vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center'
        }}>
            <div style={{
                marginBottom: '2rem',
                background: 'linear-gradient(to right, var(--accent-primary), #a855f7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 'bold'
            }}>
                BOILERPLATE V1.0
            </div>

            <h2 style={{
                fontSize: '4rem',
                lineHeight: '1.1',
                marginBottom: '1.5rem',
                maxWidth: '800px'
            }}>
                Build the future with <br />
                <span style={{ color: 'var(--text-secondary)' }}>Speed & Excellence</span>
            </h2>

            <p style={{
                fontSize: '1.25rem',
                color: 'var(--text-secondary)',
                maxWidth: '600px',
                marginBottom: '3rem'
            }}>
                A premium, thoroughly crafted React boilerplate used to kickstart your next billion-dollar idea.
            </p>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn btn-primary">Start Building</button>
                <button className="btn btn-outline">Documentation</button>
            </div>
        </section>
    );
};

export default Hero;
