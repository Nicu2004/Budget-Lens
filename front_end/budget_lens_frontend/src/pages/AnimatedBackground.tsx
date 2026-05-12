// src/components/AnimatedBackground.tsx
import React from 'react'

const AnimatedBackground: React.FC = () => {
  return (
    <>
      <div style={styles.bg}>
        <div style={{ ...styles.shape, ...styles.shape1 }} />
        <div style={{ ...styles.shape, ...styles.shape2 }} />
        <div style={{ ...styles.shape, ...styles.shape3 }} />
        <div style={{ ...styles.shape, ...styles.shape4 }} />
      </div>

      <style>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(10deg); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(20px) rotate(-8deg); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float4 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(25px) rotate(-12deg); }
        }
      `}</style>
    </>
  )
}

const styles: Record<string, React.CSSProperties> = {
  bg: {
    position: 'fixed',
    inset: 0,
    background: 'linear-gradient(135deg, var(--login-grad-1) 0%, var(--login-grad-2) 50%, var(--login-grad-3) 100%)',
    zIndex: -1, /* CRITICAL: -1 puts it behind everything else */
    overflow: 'hidden',
  },
  shape: { position: 'absolute', borderRadius: '40%', background: 'var(--shape-bg)' },
  shape1: { width: 400, height: 400, top: '-100px', left: '-100px', animation: 'float1 8s ease-in-out infinite' },
  shape2: { width: 300, height: 300, top: '10%', right: '-80px', borderRadius: '30%', animation: 'float2 10s ease-in-out infinite' },
  shape3: { width: 250, height: 250, bottom: '5%', left: '10%', borderRadius: '50%', animation: 'float3 9s ease-in-out infinite' },
  shape4: { width: 200, height: 200, bottom: '-60px', right: '15%', borderRadius: '35%', animation: 'float4 7s ease-in-out infinite' },
}

export default AnimatedBackground