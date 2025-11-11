import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import AppDetailPage from "./pages/AppDetailPage";
import CollectionPage from "./pages/CollectionPage";
import SubmitAppPage from "./pages/SubmitAppPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/app/:id" element={<AppDetailPage />} />
            <Route path="/collection/:category/:value" element={<CollectionPage />} />
            <Route path="/submit" element={<SubmitAppPage />} />
          </Routes>
        </main>
        <Toaster />
      </div>
    </Router>
  );
}
