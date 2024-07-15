import { GatsbyFunctionRequest, GatsbyFunctionResponse } from "gatsby";
import Cors from "cors";
import fetch from "node-fetch";
import validator from "validator";
import { ContactFormProps } from "../components/ContactForm";

const cors = Cors();

const validFormData = (data: ContactFormProps): boolean => {
  // first check if the required fields are present
  if(!data.name?.first || !data.name?.last || !data.email) {
    return false;
  }

  // check if the name is empty
  if(validator.isEmpty(data.name.first) || validator.isEmpty(data.name.last)) {
    return false;
  }

  // check if the email is valid
  if(!validator.isEmail(data.email)) {
    return false;
  }

  // if the phone is present, check if it is valid
  if(data.phone) {
    // remove dashes, spaces, and parentheses
    const phone = data.phone.trim().replace(/[-()\s]/g, '');
    if(!validator.isMobilePhone(phone, 'en-US', { strictMode: false })) {
      return false;
    }
  }

  return true;
};

export default async function handler(
  req: GatsbyFunctionRequest<ContactFormProps>,
  res: GatsbyFunctionResponse
) {
  // DEBUGGING
  console.log(`-- ${handler.name} -- ${Date.now()} -- Request: ${JSON.stringify(req)}`);
  if (req.method === 'OPTIONS') {
    res.status(200).json({ message: "Preflight request" });
    return;
  }

  if(req.method !== 'POST') {
    res.status(405).json({ message: "Method not allowed" });
    return;
  }

  // Run Cors middleware and handle errors
  await new Promise((resolve, reject) => {
    cors(req, res, result => {
      if( result instanceof Error ) {
        return reject(result);
      }

      resolve(result);
    });
  });

  // validate the form data
  if(!validFormData(req.body)) {
    return res.status(400).json({ message: "Invalid form data" });
  }

  // POST data to authenticated API endpoint
  const url = 'http://localhost:5000/contacts';
  const headers = {
    'Content-Type': 'application/json',
  };

  const data = JSON.stringify({
    name: {
      first: req.body.name.first,
      last: req.body.name.last,
    },
    email: req.body.email,
    phone: req.body.phone,
    subject: req.body.subject,
    message: req.body.message,
  });

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: data,
    }).then(res => {
      if(res.ok) {
        return res.json();
      }
      throw new Error('Network response was not ok');
    });
    
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ message: error });
  }
}
