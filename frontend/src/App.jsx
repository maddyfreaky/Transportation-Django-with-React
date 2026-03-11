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
import MyEnquiries from "./pages/MyEnquiries";
import AllEnquiries from "./pages/AllEnquiries";
import ReviewEnquiry from "./pages/ReviewEnquiry";
import CreateQuotation from "./pages/CreateQuotation";
import QuotationList from "./pages/QuotationList";
import EditQuotation from "./pages/EditQuotation";
import ItemList from "./pages/ItemList";
import CreateItem from "./pages/CreateItem";
import ItemGroupList from "./pages/ItemGroupList";
import CreateItemGroup from "./pages/CreateItemGroup";
import EditItem from "./pages/EditItem";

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
          path="/itemgrouplist"
          element={
            <ProtectedRoute>
              <ItemGroupList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ItemGroup/create"
          element={
            <ProtectedRoute>
              <CreateItemGroup />
            </ProtectedRoute>
          }
        />

        <Route
          path="/itemlist"
          element={
            <ProtectedRoute>
              <ItemList />
            </ProtectedRoute>
          }
        />

         <Route
          path="/Item/create"
          element={
            <ProtectedRoute>
              <CreateItem />
            </ProtectedRoute>
          }
        />

         <Route
          path="/Item/edit/:id"
          element={
            <ProtectedRoute>
              <EditItem />
            </ProtectedRoute>
          }
        />

        <Route
          path="/Quotation/edit/:id"
          element={
            <ProtectedRoute>
              <EditQuotation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/quotationlist"
          element={
            <ProtectedRoute>
              <QuotationList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/createquotation"
          element={
            <ProtectedRoute>
              <CreateQuotation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/allenquiries"
          element={
            <ProtectedRoute>
              <AllEnquiries />
            </ProtectedRoute>
          }
        />

        <Route
          path="/review-enquiry/:id"
          element={
            <ProtectedRoute>
              <ReviewEnquiry />
            </ProtectedRoute>
          }
        />
        

        <Route
          path="/myenquiries"
          element={
            <ProtectedRoute>
              <MyEnquiries />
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
