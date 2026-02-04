import { useState } from "react";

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
  }

  function handelError(identifire) {
    setIsEdit((prev) => {
      return {
        ...prev,
        [identifire]: true,
      };
    });
  }

  const InvalidEmail = isEdit.email && !enteredValue.email.includes("@");
  const InvalidPassword =
    isEdit.password && !(enteredValue.password.length > 8);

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
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            onBlur={() => {
              handelError("email");
            }}
            onChange={(event) => {
              handelInputChange("email", event.target.value);
            }}
            value={enteredValue.email}
          />
          <div className="control-error">
            {InvalidEmail && <p>Please Enter a Valid Email.</p>}
          </div>
        </div>
        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            onBlur={() => {
              handelError("password");
            }}
            onChange={(event) => {
              handelInputChange("password", event.target.value);
            }}
            value={enteredValue.password}
          />
        <div className="control-error">
          {InvalidPassword && <p>Password length should be greater then 8 .</p>}
        </div>
        </div>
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
