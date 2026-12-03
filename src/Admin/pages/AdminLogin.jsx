import React, { useState } from 'react'

function AdminLogin() {

    const [email,setEmail] = useState();
    const [passwrod,setPassword] = useState();
    const [showPassword,setShowPassword] = useState(false)
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState("");

    const handleSubmit = (e)=>{
e.preventDefault();

setError("");
setLoading(true);
    }

  return (
    <div>
      <form onClick={handleSubmit}>

        <input type="text" value={email}
        onChange={()=> setEmail(e.target.value)}
        required
        />
        <input type={showPassword ? "text" : "password"} value={passwrod}
        onChange={()=> setPassword(e.target.value)}
        required
        />

        <button type='Submit' disabled={loading}>{loading ? "....signing in.....":"sign in"}</button>
      </form>
    </div>
  )
}

export default AdminLogin
