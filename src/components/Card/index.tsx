import * as React from "react";

import { ContactFormProps } from "../ContactForm";

export const Card: React.FC<ContactFormProps> = (props: ContactFormProps) => {
  return (
    <div>
      <h2>{props.name.first} {props.name.last}</h2>
      <p>Email: {props.email}</p>
      <p>Phone: {props.phone}</p>
      <p>Subject: {props.subject}</p>
      <p>Message: {props.message}</p>
    </div>
  );
}
