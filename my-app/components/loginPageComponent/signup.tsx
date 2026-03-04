// "use client";

// import React from "react";
// import Image from "next/image";
// import { Formik, Form, Field, ErrorMessage } from "formik";

// const Signup = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#F3F4F6]">
//       <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-10 rounded-3xl p-8 md:p-16">
//         {/* Left Side: Illustration */}
//         <div className="hidden md:flex w-1/2 justify-center pr-15">
//           <div className="relative w-full max-w-2xl aspect-square">
//             <Image
//               src="signUp.svg"
//               alt="Signup illustration"
//               fill
//               className="object-contain scale-150"
//               priority
//             />
//           </div>
//         </div>

//         {/* Right Side: Signup Form */}
//         <div className="w-full md:w-1/2 max-w-md">
//           <div className="mb-8">
//             <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>

//             <p className="text-gray-500 mt-2">
//               Already have an account?{" "}
//               <a
//                 href="/login"
//                 className="text-blue-600 font-semibold hover:underline"
//               >
//                 Login
//               </a>
//             </p>
//           </div>

//           <Formik
//             initialValues={{
//               name: "",
//               email: "",
//               phone: "",
//               password: "",
//             }}
//             validate={(values) => {
//               const errors: Record<string, string> = {};

//               if (!values.name) errors.name = "Name is required";

//               if (!values.email) {
//                 errors.email = "Email is required";
//               } else if (
//                 !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)
//               ) {
//                 errors.email = "Invalid email address";
//               }

//               if (!values.phone) {
//                 errors.phone = "Phone is required";
//               }

//               if (!values.password) {
//                 errors.password = "Password is required";
//               } else if (values.password.length < 6) {
//                 errors.password = "Password must be at least 6 characters";
//               }

//               return errors;
//             }}
//             onSubmit={(values, { setSubmitting }) => {
//               console.log("Signup Data:", values);
//               setTimeout(() => setSubmitting(false), 2000);
//             }}
//           >
//             {({ isSubmitting }) => (
//               <Form className="space-y-2">
//                 {/* Name */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-1">
//                     Full Name
//                   </label>
//                   <Field
//                     name="name"
//                     type="text"
//                     placeholder="Enter your full name"
//                     className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-700"
//                   />
//                   <ErrorMessage
//                     name="name"
//                     component="div"
//                     className="text-red-500 text-xs mt-1"
//                   />
//                 </div>

//                 {/* Email */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-1">
//                     Email Address
//                   </label>
//                   <Field
//                     name="email"
//                     type="email"
//                     placeholder="Enter your email"
//                     className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-700"
//                   />
//                   <ErrorMessage
//                     name="email"
//                     component="div"
//                     className="text-red-500 text-xs mt-1"
//                   />
//                 </div>

//                 {/* Phone */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-1">
//                     Phone Number
//                   </label>
//                   <Field
//                     name="phone"
//                     type="text"
//                     placeholder="Enter phone number"
//                     className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-700"
//                   />
//                   <ErrorMessage
//                     name="phone"
//                     component="div"
//                     className="text-red-500 text-xs mt-1"
//                   />
//                 </div>

//                 {/* Password */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-1">
//                     Password
//                   </label>

//                   <Field
//                     name="password"
//                     type="password"
//                     placeholder="Create password"
//                     className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-700"
//                   />

//                   <ErrorMessage
//                     name="password"
//                     component="div"
//                     className="text-red-500 text-xs mt-1"
//                   />
//                 </div>

//                 {/* Button */}
//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="w-full bg-[#4F83FF] hover:bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-100 mt-4"
//                 >
//                   {isSubmitting ? "Creating Account..." : "Create Account"}
//                 </button>
//               </Form>
//             )}
//           </Formik>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signup;

"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useRouter } from "next/navigation";
import { createUser } from "@/services/userService/user.service"; // adjust path if needed

const Signup = () => {
  const router = useRouter();
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F3F4F6]">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-10 rounded-3xl p-8 md:p-16">
        {/* Left Side: Illustration */}
        <div className="hidden md:flex w-1/2 justify-center pr-15">
          <div className="relative w-full max-w-2xl aspect-square">
            <Image
              src="signUp.svg"
              alt="Signup illustration"
              fill
              className="object-contain scale-150"
              priority
            />
          </div>
        </div>

        {/* Right Side: Signup Form */}
        <div className="w-full md:w-1/2 max-w-md">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>

            <p className="text-gray-500 mt-2">
              Already have an account?{" "}
              <a
                href="/login"
                className="text-blue-600 font-semibold hover:underline"
              >
                Login
              </a>
            </p>
          </div>

          {successMessage && (
            <div className="mb-4 text-green-600 text-sm">{successMessage}</div>
          )}

          {errorMessage && (
            <div className="mb-4 text-red-500 text-sm">{errorMessage}</div>
          )}

          <Formik
            initialValues={{
              name: "",
              email: "",
              phone: "",
              password: "",
            }}
            validate={(values) => {
              const errors: Record<string, string> = {};

              if (!values.name.trim()) {
                errors.name = "Name is required";
              }

              if (!values.email) {
                errors.email = "Email is required";
              } else if (
                !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
              ) {
                errors.email = "Invalid email address";
              }

              if (!values.phone) {
                errors.phone = "Phone is required";
              } else if (!/^[0-9]{10,15}$/.test(values.phone)) {
                errors.phone = "Enter valid phone number";
              }

              if (!values.password) {
                errors.password = "Password is required";
              } else if (values.password.length < 6) {
                errors.password = "Password must be at least 6 characters";
              }

              return errors;
            }}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
              setErrorMessage("");
              setSuccessMessage("");

              try {
                await createUser(values);

                setSuccessMessage(
                  "Account created successfully. Now you can Login.",
                );
                resetForm();

                setTimeout(() => {
                  router.push("/login");
                }, 1500);
              } catch (error: any) {
                setErrorMessage(
                  error?.response?.data?.message || "Something went wrong",
                );
              } finally {
                setSubmitting(false);
              }
            }}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-2">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Full Name
                  </label>
                  <Field
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-700"
                  />
                  <ErrorMessage
                    name="name"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Email Address
                  </label>
                  <Field
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-700"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Phone Number
                  </label>
                  <Field
                    name="phone"
                    type="text"
                    placeholder="Enter phone number"
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-700"
                  />
                  <ErrorMessage
                    name="phone"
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
                    placeholder="Create password"
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-700"
                  />
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>

                {/* Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#4F83FF] hover:bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-100 mt-4"
                >
                  {isSubmitting ? "Creating Account..." : "Create Account"}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default Signup;
