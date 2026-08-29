// src/video-tutorial-home.jsx
// ONLY REGISTERED USERS CAN LOGIN

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaUser, FaPlay } from "react-icons/fa";

function VideoTutorialHome() {
  const [tab, setTab] = useState("login");

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  // REGISTER USER
  const handleRegister = () => {
    if (
      !registerData.name ||
      !registerData.email ||
      !registerData.password
    ) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem(
      "registeredUser",
      JSON.stringify(registerData)
    );

    alert("Registration successful! Please login.");
    setTab("login");
  };

  // LOGIN ONLY IF REGISTERED
  const handleLogin = () => {
    const savedUser = JSON.parse(
      localStorage.getItem("registeredUser")
    );

    if (!savedUser) {
      alert("No registered user found. Please register first.");
      return;
    }

    if (
      loginData.email === savedUser.email &&
      loginData.password === savedUser.password
    ) {
      alert("Login successful!");
      navigate("/user/dashboard");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background:
          "linear-gradient(135deg, #eef2ff 0%, #dbeafe 50%, #f5f3ff 100%)",
        padding: "40px",
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div
              className="row rounded-4 overflow-hidden"
              style={{
                backdropFilter: "blur(20px)",
                background: "rgba(255,255,255,0.75)",
                border: "1px solid rgba(255,255,255,0.4)",
                boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
              }}
            >
              {/* LEFT FORM */}
              <div className="col-md-6 p-5 text-dark">
                <div className="text-center mb-4">
                  <FaPlay size={60} color="#7c3aed" />

                  <h1 className="fw-bold mt-3">
                    {tab === "login"
                      ? "Welcome Back!"
                      : "Create Account"}
                  </h1>

                  <p className="text-secondary">
                    {tab === "login"
                      ? "Login with your registered account"
                      : "Register first to access dashboard"}
                  </p>
                </div>

                {/* REGISTER */}
                {tab === "register" && (
                  <>
                    <div className="mb-3">
                      <label className="form-label">
                        Full Name
                      </label>

                      <div className="input-group">
                        <span className="input-group-text">
                          <FaUser />
                        </span>

                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter your full name"
                          onChange={(e) =>
                            setRegisterData({
                              ...registerData,
                              name: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* EMAIL */}
                <div className="mb-3">
                  <label className="form-label">Email</label>

                  <div className="input-group">
                    <span className="input-group-text">
                      <FaEnvelope />
                    </span>

                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      onChange={(e) =>
                        tab === "login"
                          ? setLoginData({
                              ...loginData,
                              email: e.target.value,
                            })
                          : setRegisterData({
                              ...registerData,
                              email: e.target.value,
                            })
                      }
                    />
                  </div>
                </div>

                {/* PASSWORD */}
                <div className="mb-3">
                  <label className="form-label">
                    Password
                  </label>

                  <div className="input-group">
                    <span className="input-group-text">
                      <FaLock />
                    </span>

                    <input
                      type="password"
                      className="form-control"
                      placeholder="Enter password"
                      onChange={(e) =>
                        tab === "login"
                          ? setLoginData({
                              ...loginData,
                              password: e.target.value,
                            })
                          : setRegisterData({
                              ...registerData,
                              password: e.target.value,
                            })
                      }
                    />
                  </div>
                </div>

                {/* BUTTON */}
                <button
                  className="btn w-100 py-3 fw-bold mt-4"
                  style={{
                    background:
                      "linear-gradient(90deg,#8b5cf6,#7c3aed)",
                    color: "white",
                    border: "none",
                    borderRadius: "14px",
                  }}
                  onClick={
                    tab === "login"
                      ? handleLogin
                      : handleRegister
                  }
                >
                  {tab === "login" ? "Login" : "Register"}
                </button>

                {/* SWITCH */}
                <p className="text-center mt-4 text-secondary">
                  {tab === "login"
                    ? "Don't have an account?"
                    : "Already have an account?"}{" "}
                  <span
                    style={{
                      color: "#7c3aed",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                    onClick={() =>
                      setTab(
                        tab === "login"
                          ? "register"
                          : "login"
                      )
                    }
                  >
                    {tab === "login"
                      ? "Register now"
                      : "Login now"}
                  </span>
                </p>
              </div>

              {/* RIGHT PANEL */}
              <div
                className="col-md-6 d-none d-md-flex align-items-center justify-content-center"
                style={{
                  background:
                    "linear-gradient(rgba(124,58,237,0.4), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1498050108023-c5249f4df085') center/cover",
                  minHeight: "400px", minwidth:"500px",
                }}
              >
                <div className="text-center text-white px-4">
                  <h2 className="fw-bold display-5">
                    Learn. Create. Grow.
                  </h2>

                  <p className="lead mt-3">
                    Explore premium tutorials in Java, React,
                    and .NET
                  </p>
                </div>
              </div>
            </div>

            {/* TOP TOGGLE */}
            <div className="text-center mt-4">
              <button
                className={`btn me-3 px-4 py-2 ${
                  tab === "login"
                    ? "btn-dark"
                    : "btn-outline-dark"
                }`}
                onClick={() => setTab("login")}
              >
                User Login
              </button>

              <button
                className={`btn px-4 py-2 ${
                  tab === "register"
                    ? "btn-dark"
                    : "btn-outline-dark"
                }`}
                onClick={() => setTab("register")}
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoTutorialHome;
