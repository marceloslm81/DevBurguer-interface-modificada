

import { createGlobalStyle } from 'styled-components'

const GlobalStyles = createGlobalStyle`
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: "Poppins", sans-serif;
        outline: none;
        font-weight: 400;
        font-style: normal;
    }
      Button, a {
      cursor: pointer;
    }
`

export default GlobalStyles