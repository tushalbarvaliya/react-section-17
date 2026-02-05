import Input from "./Input";
import { isEmail, hasMinLength } from "../util/validation";
import { useInput } from "../hooks/useInput";

export default function Login() {
  const {
    InputChange: emailChange,
    OnBlur: emailBlur,
    value: emailValue,
    error: emailError,
    setValue : setEmail
  } = useInput({
    defaultValue: "",
    validationFunction: (value) => isEmail(value),
  });
  const {
    InputChange: passwordChange,
    OnBlur: passwordBlur,
    value: passwordValue,
    error: passwordError,
    setValue : setPassword
  } = useInput({
    default: "",
    validationFunction: (value) => hasMinLength(value, 8),
  });
  function handleSubmit(event) {
    event.preventDefault();
    if(!emailError && !passwordError){
      console.log(emailValue,passwordValue);
    }
    // setEmail('')
    // setPassword('')
  }

  function handelReset() {}
  return (
    <form onSubmit={(event) => handleSubmit(event)} onReset={handelReset}>
      <h2>Login</h2>

      <div className="control-row">
        <Input
          lable={"Email"}
          id={"email"}
          name={"email"}
          type={"email"}
          error={emailError && <p>Please Enter a Valid Email.</p>}
          onBlur={emailBlur}
          onChange={emailChange}
          value={emailValue}
        />
        <Input
          lable={"Password"}
          id={"password"}
          name={"password"}
          type={"password"}
          onBlur={passwordBlur}
          onChange={passwordChange}
          value={passwordValue}
          error={
            passwordError && <p>Password length should be greater then 8 .</p>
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
