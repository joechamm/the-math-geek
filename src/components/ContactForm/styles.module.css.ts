import { globalStyle, style } from "@vanilla-extract/css";
import { vars } from "../../styles/globalTheme.css";
import { sprinkles } from "../../styles/sprinkles.css";
import type { Sprinkles } from "../../styles/sprinkles.css";

export const form = style({
    padding: '20px',
    borderRadius: '4px',
    backgroundColor: vars.color.primary,
});

export const formRow = style({
    fontSize: '1.125rem',
    ':after': {
        content: '""',
        display: 'table',
        clear: 'both',
    },
});

export const formCol25 = style({
    float: 'left',
    width: '25%',
    marginTop: '6px',
    '@media': {
        'screen and (max-width: 600px)': {
            width: '100%',
            marginTop: '0',
        },
    },
});

export const formCol75 = style({
    float: 'left',
    width: '75%',
    marginTop: '6px',
    '@media': {
        'screen and (max-width: 600px)': {
            width: '100%',
            marginTop: '0',
        },
    },
});

export const submitButton = style({
    backgroundColor: vars.color.secondary,
    color: vars.color.background,
    padding: '12px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    float: 'none',
    ':hover': {
        backgroundColor: vars.color.tertiary,
    },
    '@media': {
        'screen and (max-width: 600px)': {
            width: '100%',
            marginTop: '0',
        },
    },
});

export const container = style({
    backgroundColor: vars.color.background,
    padding: '20px',
    borderRadius: vars.border.radius,
});

export const textarea = style({
    width: '100%',
    padding: '12px',
    border: `1px solid ${vars.color.background}`,
    borderRadius: '4px',
    boxSizing: 'border-box',
    resize: 'vertical',
    marginTop: '6px',
    marginBottom: '16px',
    color: vars.color.text,
});

export const textInput = style({
    padding: '12px',
    border: `1px solid ${vars.color.background}`,
    borderRadius: '4px',
    boxSizing: 'border-box',
    resize: 'vertical',
    marginTop: '6px',
    marginBottom: '16px',
    color: vars.color.text,
    width: '95%',
});

export const selectInput = style({
    width: '100%',
    padding: '12px',
    border: `1px solid ${vars.color.background}`,
    borderRadius: '4px',
    boxSizing: 'border-box',
    resize: 'vertical',
    marginTop: '6px',
    marginBottom: '16px',
    color: vars.color.text,
});

export const emailInput = style({
    padding: '12px',
    border: `1px solid ${vars.color.background}`,
    borderRadius: '4px',
    boxSizing: 'border-box',
    resize: 'vertical',
    marginTop: '6px',
    marginBottom: '16px',
    color: vars.color.text,
    width: '95%',
});

export const telInput = style({
    padding: '12px',
    border: `1px solid ${vars.color.background}`,
    borderRadius: '4px',
    boxSizing: 'border-box',
    resize: 'vertical',
    marginTop: '6px',
    marginBottom: '16px',
    color: vars.color.text,
    width: '95%',
});

export const label = style({
    padding: '12px 12px 12px 0',
    display: 'inline-block',
});

export const select = style({
    width: '100%',
    padding: '12px',
    border: `1px solid ${vars.color.background}`,
    borderRadius: '4px',
    boxSizing: 'border-box',
    resize: 'vertical',
    color: vars.color.text,
});

globalStyle(`${form} fieldset`, {
    border: `1px solid ${vars.color.background}`,
    borderRadius: '4px',
    marginBottom: '4px',
    color: vars.color.background,
});

globalStyle(`${form} fieldset:hover`, {
    borderColor: vars.color.tertiary,
});

globalStyle(`${form} h2`, {
    color: vars.color.background,
});

globalStyle(`${form} label`, {
    padding: '4px 4px 4px 0',
    display: 'inline-block',
    color: vars.color.background,
});

globalStyle(`${formCol75} input`, {
    color: vars.color.text,
});

globalStyle(`${form} input[type="text"], ${form} input[type="email"], ${form} input[type="tel"], ${form} textarea`, {
     color: '#000',
});

globalStyle(`${form} input[type="text"]::placeholder, ${form} input[type="email"]::placeholder, ${form} input[type="tel"]::placeholder, ${form} textarea::placeholder`, {
     color: '#333',
});
