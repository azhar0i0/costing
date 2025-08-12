import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FiEye, FiEyeOff } from "react-icons/fi";

const schema = yup.object({
  fullName: yup.string().required("Full name is required"),
  username: yup.string().required("Username is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  companyName: yup.string().required("Company name is required"),
  password: yup.string().min(8).required("Password is required"),
  confirmPassword: yup.string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm your password"),
  terms: yup.boolean().oneOf([true], "Accept terms and conditions"),
}).required();

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = (data) => {
    console.log(data);
    navigate("/verify");
  };

  return (
    <div className="container min-vh-100 d-flex align-items-center justify-content-center">
      <div className="row shadow-lg rounded-3 overflow-hidden">
        {/* Left Side Panel */}
        <div className="col-md-6 d-none d-md-flex text-white align-items-center p-5" style={{backgroundColor:"#6c757d",
              clipPath: "polygon(60% 100%, 0% 100%, 0% 0%, 80% 0%)"
        }}>
          <div>
            <h1 className="display-5 fw-bold">Sign Up</h1>
            <p className="fw-bold">Please sign up with your personal information.</p>
          </div>
        </div>

        {/* Form Side */}
        <div className="col-md-6 bg-white p-4 p-md-5">
          <h2 className="mb-3 fw-bold">Sign Up</h2>
          <p className="text-muted mb-4 fw-bold">Create your account below.</p>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <input type="text" placeholder="Full Name" {...register("fullName")} />
                {errors.fullName && <small className="text-danger">{errors.fullName.message}</small>}
              </div>

              <div className="col-md-6 mb-3">
                <input type="text" placeholder="Username" {...register("username")} />
                {errors.username && <small className="text-danger">{errors.username.message}</small>}
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <input type="email" placeholder="Email" {...register("email")} />
                {errors.email && <small className="text-danger">{errors.email.message}</small>}
              </div>

              <div className="col-md-6 mb-3">
                <input type="text" placeholder="Company Name" {...register("companyName")} />
                {errors.companyName && <small className="text-danger">{errors.companyName.message}</small>}
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3 position-relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Set a Password"
                  {...register("password")}
                />
                <button
                  type="button"
                  className="btn btn-sm position-absolute top-50 end-0 translate-middle-y me-3"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
                {errors.password && <small className="text-danger">{errors.password.message}</small>}
              </div>

              <div className="col-md-6 mb-3 position-relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Your password"
                  {...register("confirmPassword")}
                />
                <button
                  type="button"
                  className="btn btn-sm position-absolute top-50 end-0 translate-middle-y me-3"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </button>
                {errors.confirmPassword && <small className="text-danger">{errors.confirmPassword.message}</small>}
              </div>
            </div>

            <div className="form-check mb-3">
              <input type="checkbox" className="form-check-input" id="terms" {...register("terms")} />
              <label className="form-check-label" htmlFor="terms">
                I agree to the terms and conditions
              </label>
              {errors.terms && <br />}
              {errors.terms && <small className="text-danger">{errors.terms.message}</small>}
            </div>

            <button type="submit" className="btn w-100 mb-3" style={{backgroundColor:"#6c757d", color:"white"}}>Sign Up</button>

            <p className="text-center color-white">
              Already have an account? <Link to="/SignIn" style={{color:"#6c757d"}}>Sign in</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
