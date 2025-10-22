import React, { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../AouthContex/AouthContex";
import { updateProfile } from "firebase/auth";

const Services = () => {
  const { singUpUser } = useContext(AuthContext);

  const handalRegister = (event) => {
    event.preventDefault();
    const name = event.target.name.value;
    const email = event.target.email.value;
    const password = event.target.password.value;
    const image = event.target.image.value;

    singUpUser(email, password)
      .then((result) => {
        const profile = {
          displayName: name,
          photoURL: image,
        };
        updateProfile(result.user, profile);
      })
      .then(() => {
        // console.log("User created and profile updated!");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto mt-50">
      <h1 className="text-xl mx-auto font-bold">Register now!</h1>
      <div className="card-body">
        <form onSubmit={handalRegister}>
          <fieldset className="fieldset">
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              className="input input-bordered"
              placeholder="Enter your name"
              required
            />

            <label className="label">Image URL</label>
            <input
              type="text"
              name="image"
              className="input input-bordered"
              placeholder="Enter image URL"
            />

            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input input-bordered"
              placeholder="Enter your email"
              required
            />

            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input input-bordered"
              placeholder="Enter password"
              required
            />

            <div>
              <Link to="/forgot-password" className="link link-hover">
                Forgot password?
              </Link>
            </div>

            <button className="btn btn-neutral mt-4 w-full">Register</button>
          </fieldset>
        </form>
        <div>
          <p>
            Already have an account? <Link to="/login">Login page</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Services;
