import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const signUpSchema = Yup.object({
  name: Yup.string()
    .required("Name is required")
    .matches(/^[a-z_]+[A-Za-z0-9_.]{2,15}$/, "Invalid user name"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .required("Password is required")
    .min(8)
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/,
      "Password must contain lowercase, uppercase, number, and special character"
    ),
  confirmPassword: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref("password")], "Passwords must match"),
});
       
const SignUpForm = ({ onClose, switchToLogin, setShowSignUpButton }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(signUpSchema),
  });

  const onSubmit = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userByName = users.find((u) => u.name === data.name);
    const userByEmail = users.find((u) => u.email === data.email);

    if (userByName && userByEmail && userByName.email === userByEmail.email) {
      // Same user already exists
      alert("User already exists");
      switchToLogin();
      reset();
      return;
    }

    if (userByName) {
      alert("Username is already taken");
      return;
    }

    if (userByEmail) {
      alert("Email is already registered");
      return;
    }

    users.push(data);
    localStorage.setItem("users", JSON.stringify(users));
    alert("User created successfully");

    setShowSignUpButton(false);
    onClose();
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md w-full mx-auto bg-white/90 backdrop-blur-sm shadow-xl rounded-md px-8 py-10 flex flex-col gap-5"
    >
      <h2 className="text-3xl font-bold text-center text-[#e50914]">Sign Up</h2>

      <div className="flex flex-col gap-1">
        <input
          {...register("name")}
          placeholder="Username"
          className="w-full px-4 py-3 rounded-md bg-white/80 text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#e50914] placeholder-gray-500 transition"
        />
        {errors.name && (
          <p className="text-[#e50914] text-sm">{errors.name.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <input
          {...register("email")}
          placeholder="Email"
          className="w-full px-4 py-3 rounded-md bg-white/80 text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#e50914] placeholder-gray-500 transition"
        />
        {errors.email && (
          <p className="text-[#e50914] text-sm">{errors.email.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <input
          {...register("password")}
          type="password"
          placeholder="Password"
          className="w-full px-4 py-3 rounded-md bg-white/80 text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#e50914] placeholder-gray-500 transition"
        />
        {errors.password && (
          <p className="text-[#e50914] text-sm">{errors.password.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <input
          {...register("confirmPassword")}
          type="password"
          placeholder="Confirm Password"
          className="w-full px-4 py-3 rounded-md bg-white/80 text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#e50914] placeholder-gray-500 transition"
        />
        {errors.confirmPassword && (
          <p className="text-[#e50914] text-sm">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full py-3 mt-2 rounded-md bg-[#e50914] text-white font-semibold hover:bg-red-700 transition"
      >
        Sign Up
      </button>

      <p className="text-center text-sm text-gray-700 mt-4">
        Already have an account?{" "}
        <span
          className="text-[#e50914] hover:underline cursor-pointer font-medium"
          onClick={switchToLogin}
        >
          Login
        </span>
      </p>
    </form>
  );
};

export default SignUpForm;
