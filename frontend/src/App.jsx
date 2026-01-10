import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header.jsx";
import Introduction from "./components/Introduction/Introduction.jsx";
import Benefit from "./components/Benefit/Benefit.jsx";
import IntroFeature from "./components/IntroFeature/IntroFeature.jsx";
import Customer from "./components/Customer/Customer.jsx";
import Privacy from "./components/Privacy/Privacy.jsx";
import IntroADD from "./components/IntroADD/IntroADD.jsx";
import Footer from "./components/Footer/Footer.jsx";

import Registration from "./pages/Registration/Registration.jsx";
import Login from "./pages/Login/Login.jsx";
import WhyMoreNote from "./pages/WhyMoreNote/WhyMoreNote.jsx";
import ExplorePage from "./pages/ExplorePage/ExplorePage.jsx";
import PlanPage from "./pages/PlanPage/PlanPage.jsx";
import CompanyPage from "./pages/CompanyPage/CompanyPage.jsx";

import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import Sidebar from "./element/Notebooks/Sidebar.jsx";
import NoteList from "./element/Notes/NoteList.jsx";

function HomePage() {
  return (
    <>
      <Header />
      <Introduction />
      <Benefit />
      <Privacy />
      <IntroFeature />
      <Customer />
      <IntroADD />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/why" element={<WhyMoreNote />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/plan" element={<PlanPage />} />
        <Route path="/company" element={<CompanyPage />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/sidebar" element={<Sidebar />} />
        <Route path="/dashboard/notelist" element={<NoteList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
