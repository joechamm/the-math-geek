import { GatsbyFunctionRequest, GatsbyFunctionResponse } from 'gatsby';
import { MongoClient } from 'mongodb';
import nodemailer from 'nodemailer';

const url = 'mongodb+srv://math-geek-test-user:C9oYX9wNTbziDVXr@atlascluster.z1xptdb.mongodb.net';
const dbName = 'atlasTest';
const collectionName = 'mathGeekContacts';

interface ContactFormProps {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: 'joechamm@gmail.com ',
    pass: 'eesr bdqz tsyr hggf'
  }
});

export default async function submitContactForm(req: GatsbyFunctionRequest<ContactFormProps>, res: GatsbyFunctionResponse) {
  if(req.method === 'OPTIONS') {
    res.status(200).json({ message: "Preflight request" });
    return;
  }

  if(req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
    return;
  }

  const { firstName, lastName, email, phone, subject, message } = req.body;

  try {
    // Connect to MongoDB
    const client = new MongoClient(url);
    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    // Insert form data into MongoDB
    const result = await collection.insertOne({
      firstName,
      lastName,
      email,
      phone,
      subject,
      message
    });

    // Send email notification using Nodemailer
    const mailOptions = {
      from: 'joechamm@gmail.com',
      to: email,
      cc: 'joechamm@gmail.com',
      subject: 'Thank you for contacting The Math Geek!',
      text: `Hi ${firstName},\n\nThank you for contacting The Math Geek. We have received your message and will respond as soon as possible.\n\nBest,\nJoseph Cunningham\nThe Math Geek`
    };

    await transporter.sendMail(mailOptions);

    // return success response
    res.status(201).json({ message: "Form submitted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }

}
