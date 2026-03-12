import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/DashboardLayout";
import { DashboardOverview } from "./pages/DashboardOverview";
import { RoomManagement } from "./pages/RoomManagement";
import { ReservationManagement } from "./pages/ReservationManagement";
import { GuestManagement } from "./pages/GuestManagement";
import { StaffManagement } from "./pages/StaffManagement";
import { Finance } from "./pages/Finance";
import { Feedback } from "./pages/Feedback";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      {index: true, Component: DashboardOverview},
      {path: "hotel-manager-dashboard", Component: DashboardOverview},
      { path: "rooms", Component: RoomManagement },
      { path: "reservations", Component: ReservationManagement },
      { path: "guests", Component: GuestManagement },
      { path: "staff", Component: StaffManagement },
      { path: "finance", Component: Finance },
      { path: "feedback", Component: Feedback },
    ],
  },
]);
