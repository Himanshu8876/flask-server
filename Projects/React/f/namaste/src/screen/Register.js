import React, { useEffect, useState } from 'react'


function Register() {
    const [email,setEmail] = useState();
    const [password,setPassword] = useState();
    const [age,setage] = useState(14);
    
function handle(event){
    event.preventDefault();
    console.log("heloo");
}
function IncreaseAge(event){
    event.preventDefault();
    setage(age+1);
}

useEffect(()=>{
    console.log("age : ",age);
},[age])

console.log(email);
  return (
    <form>
        { age >18 ? (
        <div>
            <h1>{age}</h1>
            
            <input type='email' placeholder='enter email' value={email}
            onChange={(e)=>setEmail(e.target.value)}></input>
            <input type='password' placeholder='enter password' value={password} 
            onChange = {(e)=>setPassword(e.target.value)}></input>
            <button onClick={handle} style={{width:90, height:30}}>Submit</button>
        </div>
        ) : (
            <h1>You are not 18</h1>
        )}
        <button onClick={IncreaseAge}>Increase</button>
    </form>
  );
}

export default Register