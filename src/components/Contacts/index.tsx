import * as React from "react";
import { useEffect, useState } from "react";
import { ContactFormProps } from "../ContactForm";
import { Card } from "../Card";

interface ContactsProps {
  contacts: ContactFormProps[];
}

const Contacts: React.FC = () => {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/contacts")
    .then(res => res.json())
    .then(data => setContacts(data))
    .catch(err => console.error('Error fetching contacts: ', err));
  }, []);

  return (
    <div>
      <h1>Contacts</h1>
      <ul>
        {contacts.map((contact) => (
          <li key={contact._id}>
            <Card {...contact} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Contacts;
