import { GatsbyFunctionRequest, GatsbyFunctionResponse } from 'gatsby';
import nodemailer from 'nodemailer';

const smtpUser = process.env.SMTP_USER;
const smtpPassword = process.env.SMTP_PASSWORD;
const sendFrom = process.env.SEND_FROM || smtpUser;
const smtpHost = process.env.SMTP_HOST || process.env.SMTP_ALT_HOST;
const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587;

interface ContactFormProps {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const transporter = nodemailer.createTransport({
  host: smtpHost,
  port: smtpPort,
  secure: false,
  auth: {
    user: `${smtpUser}`,
    pass: `${smtpPassword}`
  }
});

export default async function submitContactForm(req: GatsbyFunctionRequest<ContactFormProps>, res: GatsbyFunctionResponse) {
  if (req.method === 'OPTIONS') {
    res.status(200).json({ message: "Preflight request" });
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
    return;
  }

  const { firstName, lastName, email, phone, subject, message } = req.body || ({} as ContactFormProps);

  if (!firstName || !email || !message) {
    res.status(400).json({ message: "Missing required fields" });
    return;
  }

  try {
    // Send the inquiry to Joseph, with the visitor as reply-to
    await transporter.sendMail({
      from: `${sendFrom}`,
      to: `${sendFrom}`,
      replyTo: email,
      subject: subject ? `Contact form: ${subject}` : 'Contact form submission',
      text: `Name: ${firstName} ${lastName || ''}\nEmail: ${email}\nPhone: ${phone || '(not provided)'}\nSubject: ${subject || '(none)'}\n\n${message}`
    });

    // Send a confirmation to the visitor
    await transporter.sendMail({
      from: `${sendFrom}`,
      to: email,
      subject: 'Thank you for contacting The Math Geek!',
      text: `Hi ${firstName},\n\nThank you for contacting The Math Geek. We have received your message and will respond as soon as possible.\n\nBest,\nJoseph Cunningham\nThe Math Geek`
    });

    res.status(201).json({ message: "Form submitted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
}
