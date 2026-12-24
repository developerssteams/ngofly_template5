import { Outlet } from "react-router-dom";
import TopBar from "./TopBar";
import Header from "./Header";
import StickyNav from "./StickyNav";
import Footer from "./Footer";
import WhatsApp from "./WhatsApp";
import ScrollManager from "./ScrollManager";

export default function Layout() {
  return (
    <>
      <TopBar />
      <StickyNav>
        <Header />
      </StickyNav>
      <Outlet />
      <Footer />

      <WhatsApp />
      <ScrollManager />
    </>
  );
}
