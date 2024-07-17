import { GatsbyFunctionRequest, GatsbyFunctionResponse } from 'gatsby';
import { MongoClient } from 'mongodb';
import nodemailer from 'nodemailer';

const mongodbCluster = process.env.MONGODB_CLUSTER;
const mongodbUser = process.env.MONGODB_USER;
const mongodbPassword = process.env.MONGODB_PASSWORD;
const mongodbDatabase = process.env.MONGODB_DB;
const mongodbCollection = process.env.MONGODB_COLLECTION;
const gmailUser = process.env.GMAIL_USERNAME;
const gmailPassword = process.env.GMAIL_PASSWORD;
const sendFrom = process.env.SEND_FROM;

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
    user: `${gmailUser}`,
    pass: `${gmailPassword}`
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
    const url: string = `mongodb+srv://${mongodbUser}:${mongodbPassword}@${mongodbCluster}`;
    const dbName: string = mongodbDatabase as string;
    const collectionName: string = mongodbCollection as string;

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
      from: `${sendFrom}`,
      to: email,
      cc: `${sendFrom}`,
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
