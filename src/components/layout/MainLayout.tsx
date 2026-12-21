import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import SectionNavigation from "@/components/navigation/SectionNavigation";
import { useI18n } from "@/i18n";

export default function MainLayout() {
  const { t } = useI18n();

  return (
    <>
      <a className="skip-link" href="#main-content">
        {t("accessibility.skipToContent")}
      </a>
      <Header />
      <SectionNavigation />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
