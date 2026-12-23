import { useState } from "react";
import axios from "axios";
import "./App.css";

function Login({ onSwitchToRegister }) {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/login",
        user
      );

      console.log("JWT Token");
      console.log(res.data.token);

      localStorage.setItem("token", res.data.token);

      alert(res.data.message || "Login Successful");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="container">
      <form className="box" onSubmit={loginUser}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={user.email}
          onChange={(e) =>
            setUser({ ...user, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={user.password}
          onChange={(e) =>
            setUser({ ...user, password: e.target.value })
          }
        />

        <button type="submit">Login</button>

        {onSwitchToRegister && (
          <p className="switch-text">
            Don&apos;t have an account?{" "}
            <span onClick={onSwitchToRegister}>Register</span>
          </p>
        )}
      </form>
    </div>
  );
}

export default Login;
