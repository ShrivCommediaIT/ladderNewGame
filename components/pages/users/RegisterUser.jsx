

//   "use client";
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

// export default function RegisterUser({ ladderId }) {

//   const dispatch = useDispatch();
//   const router = useRouter();
//   const { loading, error, successMessage } = useSelector((state) => state.user);

//   // ✅ Track if user actually submitted the form
//   const [formSubmitted, setFormSubmitted] = useState(false);

//   // Always store ladder_id as a primitive value
//   // const getLadderIdValue = (id) => {
//   //   if (!id) return null;
//   //   if (typeof id === "") {
//   //     return id?.id || null;
//   //   }
//   //   return id;
//   // };

//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//     name: "",
//     ladder_id: ladderId,
//   });

//   // ✅ If ladderId prop updates, update formData
//   useEffect(() => {
//     setFormData((prev) => ({
//       ...prev,
//       ladder_id: ladderId,
//     }));
//   }, [ladderId]);

//   // ✅ Clear any old state when page loads
//   useEffect(() => {
//     dispatch(resetUserState());
//   }, [dispatch]);

//   // ✅ Handle success/error only after form submission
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
//       setFormSubmitted(false); // reset submission state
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
//     const { username, password, name, ladder_id } = formData;

//     if (!username || !password || !name) {
//       toast.error("All fields are required!");
//       return;
//     }

//     if (!emailRegex.test(username)) {
//       toast.error("Please enter a valid email address!");
//       return;
//     }

//     const payload = {
//       user_id: username,
//       password,
//       name,
//       user_type: "user",
//       ladder_id: ladder_id, // already primitive
//     };

//     console.log("✅ Sending payload:", payload);
//     setFormSubmitted(true); // ✅ Mark that form was submitted
//     dispatch(registerUser(payload));
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-100">
//       <ToastContainer />
//       <Card className="w-[380px] shadow-lg rounded-2xl">
//         <CardContent className="p-6">
//           <h2 className="text-2xl font-bold text-center bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-6">
//             Sports Ladder
//           </h2>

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

//           <div className="mb-4">
//             <Label htmlFor="password" className="font-semibold text-blue-600 text-md">
//               Password
//             </Label>
//             <Input
//               id="password"
//               type="password"
//               placeholder="Enter your password"
//               value={formData.password}
//               onChange={(e) => handleChange("password", e.target.value)}
//               className="mt-1 rounded-none"
//             />
//           </div>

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







// ===== ==> 19/08/2025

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
  const { loading, error, successMessage } = useSelector((state) => state.user);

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
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-100">
      <ToastContainer />
      <Card className="w-[380px] shadow-lg rounded-2xl">
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold text-center bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-6">
            Sports Ladder
          </h2>

          {/* Name */}
          <div className="mb-4">
            <Label htmlFor="fullname" className="font-semibold text-blue-600 text-md">
              Name
            </Label>
            <Input
              id="fullname"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="mt-1 rounded-none"
            />
          </div>

          {/* Username */}
          <div className="mb-4">
            <Label htmlFor="username" className="font-semibold text-blue-600 text-md">
              Username / Email
            </Label>
            <Input
              id="username"
              placeholder="Enter your email address"
              value={formData.username}
              onChange={(e) => handleChange("username", e.target.value)}
              className="mt-1 rounded-none"
            />
          </div>

          {/* Password */}
          <div className="mb-4 relative">
            <Label htmlFor="password" className="font-semibold text-blue-600 text-md">
              Password
            </Label>
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className="mt-1 pr-10 rounded-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 text-gray-500"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="mb-4 relative">
            <Label htmlFor="confirmPassword" className="font-semibold text-blue-600 text-md">
              Confirm Password
            </Label>
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              className="mt-1 pr-10 rounded-none"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-9 text-gray-500"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Button */}
          <Button
            onClick={handleRegister}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:opacity-90"
          >
            {loading ? "Registering..." : "Register Now"}
          </Button>

          <div className="mt-4 text-sm text-center">
            <p>
              Already have an account?{" "}
              <Link
                href={`/login-user${
                  formData.ladder_id ? `?id=${btoa(formData.ladder_id)}` : ""
                }`}
                className="text-blue-600 underline"
              >
                Login here
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
