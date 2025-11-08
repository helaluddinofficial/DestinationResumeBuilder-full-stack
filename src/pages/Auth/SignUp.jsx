import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
import Input from "../../components/Input";
import { validateEmail } from "../../utils/helper";

const SignUp = ({ setCurrentPage }) => {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [error, setError] = useState(false);
  // const navigate = useNavigate();
  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your login logic here
    if (!validateEmail(email)) {
      setError("Please enter valid email");
    }
    if (!firstName || !lastName) {
      setError("Please enter valid name");
    }
    // if all good
    if (validateEmail(email) && firstName && lastName) {
      setError(false);
      setCurrentPage("login");
    }
  };

  return (
    <div className="">
      {" "}
      <h3 className="items-center text-2xl text-blue-700  text-center font-bold"> Create Account</h3>
      <p className="items-center text-2xl text-white text-center font-bold"> Please enter your Information</p>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2">
          <label htmlFor="">
            {" "}
            First name
            <Input
              placeHolder="Enter your first name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              type="text"
              label="First Name"
            />
          </label>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="">
            {" "}
            Last name
            <Input
              placeHolder="Enter your last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              type="text"
              label="Last Name"
            />
          </label>
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-medium" htmlFor="email">
            Email
          </label>
          <Input
            placeHolder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            label="Email"
          />
        </div>

        {error && <p className="text-red-500 text-sm">Invalid credentials</p>}
        <button
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          type="submit"
        >
          Sign Up
        </button>
        <p className="text-sm text-center">
          {" "}
          Already have an account?{" "}
          <button
            className="text-blue-500 cursor-pointer"
            onClick={() => setCurrentPage("login")}
          >
            Login
          </button>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
