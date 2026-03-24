import { Link as ReactLink } from 'react-router-dom'
import styled from 'styled-components'

export const Container = styled.div`
 min-height: 100vh;
 background: #1f1f1f;
 padding: 0;
`

export const AdminLayout = styled.div`
 width: 100%;
 min-height: 100vh;
 margin: 0;
 background: #fff;
 border-radius: 0;
 overflow: hidden;
 display: grid;
 grid-template-columns: 250px 1fr;
`

export const Sidebar = styled.aside`
 background: #202124;
 color: #fff;
 display: flex;
 flex-direction: column;
`

export const SidebarHeader = styled.div`
 height: 76px;
 border-bottom: 1px solid rgba(255, 255, 255, 0.08);
 display: flex;
 align-items: center;
 padding: 0 16px;
`

export const SidebarTitle = styled.strong`
 color: #707278;
 font-size: 20px;
 font-family: "Poppins", sans-serif;
 font-weight: 600;
`

export const BrandSection = styled.div`
 padding: 20px 0 16px;
 display: flex;
 justify-content: center;
 border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`

export const BrandLogo = styled.img`
 width: 118px;
 object-fit: contain;
`

export const Menu = styled.nav`
 padding: 23px 0;
 display: flex;
 flex-direction: column;
 gap: 10px;
`

export const MenuGroup = styled.div`
 display: flex;
 flex-direction: column;
 gap: 4px;
`

export const MenuItem = styled(ReactLink)`
 height: 42px;
 padding: 0 24px;
 display: flex;
 align-items: center;
 gap: 12px;
 text-decoration: none;
 color: #f2f2f2;
 font-size: 20px;
 font-family: "Poppins", sans-serif;
 background: ${(props) => (props.$active ? '#9456a5' : 'transparent')};
 border-left: ${(props) => (props.$active ? '4px solid #ffffff' : '4px solid transparent')};
 transition: background 0.2s ease;

 &:hover {
  background: ${(props) => (props.$active ? '#9456a5' : 'rgba(255, 255, 255, 0.06)')};
 }
`

export const MenuItemArrow = styled.span`
 margin-left: auto;
 font-size: 18px;
`

export const MenuSectionTitle = styled.strong`
 margin: 4px 24px 0;
 color: #9ba0a6;
 font-size: 11px;
 text-transform: uppercase;
 letter-spacing: 0.8px;
 font-family: "Poppins", sans-serif;
 font-weight: 600;
`

export const SubMenu = styled.div`
 display: flex;
 flex-direction: column;
 gap: 2px;
`

export const SubMenuItem = styled(ReactLink)`
 height: 36px;
 padding: 0 24px 0 44px;
 display: flex;
 align-items: center;
 text-decoration: none;
 color: #ececec;
 font-size: 16px;
 font-family: "Poppins", sans-serif;
 border-left: ${(props) => (props.$active ? '4px solid #ffffff' : '4px solid transparent')};
 background: ${(props) => (props.$active ? '#9456a5' : 'transparent')};
 transition: background 0.2s ease;

 &:hover {
  background: ${(props) => (props.$active ? '#9456a5' : 'rgba(255, 255, 255, 0.06)')};
 }
`

export const SidebarSpacer = styled.div`
 flex: 1;
`

export const LogoutLink = styled(ReactLink)`
 height: 48px;
 padding: 0 24px;
 display: flex;
 align-items: center;
 gap: 10px;
 text-decoration: none;
 color: #f2f2f2;
 font-size: 21px;
 font-family: "Poppins", sans-serif;
`

export const SidebarFooter = styled.footer`
 height: 30px;
 background: #4b1d66;
`

export const MainPanel = styled.main`
 background: #f7f7f7;
 display: flex;
 flex-direction: column;
`

export const Content = styled.section`
 flex: 1;
 padding: 18px 16px 12px;
`

