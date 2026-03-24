import { Link as ReactLink } from 'react-router-dom'
import styled from 'styled-components'
import BackgroundPattern from '../../assets/img/Padrao 1.png'
import BannerBackground from '../../assets/img/fundo.jpg'

export const Container = styled.div`
 min-height: 100vh;
 background: #f5f5f5;
 display: flex;
 flex-direction: column;
`

export const Header = styled.header`
 height: 50px;
 background: #181818;
 padding: 0 30px;
 display: flex;
 align-items: center;
 justify-content: space-between;
 position: relative;
 border-top: 1px solid rgba(255, 255, 255, 0.24);
 border-bottom: 1px solid rgba(255, 255, 255, 0.14);
`

export const HeaderTitle = styled.strong`
 color: #4e4e4e;
 font-size: 30px;
 font-family: "Poppins", sans-serif;
 letter-spacing: 1px;
`

export const NavLinks = styled.nav`
 display: flex;
 align-items: center;
 gap: 0;
 position: absolute;
 left: 50%;
 transform: translateX(-50%);
`

export const NavLink = styled(ReactLink)`
 color: #f2f2f2;
 text-decoration: none;
 font-size: 14px;
 font-weight: 500;
 padding: 0 22px;
 line-height: 1;
`

export const UserActions = styled.div`
 display: flex;
 align-items: center;
 gap: 20px;
`

export const ActionText = styled.span`
 color: #f2f2f2;
 font-size: 14px;
 font-weight: 500;
 position: relative;
 display: flex;
 align-items: center;
 line-height: 1;
 flex-direction: column;
 align-items: flex-start;
 padding-left: 20px;
 gap: 0;
 left: -40px;

 &::before {
  content: '👤';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  font-size: 20px;
  left: -10px;
 }

 strong {
  font-size: 14px;
  color: #f2f2f2;
  font-weight: 500;
 }

 span {
  font-size: 12px;
  color: #ff6a39;
  font-weight: 600;
  margin-top: 2px;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
   opacity: 0.8;
  }
 }
`

export const ActionLink = styled(ReactLink)`
 color: #f2f2f2;
 font-size: 14px;
 font-weight: 500;
 text-decoration: none;
 position: relative;
 padding-left: 22px;
 line-height: 1;
 left: -30px;

 &::before {
  content: '🧾';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  font-size: 20px;
  left: -10px;
 }
`

export const BannerSection = styled.section`
 height: 190px;
 background-image: linear-gradient(rgba(0, 0, 0, 0.42), rgba(0, 0, 0, 0.42)), url('${BannerBackground}');
 background-size: cover;
 background-position: center;
 display: flex;
 align-items: center;
 justify-content: center;
`

export const BannerLogo = styled.img`
 width: 140px;
 object-fit: contain;
`

export const MainContent = styled.main`
 flex: 1;
 background-image: linear-gradient(rgba(233, 233, 233, 0.55), rgba(255, 255, 255, 0.6)), url('${BackgroundPattern}');
 background-size: 480px;
 background-repeat: repeat;
 padding: 22px 56px 24px;
`

export const PageTitle = styled.h1`
 text-align: center;
 color: #68bf2f;
 font-family: "Poppins", sans-serif;
 font-size: 42px;
 font-weight: 700;
`

export const TitleBar = styled.span`
 display: block;
 width: 82px;
 height: 5px;
 margin: 6px auto 28px;
 background: #9758a6;
 border-radius: 999px;
`

export const ConfirmationContent = styled.section`
 max-width: 560px;
 margin: 0 auto;
 display: flex;
 flex-direction: column;
 align-items: center;
 text-align: center;
`

export const SuccessIcon = styled.span`
 width: 86px;
 height: 66px;
 background: #37be31;
 border-radius: 8px;
 position: relative;
 display: inline-block;

 &::before {
  content: '';
  position: absolute;
  left: 10px;
  bottom: -14px;
  border-top: 14px solid #37be31;
  border-right: 14px solid transparent;
 }

 &::after {
  content: '✓';
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -52%);
  color: #fff;
  font-size: 50px;
  font-weight: 700;
  line-height: 1;
 }
`

export const ThanksText = styled.h2`
 margin-top: 20px;
 color: #9758a6;
 font-size: 44px;
 font-weight: 600;
 font-family: "Poppins", sans-serif;
 line-height: 1;
`

export const MessageText = styled.p`
 margin-top: 10px;
 color: #1f1f1f;
 font-size: 23px;
 font-family: "Poppins", sans-serif;
 line-height: 1.1;
 max-width: 500px;
`

export const BackHomeLink = styled(ReactLink)`
 margin-top: 42px;
 color: #9758a6;
 font-size: 16px;
 font-family: "Poppins", sans-serif;
 text-decoration: none;
`

export const Footer = styled.footer`
 height: 26px;
 background: #4b1d66;
 color: #fff;
 font-size: 11px;
 display: flex;
 align-items: center;
 justify-content: center;
`
