// "use client";
// import { useState, useEffect } from "react";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent } from "@/components/ui/card";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { useDispatch, useSelector } from "react-redux";
// import { registerUser, resetUserState } from "@/redux/slices/userSlice";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import { Eye, EyeOff } from "lucide-react";

// export default function RegisterUser({ ladderId }) {
//   const dispatch = useDispatch();
//   const router = useRouter();
//   const { loading, error, successMessage } = useSelector((state) => state.user);

//   const [formSubmitted, setFormSubmitted] = useState(false);

//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//     confirmPassword: "",
//     name: "",
//     ladder_id: ladderId,
//   });

//   // show/hide state
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   useEffect(() => {
//     setFormData((prev) => ({
//       ...prev,
//       ladder_id: ladderId,
//     }));
//   }, [ladderId]);

//   useEffect(() => {
//     dispatch(resetUserState());
//   }, [dispatch]);

//   useEffect(() => {
//     if (formSubmitted && successMessage) {
//       toast.success("You have successfully created an account!");
//       setTimeout(() => {
//         const encodedId = formData.ladder_id ? btoa(formData.ladder_id) : null;
//         const loginRedirectUrl = encodedId
//           ? `/login-user?id=${encodedId}`
//           : "/login-user";
//         router.push(loginRedirectUrl);
//       }, 2000);
//     }

//     if (formSubmitted && error) {
//       toast.error(error);
//       dispatch(resetUserState());
//       setFormSubmitted(false);
//     }
//   }, [successMessage, error, dispatch, router, formData.ladder_id, formSubmitted]);

//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   const handleChange = (field, value) => {
//     setFormData((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleRegister = () => {
//     const { username, password, confirmPassword, name, ladder_id } = formData;

//     if (!username || !password || !confirmPassword || !name) {
//       toast.error("All fields are required!");
//       return;
//     }

//     if (!emailRegex.test(username)) {
//       toast.error("Please enter a valid email address!");
//       return;
//     }

//     if (password !== confirmPassword) {
//       toast.error("Passwords do not match!");
//       return;
//     }

//     const payload = {
//       user_id: username,
//       password,
//       name,
//       user_type: "user",
//       ladder_id: ladder_id,
//     };

//     console.log("✅ Sending payload:", payload);
//     setFormSubmitted(true);
//     dispatch(registerUser(payload));
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-100">
//       <ToastContainer />
//       <Card className="w-[380px] shadow-lg rounded-2xl">
//         <CardContent className="p-6">
//           {/* <h2 className="text-2xl font-bold text-center bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-6">
//             Sports Ladder
//           </h2> */}

//           {/* Name */}
//           <div className="mb-4">
//             <Label htmlFor="fullname" className="font-semibold text-blue-600 text-md">
//               Name
//             </Label>
//             <Input
//               id="fullname"
//               placeholder="Enter your name"
//               value={formData.name}
//               onChange={(e) => handleChange("name", e.target.value)}
//               className="mt-1 rounded-none"
//             />
//           </div>

//           {/* Username */}
//           <div className="mb-4">
//             <Label htmlFor="username" className="font-semibold text-blue-600 text-md">
//               Username / Email
//             </Label>
//             <Input
//               id="username"
//               placeholder="Enter your email address"
//               value={formData.username}
//               onChange={(e) => handleChange("username", e.target.value)}
//               className="mt-1 rounded-none"
//             />
//           </div>

//           {/* Password */}
//           <div className="mb-4 relative">
//             <Label htmlFor="password" className="font-semibold text-blue-600 text-md">
//               Password
//             </Label>
//             <Input
//               id="password"
//               type={showPassword ? "text" : "password"}
//               placeholder="Enter your password"
//               value={formData.password}
//               onChange={(e) => handleChange("password", e.target.value)}
//               className="mt-1 pr-10 rounded-none"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-9 text-gray-500"
//             >
//               {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//             </button>
//           </div>

//           {/* Confirm Password */}
//           <div className="mb-4 relative">
//             <Label htmlFor="confirmPassword" className="font-semibold text-blue-600 text-md">
//               Confirm Password
//             </Label>
//             <Input
//               id="confirmPassword"
//               type={showConfirmPassword ? "text" : "password"}
//               placeholder="Confirm your password"
//               value={formData.confirmPassword}
//               onChange={(e) => handleChange("confirmPassword", e.target.value)}
//               className="mt-1 pr-10 rounded-none"
//             />
//             <button
//               type="button"
//               onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//               className="absolute right-3 top-9 text-gray-500"
//             >
//               {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//             </button>
//           </div>

//           {/* Button */}
//           <Button
//             onClick={handleRegister}
//             disabled={loading}
//             className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:opacity-90"
//           >
//             {loading ? "Registering..." : "Register Now"}
//           </Button>

//           <div className="mt-4 text-sm text-center">
//             <p>
//               Already have an account?{" "}
//               <Link
//                 href={`/login-user${
//                   formData.ladder_id ? `?id=${btoa(formData.ladder_id)}` : ""
//                 }`}
//                 className="text-blue-600 underline"
//               >
//                 Login here
//               </Link>
//             </p>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }








// ==================================

"use client";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, resetUserState } from "@/redux/slices/userSlice";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

export default function RegisterUser({ ladderId }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const { loading, error, successMessage } = useSelector(
    (state) => state.user
  );

  const [formSubmitted, setFormSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    name: "",
    ladder_id: ladderId,
  });

  // show/hide state
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      ladder_id: ladderId,
    }));
  }, [ladderId]);

  useEffect(() => {
    dispatch(resetUserState());
  }, [dispatch]);

  useEffect(() => {
    if (formSubmitted && successMessage) {
      toast.success("You have successfully created an account!");
      setTimeout(() => {
        const encodedId = formData.ladder_id ? btoa(formData.ladder_id) : null;
        const loginRedirectUrl = encodedId
          ? `/login-user?id=${encodedId}`
          : "/login-user";
        router.push(loginRedirectUrl);
      }, 2000);
    }

    if (formSubmitted && error) {
      toast.error(error);
      dispatch(resetUserState());
      setFormSubmitted(false);
    }
  }, [successMessage, error, dispatch, router, formData.ladder_id, formSubmitted]);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleRegister = () => {
    const { username, password, confirmPassword, name, ladder_id } = formData;

    if (!username || !password || !confirmPassword || !name) {
      toast.error("All fields are required!");
      return;
    }

    if (!emailRegex.test(username)) {
      toast.error("Please enter a valid email address!");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    const payload = {
      user_id: username,
      password,
      name,
      user_type: "user",
      ladder_id: ladder_id,
    };

    console.log("✅ Sending payload:", payload);
    setFormSubmitted(true);
    dispatch(registerUser(payload));
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 relative overflow-hidden">
      {/* subtle background blur circles */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-72 w-72 rounded-full bg-blue-500/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-60px] right-[-40px] h-80 w-80 rounded-full bg-purple-500/25 blur-3xl" />

      <ToastContainer />

      <div className="w-full max-w-md">
        <Card className="border border-white/10 bg-slate-900/70 backdrop-blur-xl shadow-2xl shadow-slate-900/50 rounded-3xl">
          <CardContent className="">
            {/* Logo / Title */}
            <div className="flex flex-col items-center gap-2">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white text-xl font-semibold shadow-lg shadow-blue-500/40">
                SL
              </div>
              <div className="text-center">
                <h1 className="text-xl font-semibold text-white">
                  Create your account
                </h1>
                <p className="text-xs text-slate-300 mt-1">
                  Join the sports ladder and start competing.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="space-y-4">
              {/* Name */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="fullname"
                  className="text-sm font-medium text-slate-100"
                >
                  Full name
                </Label>
                <Input
                  id="fullname"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="h-10 rounded-xl border-slate-600/60 bg-slate-900/60 text-slate-50 placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                />
              </div>

              {/* Username / Email */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="username"
                  className="text-sm font-medium text-slate-100"
                >
                  Email address
                </Label>
                <Input
                  id="username"
                  placeholder="you@example.com"
                  value={formData.username}
                  onChange={(e) => handleChange("username", e.target.value)}
                  className="h-10 rounded-xl border-slate-600/60 bg-slate-900/60 text-slate-50 placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                />
                <p className="text-[11px] text-slate-400">
                  This will be used as your login username.
                </p>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="password"
                  className="text-sm font-medium text-slate-100"
                >
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    className="h-10 rounded-xl border-slate-600/60 bg-slate-900/60 text-slate-50 placeholder:text-slate-500 pr-10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="confirmPassword"
                  className="text-sm font-medium text-slate-100"
                >
                  Confirm password
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      handleChange("confirmPassword", e.target.value)
                    }
                    className="h-10 rounded-xl border-slate-600/60 bg-slate-900/60 text-slate-50 placeholder:text-slate-500 pr-10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Button + helper */}
            <div className="space-y-3">
              <Button
                onClick={handleRegister}
                disabled={loading}
                className="w-full h-10 mt-4 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white font-medium shadow-lg shadow-blue-500/40 hover:opacity-90 disabled:opacity-70 disabled:cursor-not-allowed transition cursor-pointer"
              >
                {loading ? "Creating account..." : "Create account"}
              </Button>

              <p className="text-[11px] text-center text-slate-400">
                By creating an account, you agree to the Ladder terms & rules.
              </p>

              <div className="h-px bg-gradient-to-r from-transparent via-slate-600/60 to-transparent" />

              <p className="text-sm text-center text-slate-200">
                Already have an account?{" "}
                <Link
                  href={`/login-user${
                    formData.ladder_id ? `?id=${btoa(formData.ladder_id)}` : ""
                  }`}
                  className="text-blue-400 hover:text-blue-300 underline-offset-4 hover:underline font-medium"
                >
                  Login here
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
