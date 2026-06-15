const Button = ({
  children,
  onClick,
  disabled,
  className = "",
  type = "button",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        px-4 py-3
        rounded-xl
        bg-blue-600
        hover:bg-blue-700
        transition-all
        duration-200
        font-medium
        disabled:opacity-50
        disabled:cursor-not-allowed
        cursor-pointer
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;