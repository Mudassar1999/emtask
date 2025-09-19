import { useEffect, useState } from "react";
import { Form, NavLink, useActionData } from "react-router";
import Notification from "./Notification";

const Signup = () => {
  const [notification, setNotification] = useState(null);
  const actionData = useActionData();

  useEffect(() => {
    if (actionData) {
      setNotification({
        type: "success",
        message: actionData.message,
      });
    }
    console.log(actionData);
  }, [actionData]);
  return (
    <div className="center-container">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
        {notification && (
          <Notification
            type={notification.type}
            message={notification.message}
            onClose={() => setNotification(null)}
          />
        )}
        {/* Logo */}
        <img
          alt="Emtask"
          src="/public/logo.png"
          className="mx-auto h-16 w-auto mb-4"
        />

        {/* Login OR Signup */}
        {/* {showLogin ? <Login /> : <Signup />} */}

        <div className="flex min-h-full flex-col justify-center px-6 pb-6 lg:px-8">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            {/* <img
            alt="Emtask"
            src="/public/logo.png"
            className="mx-auto h-30 w-auto"
          /> */}
            <h2 className="mt-2 text-center text-2xl/9 font-bold ">
              Create Your Account
            </h2>
            <p className=" text-center">
              Stay organized and manage your tasks effortlessly.
            </p>
          </div>

          <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-sm">
            <Form
              action="#"
              method="POST"
              className="space-y-4"
              //   onSubmit={handleOnSubmit}
            >
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="fullName"
                    className="block text-sm/6 font-medium"
                  >
                    Full Name
                  </label>
                </div>
                <div>
                  <input
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    required
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-[#ff6d4d] sm:text-sm/6"
                    // onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
              </div>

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
                    required
                    placeholder="Enter your email"
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-[#ff6d4d] sm:text-sm/6"
                    // onChange={(e) => setEmail(e.target.value)}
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
                <div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    placeholder="Create a password"
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-[#ff6d4d] sm:text-sm/6"
                    // onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <button className="flex w-full justify-center rounded-md bg-[#ff6d4d] px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-[#ff6d4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6d4d]">
                  Sign Up
                </button>
              </div>
            </Form>
          </div>
        </div>

        {/* Toggle between Login and Signup */}
        <div className="text-center mt-4">
          <p className="text-sm">
            Already have an account?{" "}
            <NavLink
              to={"/login"}
              className="font-semibold text-[#ff6d4d] hover:text-[#e65a3a]"
            >
              Log In
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
