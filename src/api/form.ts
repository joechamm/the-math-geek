import { GatsbyFunctionRequest, GatsbyFunctionResponse } from "gatsby";
import { ContactFormProps } from "../components/ContactForm";
import Cors from "cors";

const cors = Cors();

export default async function handler(
  req: GatsbyFunctionRequest<ContactFormProps>,
  res: GatsbyFunctionResponse
) {
//  console.log(`Received a submission: ${JSON.stringify(req.body)}`);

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
  // res.status(200).json({ message: "Success!" + responseMessage });
};
