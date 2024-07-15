import * as React from "react";
import { useState } from "react";
import * as styles from "./styles.module.css"
import { useForm, SubmitHandler } from "react-hook-form"
import { navigate } from "gatsby"
import validator from "validator";

export interface ContactFormProps {
  firstName: string
  lastName: string
  email: string
  phone: string
  subject: string
  message: string
}

const subjects = [
  'Algebra', 
  'Geometry', 
  'Trigonometry',
  'Calculus', 
  'Pre-Calculus', 
  'Probability & Statistics', 
  'Physics', 
  'SAT/ACT', 
  'Differential Equations', 
  'Discrete Math', 
  'Number Theory', 
  'Linear Algebra', 
  'Real Analysis', 
  'Complex Analysis', 
  'Abstract Algebra', 
  'Other'
];

let renderCount = 0;

let apiResponse = {
  message: "(no response yet)"
}

// const apiEndpoint = "http://127.0.0.1:5000/contacts";
const apiEndpoint = "/api/submitContactForm";

// helper function to check if form data is valid
const validFormData = (data: ContactFormProps): boolean => {
  if (!validator.isEmail(data.email)) {
    return false;
  }

  if (data.phone) {
    const phone = data.phone.replace(/[-()\s]/g, '');
    if (!validator.isMobilePhone(phone, 'en-US', { strictMode: false})) {
      return false;
    }
  }

  return true;
};

export const ContactForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormProps>();

  const [formData, setFormData] = useState<ContactFormProps>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const onSubmit: SubmitHandler<ContactFormProps> = async (data: ContactFormProps, event) => {
    console.log(`onSubmit data: ${JSON.stringify(data, null, 2)}`);
    event?.preventDefault();
    if (!validFormData(data)) {
      console.error(`Invalid form data: ${JSON.stringify(data, null, 2)}`);
      apiResponse.message = "Invalid form data";
      return;
    }
    const form = event?.target;
    const headers = {
      "Content-Type": "application/json",
    };
    const options = {
      method: "POST",
      headers: headers,
      body: JSON.stringify(data),
    };
    try {
      await fetch(apiEndpoint, options)
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();      
      })
      .then(newUserData => {
        console.log(`response from API:`, newUserData);
        apiResponse.message = "Success!";
        setFormData({ firstName: "", lastName: "", email: "", phone: "", subject: "", message: "" });
        // DEBUG: navigate to allcontacts page
        navigate('/success');
//        navigate('/success');      
      })
      .catch(error => {
        console.error(`Error: ${error}`);
        apiResponse.message = `Error: ${error}`;
        navigate('/error');
      });
    } catch (error) {
      console.error(`Error: ${error}`);
      apiResponse.message = `Error: ${error}`;
      navigate('/error');
    }    
  };    

  // const onSubmit: SubmitHandler<ContactFormProps> = (data: ContactFormProps) => {
  //   console.log(`onSubmit data: ${JSON.stringify(data, null, 2)}`);

  //   fetch(`/api/form`, {
  //     method: "POST",
  //     body: JSON.stringify(data),
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //   })
  //     .then(res => res.json())
  //     .then(body => {
  //       console.log(`response from API:`, body)
  //     })
  // }

//   const onSubmit: SubmitHandler<ContactFormProps> = async (data: ContactFormProps, event) => {
//     console.log(`onSubmit data: ${JSON.stringify(data, null, 2)}`);
//     event?.preventDefault();
//     const form = event?.target;
//     try {
//       await fetch('http://127.0.0.1:5000/contacts', {
//         method: 'POST',
//         body: JSON.stringify(data),
//         headers: {
//           'Content-Type': 'application/json',
//         },
//       })
//       .then(res => res.text())
//       .then(body => {
//         console.log(`response from API:`, body);
//         apiResponse.message = body;
// //        navigate("/success");
//         navigate(form.getAttribute("action"));
//       });
//     } catch (error) {
//       console.error(`Error: ${error}`);
//       apiResponse = { message: `Error: ${error}` };
//       navigate("/error");
//     }   
//   }


  renderCount++;

  return (
    <div className={styles.container}>
      <div>Render count: {renderCount}</div>
      <div>API response: {apiResponse.message}</div>
      <form
        className={styles.form}
        name="Contact Form"        
        onSubmit={handleSubmit(onSubmit)}
        // method="POST"
        // action="/success/"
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
                <label htmlFor="firstname">First Name:</label>
              </div>
              <div className={styles.formCol75}>
                <input
                  className={styles.textInput}
                  id="firstname"
                  type="text"
                  autoComplete="off"
                  aria-invalid={errors.firstName ? "true" : "false"}
                  placeholder="First Name..."
                  {...register("firstName", { required: true, maxLength: 80 })}
                />
                {errors && errors.firstName && errors.firstName.type === "required" && (
                  <span role="alert">This is required</span>
                )}
                {errors && errors.firstName && errors.firstName.type === "maxLength" && (
                  <span role="alert">Max length exceeded</span>
                )}
              </div>
            </div>
            <div className={styles.formRow}>
              <div className={styles.formCol25}>
                <label htmlFor="lastname">Last Name:</label>
              </div>
              <div className={styles.formCol75}>
                <input
                  className={styles.textInput}
                  id="lastname"
                  type="text"
                  autoComplete="off"
                  aria-invalid={errors.lastName ? "true" : "false"}
                  placeholder="Last Name..."
                  {...register("lastName", { required: true, maxLength: 80 })}
                />
                {errors.lastName && errors.lastName.type === "required" && (
                  <span role="alert">This is required</span>
                )}
                {errors.lastName && errors.lastName.type === "maxLength" && (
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
                  autoComplete="off"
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
                  autoComplete="off"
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
        <section role="region" aria-labelledby="subject">
          <label htmlFor="subject">Subject</label>
          <select
            className={styles.selectInput}
            id="subject"
            aria-invalid={errors.subject ? "true" : "false"}
            {...register("subject", {
              required: false, })}
          >
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
          {/* <input
            className={styles.textInput}
            id="subject"
            type="text"
            autoComplete="off"
            aria-invalid={errors.subject ? "true" : "false"}
            placeholder="Subject..."
            {...register("subject", {
              required: false, })}
          /> */}
        </section>
        <section role="region" aria-labelledby="message">
          <label htmlFor="message">Send Me A Message</label>
          <textarea
            className={styles.textarea}
            id="message"
            aria-invalid={errors.message ? "true" : "false"}
            placeholder="Your message here..."
            autoComplete="off"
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
