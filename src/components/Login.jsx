import { useState } from "react";

export default function Login() {
  const [enteredValue, setEnteredValue] = useState({
    email: "",
    password: "",
  });
  function handleSubmit(event) {
    event.preventDefault();
    console.log(enteredValue);
    setEnteredValue({
      email: "",
      password: "",
    });
  }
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
            onChange={(event) => {
              handelInputChange("email", event.target.value);
            }}
            value={enteredValue.email}
          />
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            onChange={(event) => {
              handelInputChange("password", event.target.value);
            }}
            value={enteredValue.password}
          />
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
