import { Link } from "react-router-dom";

function Register() {
  return (
    <div>
      <h1>Register Page</h1>

      <p>
        Already have an account? <Link to="/">Login</Link>
      </p>
    </div>
  );
}

export default Register;