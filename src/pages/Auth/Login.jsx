import React, { useContext, useState } from "react";
// import { useNavigate } from "react-router-dom";
import Input from "../../components/Input";
import { validateEmail, validatePassword } from "../../utils/helper";
import { UserContext } from "../../context/UserContext";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { useNavigate } from "react-router-dom";


const Login = ({ setCurrentPage, setOpenAuthModal }) => {
  const navigate = useNavigate()
  const { updateUser } = useContext(UserContext)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  // const navigate = useNavigate();
  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Add your login logic here
    if (!validateEmail(email)) {
      setError("Please enter valid email");
      return;
    }
    if (!validatePassword(password)) {
      setError("Min 8 character password");
      return;
    }
    // API call
    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, { email, password });
      const data = response.data;
      const token = data?.token;
      if (token) {
        localStorage.setItem("token", token);
        updateUser(data);
        console.log("login token:", token);
        navigate("/dashboard");
      } else {
        setError("Invalid server response");
      }

    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message)
      }
      else {
        setError("something went wrong.please try again.")
      }

    }
  };

  return (
    <div className="">
      {" "}
      <h3 className="items-center text-2xl text-blue-700  text-center font-bold"> Welcome Back</h3>
      <p className=" items-center text-2xl text-white text-center font-bold"> Please enter your details to log in</p>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit} method="post">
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
        {/* {email && <p className="text-red-500 text-sm">{error}</p>} */}
        <div className="flex flex-col gap-2">
          <label className="font-medium" htmlFor="password">
            Password
          </label>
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
        >
          Login
        </button>
      </form>
      <p className="text-sm text-center">
        {" "}
        Don't have an account?{" "}
        <button
          className="text-blue-500 cursor-pointer"
          onClick={() => { setCurrentPage("signup"); setOpenAuthModal(true) }}
        >
          Sign Up
        </button>
      </p>
    </div>
  );
};

export default Login;
