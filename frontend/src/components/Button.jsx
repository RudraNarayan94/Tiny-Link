const Button = ({
  children,
  onClick,
  disabled,
  className = "",
  type = "button",
  variant = "primary",
  size = "md",
}) => {
  const baseStyles = `
    inline-flex
    items-center
    justify-center
    font-medium
    font-sans
    transition-all
    duration-200
    rounded-lg
    focus:outline-none
    focus:ring-2
    focus:ring-offset-2
    disabled:opacity-50
    disabled:cursor-not-allowed
    cursor-pointer
    active:scale-95
    hover:shadow-sm
  `;

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm gap-1.5',
    md: 'px-4 py-2 text-base gap-2',
    lg: 'px-6 py-3 text-lg gap-2.5',
  };

  const variantStyles = {
    primary: `
      bg-primary-600
      text-white
      hover:bg-primary-700
      focus:ring-primary-500
      active:bg-primary-800
      shadow-sm
      hover:shadow-md
    `,
    secondary: `
      bg-gray-200
      text-gray-900
      hover:bg-gray-300
      focus:ring-gray-400
      active:bg-gray-400
    `,
    outline: `
      border-2
      border-primary-600
      text-primary-600
      hover:bg-primary-50
      focus:ring-primary-500
      active:bg-primary-100
    `,
    ghost: `
      text-gray-700
      hover:bg-gray-100
      focus:ring-gray-300
      active:bg-gray-200
    `,
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseStyles}
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;