'use client';

import { useEffect, useState } from 'react';
import CookingIcon from './CookingIcon';

export default function Preloader({ onComplete }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Show preloader for at least 1.5s, then fade out for 500ms
    const timer = setTimeout(() => {
      setFading(true);
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 500); // match transition duration
    }, 1500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 99999,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#090a0f', // Match darkest background tone
      opacity: fading ? 0 : 1,
      visibility: fading ? 'hidden' : 'visible',
      transition: 'opacity 0.5s ease-out, visibility 0.5s ease-out',
    }}>
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(255, 46, 77, 0.15) 0%, transparent 70%)',
        transform: 'translate(-50%, -50%)',
        zIndex: 0
      }}></div>

      <div style={{ zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <CookingIcon size={120} color="#ff2e4d" />
        
        <h2 style={{ 
          color: 'var(--text-primary)', 
          marginTop: '1rem',
          fontSize: '1.5rem',
          fontWeight: '700',
          textShadow: '0 0 15px rgba(255, 46, 77, 0.6)',
          letterSpacing: '4px',
          animation: 'pulse 1.5s infinite alternate'
        }}>
          KRAFTD
        </h2>
        
        <p style={{
          color: 'var(--primary)',
          fontSize: '0.85rem',
          letterSpacing: '2px',
          marginTop: '0.5rem',
          opacity: 0.8
        }}>
          INVENTORY SYSTEM
        </p>

        <div style={{
          marginTop: '2.5rem',
          width: '200px',
          height: '4px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '4px',
          overflow: 'hidden',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            width: '50%',
            background: 'var(--primary)',
            boxShadow: '0 0 15px var(--primary)',
            animation: 'loadingBar 1.2s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate'
          }}></div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0% { opacity: 0.6; text-shadow: 0 0 10px rgba(255, 46, 77, 0.3); }
          100% { opacity: 1; text-shadow: 0 0 25px rgba(255, 46, 77, 0.8); }
        }
        @keyframes loadingBar {
          0% { left: -50%; }
          100% { left: 100%; }
        }
      `}} />
    </div>
  );
}
