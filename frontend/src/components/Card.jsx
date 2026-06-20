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
        transition-all
        duration-200
        ${hoverable 
          ? 'hover:shadow-md hover:border-primary-200 hover:-translate-y-1 cursor-pointer active:shadow-sm active:translate-y-0' 
          : 'hover:shadow-md'
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

export default Card;
