import { GatsbyFunctionRequest, GatsbyFunctionResponse } from 'gatsby';
import { MongoClient } from 'mongodb';
import nodemailer from 'nodemailer';
// import dotenv from 'dotenv';

// dotenv.config();

// const url = 'mongodb+srv://math-geek-test-user:C9oYX9wNTbziDVXr@atlascluster.z1xptdb.mongodb.net';
// const dbName = 'atlasTest';
// const collectionName = 'mathGeekContacts';

const mongodbCluster = process.env.MONGODB_CLUSTER;
const mongodbUser = process.env.MONGODB_USER;
const mongodbPassword = process.env.MONGODB_PASSWORD;
const mongodbDatabase = process.env.MONGODB_DB;
const mongodbCollection = process.env.MONGODB_COLLECTION;
const gmailUser = process.env.GMAIL_USERNAME;
const gmailPassword = process.env.GMAIL_PASSWORD;
const sendFrom = process.env.SEND_FROM;

console.log(`mongodbCluster: ${mongodbCluster}`);
console.log(`mongodbUser: ${mongodbUser}`);
console.log(`mongodbPassword: ${mongodbPassword}`);
console.log(`mongodbDatabase: ${mongodbDatabase}`);
console.log(`mongodbCollection: ${mongodbCollection}`);
console.log(`gmailUser: ${gmailUser}`);
console.log(`gmailPassword: ${gmailPassword}`);
console.log(`sendFrom: ${sendFrom}`);

interface ContactFormProps {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

// const getGmailUser = (): string => process.env.GMAIL_USER ?? '';

// const getGmailPassword = (): string => process.env.GMAIL_PASSWORD ?? '';

// const getSendFromAddress = (): string => process.env.SEND_FROM ?? '';

// const getMongoDbUrl = (user: string, password: string, cluster: string): string =>
//   `mongodb+srv://${user}:${password}@${cluster}`;

// const getMongoDbUser = (): string => process.env.MONGODB_USER ?? '';

// const getMongoDbPassword = (): string => process.env.MONGODB_PASSWORD ?? '';

// const getMongoDbCluster = (): string => process.env.MONGODB_CLUSTER ?? '';

// const getMongoDbCollectionName = (): string => process.env.MONGODB_COLLECTION ?? '';

// const getMongoDbDatabaseName = (): string => process.env.MONGODB_DB ?? '';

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
    // const user: string = getMongoDbUser();
    // const password: string = getMongoDbPassword();
    // const cluster: string = getMongoDbCluster();
    // if (user.length === 0 || password.length === 0 || cluster.length === 0) {
    //   // DEBUGGING ONLY
    //   console.log('MongoDB credentials: user, password, cluster', user, password, cluster);
    //   // DEBUGGING ONLY
    //   throw new Error('MongoDB credentials not found');
    // }

    // const url: string = getMongoDbUrl(user, password, cluster);
    // const dbName: string = getMongoDbDatabaseName();
    // const collectionName: string = getMongoDbCollectionName();

    // if(dbName.length === 0 || collectionName.length === 0) {
    //   // DEBUGGING ONLY
    //   console.log('MongoDB database, collection: ', dbName, collectionName);
    //   // DEBUGGING ONLY
    //   throw new Error('MongoDB database or collection name not found');
    // }

    // DEBUGGING ONLY
    console.log('MongoDB credentials: user, password, cluster', mongodbUser, mongodbPassword, mongodbCluster);
    console.log('MongoDB database, collection: ', mongodbDatabase, mongodbCollection);
    console.log('Gmail credentials: user, password, sendFrom', gmailUser, gmailPassword, sendFrom);

    const url: string = `mongodb+srv://${mongodbUser}:${mongodbPassword}@${mongodbCluster}`;
    const dbName: string = mongodbDatabase as string;
    const collectionName: string = mongodbCollection as string;

    console.log('MongoDB URL: ', url);
    console.log('MongoDB database: ', dbName);
    console.log('MongoDB collection: ', collectionName);
    console.log('Attemping to connect to MongoDB...');
    const client = new MongoClient(url);
    const db = client.db(dbName);
    const collection = db.collection(collectionName);
    
    console.log('attempting to insert form data into MongoDB...');

    // Insert form data into MongoDB
    const result = await collection.insertOne({
      firstName,
      lastName,
      email,
      phone,
      subject,
      message
    });

    // const gmailUser: string = getGmailUser();
    // const gmailPassword: string = getGmailPassword();
    // const sendFrom: string = getSendFromAddress();

    // if (gmailUser.length === 0 || gmailPassword.length === 0 || sendFrom.length === 0) {
    //   throw new Error('Gmail credentials not found');
    // }

    console.log('Gmail credentials: user, password, sendFrom', gmailUser, gmailPassword, sendFrom);

    // Send email notification using Nodemailer
    const mailOptions = {
      from: `${sendFrom}`,
      to: email,
      cc: `${sendFrom}`,
      subject: 'Thank you for contacting The Math Geek!',
      text: `Hi ${firstName},\n\nThank you for contacting The Math Geek. We have received your message and will respond as soon as possible.\n\nBest,\nJoseph Cunningham\nThe Math Geek`
    };

    console.log(`mailOptions: ${JSON.stringify(mailOptions)}`); 
    console.log('Attempging to send email notification...');

    // Send email notification using Nodemailer
    // const mailOptions = {
    //   from: 'joechamm@gmail.com',
    //   to: email,
    //   cc: 'joechamm@gmail.com',
    //   subject: 'Thank you for contacting The Math Geek!',
    //   text: `Hi ${firstName},\n\nThank you for contacting The Math Geek. We have received your message and will respond as soon as possible.\n\nBest,\nJoseph Cunningham\nThe Math Geek`
    // };

    await transporter.sendMail(mailOptions);

    // return success response
    res.status(201).json({ message: "Form submitted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }

}
