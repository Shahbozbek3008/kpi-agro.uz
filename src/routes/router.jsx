/* eslint-disable react-refresh/only-export-components */
import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";

const Auth = lazy(() => import("@/pages/auth"));
const Users = lazy(() => import("@/pages/create-users"));
const RootLayout = lazy(() => import("@/layout"));
const NotFound = lazy(() => import("@/components/not-found"));
const Main = lazy(() => import("@/pages/dashboard/main"));
const StaffMinistry = lazy(() => import("@/pages/dashboard/main/staff"));
const Departments = lazy(() => import("@/pages/dashboard/departments"));
const Staff = lazy(() => import("@/components/staff"));
const ReportsComponent = lazy(() => import("@/pages/reports"));
const RegionalDepartments = lazy(() =>
  import("@/pages/dashboard/regional-departments")
);
const SystemOrganizations = lazy(() =>
  import("@/pages/dashboard/system-organizations")
);
import { ROUTES } from "@/constants/routes";
const AddKpiDashboard = lazy(() => import("@/pages/add-kpi"));
const CreateKpi = lazy(() => import("@/pages/add-kpi/components/create"));
const Baholash = lazy(() => import("@/pages/rating/index.jsx"));
const EstimateKpi = lazy(() => import("@/pages/rating/components/estimate"));
const EIjro = lazy(() => import("@/pages/e-ijro"));
const PresentAgro = lazy(() => import("@/pages/present-agro"));
const RegionalDepartmentsRating = lazy(() =>
  import("@/pages/rating/regional-departments")
);
const DepartmentsRating = lazy(() => import("@/pages/rating/departments"));
const SystemOrganizationsRating = lazy(() =>
  import("@/pages/rating/system-organizations")
);
const EstimateKpiLeadership = lazy(() =>
  import("@/pages/rating/components/estimate-leadership")
);
const CreateKpiLeadership = lazy(() =>
  import("@/pages/add-kpi/components/create-leadership")
);

export const router = createBrowserRouter([
  {
    path: "",
    element: <Auth />,
  },
  {
    path: "",
    element: <RootLayout />,
    children: [
      {
        path: "/e-ijro",
        element: <EIjro />,
      },
      {
        path: "present-agro",
        element: <PresentAgro />,
      },
      {
        path: `${ROUTES.DASHBOARD}`,
        children: [
          {
            index: true,
            path: ROUTES.MAIN,
            element: <Main />,
          },
          {
            path: ROUTES.STAFF + ":id",
            element: <StaffMinistry />,
          },
          {
            path: ROUTES.SYSTEM_ORGANIZATIONS,
            children: [
              {
                index: true,
                element: <SystemOrganizations />,
              },
              {
                path: "staff/:id",
                element: <Staff />,
              },
            ],
          },
          {
            path: ROUTES.DEPARTMENTS,
            children: [
              {
                index: true,
                element: <Departments />,
              },
              {
                path: "staff/:id",
                element: <Staff />,
              },
            ],
          },
          {
            path: ROUTES.REGIONAL_DEPARTMENTS,
            children: [
              {
                index: true,
                element: <RegionalDepartments />,
              },
              {
                path: "staff/:id",
                element: <Staff />,
              },
            ],
          },
        ],
      },
      {
        path: ROUTES?.ADD_KPI,
        children: [
          {
            // index: true,
            path: ROUTES.MAIN,
            children: [
              {
                index: true,
                element: <AddKpiDashboard />,
              },
              {
                path: "staff/:id",
                element: <CreateKpiLeadership />,
              },
            ],
          },
          {
            path: ROUTES.DEPARTMENTS,
            children: [
              {
                index: true,
                element: <Departments />,
              },
              {
                path: "staff/:id",
                element: <CreateKpi />,
              },
            ],
          },
          {
            path: ROUTES.REGIONAL_DEPARTMENTS,
            children: [
              {
                index: true,
                element: <RegionalDepartments />,
              },
              {
                path: "staff/:id",
                element: <CreateKpi />,
              },
            ],
          },
          {
            path: ROUTES.SYSTEM_ORGANIZATIONS,
            children: [
              {
                index: true,
                element: <SystemOrganizations />,
              },
              {
                path: "staff/:id",
                element: <CreateKpi />,
              },
            ],
          },
        ],
      },
      {
        path: ROUTES?.REPORTS,
        children: [
          {
            // index: true,
            path: ROUTES.MAIN,
            element: <ReportsComponent />,
          },
        ],
      },
      {
        path: ROUTES?.USERS,
        children: [
          {
            // index: true,
            path: ROUTES.MAIN,
            element: <Users />,
          },
        ],
      },
      {
        path: "estimate",
        children: [
          {
            // index: true,
            path: ROUTES.MAIN,
            children: [
              {
                index: true,
                element: <Baholash />,
              },
              {
                path: "kpi-table/:id",
                element: <EstimateKpiLeadership />,
              },
            ],
          },
          {
            path: ROUTES.DEPARTMENTS,
            children: [
              {
                index: true,
                element: <DepartmentsRating />,
              },
              {
                path: "kpi-table/:id",
                element: <EstimateKpi />,
              },
            ],
          },
          {
            path: ROUTES.REGIONAL_DEPARTMENTS,
            children: [
              {
                index: true,
                element: <RegionalDepartmentsRating />,
              },
              {
                path: "kpi-table/:id",
                element: <EstimateKpi />,
              },
            ],
          },
          {
            path: ROUTES.SYSTEM_ORGANIZATIONS,
            children: [
              {
                index: true,
                element: <SystemOrganizationsRating />,
              },
              {
                path: "kpi-table/:id",
                element: <EstimateKpi />,
              },
            ],
          },
        ],
      },
    ],
  },

  {
    path: "*",
    element: <NotFound />,
  },
]);
