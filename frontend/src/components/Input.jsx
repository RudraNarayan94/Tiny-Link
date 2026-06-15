const Input = ({
  value,
  onChange,
  placeholder,
}) => {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="
        w-full
        px-4
        py-3
        rounded-xl
        bg-slate-800
        border
        border-slate-700
        outline-none
        focus:border-blue-500
      "
    />
  );
};

export default Input;