export const ContentCard = styled.div`
 background: #fff;
 border-radius: 9px;
 box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.05);
 padding: 14px 14px 20px;
`

export const Breadcrumb = styled.p`
 color: #9b9b9b;
 font-size: 14px;
 font-family: "Poppins", sans-serif;
 display: flex;
 align-items: center;
 gap: 8px;

 span {
  color: #3b3b3b;
  font-weight: 600;
 }
`

export const SearchWrap = styled.div`
 margin-top: 12px;
 position: relative;
`

export const ListActions = styled.div`
 margin-top: 12px;
 display: flex;
 justify-content: flex-end;
`

export const FilterTabs = styled.div`
 margin-top: 14px;
 display: flex;
 gap: 14px;
`

export const FilterTab = styled.button`
 min-width: 124px;
 height: 36px;
 border-radius: 999px;
 border: 1px solid ${(props) => (props.$active ? '#ff8f2a' : '#d7d7d7')};
 background: ${(props) => (props.$active ? '#fff7ee' : '#fff')};
 color: #2c2c2c;
 font-size: 16px;
 font-family: "Poppins", sans-serif;
 font-weight: ${(props) => (props.$active ? 700 : 500)};
 cursor: pointer;
`

export const SearchInput = styled.input`
 width: 100%;
 height: 38px;
 border-radius: 999px;
 border: 1px solid #b8b8b8;
 padding: 0 46px 0 16px;
 outline: none;
 font-size: 16px;
 font-family: "Poppins", sans-serif;
 color: #6b6b6b;

 &::placeholder {
  color: #a6a6a6;
 }
`

export const SearchIcon = styled.span`
 position: absolute;
 right: 16px;
 top: 50%;
 transform: translateY(-50%);
 color: #202020;
 font-size: 16px;
`

export const Table = styled.div`
 margin-top: 12px;
 border-radius: 8px;
 overflow: hidden;
 border: 1px solid #ececec;
`

export const TableHeader = styled.div`
 height: 38px;
 background: #2f2f2f;
 color: #fff;
 display: grid;
 grid-template-columns: ${(props) => props.$columns || '2.1fr 1fr 1.3fr 1.2fr 0.7fr'};
 align-items: center;
 padding: 0 14px;
 font-size: 13px;
 font-family: "Poppins", sans-serif;
 font-weight: 600;
`

export const TableBody = styled.div`
 background: #fff;
`

export const TableRow = styled.div`
 min-height: 50px;
 display: grid;
 grid-template-columns: ${(props) => props.$columns || '2.1fr 1fr 1.3fr 1.2fr 0.7fr'};
 align-items: center;
 padding: 8px 14px;
 border-bottom: 1px solid #f0f0f0;

 &:last-child {
  border-bottom: 0;
 }
`

export const ProductName = styled.span`
 color: #1e1e1e;
 font-size: 18px;
 font-family: "Poppins", sans-serif;
`

export const ProductPrice = styled.span`
 color: #1e1e1e;
 font-size: 18px;
 font-family: "Poppins", sans-serif;
`

export const OrderCode = styled.strong`
 color: #292929;
 font-size: 14px;
 font-family: "Poppins", sans-serif;
`

export const CustomerName = styled.span`
 color: #323232;
 font-size: 15px;
 font-family: "Poppins", sans-serif;
`

export const RowCheckbox = styled.input`
 width: 15px;
 height: 15px;
 accent-color: #9758a6;
`

export const StatusSelect = styled.select`
 width: 170px;
 min-height: 34px;
 border: 1px solid #d4d4d4;
 border-radius: 6px;
 padding: 0 10px;
 color: #2f2f2f;
 font-size: 14px;
 font-family: "Poppins", sans-serif;
 background: #fff;
 outline: none;
`

export const OfferCheck = styled.input`
 width: 14px;
 height: 14px;
 accent-color: #34b13f;
 justify-self: start;
`

