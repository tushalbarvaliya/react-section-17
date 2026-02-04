import { useRef, useState } from "react";

export default function Login() {
  const [isInvalid, setIsInvalid] = useState({
    email: false,
    password: false,
  });
  const emailRef = useRef();
  const passwordRef = useRef();
  function handelSubmit(event) {
    event.preventDefault();
    console.log(emailRef.current.value, passwordRef.current.value);
    const emailInvalid = !emailRef.current.value.includes("@");
    const paaswordInvalid = !(passwordRef.current.value.length >= 8);
    if (emailInvalid) {
      setIsInvalid((prev) => ({
        ...prev,
        email: true,
      }));
    }
    if (paaswordInvalid) {
      setIsInvalid((prev) => ({
        ...prev,
        password: true,
      }));
    }
    if(!paaswordInvalid && !emailInvalid){
      emailRef.current.value = "";
      passwordRef.current.value = "";
      setIsInvalid(prev=>({
        ...prev,
        email:false,
        password:false
      }))
    }
  }
  function handelRest() {
    emailRef.current.value = "";
    passwordRef.current.value = "";
  }
  return (
    <form onSubmit={(event)=>{handelSubmit(event)}} onReset={handelRest}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" ref={emailRef} />
          <div className="control-error">
            {isInvalid.email && <p>Please Enter a Valid Email.</p>}
          </div>
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            ref={passwordRef}
          />
        </div>
        <div className="control-error">
          {isInvalid.password && <p>Password length should be greater then 8 .</p>}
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
