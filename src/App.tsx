import { RouterProvider } from "react-router-dom";
import { router } from "./Router";
import { globalStyles } from "./styles/globals";

globalStyles();

export function App() {
  return <RouterProvider router={router} />;
}
