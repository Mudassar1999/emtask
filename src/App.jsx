// import { useState } from "react";
import "./App.css";
import Login from "./components/Login";
import Signup from "./components/Signup";
import { RouterProvider } from "react-router";
import router from "./config/routes";

function App() {
  // const [showLogin, setShowLogin] = useState(true); // true = Login, false = Signup

  // return (
  //   <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
  //     {/* Logo */}
  //     <img
  //       alt="Emtask"
  //       src="/public/logo.png"
  //       className="mx-auto h-16 w-auto mb-4"
  //     />

  //     {/* Login OR Signup */}
  //     {showLogin ? <Login /> : <Signup />}

  //     {/* Toggle between Login and Signup */}
  //     <div className="text-center mt-4">
  //       {showLogin ? (
  //         <p className="text-sm">
  //           Don’t have an account?{" "}
  //           <a
  //             href="#"
  //             className="font-semibold text-[#ff6d4d] hover:text-[#e65a3a]"
  //             onClick={() => setShowLogin(false)}
  //           >
  //             Sign Up
  //           </a>
  //         </p>
  //       ) : (
  //         <p className="text-sm">
  //           Already have an account?{" "}
  //           <a
  //             href="#"
  //             className="font-semibold text-[#ff6d4d] hover:text-[#e65a3a]"
  //             onClick={() => setShowLogin(true)}
  //           >
  //             Log In
  //           </a>
  //         </p>
  //       )}
  //     </div>
  //   </div>
  // );

  return <RouterProvider router={router} />;
}

export default App;
