import * as React from "react"
import { Link } from "gatsby"

const pageStyles = {
  color: "#232129",
  padding: "96px",
  fontFamily: "-apple-system, Roboto, sans-serif, serif",
}
const headingStyles = {
  marginTop: 0,
  marginBottom: 64,
  maxWidth: 320,
}

const paragraphStyles = {
  marginBottom: 48,
}
const codeStyles = {
  color: "#8A6534",
  padding: 4,
  backgroundColor: "#FFF4DB",
  fontSize: "1.25rem",
  borderRadius: 4,
}

const ServerErrorPage = () => {
  return (
    <main style={pageStyles}>
      <h1 style={headingStyles}>Internal Server Error</h1>
      <p style={paragraphStyles}>
        Sorry 😔, we had a problem processing something.
        <br />
        {process.env.NODE_ENV === "development" ? (
          <>
            <br />
            Try navigating back to the home page.
            <br />
          </>
        ) : null}
        <br />
        <Link to="/">Go home</Link>.
      </p>
    </main>
  )
}

export default ServerErrorPage;

export const Head = () => <title>Not found</title>
