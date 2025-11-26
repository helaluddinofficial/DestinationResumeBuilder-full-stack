import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/Input";
import { validateEmail } from "../../utils/helper";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from "../../context/UserContext";

const SignUp = ({ setCurrentPage, setOpenAuthModal }) => {
  const navigate = useNavigate();
  const { updateUser } = useContext(UserContext);

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateEmail(email)) {
      setError("Please enter a valid email");
      return;
    }
    if (!firstName || !lastName) {
      setError("Please enter your full name");
      return;
    }
    if (!password || password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    try {
      const body = {
        name: `${firstName} ${lastName}`,
        email,
        password,
      };
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, body);
      const data = response.data;
      const token = data?.token;
      if (token) {
        updateUser(data);
        setOpenAuthModal && setOpenAuthModal(false);
        navigate("/resume-templates");
      } else {
        setError("Registration succeeded but no token returned");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to register. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="">
      <h3 className="items-center text-2xl text-blue-700  text-center font-bold"> Create Account</h3>
      <p className="items-center text-2xl text-white text-center font-bold"> Please enter your Information</p>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2">
          <label className="font-medium">First name</label>
          <Input
            placeHolder="Enter your first name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            type="text"
            label="First Name"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-medium">Last name</label>
          <Input
            placeHolder="Enter your last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            type="text"
            label="Last Name"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-medium" htmlFor="email">Email</label>
          <Input
            placeHolder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            label="Email"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-medium" htmlFor="password">Password</label>
          <Input
            placeHolder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            label="Password"
          />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          type="submit"
          disabled={loading}
        >
          {loading ? "Creating..." : "Sign Up"}
        </button>
        <p className="text-sm text-center">
          Already have an account?{' '}
          <button
            className="text-blue-500 cursor-pointer"
            type="button"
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
