import { Link as ReactLink } from 'react-router-dom'
import styled from 'styled-components'
import BackgroundPattern from '../../assets/img/Padrao 1.png'

export const Container = styled.div`
 min-height: 100vh;
 background: #f5f5f5;
 display: flex;
 flex-direction: column;
`

export const BannerSection = styled.section`
 position: relative;
 height: 400px;
`

export const BannerImage = styled.img`
 width: 100%;
 height: 100%;
 object-fit: cover;
`

export const BannerText = styled.h1`
 position: absolute;
 top: 90px;
 right: 400px;
 color: #fff;
 font-size: 70px;
 line-height: 86%;
 font-family: "Road Rage", sans-serif;
 text-align: left;
`

export const BottomBar = styled.span`
 position: absolute;
 right: 460px;
 bottom: 100px;
 color: #fff;
 font-size: 24px;
 font-family: "Road Rage", sans-serif;
`

export const CategoryMenu = styled.div`
 display: flex;
 justify-content: center;
 gap: 20px;
 margin-top: 30px;
 flex-wrap: wrap;
`

export const CategoryButton = styled.button`
 background: ${(props) => (props.$active ? '#9758a6' : 'transparent')};
 color: ${(props) => (props.$active ? '#fff' : '#9758a6')};
 border: 2px solid #9758a6;
 border-radius: 50px;
 padding: 10px 24px;
 font-size: 16px;
 font-weight: 600;
 font-family: "Poppins", sans-serif;
 cursor: pointer;
 transition: all 0.2s ease;

 &:hover {
  background: #9758a6;
  color: #fff;
 }
`

export const MainContent = styled.main`
 flex: 1;
 background-image: linear-gradient(rgba(233, 233, 233, 0.55), rgba(255, 255, 255, 0.55)), url('${BackgroundPattern}');
 background-size: 480px;
 background-repeat: repeat;
 padding: 20px 56px 40px;
`

export const SectionTitle = styled.h2`
 text-align: center;
 color: #68bf2f;
 font-family: "Poppins", sans-serif;
 font-size: 36px;
 margin-bottom: 60px;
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

export const CardsGrid = styled.section`
 display: grid;
 grid-template-columns: repeat(3, 280px);
 justify-content: center;
 gap: 50px;
`

export const ItemCard = styled.article`
 min-height: 280px;
 width: 100%;
 max-width: 280px;
 justify-self: center;
 background: linear-gradient(145deg, #ffffff 0%, #f3ebff 100%);
 border-radius: 16px;
 padding: 12px 12px 10px;
 box-shadow: 0 9px 18px rgba(0, 0, 0, 0.1);
 display: flex;
 flex-direction: column;
 position: relative;
 overflow: visible;
 transition: transform 0.2s ease, box-shadow 0.2s ease;

 &:hover {
  transform: translateY(-4px);
  box-shadow: inset 0 0 0 999px rgba(0, 0, 0, 0.18), 0 14px 24px rgba(151, 88, 166, 0.22);
 }
`

export const FavoriteButton = styled.button`
 position: absolute;
 top: 10px;
 right: 6px;
 background: transparent;
 color: #9758a6;
 border: 0;
 width: 22px;
 height: 22px;
 display: flex;
 align-items: center;
 justify-content: center;
 font-size: 25px;
 cursor: pointer;
 z-index: 2;
`

export const CardFooter = styled.div`
 display: flex;
 align-items: center;
 justify-content: space-between;
 margin-top: auto;
`

export const ItemImage = styled.img`
 width: 160px;
 height: 80px;
 object-fit: contain;
 position: absolute;
 top: -28px;
 left: 50%;
 transform: translateX(-50%);
 z-index: 2;
`

export const CardBody = styled.div`
 margin-top: 44px;
 display: flex;
 flex-direction: column;
 gap: 4px;
`

export const CardName = styled.h3`
 color: #ff8c05;
 font-size: 26px;
 font-weight: 700;
 line-height: 86%;
 font-family: "Poppins", sans-serif;
`

export const CardDescription = styled.p`
 color: #000;
 font-size: 13px;
 line-height: 1.1;
 min-height: 52px;
 font-family: "Poppins", sans-serif;
`

export const CardPrice = styled.strong`
 color: #111;
 font-family: "Poppins", sans-serif;
 font-size: 25px;
 font-weight: 600;
 line-height: 1;
`

export const Stars = styled.span`
 color: #d6d6d6;
 font-size: 16px;
 letter-spacing: 1px;
`

export const CartButton = styled.button`
 background: #9758a6;
 color: #fff;
 border: 0;
 border-radius: 7px;
 width: 38px;
 height: 38px;
 display: flex;
 align-items: center;
 justify-content: center;
 font-size: 25px;
 cursor: pointer;
`

export const VoltarLink = styled(ReactLink)`
 margin: 40px auto 24px;
 display: flex;
 align-items: center;
 justify-content: center;
 width: 200px;
 height: 48px;
 background-color: #9758a6;
 color: #ffffff;
 font-size: 16px;
 font-weight: 600;
 border-radius: 8px;
 text-decoration: none;
 font-family: "Poppins", sans-serif;
 transition: background-color 0.2s;

 &:hover {
  background-color: #7a4687;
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
