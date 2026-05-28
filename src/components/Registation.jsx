
import { Link } from "react-router-dom";
import "./Auth.css";

export default function Register() {
  return (
    <div className="authContainer">

      <div className="authCard">

        <Link to="/" className="backBtn">
          ← Back
        </Link>

        <h1>Register</h1>

        <input type="text" placeholder="Enter Name" />

        <input type="email" placeholder="Enter Email" />

        <input type="password" placeholder="Enter Password" />

        <button>Create Account</button>

        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

      </div>

    </div>
  );
}

