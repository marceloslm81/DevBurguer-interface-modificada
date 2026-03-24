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
  cursor: pointer;
  transition: opacity 0.2s;
  margin-top: 2px;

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
 background-image: linear-gradient(rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.6)), url('${BackgroundPattern}');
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

export const ContactContainer = styled.div`
 display: grid;
 grid-template-columns: 1fr 1fr;
 gap: 40px;
 max-width: 900px;
 margin: 0 auto;

 @media (max-width: 768px) {
  grid-template-columns: 1fr;
 }
`

export const InfoSection = styled.div`
 display: flex;
 flex-direction: column;
 gap: 20px;
`

export const InfoItem = styled.div`
 display: flex;
 align-items: center;
 gap: 15px;
 background: #fff;
 padding: 20px;
 border-radius: 12px;
 box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
 transition: transform 0.2s;

 &:hover {
  transform: translateY(-2px);
 }
`

export const IconContainer = styled.div`
 width: 50px;
 height: 50px;
 background: #f3e5f5;
 color: #9758a6;
 border-radius: 50%;
 display: flex;
 align-items: center;
 justify-content: center;
 font-size: 24px;
 flex-shrink: 0;
`

export const InfoText = styled.div`
 display: flex;
 flex-direction: column;

 h3 {
  font-size: 16px;
  color: #4b1d66;
  margin-bottom: 4px;
  font-weight: 600;
 }

 p {
  font-size: 14px;
  color: #666;
  margin: 0;
  line-height: 1.4;
 }
`

export const FormSection = styled.form`
 background: #fff;
 padding: 30px;
 border-radius: 12px;
 box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
 display: flex;
 flex-direction: column;
 gap: 15px;

 h2 {
  font-size: 22px;
  color: #4b1d66;
  margin-bottom: 10px;
  margin-top: 0;
 }
`

export const InputGroup = styled.div`
 display: flex;
 flex-direction: column;
 gap: 8px;

 label {
  font-size: 14px;
  color: #333;
  font-weight: 500;
 }

 input, textarea {
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  transition: all 0.2s;

  &:focus {
   border-color: #9758a6;
   outline: none;
   box-shadow: 0 0 0 2px rgba(151, 88, 166, 0.2);
  }
 }

 textarea {
  resize: vertical;
  min-height: 100px;
 }
`

export const SubmitButton = styled.button`
 background: #9758a6;
 color: #fff;
 border: none;
 padding: 15px;
 border-radius: 8px;
 font-size: 16px;
 font-weight: 600;
 cursor: pointer;
 transition: background 0.2s;
 margin-top: 10px;

 &:hover {
  background: #7a4587;
 }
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
