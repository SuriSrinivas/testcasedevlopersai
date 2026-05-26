import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/auth/AuthForm.jsx";
import { useAuthStore } from "../store/authStore";

export default function LoginPage() {
  const navigate = useNavigate();
  const { error, isLoading, login } = useAuthStore();
  const [values, setValues] = useState({ email: "", password: "" });

  const handleChange = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await login(values);
    navigate("/dashboard");
  };

  return (
    <AuthForm
      description="Access your projects, generations, and repository-aware QA workspace."
      error={error}
      footerLabel="Create one"
      footerLink="/signup"
      footerText="Need an account?"
      isLoading={isLoading}
      onChange={handleChange}
      onSubmit={handleSubmit}
      submitLabel="Log in"
      title="Welcome back"
      values={values}
    />
  );
}