export const ProductImage = styled.img`
 width: 66px;
 height: 48px;
 object-fit: contain;
 justify-self: start;
`

export const EditButton = styled.button`
 width: 22px;
 height: 22px;
 border: 0;
 background: transparent;
 color: #131313;
 font-size: 15px;
 cursor: pointer;
 justify-self: start;
`

export const Footer = styled.footer`
 height: 30px;
 background: #4b1d66;
 color: #fff;
 font-size: 11px;
 font-family: "Poppins", sans-serif;
 display: flex;
 align-items: center;
 justify-content: center;
`

export const FormCard = styled.div`
 width: min(680px, 94vw);
 background: #fff;
 border-radius: 10px;
 padding: 18px;
 box-shadow: 0 16px 32px rgba(0, 0, 0, 0.18);
 max-height: 88vh;
 overflow-y: auto;
`

export const ModalOverlay = styled.div`
 position: fixed;
 inset: 0;
 background: rgba(0, 0, 0, 0.5);
 display: flex;
 align-items: center;
 justify-content: center;
 z-index: 999;
 padding: 12px;
`

export const ModalHeader = styled.div`
 display: flex;
 align-items: center;
 justify-content: space-between;
 margin-bottom: 12px;
`

export const ModalTitle = styled.strong`
 color: #1e1e1e;
 font-size: 20px;
 font-family: "Poppins", sans-serif;
`

export const ModalCloseButton = styled.button`
 width: 32px;
 height: 32px;
 border: 0;
 border-radius: 50%;
 background: #f0f0f0;
 color: #2f2f2f;
 font-size: 16px;
 cursor: pointer;
`

export const FormGrid = styled.div`
 display: flex;
 flex-direction: column;
 gap: 12px;
`

export const FormLabel = styled.label`
 color: #2c2c2c;
 font-size: 14px;
 font-family: "Poppins", sans-serif;
 font-weight: 600;
 margin-bottom: 6px;
 display: block;
`

export const FormInput = styled.input`
 width: 100%;
 min-height: 42px;
 border-radius: 6px;
 border: 1px solid #d7d7d7;
 outline: none;
 font-size: 14px;
 font-family: "Poppins", sans-serif;
 color: #1f1f1f;
 padding: 0 12px;

 &[rows] {
  padding-top: 10px;
  padding-bottom: 10px;
  min-height: 96px;
  line-height: 1.4;
  resize: vertical;
 }

 &:focus {
  border-color: #9758a6;
 }
`

export const FormError = styled.p`
 margin-top: 4px;
 min-height: 18px;
 color: #dc2626;
 font-size: 12px;
 font-family: "Poppins", sans-serif;
`

export const FormCheckboxRow = styled.label`
 margin-top: 6px;
 display: inline-flex;
 align-items: center;
 gap: 8px;
 color: #2e2e2e;
 font-size: 14px;
 font-family: "Poppins", sans-serif;
 width: fit-content;

 input {
  accent-color: #9758a6;
  width: 16px;
  height: 16px;
 }
`

export const FormActions = styled.div`
 margin-top: 16px;
 display: flex;
 justify-content: flex-end;
 gap: 10px;
`

export const PrimaryButton = styled.button`
 border: 0;
 background: #9758a6;
 color: #fff;
 border-radius: 6px;
 height: 40px;
 padding: 0 20px;
 display: inline-flex;
 align-items: center;
 justify-content: center;
 font-size: 15px;
 font-family: "Poppins", sans-serif;
 cursor: pointer;
`

export const SecondaryButton = styled.button`
 border: 1px solid #d6d6d6;
 background: #fff;
 color: #2c2c2c;
 border-radius: 6px;
 height: 40px;
 padding: 0 20px;
 display: inline-flex;
 align-items: center;
 justify-content: center;
 font-size: 15px;
 font-family: "Poppins", sans-serif;
 cursor: pointer;
`
