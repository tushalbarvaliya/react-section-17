import { useState } from "react";
import Input from "./Input";
import {
  isEmail,
  hasMinLength,
  isEqualsToOtherValue,
  isNotEmpty,
} from "../util/validation";
export default function Login() {
  const [enteredValue, setEnteredValue] = useState({
    email: "",
    password: "",
  });
  const [isEdit, setIsEdit] = useState({
    email: false,
    password: false,
  });
  function handleSubmit(event) {
    event.preventDefault();
    console.log(enteredValue);
    setEnteredValue({
      email: "",
      password: "",
    });
    setIsEdit((prev) => ({
      ...prev,
      email: false,
      password: false,
    }));
  }

  function handelError(identifire) {
    setIsEdit((prev) => {
      return {
        ...prev,
        [identifire]: true,
      };
    });
  }

  const InvalidEmail = isEdit.email && !isEmail(enteredValue.email);
  const InvalidPassword = isEdit.password && !hasMinLength(enteredValue.password,8);
  function handelReset() {
    setEnteredValue({
      email: "",
      password: "",
    });
  }

  function handelInputChange(identifier, value) {
    setEnteredValue((prev) => {
      return {
        ...prev,
        [identifier]: value,
      };
    });
    setIsEdit((prev) => {
      return {
        ...prev,
        [identifier]: true,
      };
    });
  }
  return (
    <form onSubmit={(event) => handleSubmit(event)} onReset={handelReset}>
      <h2>Login</h2>

      <div className="control-row">
        <Input
          lable={"Email"}
          id={"email"}
          name={"email"}
          type={"email"}
          error={InvalidEmail && <p>Please Enter a Valid Email.</p>}
          onBlur={() => {
            handelError("email");
          }}
          onChange={(event) => {
            handelInputChange("email", event.target.value);
          }}
          value={enteredValue.email}
        />
        <Input
          lable={"Password"}
          id={"password"}
          name={"password"}
          type={"password"}
          onBlur={() => {
            handelError("password");
          }}
          onChange={(event) => {
            handelInputChange("password", event.target.value);
          }}
          value={enteredValue.password}
          error={
            InvalidPassword && <p>Password length should be greater then 8 .</p>
          }
        />
      </div>

      <p className="form-actions">
        <button className="button button-flat" type="reset">
          Reset
        </button>
        <button className="button" type="submit">
          Login
        </button>
      </p>
    </form>
  );
}
