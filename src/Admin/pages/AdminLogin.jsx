import React, { useState } from "react";
import useAdmin from "../hooks/useAdmin";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const {login} = useAdmin();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setError("");
      setLoading(true);

      await login(email, password);

      navigate("/admin/dashboard");
    } catch (error) {
      setError(error.message);
      
    }finally{
      setLoading(false)
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="border-s-black border-4"
        />
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
           className="border-s-black border-4"
        />

        <button type="Submit" disabled={loading}>
          {loading ? "....signing in....." : "sign in"}
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;
