import { NavLink } from "react-router-dom";
import Container from "@/components/common/Container";
import LanguageDropdown from "./LanguageDropdown";
import "./Header.css";

export default function Header() {
  return (
    <header className="site-header">
      <Container className="masthead">
        <NavLink className="site-header__wordmark" to="/" aria-label="Dorsa Valli">
          Dorsa<span aria-hidden="true">.</span> Valli
        </NavLink>

        <LanguageDropdown />
      </Container>
    </header>
  );
}
