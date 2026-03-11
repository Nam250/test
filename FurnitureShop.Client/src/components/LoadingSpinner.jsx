import React from 'react';

const LoadingSpinner = ({ size = 'medium', text = 'Đang tải...' }) => {
  const sizeStyles = {
    small: { width: '20px', height: '20px' },
    medium: { width: '40px', height: '40px' },
    large: { width: '60px', height: '60px' }
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      gap: '1rem'
    }}>
      <div 
        className="spinner"
        style={{
          border: '3px solid #f3f3f3',
          borderTop: '3px solid #c8102e',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          ...sizeStyles[size]
        }}
      />
      {text && (
        <span style={{ color: '#666', fontSize: '0.9rem' }}>
          {text}
        </span>
      )}
    </div>
  );
};

export default LoadingSpinner;
