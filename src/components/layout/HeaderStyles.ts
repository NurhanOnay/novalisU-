import styled from 'styled-components';

export const HeaderContainer = styled.header`
  position: sticky;
  top: 0;
  z-index: 1000;
  width: 100%;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background-color: rgba(255, 255, 255, 0.97);
  backdrop-filter: blur(12px);
`;

export const HeaderContent = styled.div`
  display: flex;
  width: min(calc(100% - 48px), ${({ theme }) => theme.container.maxWidth});
  min-height: 88px;
  margin: 0 auto;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 1024px) {
    width: calc(100% - 32px);
    min-height: 76px;
  }

  @media (max-width: 480px) {
    width: calc(100% - 24px);
    min-height: 68px;
  }
`;

export const LogoLink = styled.a`
  display: inline-flex;
  min-width: 0;
  flex-shrink: 0;
  align-items: center;
`;

export const LogoImage = styled.img`
  display: block;
  width: 170px;
  height: 64px;
  padding: 4px;
  border-radius: 50px;
  object-fit: contain;
  background-color: ${({ theme }) => theme.colors.background};

  @media (max-width: 1024px) {
    width: 145px;
    height: 56px;
  }

  @media (max-width: 480px) {
    width: 125px;
    height: 48px;
    border-radius: 12px;
  }
`;

export const Navigation = styled.nav`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;

  @media (max-width: 1024px) {
    display: none;
  }
`;

export const NavigationList = styled.ul`
  display: flex;
  align-items: center;
  gap: 28px;
`;

export const NavigationLink = styled.a`
  position: relative;
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  transition: color 200ms ease;

  &::after {
    position: absolute;
    right: 0;
    bottom: -8px;
    left: 0;
    width: 0;
    height: 2px;
    margin: auto;
    border-radius: 999px;
    background-color: ${({ theme }) => theme.colors.primary};
    content: '';
    transition: width 200ms ease;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.primary};

    &::after {
      width: 100%;
    }
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 12px;

  @media (max-width: 1024px) {
    display: none;
  }
`;

export const PhoneLink = styled.a`
  display: inline-flex;
  min-height: 44px;
  padding: 0 18px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.rounded};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.textPrimary};
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
  transition:
    border-color 200ms ease,
    color 200ms ease,
    transform 200ms ease;

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.primary};
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-1px);
  }
`;

export const QuoteLink = styled.a`
  display: inline-flex;
  min-height: 44px;
  padding: 0 20px;
  border-radius: ${({ theme }) => theme.borderRadius.rounded};
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primaryDark},
    ${({ theme }) => theme.colors.primaryLight}
  );
  box-shadow: ${({ theme }) => theme.shadows.small};
  color: ${({ theme }) => theme.colors.textWhite};
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
  transition:
    box-shadow 200ms ease,
    transform 200ms ease;

  svg {
    flex-shrink: 0;
  }

  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.medium};
    transform: translateY(-2px);
  }
`;

export const MobileMenuButton = styled.button`
  display: none;
  width: 44px;
  height: 44px;
  padding: 0;
  flex-shrink: 0;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.backgroundSoft};
  color: ${({ theme }) => theme.colors.primaryDark};
  align-items: center;
  justify-content: center;
  transition:
    background-color 200ms ease,
    color 200ms ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.textWhite};
  }

  @media (max-width: 1024px) {
    display: inline-flex;
  }

  @media (max-width: 480px) {
    width: 40px;
    height: 40px;
  }
`;

interface MobileMenuProps {
    $isOpen: boolean;
}

export const MobileMenuOverlay = styled.div<MobileMenuProps>`
  position: fixed;
  inset: 0;
  z-index: 998;
  display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
  background-color: rgba(15, 59, 72, 0.38);

  @media (min-width: 1025px) {
    display: none;
  }
`;

export const MobileMenu = styled.div<MobileMenuProps>`
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  z-index: 999;
  display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
  max-height: calc(100vh - 76px);
  padding: 16px;
  overflow-y: auto;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.background};
  box-shadow: ${({ theme }) => theme.shadows.medium};

  @media (min-width: 1025px) {
    display: none;
  }

  @media (max-width: 480px) {
    max-height: calc(100vh - 68px);
    padding: 12px;
  }
`;

export const MobileMenuInner = styled.div`
  width: min(100%, 600px);
  margin: 0 auto;
`;

export const MobileNavigationList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const MobileNavigationLink = styled.a`
  display: flex;
  min-height: 48px;
  padding: 0 14px;
  border-radius: 10px;
  color: ${({ theme }) => theme.colors.textPrimary};
  align-items: center;
  font-size: 15px;
  font-weight: 600;
  transition:
    background-color 200ms ease,
    color 200ms ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.backgroundSoft};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const MobileActions = styled.div`
  display: grid;
  margin-top: 18px;
  gap: 10px;
`;

export const MobilePhoneLink = styled(PhoneLink)`
  width: 100%;
`;

export const MobileQuoteLink = styled(QuoteLink)`
  width: 100%;
`;