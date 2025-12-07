import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import AccessibilityControls from "../AccessibilityControls";
import LiveSupportWidget from "../LiveSupportWidget";
import EmergencyBanner from "../EmergencyBanner";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <EmergencyBanner />
      <Header />
      <main className="flex-1" role="main">
        {children}
      </main>
      <Footer />
      <AccessibilityControls />
      <LiveSupportWidget />
    </div>
  );
};

export default Layout;