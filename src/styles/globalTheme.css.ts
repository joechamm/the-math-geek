import {
  createGlobalTheme,
  createGlobalThemeContract,
  globalStyle
} from "@vanilla-extract/css";

const toTitleCase = (s: string) =>
  `${s.charAt(0).toUpperCase()}${s.slice(1)}`;

export const vars = createGlobalThemeContract(
  {
    color: {
      primary: 'primary-color',
      secondary: 'secondary-color',
      tertiary: 'tertiary-color',
      text: 'text-color',
      subtext: 'subtext-color',
      background: 'background-color',
      cardBackground: 'card-background-color',
      scrollBar: 'scroll-bar-color',
      boxShadow: 'box-shadow-color',
      boxShadowHover: 'box-shadow-hover-color',
      codeBlockBackground: 'code-block-background-color',
      codeBlockVariable: 'code-block-variable-color',
      codeBlockNumber: 'code-block-number-color',
      codeBlockFunction: 'code-block-function-color',
      codeBlockKeyword: 'code-block-keyword-color',
      codeBlockComment: 'code-block-comment-color',
      codeBlockTkImp: 'code-block-tkimp-color',
    },
    breakpoints: {
      xs: 'xs-breakpoint',
      sm: 'sm-breakpoint',
      md: 'md-breakpoint',
      lg: 'lg-breakpoint',
    },
    border: {
      radius: 'border-radius',
    },
    page: {
      width: 'page-width',
      padding: 'page-padding',
    },
    header: {
      height: 'header-height',
    },
    footer: {
      height: 'footer-height',
    },
    font: {
      base: 'base-font',
    }
  },
    (_value, path) => `${path.map(toTitleCase).join('')}`
);

createGlobalTheme(':root', vars, {
  color: {
    primary: '#022e4f',
    secondary: '#2d72b1',
    tertiary: '#4499d2',
    text: '#000',
    subtext: '#5807080',
    background: '#fff',
    cardBackground: '#f5f5f5',
    scrollBar: 'rgba(8, 48, 72, 0.5)',
    boxShadow: 'rgba(8, 48, 72, 0.16)',
    boxShadowHover: 'rgba(8, 48, 72, 0.32)',
    codeBlockBackground: '#151f28',
    codeBlockVariable: '#ff39a7',
    codeBlockNumber: '#fed703',
    codeBlockFunction: '#c653ff',
    codeBlockKeyword: '#2bdcff',
    codeBlockComment: '#8292a2',
    codeBlockTkImp: '#fd971f',
  },
  breakpoints: {
    xs: '480px',
    sm: '768px',
    md: '992px',
    lg: '1200px',
  },
  border: {
    radius: '1rm',
  },
  page: {
    width: '62.5rem',
    padding: '0 2.5rem',
  },
  header: {
    height: '6.25rem',
  },
  footer: {
    height: '7.5rem',
  },
  font: {
    base: 'Montserrat Variable, sans-serif',
  }
});
