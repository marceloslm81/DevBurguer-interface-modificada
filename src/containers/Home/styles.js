import { Link as ReactLink } from 'react-router-dom'
import styled from 'styled-components'
import BackgroundPattern from '../../assets/img/Padrao 1.png'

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
 border-top: 1px solid rgba(255, 255, 255, 0.24);
 border-bottom: 1px solid rgba(255, 255, 255, 0.14);
`

export const Brand = styled.div`
 display: flex;
 align-items: center;
 gap: 10px;

 img {
  width: 45px;
  height: 45px;
  object-fit: contain;
 }
`

export const BrandText = styled.strong`
 color: #e5e5e5;
 font-size: 18px;
 font-weight: 600;
`

export const NavLinks = styled.nav`
 display: flex;
 align-items: center;
 gap: 0;
`

export const NavLink = styled(ReactLink)`
 color: #f2f2f2;
 text-decoration: none;
 font-size: 14px;
 font-weight: 500;
 padding: 0 22px;
 line-height: 1;

 &:first-child {
  border-left: 1px solid rgba(255, 255, 255, 0.24);
 }

 &:not(:last-child) {
  border-right: 1px solid rgba(255, 255, 255, 0.2);
 }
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

 &:first-child {
  flex-direction: column;
  align-items: flex-start;
  padding-left: 20px;
  gap: 0;
  left: -40px;
 }

 &:first-child::before {
  content: '👤';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  font-size: 20px;
  left: -10px;
 }

 &:first-child strong {
  font-size: 14px;
  color: #f2f2f2;
  font-weight: 500;
 }

 &:first-child span {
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
 position: relative;
 height: 450px;
`

export const BannerImage = styled.img`
 width: 100%;
 height: 100%;
 object-fit: cover;

`

export const BannerTitle = styled.h1`
 position: absolute;
 right: 190px;
 top: 39px;
 color: #fff;
 font-family: "Road Rage", sans-serif;
 font-size: 75px;
 text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
`

export const MainContent = styled.main`
 flex: 1;
 background-image: linear-gradient(rgba(233, 233, 233, 0.55), rgba(255, 255, 255, 0.55)), url('${BackgroundPattern}');
 background-size: 480px;
 background-repeat: repeat;
 padding: 36px 56px 24px;
`

export const SectionTitle = styled.h2`
 text-align: center;
 color: ${({ color }) => color || '#68bf2f'};
 font-size: 36px;
 font-family: "Poppins", sans-serif;
 margin-bottom: 20px;
 font-weight: 700;
 display: flex;
 flex-direction: column;
 align-items: center;

 &::after {
  content: '';
  width: 82px;
  height: 5px;
  margin-top: 6px;
  background: #9758a6;
  border-radius: 999px;
 }
`

export const CategoryGrid = styled.section`
 display: grid;
 grid-template-columns: repeat(4, minmax(0, 1fr));
 gap: 16px;
 text-align: center;
 margin-bottom: 80px;
`

export const CategoryLink = styled(ReactLink)`
 text-decoration: none;
`

export const CategoryCard = styled.article`
 height: 160px;
 border-radius: 16px;
 padding: 16px 14px;
 display: flex;
 flex-direction: column;
 justify-content: flex-end;
 background-image: linear-gradient(to top, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.1)), url(${({ image }) => image});
 background-size: cover;
 background-position: center;
`

export const CategoryName = styled.h3`
 color: #fff;
 font-size: 25px;
 font-family: "Poppins", sans-serif;
`

export const CategoryDescription = styled.p`
 color: #fff;
 font-size: 13px;
`

export const OfferGrid = styled.section`
 position: relative;
 width: fit-content;
 margin: 0 auto;
 padding: 0 54px;
`

export const OfferViewport = styled.div`
 overflow: hidden;
 width: 1196px;
 padding-top: 34px;
`

export const OfferTrack = styled.div`
 display: flex;
 gap: 28px;
 transform: translateX(${({ $offset }) => `-${$offset}px`});
 transition: transform 0.35s ease;
`

export const OfferSlide = styled.div`
 flex: 0 0 280px;
 max-width: 280px;
`

export const OfferCard = styled.article`
 background: #fff;
 border-radius: 16px;
 min-height: 280px;
 width: 100%;
 max-width: 280px;
 justify-self: center;
 padding: 12px 12px 10px;
 display: flex;
 flex-direction: column;
 box-shadow: 0 9px 18px rgba(0, 0, 0, 0.1);
 position: relative;
 overflow: visible;
 transition: transform 0.2s ease, box-shadow 0.2s ease;

 &:hover {
  transform: translateY(-4px);
  box-shadow: inset 0 0 0 999px rgba(0, 0, 0, 0.18), 0 14px 24px rgba(151, 88, 166, 0.22);
 }
`

export const OfferImage = styled.img`
 width: 160px;
 height: 80px;
 object-fit: contain;
 position: absolute;
 top: -28px;
 left: 50%;
 transform: translateX(-50%);
 z-index: 2;
`

export const OfferCardBody = styled.div`
 margin-top: 44px;
 display: flex;
 flex-direction: column;
 gap: 4px;
`

export const OfferName = styled.h4`
 color: #ff8c05;
 font-size: 26px;
 font-weight: 700;
 line-height: 86%;
 font-family: "Poppins", sans-serif;
 min-height: 46px;
`

export const OfferDescription = styled.p`
 color: #000;
 font-size: 13px;
 line-height: 1.15;
 min-height: 34px;
 font-family: "Poppins", sans-serif;
`

export const OfferPrice = styled.span`
 color: #111;
 font-family: "Poppins", sans-serif;
 font-size: 25px;
 font-weight: 600;
 line-height: 1;
`

export const OfferCardFooter = styled.div`
 display: flex;
 align-items: center;
 justify-content: center;
 margin-top: auto;
`

export const OfferCartButton = styled.button`
 background: #9758a6;
 color: #fff;
 border: 0;
 border-radius: 7px;
 width: 100%;
 height: 40px;
 display: flex;
 align-items: center;
 justify-content: center;
 font-size: 28px;
 cursor: pointer;
`

export const OfferNavButton = styled.button`
 position: absolute;
 top: 50%;
 transform: translateY(-50%);
 ${({ $direction }) => ($direction === 'left' ? 'left: 0;' : 'right: 0;')}
 width: 42px;
 height: 42px;
 border: 0;
 border-radius: 50%;
 background: transparent;
 color: #9758a6;
 font-size: 130px;
 font-weight: 300;
 line-height: 1;
 display: flex;
 align-items: center;
 justify-content: center;
 cursor: pointer;
 z-index: 3;
`

export const OfferIndicators = styled.div`
 margin-top: 20px;
 display: flex;
 align-items: center;
 justify-content: center;
 gap: 8px;
`

export const OfferDot = styled.button`
 width: 10px;
 height: 10px;
 border-radius: 50%;
 border: 0;
 background: ${({ $active }) => ($active ? '#9758a6' : '#d6d6d6')};
 cursor: pointer;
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
