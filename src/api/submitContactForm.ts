import { GatsbyFunctionRequest, GatsbyFunctionResponse } from 'gatsby';
import nodemailer from 'nodemailer';

// Mail is sent through Mailgun's SMTP relay so the From address can be
// on the themathgeek.pro domain. Configure in Netlify:
//   MAILGUN_SMTP_LOGIN     e.g. postmaster@mg.themathgeek.pro
//   MAILGUN_SMTP_PASSWORD  the SMTP password for that login
//   SEND_FROM              e.g. joseph@themathgeek.pro (verified domain)
//   CONTACT_TO             where inquiries are delivered (defaults to SEND_FROM)
const smtpLogin = process.env.MAILGUN_SMTP_LOGIN;
const smtpPassword = process.env.MAILGUN_SMTP_PASSWORD;
const sendFrom = process.env.SEND_FROM || smtpLogin;
const contactTo = process.env.CONTACT_TO || sendFrom;

interface ContactFormProps {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const transporter = nodemailer.createTransport({
  host: 'smtp.mailgun.org',
  port: 587,
  secure: false,
  auth: {
    user: `${smtpLogin}`,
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
      from: `The Math Geek <${sendFrom}>`,
      to: `${contactTo}`,
      replyTo: email,
      subject: subject ? `Contact form: ${subject}` : 'Contact form submission',
      text: `Name: ${firstName} ${lastName || ''}\nEmail: ${email}\nPhone: ${phone || '(not provided)'}\nSubject: ${subject || '(none)'}\n\n${message}`
    });

    // Send a confirmation to the visitor
    await transporter.sendMail({
      from: `The Math Geek <${sendFrom}>`,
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
