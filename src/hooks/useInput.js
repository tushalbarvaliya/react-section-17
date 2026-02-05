import React, { useState } from "react";

export const useInput = ({ defaultValue='',validationFunction}) => {
  const [enteredValue, setEnteredValue] = useState(defaultValue);
  const [isEdit, setIsEdit] = useState(false);

  const error = isEdit && !validationFunction(enteredValue)
  function handelInputChange(event) {
    setEnteredValue(event.target.value);
    setIsEdit(true);
  }
  function handelBlur() {
    setIsEdit(true);
  }
  return {
    value:enteredValue,
    InputChange : handelInputChange,
    OnBlur : handelBlur,
    error : error,
    setValue : setEnteredValue
  }
};
