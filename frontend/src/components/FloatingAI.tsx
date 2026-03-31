import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Sparkles } from 'lucide-react';

const GOLD = '#C9A96E';

export default function FloatingAI() {
  const navigate = useNavigate();
  const location = useLocation();
  const [hovered, setHovered] = useState(false);

  if (location.pathname === '/assistant') return null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,600&family=DM+Sans:wght@500&display=swap');
        @keyframes travai-ping {
          0%   { transform: scale(1);   opacity: 0.5; }
          80%  { transform: scale(1.9); opacity: 0;   }
          100% { transform: scale(1.9); opacity: 0;   }
        }
        @keyframes travai-pulse {
          0%, 100% { opacity: 0.3; transform: scale(1);    }
          50%       { opacity: 0.12; transform: scale(1.12); }
        }
        .travai-fab-ping  { animation: travai-ping  2s cubic-bezier(0,0,0.2,1) infinite; }
        .travai-fab-pulse { animation: travai-pulse 3s ease-in-out infinite; }
      `}</style>

      <button
        onClick={() => navigate('/assistant')}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Open AI Assistant"
        style={{
          position: 'fixed',
          bottom: '1.75rem',
          right: '1.75rem',
          zIndex: 50,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
        }}
      >
        {/* Outer ping ring */}
        <span
          className="travai-fab-ping"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: `${GOLD}44`,
            display: 'block',
          }}
        />

        {/* Soft pulse halo */}
        <span
          className="travai-fab-pulse"
          style={{
            position: 'absolute',
            inset: '-5px',
            borderRadius: '50%',
            background: `${GOLD}22`,
            display: 'block',
          }}
        />

        {/* Main button */}
        <div
          style={{
            position: 'relative',
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${GOLD} 0%, #a07840 100%)`,
            boxShadow: hovered
              ? `0 8px 32px ${GOLD}55, 0 2px 8px rgba(0,0,0,0.3)`
              : `0 4px 20px ${GOLD}40, 0 2px 6px rgba(0,0,0,0.25)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: hovered ? 'scale(1.1)' : 'scale(1)',
            transition: 'transform 0.25s cubic-bezier(.34,1.56,.64,1), box-shadow 0.25s ease',
          }}
        >
          <Sparkles
            size={22}
            style={{
              color: '#080C18',
              opacity: 0.9,
              transform: hovered ? 'rotate(15deg) scale(1.1)' : 'rotate(0deg) scale(1)',
              transition: 'transform 0.3s ease',
            }}
          />
        </div>

        {/* Tooltip */}
        <span
          style={{
            position: 'absolute',
            bottom: 'calc(100% + 10px)',
            right: 0,
            background: '#080C18',
            border: `1px solid rgba(201,169,110,0.25)`,
            color: GOLD,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            padding: '6px 14px',
            borderRadius: '999px',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 16px rgba(0,0,0,0.35)',
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(4px)',
            transition: 'opacity 0.2s ease, transform 0.2s ease',
            pointerEvents: 'none',
          }}
        >
          AI Travel Planner
        </span>
      </button>
    </>
  );
}