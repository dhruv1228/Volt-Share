
import React, { useState } from "react";
import "./../App.css";
import logo from "./../assets/logo.png";
import banner from "./../assets/ev-charging.jpg";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const switchForm = (login) => {
    setIsLogin(login);
    setShowPassword(false);
  };

  const EmailIcon = () => (
    <svg
      className="h-5 w-5 shrink-0 text-gray-400"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 7 9-7" />
    </svg>
  );

  const LockIcon = () => (
    <svg
      className="h-5 w-5 shrink-0 text-gray-400"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );

  const GoogleIcon = () => (
    <svg viewBox="0 0 48 48" width="20" height="20">
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.42-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.18l7.63 5.92c4.45-4.11 7.14-10.16 7.14-17.57Z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.94-2.13 15.92-5.78l-7.63-5.92c-2.12 1.42-4.84 2.25-8.29 2.25-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
      />
      <path
        fill="#FBBC05"
        d="M10.54 28.59a14.3 14.3 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19Z"
        transform="translate(0 5)"
      />
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
        transform="translate(0 5)"
      />
    </svg>
  );

  const PasswordEye = () => (
    <button
      type="button"
      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
      onClick={() => setShowPassword(!showPassword)}
      aria-label="Show or hide password"
    >
      {showPassword ? (
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
          <path d="M9.9 5.2A11 11 0 0 1 12 5c6.5 0 10 7 10 7a16 16 0 0 1-3 3.8" />
          <path d="M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1.4 0 2.7-.3 3.8-.8" />
        </svg>
      )}
    </button>
  );

  const InputBox = ({ type, placeholder, icon, passwordToggle }) => (
    <div className="relative flex h-14 items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 transition focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100">
      {icon}
      <input
        type={type}
        placeholder={placeholder}
        required
        className="h-full w-full border-0 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
      />
      {passwordToggle && <PasswordEye />}
    </div>
  );

  const GoogleButton = () => (
    <button
      type="button"
      className="flex h-14 w-full items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white font-medium text-gray-700 transition hover:bg-gray-50"
    >
      <GoogleIcon />
      Continue with Google
    </button>
  );

  return (
    <div className="min-h-screen w-full bg-gray-100 px-4 py-5 sm:px-8 sm:py-8">
      <div className="mx-auto min-h-[calc(100vh-40px)] w-full max-w-7xl overflow-hidden rounded-2xl bg-white shadow-xl sm:min-h-[calc(100vh-64px)]">

        {/* NAVBAR */}
        <nav className="flex min-h-[90px] items-center justify-between gap-4 border-b border-gray-100 px-5 sm:px-10">
          <a href="#home" className="shrink-0">
            <img
              src={logo}
              alt="EVChargeShare Logo"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
            <a href="#home" className="transition hover:text-green-600">
              Home
            </a>
            <a href="#chargers" className="transition hover:text-green-600">
              Find Chargers
            </a>
            <a href="#publish" className="transition hover:text-green-600">
              Publish Charger
            </a>
          </div>

          <button
            type="button"
            aria-label="Profile"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:bg-gray-50"
          >
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
            </svg>
          </button>
        </nav>

        {/* MAIN CONTENT */}
        <div className="grid min-h-[calc(100vh-130px)] grid-cols-1 lg:grid-cols-2">

          {/* LEFT IMAGE */}
          <div className="relative hidden overflow-hidden lg:block">
            <img
              src={banner}
              alt="EVChargeShare Electric Vehicle Charging"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          {/* RIGHT AUTH SECTION */}
          <div className="flex items-center justify-center px-5 py-10 sm:px-12 lg:px-16">
            <div className="w-full max-w-md">

              {/* LOGIN SIGNUP TOGGLE */}
              <div className="mb-8 grid grid-cols-2 rounded-xl bg-gray-100 p-1.5">
                <button
                  type="button"
                  onClick={() => switchForm(true)}
                  className={`rounded-lg py-3 text-sm font-semibold transition ${
                    isLogin
                      ? "bg-white text-green-600 shadow-sm"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  Login
                </button>

                <button
                  type="button"
                  onClick={() => switchForm(false)}
                  className={`rounded-lg py-3 text-sm font-semibold transition ${
                    !isLogin
                      ? "bg-white text-green-600 shadow-sm"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* FORM */}
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                  {isLogin ? "Welcome Back!" : "Create Account"}
                </h2>

                <p className="mt-2 mb-8 text-sm text-gray-500">
                  {isLogin
                    ? "Login to continue your journey"
                    : "Join EVChargeShare today"}
                </p>

                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="space-y-4"
                >
                  <InputBox
                    type="email"
                    placeholder="Enter your email"
                    icon={<EmailIcon />}
                  />

                  <InputBox
                    type={
                      isLogin && showPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Enter your password"
                    icon={<LockIcon />}
                    passwordToggle={isLogin}
                  />

                  {!isLogin && (
                    <InputBox
                      type="password"
                      placeholder="Confirm your password"
                      icon={<LockIcon />}
                    />
                  )}

                  <button
                    type="submit"
                    className="mt-3 h-14 w-full rounded-xl bg-green-600 font-semibold text-white shadow-sm transition hover:bg-green-700 active:scale-[0.99]"
                  >
                    {isLogin ? "Login" : "Sign Up"}
                  </button>
                </form>

                {/* DIVIDER */}
                <div className="my-7 flex items-center gap-4">
                  <span className="h-px flex-1 bg-gray-200" />
                  <span className="text-sm text-gray-400">or</span>
                  <span className="h-px flex-1 bg-gray-200" />
                </div>

                {/* GOOGLE */}
                <GoogleButton />

                {/* BOTTOM LINK */}
                <p className="mt-8 text-center text-sm text-gray-500">
                  {isLogin
                    ? "Don't have an account?"
                    : "Already have an account?"}

                  <button
                    type="button"
                    onClick={() => switchForm(!isLogin)}
                    className="ml-2 font-semibold text-green-600 hover:text-green-700"
                  >
                    {isLogin ? "Sign Up" : "Login"}
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;