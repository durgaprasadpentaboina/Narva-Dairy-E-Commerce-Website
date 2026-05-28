
import { Link } from "react-router-dom";
import "./Auth.css";

export default function Login() {
  return (
    <div className="authContainer">

      <div className="authCard">

        <Link to="/" className="backBtn">
          ← Back
        </Link>

        <h1>Login</h1>

        <input type="email" placeholder="Enter Email" />

        <input type="password" placeholder="Enter Password" />

        <button>Login</button>

        <p>
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>

      </div>

    </div>
  );
}
