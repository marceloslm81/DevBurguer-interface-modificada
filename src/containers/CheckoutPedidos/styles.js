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
 font-family: "Road Rage", sans-serif;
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

export const CheckoutGrid = styled.section`
 max-width: 1280px;
 margin: 0 auto;
 display: grid;
 grid-template-columns: 2.2fr 0.95fr;
 gap: 24px;
`

export const OrderCard = styled.article`
 background: #fff;
 border-radius: 8px;
 overflow: hidden;
`

export const TableHeader = styled.div`
 background: #2f2f2f;
 color: #fff;
 display: grid;
 grid-template-columns: 1.6fr 0.7fr 0.8fr 0.7fr;
 padding: 12px 26px;
 font-size: 18px;
 font-family: "Road Rage", sans-serif;
 letter-spacing: 0.5px;
`

export const OrderList = styled.div`
 padding: 0 26px 14px;
`

export const OrderRow = styled.div`
 display: grid;
 grid-template-columns: 1.6fr 0.7fr 0.8fr 0.7fr;
 align-items: center;
 gap: 14px;
 padding: 22px 0;
 border-bottom: 1px solid #efefef;

 &:last-child {
  border-bottom: 0;
 }
`

export const ItemInfo = styled.div`
 display: flex;
 align-items: center;
 gap: 14px;
`

export const ItemImage = styled.img`
 width: 90px;
 height: 90px;
 border-radius: 10px;
 object-fit: cover;
`

export const ItemName = styled.strong`
 color: #333;
 font-size: 15px;
 line-height: 1.1;
 font-family: "Poppins", sans-serif;
 font-weight: 600;
`

export const ValueText = styled.span`
 color: #2d2d2d;
 font-size: 18px;
 line-height: 1;
 font-family: "Poppins", sans-serif;
`

export const QuantityControl = styled.div`
 display: flex;
 align-items: center;
 gap: 8px;
`

export const QtyButton = styled.button`
 width: 22px;
 height: 22px;
 border: 0;
 border-radius: 4px;
 background: #9758a6;
 color: #fff;
 font-size: 12px;
 font-weight: 700;
 cursor: pointer;
 line-height: 1;
`

export const QtyValue = styled.span`
 color: #2d2d2d;
 font-size: 16px;
 font-family: "Poppins", sans-serif;
 line-height: 1;
`

export const AddMoreLink = styled(ReactLink)`
 display: block;
 width: fit-content;
 margin: 18px 0 6px auto;
 color: #9758a6;
 font-size: 15px;
 font-family: "Poppins", sans-serif;
`

export const EmptyState = styled.div`
 color: #5f5f5f;
 font-size: 34px;
 font-family: "Poppins", sans-serif;
 padding: 30px 0 20px;
 text-align: center;
`

export const SummaryCard = styled.aside`
 background: #fff;
 border-radius: 8px;
 overflow: hidden;
 align-self: start;
`

export const SummaryHeader = styled.strong`
 height: 52px;
 background: #2f2f2f;
 color: #fff;
 display: flex;
 align-items: center;
 justify-content: center;
 font-size: 20px;
 font-family: "Poppins", sans-serif;
`

export const SummaryBody = styled.div`
 padding: 22px 20px 24px;
`

export const SummaryRow = styled.div`
 display: flex;
 justify-content: space-between;
 align-items: center;
 margin-bottom: 16px;

 span {
  color: #747474;
  font-size: 2px0px;
  font-family: "Poppins", sans-serif;
 }

 strong {
  color: #3a3a3a;
  font-size: 20px;
  font-family: "Poppins", sans-serif;
 }
`

export const SummaryTotal = styled.div`
 border-top: 1px solid #ececec;
 margin-top: 22px;
 padding-top: 75px;
 display: flex;
 justify-content: space-between;
 align-items: center;

 strong {
  color: #212121;
  font-size: 32px;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
 }
`

export const ContinueButton = styled.button`
 margin-top: 24px;
 width: 100%;
 height: 44px;
 border: 0;
 border-radius: 4px;
 background: #9758a6;
 color: #fff;
 font-size: 20px;
 font-family: "Poppins", sans-serif;
 cursor: pointer;

 &:disabled {
  background: #c6c6c6;
  cursor: not-allowed;
 }
`

export const TrackSection = styled.section`
 max-width: 1280px;
 margin: 24px auto 0;
 background: #fff;
 border-radius: 10px;
 overflow: hidden;
`

export const TrackHeader = styled.div`
 background: #2f2f2f;
 color: #fff;
 padding: 14px 22px;
 display: flex;
 align-items: center;
 justify-content: space-between;
 gap: 12px;

 strong {
  font-size: 22px;
  font-family: "Road Rage", sans-serif;
  letter-spacing: 0.6px;
 }

 span {
  font-size: 14px;
  font-family: "Poppins", sans-serif;
 }
`

export const TrackList = styled.div`
 padding: 8px 22px 22px;
`

export const TrackItem = styled.article`
 border-bottom: 1px solid #ececec;
 padding: 14px 0;

 &:last-child {
  border-bottom: 0;
  padding-bottom: 4px;
 }
`

export const TrackTop = styled.div`
 display: flex;
 align-items: center;
 justify-content: space-between;
 gap: 12px;
 margin-bottom: 8px;
`

export const TrackCode = styled.strong`
 color: #2d2d2d;
 font-size: 17px;
 font-family: "Poppins", sans-serif;
`

export const TrackStatus = styled.span`
 border-radius: 999px;
 padding: 6px 12px;
 font-size: 12px;
 font-family: "Poppins", sans-serif;
 font-weight: 700;
 text-transform: uppercase;
 background: ${({ $status }) => {
  if ($status === 'pronto') return '#d6f5d8'
  if ($status === 'a_caminho') return '#d9ecff'
  if ($status === 'entregue') return '#e6dcff'
  return '#ffeacc'
 }};
 color: ${({ $status }) => {
  if ($status === 'pronto') return '#1c8033'
  if ($status === 'a_caminho') return '#0054a6'
  if ($status === 'entregue') return '#5f2c91'
  return '#995d00'
 }};
`

export const TrackMeta = styled.div`
 display: flex;
 align-items: center;
 gap: 16px;
 flex-wrap: wrap;
 margin-bottom: 8px;

 span {
  color: #6f6f6f;
  font-size: 13px;
  font-family: "Poppins", sans-serif;
 }

 strong {
  color: #212121;
  font-size: 15px;
  font-family: "Poppins", sans-serif;
 }
`

export const TrackProducts = styled.div`
 display: flex;
 flex-wrap: wrap;
 gap: 8px;
`

export const TrackProduct = styled.span`
 background: #f5f5f5;
 color: #3b3b3b;
 font-size: 12px;
 font-family: "Poppins", sans-serif;
 padding: 4px 10px;
 border-radius: 999px;
`

export const EmptyTrackState = styled.div`
 color: #5f5f5f;
 font-size: 18px;
 font-family: "Poppins", sans-serif;
 text-align: center;
 padding: 26px 0 10px;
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
