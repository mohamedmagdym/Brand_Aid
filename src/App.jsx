import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import Welcome from "./Componates/Welcome";
import RegisterForm from "./Componates/RegisterForm";
import ThankYou from "./Componates/ThankYou";
import Dashboard from "./Componates/Dashboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Welcome />,
  },

  {
    path: "/register",
    element: <RegisterForm />,
  },
  {
    path: "/thank-you",
    element: <ThankYou />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
