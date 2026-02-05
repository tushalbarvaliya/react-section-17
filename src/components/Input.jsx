import React from "react";

const Input = ({lable,name,id,error,...props}) => {
  return (
    <div className="control no-margin">
      <label htmlFor={id}>{lable}</label>
      <input
        id={id}
        type="email"
        name={name}
        {...props}
      />
      <div className="control-error">
        {error}
      </div>
    </div>
  );
};

export default Input;
