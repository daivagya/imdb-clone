// ./SignInModal.jsx
import { useState } from "react";
import SignUpForm from "./SignUpForm";
import LoginForm from "./LoginForm";

const FormSwitchHandler = ({ onClose, setShowSignUpButton }) => {
  const [mode, setMode] = useState("signup");

  const switchToLogin = () => setMode("login");
  const switchToSignUp = () => setMode("signup");

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-10">
      <div className="bg-white/20 p-4 rounded-lg w-[90%] max-w-md shadow-lg relative">
        <button className="absolute top-10 right-10 text-gray-600 text-xl z-100" onClick={onClose}>
          ❌
        </button>

        {mode === "signup" ? (
          <SignUpForm
            onClose={onClose}
            switchToLogin={switchToLogin}
            setShowSignUpButton={setShowSignUpButton}
          />
        ) : (
          <LoginForm
            onClose={onClose}
            switchToSignUp={switchToSignUp}
            setShowSignUpButton={setShowSignUpButton}
          />
        )}
      </div>
    </div>
  );
};

export default FormSwitchHandler;
