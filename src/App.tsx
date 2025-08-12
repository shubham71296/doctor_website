import { Routes, Route, Navigate } from "react-router-dom";
import userRoutes from "./routes/userRoutes";
import AdminLayout from "./layout/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import Users from "./pages/admin/Users";
import DoctorRegister from "./pages/doctor/DoctorRegister";
import NotFound from "./pages/NotFound";
import AllDoctorsList from "./pages/admin/AllDoctorsList";
import Appointments from "./pages/admin/Appointments";
import DoctorVerification from "./pages/doctor/DoctorVerification";
import UserLayout from "./layout/UserLayout";

function App() {
  
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/user" replace />} />
      
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="alldoctorslist" element={<AllDoctorsList />} />
        <Route path="appointments" element={<Appointments />} />
      </Route>
      
      <Route path="/user" element={<UserLayout />}>
        {userRoutes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
      </Route>
     
      <Route path="/doctor">
        <Route path="doctor-register" element={<DoctorRegister />} />
        <Route path="doctor-verification" element={<DoctorVerification />} />
      </Route>
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
