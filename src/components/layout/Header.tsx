import { useEffect, useState } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";

import novalisLogo from '../../assets/logo/novalis.jpeg';
import { navigationItems } from "../../services/Navigation";

import {
  HeaderActions,
  HeaderContainer,
  HeaderContent,
  LogoImage,
  LogoLink,
  MobileActions,
  MobileMenu,
  MobileMenuButton,
  MobileMenuInner,
  MobileMenuOverlay,
  MobileNavigationLink,
  MobileNavigationList,
  MobilePhoneLink,
  MobileQuoteLink,
  Navigation,
  NavigationLink,
  NavigationList,
  PhoneLink,
  QuoteLink,
} from "./HeaderStyles";

const PHONE_NUMBER = "0850 123 45 67";
const PHONE_LINK = "tel:+908501234567";

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((currentValue) => !currentValue);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <HeaderContainer>
        <HeaderContent>
          <LogoLink href="/" aria-label="Novalis ana sayfa">
            <LogoImage
              src={novalisLogo}
              alt="Novalis Temizlik Hizmetleri"
            />
          </LogoLink>

          <Navigation aria-label="Ana menü">
            <NavigationList>
              {navigationItems.map((item) => (
                <li key={item.path}>
                  <NavigationLink href={item.path}>{item.label}</NavigationLink>
                </li>
              ))}
            </NavigationList>
          </Navigation>

          <HeaderActions>
            <PhoneLink href={PHONE_LINK}>
              <Phone size={17} strokeWidth={2} />
              {PHONE_NUMBER}
            </PhoneLink>

            <QuoteLink href="/teklif-al">
              Ücretsiz Teklif Al
              <ArrowRight size={17} strokeWidth={2} />
            </QuoteLink>
          </HeaderActions>

          <MobileMenuButton
            type="button"
            aria-label={isMobileMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </MobileMenuButton>
        </HeaderContent>

        <MobileMenu id="mobile-navigation" $isOpen={isMobileMenuOpen}>
          <MobileMenuInner>
            <MobileNavigationList>
              {navigationItems.map((item) => (
                <li key={item.path}>
                  <MobileNavigationLink
                    href={item.path}
                    onClick={closeMobileMenu}
                  >
                    {item.label}
                  </MobileNavigationLink>
                </li>
              ))}
            </MobileNavigationList>

            <MobileActions>
              <MobilePhoneLink href={PHONE_LINK}>
                <Phone size={17} />
                {PHONE_NUMBER}
              </MobilePhoneLink>

              <MobileQuoteLink href="/teklif-al" onClick={closeMobileMenu}>
                Ücretsiz Teklif Al
                <ArrowRight size={17} />
              </MobileQuoteLink>
            </MobileActions>
          </MobileMenuInner>
        </MobileMenu>
      </HeaderContainer>

      <MobileMenuOverlay $isOpen={isMobileMenuOpen} onClick={closeMobileMenu} />
    </>
  );
}

export default Header;
