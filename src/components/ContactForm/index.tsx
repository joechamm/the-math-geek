import * as React from "react"
import * as styles from "./styles.module.css"
import { useForm } from "react-hook-form"
import { label } from './styles.module.css';
import { LegalSection } from 'gatsby-theme-portfolio-minimal';

interface ContactFormProps {
  firstname: string
  lastname: string
  email: string
  phone: string
  message: string
}

export const ContactForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormProps>()
  const onSubmit = (data: ContactFormProps) => {
    fetch(`/api/form`, {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then(res => res.json())
      .then(body => {
        console.log(`response from API:`, body)
      })
  }

  console.log({ errors })
  console.log(`typedClasses: `, JSON.stringify(styles, null, 2))

  return (
    <div className={styles.container}>
      <form
        className={styles.form}
        name="contact"
        data-netlify="true"
        data-netflify-honeypot="bot-field"
        onSubmit={handleSubmit(onSubmit)}
        method="POST"
        action="https://getform.io/f/lakmngla"
      >
        <input type="hidden" name="form-name" value="contact" />
        <section role="region" aria-labelledby="contact-form-header">
          <h2 id="contact-form-header">Contact Form</h2>
        </section>
        <section role="region" aria-labelledby="contact-info">
          <fieldset>
            <legend>Name</legend>
            <div className={styles.formRow}>
              <div className={styles.formCol25}>
                <label htmlFor="fname">First Name:</label>
              </div>
              <div className={styles.formCol75}>
                <input
                  className={styles.textInput}
                  id="fname"
                  type="text"
                  aria-invalid={errors.firstname ? "true" : "false"}
                  placeholder="First Name..."
                  {...register("firstname", { required: true, maxLength: 80 })}
                />
                {errors.firstname && errors.firstname.type === "required" && (
                  <span role="alert">This is required</span>
                )}
                {errors.firstname && errors.firstname.type === "maxLength" && (
                  <span role="alert">Max length exceeded</span>
                )}
              </div>
            </div>
            <div className={styles.formRow}>
              <div className={styles.formCol25}>
                <label htmlFor="lname">Last Name:</label>
              </div>
              <div className={styles.formCol75}>
                <input
                  className={styles.textInput}
                  id="lname"
                  type="text"
                  aria-invalid={errors.lastname ? "true" : "false"}
                  placeholder="Last Name..."
                  {...register("lastname", { required: true, maxLength: 80 })}
                />
                {errors.lastname && errors.lastname.type === "required" && (
                  <span role="alert">This is required</span>
                )}
                {errors.lastname && errors.lastname.type === "maxLength" && (
                  <span role="alert">Max length exceeded</span>
                )}
              </div>
            </div>
          </fieldset>
          <fieldset>
            <legend>Contact Info</legend>
            <div className={styles.formRow}>
              <div className={styles.formCol25}>
                <label htmlFor="email">Email:</label>
              </div>
              <div className={styles.formCol75}>
                <input
                  className={styles.emailInput}
                  id="email"
                  type="email"
                  placeholder="(required)"
                  aria-invalid={errors.email ? "true" : "false"}
                  {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                />
                {errors.email && errors.email.type === "required" && (
                  <span role="alert">This is required</span>
                )}
                {errors.email && errors.email.type === "pattern" && (
                  <span role="alert">Invalid email</span>
                )}
              </div>
            </div>
            <div className={styles.formRow}>
              <div className={styles.formCol25}>
                <label htmlFor="phone">Phone:</label>
              </div>
              <div className={styles.formCol75}>
                <input
                  className={styles.telInput}
                  id="phone"
                  type="tel"
                  placeholder="(optional)"
                  aria-invalid={errors.phone ? "true" : "false"}
                  {...register("phone", {
                    required: false, })}
                />
                {errors.phone && errors.phone.type === "required" && (
                  <span role="alert">This is required</span>
                )}
                {errors.phone && errors.phone.type === "pattern" && (
                  <span role="alert">Invalid phone number</span>
                )}
              </div>
            </div>
          </fieldset>
        </section>
        <section role="region" aria-labelledby="message">
          <label htmlFor="message">Send Me A Message</label>
          <textarea
            className={styles.textarea}
            id="message"
            aria-invalid={errors.message ? "true" : "false"}
            placeholder="Your message here..."
            rows={5}
            {...register("message", {
              required: false, })}
            >
          </textarea>
        </section>
        <section role="region" aria-labelledby="submit">
          <input className={styles.submitButton} type="submit" />
        </section>
      </form>
    </div>
  )
}
