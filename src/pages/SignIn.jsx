import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FiEye, FiEyeOff } from "react-icons/fi";

const schema = yup.object({
  username: yup.string().required("Username is required"),
  password: yup.string().required("Password is required"),
});

export default function SignIn() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Login Data:", data);
    // Simulate successful login
    navigate("/dashboard"); // 🔁 Redirect to dashboard
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center p-3 bg-light">
      <div className="row w-100 border rounded-3 overflow-hidden shadow-lg bg-white" style={{ maxWidth: "1100px" }}>
        {/* Left Side */}
        <div
          className="col-md-6 d-none d-md-block position-relative text-white"
          style={{
            backgroundColor: "#606F83",
            clipPath: "polygon(60% 100%, 0% 100%, 0% 0%, 80% 0%)",
          }}
        >
          <div className="position-relative h-100 d-flex flex-column justify-content-center align-items-start p-5">
            <h1 className="display-5 fw-bold">Welcome Back!</h1>
            <p className="lead">Please sign in with your personal login info.</p>
          </div>
        </div>

        {/* Right Side */}
        <div className="col-md-6 p-5">
          <h2 className="fw-bold mb-3">Sign In</h2>
          <p className="text-muted mb-4">Enter your credentials to continue</p>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Username Field */}
            <div className="mb-3">
              <input
                type="text"
                placeholder="Enter your username"
                className={`form-control ${errors.username ? "is-invalid" : ""}`}
                {...register("username")}
              />
              {errors.username && <div className="invalid-feedback">{errors.username.message}</div>}
            </div>

            {/* Password Field */}
            <div className="mb-3 position-relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                {...register("password")}
              />
              <span
                className="position-absolute top-50 end-0 translate-middle-y me-3"
                role="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </span>
              {errors.password && <div className="invalid-feedback d-block">{errors.password.message}</div>}
            </div>

            {/* Forgot Password */}
            <div className="mb-3 text-end">
              <Link to="/forgot-password" className="text-decoration-none" style={{ color: "#606F83" }}>
                Forgot Password?
              </Link>
            </div>

            {/* Submit Button */}
            <button type="submit" className="btn w-100" style={{ backgroundColor: "#606F83", color: "white" }}>
              Sign In
            </button>

            {/* Sign up Link */}
            <p className="text-center mt-3">
              Don’t have an account?{" "}
              <Link to="/signup" className="text-decoration-none" style={{ color: "#606F83" }}>
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
  