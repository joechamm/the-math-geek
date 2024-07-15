import React from 'react';
// import { Form, useForm, Controller, FormSubmitHandler } from 'react-hook-form';
// import { TextField, Button, Select, MenuItem } from '@material-ui/core';

// type FormInputs = {
//   firstName: string;
//   lastName: string;
//   email: string;
//   mobileNumber: string;
//   subject: string;
//   message: string;
// };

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

// export const SimpleForm = () => {
//   const { 
//     control } = useForm<FormInputs>({
//     defaultValues: {
//       firstName: '',
//       lastName: '',
//       email: '',
//       mobileNumber: '',
//       subject: '',
//       message: '',
//     }
//   });

//   const headers: Record<string, string> = {
//     'Content-Type': 'application/json',
//   };

//   const onSubmit: FormSubmitHandler<FormInputs> = async (data) => {
//     const response = await fetch('http://localhost:5000/contacts', {
//       method: 'POST',
//       headers,
//       body: JSON.stringify(data),
//     });
  
//     console.log(response);
//   };

//   const onError = (errors: any) => {
//     console.log(errors);
//   }

//   const onSuccess = (response: any) => {
//     console.log(response);
//     return response;
//   }

//   const validateStatus = (status: number) => {
//     return status >= 200 && status < 300;
//   }

//   const fetchContacts = async () => {
//     const response = await fetch('http://localhost:5000/contacts');
//     const data = await response.json();
//     console.log(data);
//   }
  
//   return (
    
//     <Form 
//       action="http://localhost:5000/contacts"
//       method="post"
//       onSubmit={onSubmit}
//       onError={onError}
//       onSuccess={onSuccess}
//       validateStatus={validateStatus} // validate status code
//     >
//       <Controller
//         name="firstName"
//         control={control}
//         defaultValue=""
//         render={({ field }) => <TextField {...field} label="First Name" />}
//       />
//       <Controller
//         name="lastName"
//         control={control}
//         defaultValue=""
//         render={({ field }) => <TextField {...field} label="Last Name" />}
//       />
//       <Controller
//         name="email"
//         control={control}
//         defaultValue=""
//         render={({ field }) => <TextField {...field} label="Email" type="email" />}
//       />
//       <Controller
//         name="mobileNumber"
//         control={control}
//         defaultValue=""
//         render={({ field }) => <TextField {...field} label="Mobile Number" type="tel" />}
//       />
//       <Controller
//         name="subject"
//         control={control}
//         defaultValue=""
//         render={({ field }) => {
//           return (
//             <Select {...field} label="Subject">
//               {subjects.map((subject) => (
//                 <MenuItem key={subject} value={subject}>
//                   {subject}
//                 </MenuItem>
//               ))}
//             </Select>
//           )
//         }
//       } />
//       <Controller
//         name="message"
//         control={control}
//         defaultValue=""
//         render={({ field }) => <TextField {...field} label="Message" type="text" multiline />}
//       />
//       <Button type="submit">Submit</Button>
//     </Form>
//   );
// }

import { useState } from 'react';
import axios from 'axios';

import * as styles from "./styles.module.css"

let renderCount = 0;

let apiResponse = {
  message: 'No response yet',
};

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


const SimpleForm = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const formData = {
      firstName,
      lastName,
      email,
      phone,
      subject,
      message,
    };

    try {
      // Send POST request to API endpoint
      const response = await axios.post('/api/submitContactForm', formData
        ).then((res) => {
          console.log(res.data);
          // Show success message or redirect to a thank you page
        }).catch((error) => {
          console.error(error);
          // Show error message
        });

      console.log(response);
    } catch (error) {
      console.error(error);
    }
  };

  renderCount++;

  return (
    <div className={styles.container}>
    <div>Render count: {renderCount}</div>
    <div>API response: {apiResponse.message}</div>
    <form
      className={styles.form}
      name="Contact Form"        
      onSubmit={handleSubmit}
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
                placeholder="First Name..."
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
              />            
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
                placeholder="Last Name..."
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
              />             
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
                placeholder="Email..."
                value={email}
                onChange={(event) => setEmail(event.target.value)}               
              />             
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
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />              
            </div>
          </div>
        </fieldset>
      </section>
      <section role="region" aria-labelledby="subject">
        <label htmlFor="subject">Subject</label>
        <select
          className={styles.selectInput}
          id="subject"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}    
        >
          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </section>
      <section role="region" aria-labelledby="message">
        <label htmlFor="message">Send Me A Message</label>
        <textarea
          className={styles.textarea}
          id="message"          
          placeholder="Enter your message here..."
          autoComplete="off"
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          >
        </textarea>
      </section>
      <section role="region" aria-labelledby="submit">
        <input className={styles.submitButton} type="submit">Send</input>        
      </section>
    </form>
  </div>
  )
};

export default SimpleForm;
