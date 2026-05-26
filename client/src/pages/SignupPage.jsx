import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/auth/AuthForm.jsx";
import { useAuthStore } from "../store/authStore";

export default function SignupPage() {
  const navigate = useNavigate();
  const { error, isLoading, signup } = useAuthStore();
  const [values, setValues] = useState({ name: "", email: "", password: "" });

  const handleChange = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await signup(values);
    navigate("/dashboard");
  };

  return (
    <AuthForm
      description="Create your secure workspace for AI-powered test generation."
      error={error}
      footerLabel="Log in"
      footerLink="/login"
      footerText="Already have an account?"
      isLoading={isLoading}
      onChange={handleChange}
      onSubmit={handleSubmit}
      showName
      submitLabel="Create account"
      title="Create your account"
      values={values}
    />
  );
}
