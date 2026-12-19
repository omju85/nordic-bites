import { Outlet } from "react-router";

export function Layout() {
  return (
    <>
      <header>
        <p>Nordic Bites</p>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>some placeholder text</p>
      </footer>
    </>
  );
}
