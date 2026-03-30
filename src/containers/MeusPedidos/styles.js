import styled from 'styled-components'
import { Link as ReactLink } from 'react-router-dom'

export const Container = styled.div`
 min-height: 100vh;
 display: flex;
 flex-direction: column;
 background: #f5f5f5;
`

export const Header = styled.header`
 height: 80px;
 background: #1f1f1f;
 display: flex;
 align-items: center;
 justify-content: space-between;
 padding: 0 40px;
`

export const HeaderTitle = styled.div`
 width: 120px;
`

export const NavLinks = styled.nav`
 display: flex;
 gap: 40px;
 align-items: center;
 margin-left: 60px;
`

export const NavLink = styled(ReactLink)`
 color: #fff;
 font-size: 16px;
 font-family: "Poppins", sans-serif;
 font-weight: 500;
 text-decoration: none;
 opacity: 0.8;
 transition: 0.2s;

 &:hover {
  opacity: 1;
  color: #9758a6;
 }
`

export const UserActions = styled.div`
 display: flex;
 align-items: center;
 gap: 24px;
`

export const ActionText = styled.div`
 display: flex;
 flex-direction: column;
 align-items: flex-start;
 padding-left: 20px;
 gap: 0;
 left: -40px;
 color: #fff;
 font-size: 14px;
 font-family: "Poppins", sans-serif;
 position: relative;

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
  font-weight: 500;
 }

 span {
  color: #9758a6;
  font-size: 13px;
  cursor: pointer;

  &:hover {
   text-decoration: underline;
  }
 }
`

export const ActionLink = styled(ReactLink)`
 display: flex;
 align-items: center;
 gap: 8px;
 color: #fff;
 font-size: 15px;
 font-family: "Poppins", sans-serif;
 font-weight: 500;
 text-decoration: none;
 transition: 0.2s;

 &:hover {
  color: #9758a6;
 }
`

export const MainContent = styled.main`
 flex: 1;
 padding: 40px;
 display: flex;
 flex-direction: column;
`

export const Footer = styled.footer`
 height: 50px;
 background: #9758a6;
 display: flex;
 align-items: center;
 justify-content: center;
 color: #fff;
 font-size: 14px;
 font-family: "Poppins", sans-serif;
`

export const TrackSection = styled.section`
 max-width: 1280px;
 margin: 0 auto;
 width: 100%;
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
 align-items: center;
 gap: 12px;
 flex-wrap: wrap;
`

export const TrackProduct = styled.span`
 background: #f5f5f5;
 padding: 4px 10px;
 border-radius: 4px;
 color: #4a4a4a;
 font-size: 13px;
 font-family: "Poppins", sans-serif;
`

export const EmptyTrackState = styled.div`
 color: #5f5f5f;
 font-size: 16px;
 font-family: "Poppins", sans-serif;
 padding: 30px 0 20px;
 text-align: center;
`
