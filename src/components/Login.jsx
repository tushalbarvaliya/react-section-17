import { useState } from "react";

export default function Login() {
  const [enteredEmail, setEnteredEmail]=useState('')
  const [enteredPassword,setEnterPassword]=useState('') 
  function handleSubmit(event){
    event.preventDefault();
    console.log(enteredEmail,enteredPassword);
    setEnterPassword('')
    setEnteredEmail('')
  }
  function handelReset(){
    setEnterPassword('')
    setEnteredEmail('')
  }

  function handelEmailChange(event){
    setEnteredEmail(event.target.value)
  }

  function handelPasswordChange(event){
    setEnterPassword(event.target.value)
  }
  return (
    <form onSubmit={(event)=>handleSubmit(event)} onReset={handelReset}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" onChange={handelEmailChange} value={enteredEmail}/>
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" onChange={handelPasswordChange} value={enteredPassword}/>
        </div>
      </div>

      <p className="form-actions">
        <button className="button button-flat" type="reset" >Reset</button>
        <button className="button" type="submit">Login</button>
      </p>
    </form>
  );
}
