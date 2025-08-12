import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import "./css/ForgotPassword.css";

const schema = yup.object({
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
});

export default function ForgotPassword() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log(data);
    navigate("/");
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center py-5">
      <div className="row w-100 shadow rounded-4 overflow-hidden border bg-yellow" style={{ maxWidth: "1100px" }}>
        {/* Left Panel */}
        <div className="col-md-6 d-none d-md-block position-relative forgot-left" style={{backgroundColor:"#6c757d",
              clipPath: "polygon(80% 100%, 0% 100%, 0% 0%, 100% 0%)"}}>
          <div className="position-absolute text-white p-5">
            <h1 className="display-5 fw-bold text-uppercase">Verify</h1>
            <p className="lead ">
              To keep connected with us please verify your account.
            </p>
          </div>
        </div>

        {/* Right Panel */}
        <div className="col-12 col-md-6 p-5 d-flex align-items-center">
          <form onSubmit={handleSubmit(onSubmit)} className="w-100">
            <h2 className="fw-bold mb-3">Set New Password</h2>
            <p className="text-muted small mb-4">
              Your new password must be different from previously used passwords.
            </p>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                {...register("email")}
                type="email"
                id="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                placeholder="Enter your email"
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email.message}</div>
              )}
            </div>

            <button type="submit" className="btn w-100" style={{backgroundColor:"#6c757d", color:"white"}}>
              Reset Password
            </button>

            <div className="text-center mt-3">
              <Link to="/SignIn" className="text-decoration-none" style={{color:"#6c757d"}}>
                ← Back to Sign in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
