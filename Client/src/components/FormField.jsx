import React from "react";
import MagicButton from "./ui/MagicButton";

const FormField = ({
  label,
  type,
  name,
  value,
  handleChange,
  isSurpriseMe,
  handleSurpriseMe,
  placeholder,
}) => {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <label htmlFor={name} className="block text-sm font-medium text-white">
          {label}
        </label>
        {isSurpriseMe && (
          <MagicButton
            handleClick={handleSurpriseMe}
            otherClasses={"py-1 px-2"}
            title={"Surprise Me"}
          />
        )}
      </div>
      <input type="text" id={name} name={name} value={value} onChange={handleChange} required className="block w-full rounded-md bg-gray-800 text-white px-4 py-2" placeholder={placeholder} />
      
      
    </div>
    
  );
};

export default FormField;
