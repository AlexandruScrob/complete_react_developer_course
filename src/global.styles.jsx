// NOTE used only for reference for mobile responsiveness, not actually used now

import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    body {
  font-family: 'Open Sans Condensed';
  padding: 20px 40px;

  @media screen and (max-width: 800px) {
    padding: 10 px;
    // align-items: center;
    // display: grid;
    // grid-template-columns: 1fr 1fr;

    // display: block;
    // opacity: 0.9;
    // min-width: unset; 
    // padding 0 10px;
  }
}

a {
  text-decoration: none;
  color: black;
}

* {
  box-sizing: border-box;
}
`;
