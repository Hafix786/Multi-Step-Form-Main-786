import React from "react";

const Input = ({
  label,
  name,
  placeholder,
  id,
  type,
  value,
  onChange,
  console,
  error,
}) => {
  return (
    <div className="flex flex-col my-4 md:my-2">
      <div className="flex justify-between md:items-center flex-col md:flex-row">
        <label htmlFor={id} className="my-1 font-ubuntu cursor-pointer">
          {label}
        </label>
        <div className="text-red-500 text-sm mb-1 md:mb-0">{error}</div>
      </div>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="px-4 py-2 md:py-2 cursor-pointer border-2 border-gray-300 rounded-lg outline-purple-200"
        required
      />
    </div>
  );
};

export default Input;
