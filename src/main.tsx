import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import { Layout } from "./components/Layout.tsx";
import { About } from "./pages/About.tsx";
import { Contact } from "./pages/Contact.tsx";
import { Dish } from "./pages/Dish.tsx";
import { Home } from "./pages/Home.tsx";
import { Menu } from "./pages/Menu.tsx";
import { NotFound } from "./pages/NotFound.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "um-okkur", Component: About },
      { path: "hafa-samband", Component: Contact },
      { path: "matsedill", Component: Menu },
      { path: "matsedill/:id", Component: Dish },
      { path: "*", Component: NotFound },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
