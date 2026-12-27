import { Outlet } from "react-router";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

function Layout() {
  return (
    <>
      <Header />
      <main className="page container">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default Layout;
