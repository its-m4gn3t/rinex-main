import React from 'react';

function Button({ className = '', children, onClick, isprimary = false }) {
  const baseClasses = 'px-6 py-3 rounded-full text-lg transition duration-300';

  const primaryClasses = isprimary
    ? 'bg-white text-[#4B32C3] border border-[#4B32C3] hover:bg-[#F3F3F7]'
    : 'bg-[#4B32C3] text-white hover:bg-[#3D539F]';

  return (
    <button
      className={`${baseClasses} ${primaryClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
