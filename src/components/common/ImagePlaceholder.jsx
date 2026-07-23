import React from 'react';

const ImagePlaceholder = ({ title, size = '400x300' }) => {
  const [width, height] = size.split('x');
  const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  
  return (
    <div 
      style={{
        width: '100%',
        height: '100%',
        minHeight: '200px',
        background: `linear-gradient(135deg, ${randomColor}, ${randomColor}dd)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '3rem',
        flexDirection: 'column',
        gap: '0.5rem'
      }}
    >
      <span>🍽️</span>
      <span style={{ fontSize: '1rem', opacity: 0.8 }}>
        {title || 'Recipe'}
      </span>
    </div>
  );
};

export default ImagePlaceholder;