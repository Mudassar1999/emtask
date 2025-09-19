import { useState, useEffect } from "react";
import Notification from "./Notification";
import { Eye, EyeOff } from "lucide-react";
import { Form, NavLink, useActionData, useNavigate } from "react-router";

const dummyData = {
  email: "abc@gmail.com",
  password: "abc123",
};

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notification, setNotification] = useState(null);
  const [rememberMe, setRememberMe] = useState(false);
  const actionData = useActionData();
  const navigate = useNavigate();

  useEffect(() => {
    const localStorageData = localStorage.getItem("credentials");

    if (localStorageData) {
      try {
        const { email, password } = JSON.parse(localStorageData);
        setEmail(email);
        setPassword(password);
        setRememberMe(true); // optional, so you know it's from saved creds
      } catch (err) {
        console.error("Invalid credentials in localStorage", err);
      }
    }
  }, []); // <-- empty dependency array means it runs only once on mount

  // show notification from actionData
  useEffect(() => {
    if (actionData) {
      setNotification({
        type: actionData.success ? "success" : "error",
        message: actionData.message,
      });

      if (actionData.success) {
        // redirect after showing message
        setTimeout(() => {
          navigate("/dashboard");
        }, 1000); // small delay so user sees success
      }
    }
  }, [actionData]);

  const handleOnSubmit = (e) => {
    e.preventDefault();
    if (email === dummyData.email && password === dummyData.password) {
      setEmail("");
      setPassword("");
      setNotification({
        type: "success",
        message: "Login successfully!",
      });
      if (rememberMe) {
        localStorage.setItem(
          "credentials",
          JSON.stringify({ email, password })
        );
      } else {
        localStorage.removeItem("credentials");
      }
    } else {
      setNotification({
        type: "error",
        message: "Invalid email or password.",
      });
    }
  };

  const handleOnChange = (e) => {
    setRememberMe(e.target.checked);
    console.log(rememberMe);
  };

  return (
    <div className="center-container">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6 ">
        {/* Logo */}
        <img
          alt="Emtask"
          src="/public/logo.png"
          className="mx-auto h-16 w-auto mb-4"
        />

        {/* Login OR Signup */}
        {/* {showLogin ? <Login /> : <Signup />} */}

        <div className="flex min-h-full flex-col justify-center px-6 pb-6 lg:px-8">
          {notification && (
            <Notification
              type={notification.type}
              message={notification.message}
              onClose={() => setNotification(null)}
            />
          )}
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <h2 className="mt-2 text-center text-2xl/9 font-bold ">
              Welcome Back
            </h2>
            <p className=" text-center">
              Log in to continue managing your tasks.
            </p>
          </div>
          <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-sm">
            <Form
              action="/login"
              method="POST"
              className="space-y-4"
              // onSubmit={handleOnSubmit}
            >
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm/6 font-medium"
                  >
                    Email
                  </label>
                </div>
                <div>
                  <input
                    name="email"
                    type="email"
                    value={email}
                    required
                    placeholder="Enter your email"
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-[#ff6d4d] sm:text-sm/6"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm/6 font-medium"
                  >
                    Password
                  </label>
                </div>
                <div className="relative w-full">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    required
                    placeholder="Enter your password"
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-[#ff6d4d] sm:text-sm/6"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                {/* Toggle Switch */}
                <div className="flex items-center">
                  <label
                    htmlFor="remember-me"
                    className="flex items-center cursor-pointer"
                  >
                    <div className="relative">
                      {/* Hidden Checkbox */}
                      <input
                        id="remember-me"
                        type="checkbox"
                        name="rememberMe"
                        className="sr-only peer"
                        onChange={handleOnChange}
                        checked={rememberMe}
                      />

                      {/* Track */}
                      <div className="w-6 h-3 bg-gray-300 rounded-full peer-checked:bg-[#ff6d4d] transition-colors"></div>

                      {/* Thumb */}
                      <div className="absolute left-0 top-0 w-3 h-3 bg-white rounded-full shadow-md transition-transform peer-checked:translate-x-3"></div>
                    </div>

                    <span className="ml-2 text-sm text-gray-600">
                      Remember me
                    </span>
                  </label>
                </div>

                {/* Forgot Password */}
                <div className="text-sm">
                  <a
                    href="#"
                    className="font-medium text-[#ff6d4d] hover:text-[#e65a3a]"
                  >
                    Forgot password?
                  </a>
                </div>
              </div>
              <div>
                <button className="flex w-full justify-center rounded-md bg-[#ff6d4d] px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-[#ff6d4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6d4d]">
                  Log In
                </button>
              </div>
            </Form>
          </div>
        </div>

        {/* Toggle between Login and Signup */}
        <div className="text-center mt-4">
          <p className="text-sm">
            Don’t have an account?{" "}
            <NavLink
              to={"/signUp"}
              className="font-semibold text-[#ff6d4d] hover:text-[#e65a3a]"
              //   onClick={() => setShowLogin(false)}
            >
              Sign Up
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
