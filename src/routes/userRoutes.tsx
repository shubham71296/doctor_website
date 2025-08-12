import Home from "../pages/user/Home";
import Login from "../pages/user/Login";
import Signup from "../pages/user/Signup";
import BookAppointment from "../pages/user/BookAppointment";
import DoctorList from "../pages/user/DoctorList";
import Payment from "../pages/user/Payment";
import DoctorProfile from "../pages/user/DoctorProfile";
import About from "../pages/user/About";
import Contact from "../pages/user/Contact";

const userRoutes = [
  { path: "", element: <Home /> },
  { path: "login", element: <Login /> },
  { path: "signup", element: <Signup /> },
  { path: "book", element: <BookAppointment /> },
  { path: "doctors", element: <DoctorList /> },
  { path: "payment", element: <Payment /> },
  { path: "doctor-profile", element: <DoctorProfile /> },
  { path: "about", element: <About /> },
  { path: "contact", element: <Contact /> },
];

export default userRoutes;
