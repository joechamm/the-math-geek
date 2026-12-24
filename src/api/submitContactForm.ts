import { GatsbyFunctionRequest, GatsbyFunctionResponse } from 'gatsby';

// Sends through the Netlify Email Integration (Mailgun provider), which
// exposes a generated handler per template in ./emails:
//   POST /.netlify/functions/emails/contact-inquiry
//   POST /.netlify/functions/emails/contact-confirmation
// Configure in Netlify (Project configuration > Emails, or env vars):
//   NETLIFY_EMAILS_PROVIDER=mailgun
//   NETLIFY_EMAILS_PROVIDER_API_KEY=<Mailgun API key>
//   NETLIFY_EMAILS_MAILGUN_DOMAIN=<verified Mailgun domain>
//   NETLIFY_EMAILS_MAILGUN_HOST_REGION=non-eu (or eu)
//   NETLIFY_EMAILS_SECRET=<secret the handler checks>
//   SEND_FROM=e.g. joseph@themathgeek.pro
//   CONTACT_TO=where inquiries are delivered (defaults to SEND_FROM)
const sendFrom = process.env.SEND_FROM;
const contactTo = process.env.CONTACT_TO || sendFrom;

interface ContactFormProps {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

async function sendTemplateEmail(
  template: string,
  payload: { from: string; to: string; subject: string; parameters: Record<string, string> },
  siteUrl: string
) {
  const response = await fetch(`${siteUrl}/.netlify/functions/emails/${template}`, {
    headers: {
      'netlify-emails-secret': process.env.NETLIFY_EMAILS_SECRET as string,
      'Content-Type': 'application/json'
    },
    method: 'POST',
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    throw new Error(`Email handler ${template} failed: ${response.status} ${await response.text()}`);
  }
}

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

  // Derive the site origin from the incoming request so this works in
  // production, deploy previews, and netlify dev (where process.env.URL
  // still points at the production site).
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const siteUrl = host ? `${proto}://${host}` : process.env.URL;

  try {
    // Send the inquiry to Joseph
    await sendTemplateEmail('contact-inquiry', {
      from: `${sendFrom}`,
      to: `${contactTo}`,
      subject: subject ? `Contact form: ${subject}` : 'Contact form submission',
      parameters: {
        name: `${firstName} ${lastName || ''}`.trim(),
        email,
        phone: phone || '(not provided)',
        subject: subject || '(none)',
        message
      }
    }, siteUrl as string);

    // Send a confirmation to the visitor
    await sendTemplateEmail('contact-confirmation', {
      from: `${sendFrom}`,
      to: email,
      subject: 'Thank you for contacting The Math Geek!',
      parameters: { name: firstName }
    }, siteUrl as string);

    res.status(201).json({ message: "Form submitted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
}
