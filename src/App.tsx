import { RouterProvider } from "react-router";
import { router } from "./pages/routes/AppRoutes";

function App() {
  return  <RouterProvider router={router} />;
}

export default App;
  