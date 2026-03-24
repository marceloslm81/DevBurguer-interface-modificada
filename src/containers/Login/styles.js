
import styled from 'styled-components'
import Bg from '../../assets/img/bg 1.png'
import Padrao from '../../assets/img/Padrao 1.png'
import { Link as ReactLink } from 'react-router-dom'



export const Container = styled.div`
 display: flex;
 height: 100vh;
 width: 100vw;
`

export const LeftContainer = styled.div`
 background-image: url('${Bg}');
 background-size: cover;
 background-position: center;

 height: 100%;
 width: 100%;
 max-width: 50%;

 display: flex;
 flex-direction: column;
 justify-content: center;
 align-items: center;
`

export const RightContainer = styled.div`
 display: flex;
 flex-direction: column;
 justify-content: center;
 align-items: center;

 height: 100%;
 width: 100%;
 max-width: 50%;

  background-image: url('${Padrao}');
  background-size: cover;
  background-position: center;
  background-color: #1e1e1e;

  p {
    color: #fff;
    font-size: 18px;
    font-weight: 800;
  }
    a {
      color: #9758a6;
      font-size: 18px;
      font-weight: 600;
      text-decoration: underline;
      cursor: pointer;
    }
`

export const Title = styled.h2`
font-family: "Road Rage", sans-serif;
 color: #fff;
 font-size: 40px;

 span {
 font-family: "Road Rage", sans-serif;
 color: #9758a6;
 font-size: 40px;
 }

`

export const Form = styled.form`
  display: flex;
 flex-direction: column;
 gap: 20px;
 padding: 20px;
 width: 100%;
 max-width: 400px;
`

export const InputContainer = styled.div`
 display: flex;
 flex-direction: column;
 gap: 5px;
 padding: 10px;
 width: 100%;

 input {
 width: 100%;
 border: none;
 padding: 16px;
 border: 1px solid #9758a6;
 border-radius: 5px;
}

label {
 color: #fff;
 font-weight: 600;
 font-size: 18px;
}

p {
 color: #cf3057;
 line-height: 80%;
 font-weight: 600;
 font-size: 14px;
 height: 20px;
 
}

`

export const Link = styled(ReactLink)`
 color: #9758a6;
 text-decoration: none;
 font-size: 18px;
 font-weight: 600;
 text-decoration: underline;
 cursor: pointer;
`
