import { forwardRef } from 'react';

const Card = forwardRef(({
  children,
  className = '',
  onClick,
  hoverable = false,
}, ref) => {
  return (
    <div
      ref={ref}
      onClick={onClick}
      className={`
        bg-white
        rounded-xl
        border
        border-gray-200
        shadow-sm
        p-6
        ${hoverable ? 'hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

export default Card;
