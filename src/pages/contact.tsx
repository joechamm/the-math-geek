import * as React from "react"
import { useEffect, useState } from "react"
import { GatsbyImage, StaticImage } from "gatsby-plugin-image"
import {
  ContactSection,
  Section,
  Animation,
  Page,
  Seo
} from "gatsby-theme-portfolio-minimal"

import * as styles from "../components/ContactForm/styles.module.css";
import { ContactFormProps } from "../components/ContactForm";
//import { SimpleForm } from "../components/ContactForm/simple";
// import { SocialProfile, SocialProfiles } from "gatsby-theme-portfolio-minimal/src/components/SocialProfiles"
import { ContactForm } from "../components/ContactForm"
// import SimpleForm from "../components/ContactForm/simple";

// // TODO: FixMe

// const ContactPage = () => {
//   return (
//     <>
//       <Seo
//         title="Contact"
//         useTitleTemplate
//         description="Contact Page for Joseph Cunningham, The Math Geek"
//       />
//       <Page useSplashScreenAnimation>
//         <Animation type="fadeIn">
//           <Section sectionId="contact" heading="Contact Me">
//             <div>
//               <p>Contact me for any inquiries or questions. I am always open to new opportunities and challenges.</p>
//             </div>
//             <SimpleForm />
//           </Section>
//         </Animation>
//       </Page>
//     </>
//   )

// }

// export default ContactPage;

const ContactPage = () => {
  return (
    <>
      <Seo
        title="Contact"
        useTitleTemplate
        description="Contact Page for Joseph Cunningham, The Math Geek"
      />
      <Page useSplashScreenAnimation>
        <Animation type="fadeIn">
          <Section sectionId="contact" heading="Contact Me">
            <div>
              <p>Contact me for any inquiries or questions. I am always open to new opportunities and challenges.</p>
            </div>
            <ContactForm  />
          </Section>
        </Animation>
      </Page>
  </>
  )
}

export default ContactPage;

// const subjects = [
//   'Algebra', 
//   'Geometry', 
//   'Trigonometry',
//   'Calculus', 
//   'Pre-Calculus', 
//   'Probability & Statistics', 
//   'Physics', 
//   'SAT/ACT', 
//   'Differential Equations', 
//   'Discrete Math', 
//   'Number Theory', 
//   'Linear Algebra', 
//   'Real Analysis', 
//   'Complex Analysis', 
//   'Abstract Algebra', 
//   'Other'
// ];

// interface IContact {
//   firstname: string;
//   lastname: string;
//   email: string;
//   phone: string;
//   subject: string;
//   message: string;
// }

// const ContactPage = () => {
//   const [value, setValue] = useState<IContact>({
//     firstname: '',
//     lastname: '',
//     email: '',
//     phone: '',
//     subject: '',
//     message: '',
//   });
  
//   const [serverResponse, setServerResponse] = useState('');

//   // Listen to form changes and save them
//   const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
//     setValue({ ...value, [event.target.id]: event.target.value });
//   //  setServerResponse('');
//   }

//   // When the form is submitted, send the form values to our function for processing
//   const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     const response = await window.fetch('/api/contact', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(value),
//     }).then((res) => res.json());
//     setServerResponse(response);
//   }

//   return (
//     <>
//       <Seo
//         title="Contact"
//         useTitleTemplate
//         description="Contact Page for Joseph Cunningham, The Math Geek"
//       />
//       <Page useSplashScreenAnimation>
//         <Section sectionId="contact" heading="Contact Me">
//           <div>
//             <p>Contact me for any inquiries or questions. I am always open to new opportunities and challenges.</p>
//           </div>
//           <div className={styles.container}>
//             <div>Server response: {serverResponse}</div>
//             <form
//               className={styles.form}
//               name="Contact Form"        
//               onSubmit={onSubmit}
//               method="POST"
//               action="/api/contact"
//             >
//               <input type="hidden" name="form-name" value="contact" />
//               <section role="region" aria-labelledby="contact-form-header">
//                 <h2 id="contact-form-header">Contact Form</h2>
//               </section>
//               <section role="region" aria-labelledby="contact-info">
//                 <fieldset>
//                   <legend>Name</legend>
//                   <div className={styles.formRow}>
//                     <div className={styles.formCol25}>
//                       <label htmlFor="firstname">First Name:</label>
//                     </div>
//                     <div className={styles.formCol75}>
//                       <input
//                         className={styles.textInput}
//                         id="firstname"
//                         type="text"
//                         autoComplete="off"
//                         placeholder="First Name..."
//                         value={value.firstname}
//                         onChange={handleChange}
//                       />                     
//                     </div>
//                   </div>
//                   <div className={styles.formRow}>
//                     <div className={styles.formCol25}>
//                       <label htmlFor="lastname">Last Name:</label>
//                     </div>
//                     <div className={styles.formCol75}>
//                       <input
//                         className={styles.textInput}
//                         id="lastname"
//                         type="text"
//                         autoComplete="off"                        
//                         placeholder="Last Name..."
//                         value={value.lastname}
//                         onChange={handleChange}
//                       />                    
//                     </div>
//                   </div>
//                 </fieldset>
//                 <fieldset>
//                   <legend>Contact Info</legend>
//                   <div className={styles.formRow}>
//                     <div className={styles.formCol25}>
//                       <label htmlFor="email">Email:</label>
//                     </div>
//                     <div className={styles.formCol75}>
//                       <input
//                         className={styles.emailInput}
//                         id="email"
//                         type="email"
//                         autoComplete="off"
//                         placeholder="(required)"
//                         value={value.email}
//                         onChange={handleChange}                        
//                       />                      
//                     </div>
//                   </div>
//                   <div className={styles.formRow}>
//                     <div className={styles.formCol25}>
//                       <label htmlFor="phone">Phone:</label>
//                     </div>
//                     <div className={styles.formCol75}>
//                       <input
//                         className={styles.telInput}
//                         id="phone"
//                         type="tel"
//                         placeholder="(optional)"
//                         autoComplete="off"
//                         value={value.phone || ``}
//                         onChange={handleChange}
//                       />
//                     </div>
//                   </div>
//                 </fieldset>
//               </section>
//               <section role="region" aria-labelledby="subject">
//                 <label htmlFor="subject">Subject</label>
//                 <select
//                   className={styles.selectInput}
//                   id="subject"
//                   value={value.subject}
//                 >
//                   {subjects.map((subject) => (
//                     <option key={subject} value={subject}>
//                       {subject}
//                     </option>
//                   ))}
//                 </select>
//               </section>
//               <section role="region" aria-labelledby="message">
//                 <label htmlFor="message">Send Me A Message</label>
//                 <textarea
//                   className={styles.textarea}
//                   id="message"                  
//                   placeholder="Your message here..."
//                   autoComplete="off"
//                   rows={5}
//                   value={value.message}
//                   >
//                 </textarea>
//               </section>
//               <section role="region" aria-labelledby="submit">
//                 <input className={styles.submitButton} type="submit" />
                
//               </section>
//             </form>
//           </div>
//         </Section>
//       </Page>
//     </>
//   )
// }

// export default ContactPage
