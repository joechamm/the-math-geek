import { GatsbyFunctionRequest, GatsbyFunctionResponse } from "gatsby";
import { ContactFormProps } from "../components/ContactForm";
import Cors from "cors";
import fetch from "node-fetch";

const cors = Cors();

export default async function handler(
  req: GatsbyFunctionRequest<ContactFormProps>,
  res: GatsbyFunctionResponse
) {
/* //  console.log(`Received a submission: ${JSON.stringify(req.body)}`);

  // const alternativeEndpoint: string = "http://127.0.0.1:5000/contact";
  // const alternativeResponse = await fetch(alternativeEndpoint, {
  //   method: "POST",
  //   body: JSON.stringify(req.body),
  //   headers: {
  //     "Content-Type": "application/json",
  //   },
  // });
  
  // console.log(`Received alternative response: ${JSON.stringify(alternativeResponse)}`);

  // const contactEmail: string = req.body.email;
  // const contactFirstName: string = req.body.name.first;
  // const contactLastName: string = req.body.name.last;
  // const contactPhone: string = req.body.phone;
  // const contactSubject: string = req.body.subject;
  // const contactMessage: string = req.body.message;

  // let responseMessage: string = `Received a submission from ${contactFirstName} ${contactLastName} <${contactEmail}> with phone number ${contactPhone} for subject ${contactSubject} and message: ${contactMessage}`;

  // console.log(`Received a submission: ${JSON.stringify(req.body)}`);
  // res.status(200).json({ message: "Success!" + responseMessage }); */
  // POST data to authenticated API endpoint

  /// DEBUGGING ///
  console.log(`-- ${handler.name} -- ${Date.now()} -- Request: ${JSON.stringify(req)}`);
  /// DEBUGGING ///

  const url = 'http://127.0.0.1:5000/contact';

  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*', // CORS
    'Access-Control-Allow-Methods': 'POST', // CORS
    'Access-Control-Allow-Headers': '*', // CORS
    'Allow': 'POST'
  };

  const data = {
    name: {
      first: req.body.name.first,
      last: req.body.name.last,
    },
    email: req.body.email,
    phone: req.body.phone,
    subject: req.body.subject,
    message: req.body.message,
  };

  res.setHeader('Allow', 'POST');
  res.setHeader('Access-Control-Allow-Origin', '*'); // CORS
  res.setHeader('Access-Control-Allow-Methods', 'POST'); // CORS
  res.setHeader('Access-Control-Allow-Headers', '*'); // CORS
  res.setHeader('Content-Type', 'application/json');
  
  try {
    const result = await fetch(url, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(data),
    }).then(response => {
      console.log(`-- fetch response -- ${Date.now()} -- ${JSON.stringify(response)}`);
      return response.json();
    });
    console.log(`-- fetch result -- ${Date.now()} -- ${JSON.stringify(result)}`);
    res.status(201).json({ message: 'Success!', result: JSON.stringify(result) });
  } catch (error) {
    console.error(`-- fetch error -- ${Date.now()} -- ${error}`);
    res.status(500).json({ message: 'Error!' });
  }

};
