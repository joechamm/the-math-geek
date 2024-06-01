import { GatsbyFunctionRequest, GatsbyFunctionResponse } from "gatsby";
import { ContactFormProps } from "../components/ContactForm";

export default function handler(
  req: GatsbyFunctionRequest<ContactFormProps>,
  res: GatsbyFunctionResponse
) {
//  console.log(`Received a submission: ${JSON.stringify(req.body)}`);

  const contactEmail: string = req.body.email;
  const contactFirstName: string = req.body.name.first;
  const contactLastName: string = req.body.name.last;
  const contactPhone: string = req.body.phone;
  const contactMessage: string = req.body.message;

  let responseMessage: string = `Received a submission from ${contactFirstName} ${contactLastName} <${contactEmail}> with phone number ${contactPhone} and message: ${contactMessage}`;

  console.log(`Received a submission: ${JSON.stringify(req.body)}`);
  res.status(200).json({ message: "Success!" + responseMessage });
};
