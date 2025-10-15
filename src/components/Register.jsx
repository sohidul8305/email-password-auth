import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../firebase/firebase.init";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";

const Register = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [showpassword, setShowPassword] = useState(false);
  const handleRegister = (event) => {
    event.preventDefault();

    const email = event.target.email.value;
    const password = event.target.password.value;
    const terms = event.target.terms.checked;
    const name = event.target.name.value;
    const photo  = event.target.photo.value;
    console.log("register click", email, password, terms, name,photo);
    const length6Pattern = /^.{6,}$/;
    const casePattern = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    const specialCharPattern = /[!@#$%^&*]/;

    if (!length6Pattern.test(password)) {
      console.log("password didnt match");
      setError("password must be 6 charater or longer");
      return;
    } else if (!casePattern.test(password)) {
      setError(
        "password must have at last one uppercase and lowercase charecture"
      );
      return;
    } else if (!specialCharPattern.test(password)) {
      setError(
        "Password must contain at least one special character (! @ # $ % ^ & *)"
      );
      return;
    }

    // resrt error
    setError("");
    setSuccess(false);

    if (!terms) {
      setError("Please accept our terms and conditions");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log("after creation of a new user", result.user);
        setSuccess(true);
        event.target.reset();

        // update user profile
        const profile = {
          displayName: name,
          photoURL: photo
        }

        updateProfile(result.user,profile)
        .then(()  =>{})
        .catch()

        // send varifacation email
        sendEmailVerification(result.user).then(() => {
          alert("please varify your email address");
        });
      })
      .catch((error) => {
        console.log("error happend", error.message);
        setError(error.message);
      });
  };

  const handleTogglePassword = () => {
    event.preventDefault();
    setShowPassword(!showpassword);
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left"></div>

        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleRegister}>
              <fieldset className="fieldset">
                <h1 className="text-5xl font-bold">Register now!</h1>
                <label className="label">Name</label>
                <input
                  type="name"
                  name="email"
                  className="input"
                  placeholder="Inter Your Name"
                />
                <label className="label">Photo URL</label>
                <input
                  type="text"
                  name="photo"
                  className="input"
                  placeholder="Photo URL"
                />
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="Email"
                />
                <label className="label">Password</label>
                <div className="reletive">
                  <input
                    type={showpassword ? "text" : "password"}
                    name="password"
                    className="input"
                    placeholder="Password"
                  />
                  <button
                    onClick={handleTogglePassword}
                    className="btn btn-xs top-45 right-7  absolute"
                  >
                    {showpassword ? <FaEyeSlash /> : <FaEye />}

                    {/* <FaEye></FaEye> */}
                  </button>
                </div>
                <div>
                  <label className="label">
                    <input type="checkbox" class="checkbox" name="terms" />
                    Accept Out Terms and Conditions
                  </label>
                </div>
                <button className="btn btn-neutral mt-4">Register</button>
              </fieldset>
              {success && (
                <p className="text-green-500">Account Create Successfully</p>
              )}
              {error && <p className="text-red-500">{error}</p>}
            </form>
            <p>
              Already have an account? please{" "}
              <Link className="text-blue-400 underline" to="/login">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
