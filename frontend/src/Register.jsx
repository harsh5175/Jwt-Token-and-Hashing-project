import { useState } from "react";
import axios from "axios";
import "./App.css";

function Register({ onSwitchToLogin }) {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const registerUser = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/register",
        user
      );

      console.log("JWT Token");
      console.log(res.data.token);

      localStorage.setItem("token", res.data.token);

      alert(res.data.message || "Registration Successful");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="container">
      <form className="box" onSubmit={registerUser}>
        <h2>Register</h2>

        <input
          type="text"
          placeholder="Name"
          value={user.name}
          onChange={(e) =>
            setUser({ ...user, name: e.target.value })
          }
        />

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

        <button type="submit">Register</button>

        {onSwitchToLogin && (
          <p className="switch-text">
            Already have an account?{" "}
            <span onClick={onSwitchToLogin}>Login</span>
          </p>
        )}
      </form>
    </div>
  );
}

export default Register;