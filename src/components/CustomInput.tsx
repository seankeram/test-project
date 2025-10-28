import React from "react";

interface InputProps {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "password" | "number";
  value: string;
  icon?: React.ReactNode;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  textarea?: boolean;
  rows?: number;
  className?: string;
}

const CustomInput: React.FC<InputProps> = ({
  id,
  name,
  label,
  type = "text",
  value,
  icon,
  onChange,
  placeholder,
  error,

  textarea = false,
  rows = 5,
  className = "",
}) => {
  const baseInputClasses = `w-full px-4 py-3 rounded-lg border-gray-200 border-2 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-[#FCFCFC] ${
    error
      ? "border-red-500 focus:border-red-500"
      : "border-gray-300 focus:border-blue-500"
  }`;

  const inputClasses = textarea
    ? `${baseInputClasses} resize-none ${className} `
    : `${baseInputClasses} ${className} !rounded-2xl placeholder:text-sm text-right pr-12`;

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-gray-700 mb-4 "
      >
        {label}
      </label>

      {textarea ? (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          rows={rows}
          className={inputClasses}
          placeholder={placeholder}
        />
      ) : (
        <div className="relative">
          <input
            type={type}
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            className={inputClasses}
            placeholder={placeholder}
          />
          {icon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              {icon}
            </div>
          )}
        </div>
      )}

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default CustomInput;
