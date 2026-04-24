import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/user/Dashboard";
import Profile from "./pages/user/Profile";
import Horoscope from "./pages/user/Horoscope";
import Booking from "./pages/user/Booking";
import Payments from "./pages/user/Payments";
import Notifications from "./pages/user/Notifications";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Users from "./pages/admin/Users";
import Astrologers from "./pages/admin/Astrologers";
import Bookings from "./pages/admin/Bookings";
import AdminPayments from "./pages/admin/AdminPayments";
import AdminNotifications from "./pages/admin/AdminNotifications";
import AstrologerDashboard from "./pages/astrologer/AstrologerDashboard";
import AstroProfile from "./pages/astrologer/AstroProfile";
import AstroBookings from "./pages/astrologer/AstroBookings";
import AstroPayments from "./pages/astrologer/AstroPayments";
import AstroNotifications from "./pages/astrologer/AstroNotifications";
import PrivateRoute from "./routes/PrivateRoute";
import AdminRoute from "./routes/AdminRoute";
import AstrologerRoute from "./routes/AstrologerRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/horoscope" element={<Horoscope />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/notifications" element={<Notifications />} />
        </Route>
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/astrologers" element={<Astrologers />} />
          <Route path="/admin/bookings" element={<Bookings />} />
          <Route path="/admin/payments" element={<AdminPayments />} />
          <Route path="/admin/notifications" element={<AdminNotifications />} />
        </Route>
        <Route element={<AstrologerRoute />}>
          <Route path="/astrologer" element={<AstrologerDashboard />} />
          <Route path="/astrologer/profile" element={<AstroProfile />} />
          <Route path="/astrologer/bookings" element={<AstroBookings />} />
          <Route path="/astrologer/payments" element={<AstroPayments />} />
          <Route path="/astrologer/notifications" element={<AstroNotifications />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;