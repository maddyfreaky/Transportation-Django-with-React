import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";
import AppSidebar from "./layouts/AppLayout";
import EnquiryForm from "./pages/EnquiryForm";
import EnquiryMaster from "./pages/EnquiryMaster";
import MasterList from "./pages/MasterList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public (login) */}
        <Route
          path="/"
          element={
            <PublicRoute>
              <Login  />
            </PublicRoute>
          }
        />
        <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
        />
        

        {/* Protected */}

        <Route element={<AppSidebar />}>
        
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
            path="/enquiryform"
            element={
              <ProtectedRoute>
                <EnquiryForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/enquirymaster"
            element={
              <ProtectedRoute>
                <EnquiryMaster />
              </ProtectedRoute>
            }
          />

          <Route
            path="/masterlist"
            element={
              <ProtectedRoute>
                <MasterList />
              </ProtectedRoute>
            }
          />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
