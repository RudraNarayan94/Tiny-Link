const Input = ({
  value,
  onChange,
  placeholder,
  type = "text",
  disabled = false,
  required = false,
  className = "",
  label,
  error,
  autoComplete,
  autoFocus,
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2 transition-colors duration-200">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        className={`
          w-full
          px-4
          py-2.5
          rounded-lg
          bg-white
          border
          border-gray-300
          text-gray-900
          placeholder-gray-500
          transition-all
          duration-200
          focus:outline-none
          focus:ring-2
          focus:ring-offset-0
          focus:ring-primary-500
          focus:border-primary-500
          hover:border-gray-400
          disabled:bg-gray-50
          disabled:text-gray-500
          disabled:cursor-not-allowed
          disabled:border-gray-200
          ${error 
            ? 'border-red-500 focus:ring-red-500 focus:border-red-500' 
            : ''
          }
          ${className}
        `}
      />
      {error && (
        <p className="mt-2 text-sm text-red-600 font-medium transition-all duration-200 animate-in fade-in">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;