import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import AuthLayout from "../layouts/AuthLayout.jsx";
import DashboardPage from "../pages/DashboardPage.jsx";
import LandingPage from "../pages/LandingPage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import ProjectWorkspacePage from "../pages/ProjectWorkspacePage.jsx";
import RepositoryAnalysisPage from "../pages/RepositoryAnalysisPage.jsx";
import SignupPage from "../pages/SignupPage.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import { useAuthStore } from "../store/authStore";

export default function AppRoutes() {
  const bootstrap = useAuthStore((state) => state.bootstrap);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/projects/:projectId" element={<ProjectWorkspacePage />} />
          <Route path="/projects/:projectId/analysis" element={<RepositoryAnalysisPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
