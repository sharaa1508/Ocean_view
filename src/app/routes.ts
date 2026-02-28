import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { AddReservation } from "./components/AddReservation";
import { ViewReservations } from "./components/ViewReservations";
import { CalculateBill } from "./components/CalculateBill";
import { Help } from "./components/Help";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Login },
      { path: "dashboard", Component: Dashboard },
      { path: "add-reservation", Component: AddReservation },
      { path: "view-reservations", Component: ViewReservations },
      { path: "calculate-bill", Component: CalculateBill },
      { path: "help", Component: Help },
    ],
  },
]);
