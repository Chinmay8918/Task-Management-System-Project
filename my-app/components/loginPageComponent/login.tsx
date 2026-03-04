// "use client";

// import React from "react";
// import Image from "next/image";
// import { Formik, Form, Field, ErrorMessage } from "formik";

// const Login = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#F3F4F6]">
//       {/* Main Container */}
//       <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-10  rounded-3xl p-8 md:p-16 ">
//         {/* Left Side: Login Form */}
//         <div className="w-full md:w-1/2 max-w-md">
//           <div className="mb-8">
//             <h2 className="text-3xl font-bold text-gray-900">
//               Login and Start
//             </h2>
//             <p className="text-gray-500 mt-2">
//               Don't have an account?{" "}
//               <a
//                 href="/signup"
//                 className="text-blue-600 font-semibold hover:underline"
//               >
//                 Sign Up
//               </a>
//             </p>
//           </div>

//           <Formik
//             initialValues={{ email: "", password: "" }}
//             validate={(values) => {
//               const errors: Record<string, string> = {};

//               if (!values.email) {
//                 errors.email = "Email is required";
//               } else if (
//                 !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)
//               ) {
//                 errors.email = "Invalid email address";
//               }

//               if (!values.password) {
//                 errors.password = "Password is required";
//               } else if (values.password.length < 6) {
//                 errors.password = "Password must be at least 6 characters";
//               }

//               return errors;
//             }}
//             onSubmit={(values, { setSubmitting }) => {
//               console.log("Form Data:", values);
//               setTimeout(() => setSubmitting(false), 2000);
//             }}
//           >
//             {({ isSubmitting }) => (
//               <Form className="space-y-5">
//                 {/* Email Field */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-1">
//                     Email Address
//                   </label>
//                   <Field
//                     name="email"
//                     type="email"
//                     placeholder="Enter your email address"
//                     className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-gray-700"
//                   />
//                   <ErrorMessage
//                     name="email"
//                     component="div"
//                     className="text-red-500 text-xs mt-1"
//                   />
//                 </div>

//                 {/* Password Field */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-1">
//                     Password
//                   </label>
//                   <div className="relative">
//                     <Field
//                       name="password"
//                       type="password"
//                       placeholder="Create your password"
//                       className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-gray-700"
//                     />
//                     <button
//                       type="button"
//                       className="absolute right-4 top-3.5 text-gray-400"
//                     >
//                       {/* Simple Eye Icon */}
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         fill="none"
//                         viewBox="0 0 24 24"
//                         strokeWidth={1.5}
//                         stroke="currentColor"
//                         className="w-5 h-5"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
//                         />
//                       </svg>
//                     </button>
//                   </div>
//                   <ErrorMessage
//                     name="password"
//                     component="div"
//                     className="text-red-500 text-xs mt-1"
//                   />
//                 </div>

//                 {/* Submit Button */}
//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="w-full bg-[#4F83FF] hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-100 mt-4"
//                 >
//                   {isSubmitting ? "Creating Account..." : "Create Account"}
//                 </button>
//               </Form>
//             )}
//           </Formik>
//         </div>

//         {/* Right Side: Illustration */}
//         <div className="hidden md:flex w-1/2 justify-center pl-15">
//           <div className="relative w-full max-w-2xl aspect-square">
//             <Image
//               src="loginWork.svg"
//               alt="Task management illustration"
//               fill
//               className="object-contain scale-150"
//               priority
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useRouter } from "next/navigation";

// 🔹 Import your API functions
import { loginUser, getCurrentUser } from "@/services/authService/auth.service";

const Login = () => {
  const router = useRouter();
  const [apiError, setApiError] = useState("");

  const handleLogin = async (values: any, setSubmitting: any) => {
    try {
      setApiError("");

      // 1️⃣ Call Login API
      const loginRes = await loginUser(values);
      console.log(loginRes);
      if (loginRes.status !== 200) {
        throw new Error("Invalid credentials");
      }

      // 2️⃣ Fetch Logged-in User
      const userRes = await getCurrentUser();

      if (!userRes || !userRes.data) {
        throw new Error("Failed to fetch user");
      }

      const user = userRes.data;

      // 3️⃣ Redirect Based on Role
      if (user?.role === "admin") {
        router.push("/admin");
      } else if (user?.role === "user") {
        router.push("/user");
      } else {
        router.push("/");
      }
    } catch (error: any) {
      console.error("Login error:", error);
      setApiError(error?.response?.data?.message || "Login failed. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F3F4F6]">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-10 rounded-3xl p-8 md:p-16">
        {/* Left Side: Login Form */}
        <div className="w-full md:w-1/2 max-w-md">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Login and Start
            </h2>
            <p className="text-gray-500 mt-2">
              Don't have an account?{" "}
              <a
                href="/signup"
                className="text-blue-600 font-semibold hover:underline"
              >
                Sign Up
              </a>
            </p>
          </div>

          <Formik
            initialValues={{ email: "", password: "" }}
            validate={(values) => {
              const errors: Record<string, string> = {};

              if (!values.email) {
                errors.email = "Email is required";
              } else if (
                !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)
              ) {
                errors.email = "Invalid email address";
              }

              if (!values.password) {
                errors.password = "Password is required";
              } else if (values.password.length < 6) {
                errors.password = "Password must be at least 6 characters";
              }

              return errors;
            }}
            onSubmit={(values, { setSubmitting }) =>
              handleLogin(values, setSubmitting)
            }
          >
            {({ isSubmitting }) => (
              <Form className="space-y-5">
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Email Address
                  </label>
                  <Field
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-gray-700"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Password
                  </label>
                  <Field
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-gray-700"
                  />
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>

                {/* API Error */}
                {apiError && (
                  <div className="text-red-600 text-sm">{apiError}</div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#4F83FF] hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-100 mt-4"
                >
                  {isSubmitting ? "Logging in..." : "Login"}
                </button>
              </Form>
            )}
          </Formik>
        </div>

        {/* Right Side Illustration */}
        <div className="hidden md:flex w-1/2 justify-center pl-15">
          <div className="relative w-full max-w-2xl aspect-square">
            <Image
              src="/loginWork.svg"
              alt="Task management illustration"
              fill
              className="object-contain scale-150"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
