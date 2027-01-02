import { Outlet } from "react-router-dom";
import Header from "../shared-ui/components/Header";
import Footer from "../shared-ui/components/Footer";

const PublicLayout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default PublicLayout;