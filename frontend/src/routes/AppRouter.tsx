import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ROUTES } from "@/constants/routes";

import ProtectedRoute from "@/components/auth/ProtectedRoute";

import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import Introduction from "@/components/features/landing/Introduction/Introduction";
import Customer from "@/components/features/landing/Customer/Customer";
import IntroFeature from "@/components/features/landing/IntroFeature/IntroFeature";
import UseCases from "@/components/features/landing/UseCases/UseCases";
import DeepDiveFeatures from "@/components/features/landing/DeepDiveFeatures/DeepDiveFeatures";
import Integrations from "@/components/features/landing/Integrations/Integrations";
import Testimonials from "@/components/features/landing/Testimonials/Testimonials";
import FAQ from "@/components/features/landing/FAQ/FAQ";
import Privacy from "@/components/features/landing/Privacy/Privacy";
import IntroADD from "@/components/features/landing/IntroADD/IntroADD";

import Registration from "@/pages/Registration/Registration";
import Login from "@/pages/Login/Login";
import WhyPage from "@/pages/WhyPage/WhyPage";
import ExplorePage from "@/pages/ExplorePage/ExplorePage";
import FeaturePage from "@/pages/ExplorePage/FeaturePage";
import PlanPage from "@/pages/PlanPage/PlanPage";
import CompanyPage from "@/pages/CompanyPage/CompanyPage";
import DashboardLayout from "@/pages/Dashboard/DashboardLayout";
import HomeView from "@/pages/Dashboard/views/HomeView";
import NotesShell from "@/pages/Dashboard/NotesShell";
import NotesWorkspace from "@/pages/Dashboard/views/NotesWorkspace";
import TasksRouteView from "@/pages/Dashboard/views/TasksRouteView";
import FilesRouteView from "@/pages/Dashboard/views/FilesRouteView";
import CalendarRouteView from "@/pages/Dashboard/views/CalendarRouteView";
import TemplatesView from "@/pages/Dashboard/views/TemplatesView";
import SharedView from "@/pages/Dashboard/views/SharedView";
import SpacesView from "@/pages/Dashboard/views/SpacesView";
import MoreView from "@/pages/Dashboard/views/MoreView";

const HomePage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <Introduction />
        <Customer />
        <IntroFeature />
        <UseCases />
        <DeepDiveFeatures />
        <Integrations />
        <Testimonials />
        <FAQ />
        <Privacy />
        <IntroADD />
      </main>
      <Footer />
    </>
  );
};

const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<HomePage />} />
      <Route path={ROUTES.WHY} element={<WhyPage />} />
      <Route path={ROUTES.EXPLORE} element={<ExplorePage />} />
      <Route path="/explore/:featureId" element={<FeaturePage />} />
      <Route path={ROUTES.PLAN} element={<PlanPage />} />
      <Route path={ROUTES.COMPANY} element={<CompanyPage />} />
      <Route path={ROUTES.REGISTRATION} element={<Registration />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />

      <Route
        path={ROUTES.DASHBOARD}
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="home" replace />} />
        <Route path="home" element={<HomeView />} />
        <Route path="notes" element={<NotesShell />}>
          <Route index element={<NotesWorkspace />} />
          <Route path="trash" element={<NotesWorkspace />} />
          <Route path="notebook/:notebookId" element={<NotesWorkspace />} />
          <Route path="tag/:tagId" element={<NotesWorkspace />} />
        </Route>
        <Route path="tasks" element={<TasksRouteView />} />
        <Route path="files" element={<FilesRouteView />} />
        <Route path="calendar" element={<CalendarRouteView />} />
        <Route path="templates" element={<TemplatesView />} />
        <Route path="shared" element={<SharedView />} />
        <Route path="spaces" element={<SpacesView />} />
        <Route path="more" element={<MoreView />} />
      </Route>

      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  );
};

export default AppRouter;
