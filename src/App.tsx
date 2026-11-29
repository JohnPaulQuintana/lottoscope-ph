import InitialLoader from "./components/common/InitialLoader";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "./router";

export default function App() {
  return (
    <>
      <InitialLoader />
      <RouterProvider router={router} />
    </>
  );
}