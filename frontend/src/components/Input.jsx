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
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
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
          transition-colors
          duration-200
          focus:outline-none
          focus:ring-2
          focus:ring-primary-500
          focus:border-transparent
          disabled:bg-gray-100
          disabled:text-gray-500
          disabled:cursor-not-allowed
          ${error ? 'border-red-500 focus:ring-red-500' : ''}
          ${className}
        `}
      />
      {error && (
        <p className="mt-1.5 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};

export default Input;