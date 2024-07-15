import * as React from 'react'
import {
  Page,
  Section,
  Animation,
  Seo
} from 'gatsby-theme-portfolio-minimal'

const ServicesPage = () => {
  return (
    <>
      <Seo
        title='Services'
        useTitleTemplate
        description='Services Page for Joseph Cunningham, The Math Geek'
      />
      <Page useSplashScreenAnimation>
        <Animation type="fadeIn">
            <Section heading="Services">
              <div>
                <h2>In-Person Tutoring</h2>
                <p>
                  <em>I believe that mathematics is not just about numbers and equations-it's a language that unlocks the mysteries of the universe. My mission is to make this language accessible and enjoyable for students of all levels.</em>
                </p>
                <p>
                  I offer comprehensive in-person tutoring services in the following subjects:
                  <div>
                    <h4>Algebra</h4>
                    <p>From basic equations to complex functions, algebra is a critical tool for problem-solving. Let me demystify the x’s and y’s and help you master algebraic thinking.</p>
                  </div>
                  <div>
                    <h4>Geometry</h4>
                    <p>Explore the properties and relations of points, lines, surfaces, and solids. Geometry is the foundation of spatial understanding, and I promise to make it intuitive and fun.</p>
                  </div>
                  <div>
                    <h4>Trigonometry</h4>
                    <p>Understand the relationships between the angles and sides of triangles like never before. Our sessions will illuminate the patterns and applications of trigonometry in real life.</p>
                  </div>
                  <div>
                    <h4>Probability and Statistics</h4>
                    <p>Make sense of data and chance in a world driven by information. Our lessons in probability and statistics will empower you to analyze and interpret data confidently.</p>
                  </div>
                  <div>
                    <h4>Pre-Calculus</h4>
                    <p>Prepare for advanced high school math and college-level calculus. I’ll help you understand the complex topics and develop the skills you need to succeed.</p>
                  </div>
                  <div>
                    <h4>SAT/ACT Math Prep</h4>
                    <p>Get ready for the math section of the SAT or ACT. I’ll guide you through practice tests and help you master the concepts you need to succeed.</p>
                  </div>
                  <div>
                    <h4>Calculus</h4>
                    <p>Dive into the world of limits, derivatives, integrals, and infinite series. Whether you’re just starting or prepping for advanced exams, I’ve got you covered.</p>
                  </div>
                  <div>
                    <h4>Differential Equations</h4>
                    <p>Unravel the language of change and dynamics. Differential equations are crucial in modeling real-world phenomena in science and engineering.</p>
                  </div>
                  <div>
                    <h4>Discrete Math</h4>
                    <p>Learn about the mathematics of countable sets. Discrete math is essential for computer science and includes topics like graph theory and combinatorics.</p>
                  </div>
                  <div>
                    <h4>Number Theory</h4>
                    <p>Delve into the properties of integers and the relationships between them. Number theory is both beautiful and practical, with applications in cryptography and computer science.</p>
                  </div>
                  <div>
                    <h4>Linear Algebra</h4>
                    <p>Enter the realm of vectors and matrices, where linear algebra provides the structure for modern mathematics and engineering. I'll guide you through its abstract concepts with concrete examples.</p>
                  </div>
                  <div>
                    <h4>Real Analysis</h4>
                    <p>Challenge yourself with the rigorous study of real numbers and real-valued functions. Real analysis lays the groundwork for many areas of mathematics and its applications.</p>
                  </div>
                  <div>
                    <h4>Complex Analysis</h4>
                    <p>Explore the intricate world of complex numbers and functions. Complex analysis is a beautiful and powerful subject with applications in physics, engineering, and more.</p>
                  </div>
                  <div>
                    <h4>Abstract Algebra</h4>
                    <p>Discover the algebraic structures that underlie modern mathematics. Abstract algebra is a broad and fascinating field with connections to many areas of math and science.</p>
                  </div>
                  <div>
                    <p>If there's a subject you don't see here, feel free to contact me to see if it's something I can help you with</p>
                  </div>
                </p>
              </div>
              <div>
                <h2>Online Tutoring</h2>
                <p>
                  <em>Coming Soon</em>
                </p>
              </div>
            </Section>
            <Section heading="Pricing">
              <p>
                My current rate is $50 for a 1-hr session.
              </p>
            </Section>
        </Animation>
      </Page>
    </>
  )
}

export default ServicesPage
