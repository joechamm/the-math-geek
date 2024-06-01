import { GatsbyFunctionRequest, GatsbyFunctionResponse } from "gatsby";

export default function handler(
  req: GatsbyFunctionRequest,
  res: GatsbyFunctionResponse
) {
  console.log(`Received a submission: ${JSON.stringify(req.body)}`);

  const contactEmail: string = req.body.email;
  const contactFirstName: string = req.body.firstname;
  const contactLastName: string = req.body.lastname;

  console.log(`Received a submission: ${JSON.stringify(req.body)}`);
  res.status(200).json({ message: "Success" });
};
