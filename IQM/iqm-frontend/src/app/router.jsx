import { createBrowserRouter } from "react-router-dom";

import Dashboard from "../pages/dashboard/Dashboard";
import CaseDetails from "../pages/caseDetails/CaseDetails"
import Exceptions from "../pages/exceptions/Exceptions";
import Verification from "../pages/verification/Verification";
import Distribution from "../pages/distribution/Distribution";
import CaseQueue from "../pages/caseQueue/CaseQueue";

import AppLayout from "../components/layout/appLayout/AppLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "cases",
        element: <CaseQueue />,
      },
      {
        path: "cases/:caseId",
        element: <CaseDetails />,
      },
      {
        path: "exceptions",
        element: <Exceptions />,
      },
      {
        path: "verification",
        element: <Verification />,
      },
      {
        path: "distribution",
        element: <Distribution />,
      },
    ],
  },
]);

export default router;