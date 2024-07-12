import * as React from "react";
import { useEffect, useState } from "react";


const Contacts: React.FC = () => {
  const [contacts, setContacts] = useState<any[]>([]);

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
        {contacts.map((contact) => {
          return (
            <li key={contact._id}>
              <h2>{contact.name.first} {contact.name.last}</h2>
              <p>Email: {contact.email}</p>
              <p>Phone: {contact.phone}</p>
              <p>Subject: {contact.subject}</p>
              <p>Message: {contact.message}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Contacts;
