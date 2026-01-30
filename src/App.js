import { useState, useEffect } from "react";
import ContactForm from "./components/ContactForm";
import ContactCard from "./components/ContactCard";
import "./styles.css";

const API_URL = "http://localhost:5000/api/contacts";

function App() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Failed to fetch contacts");
      const data = await response.json();
      setContacts(data);
    } catch (error) {
      console.error(error);
      alert("Error loading contacts");
    }
  };

  const addNewContact = async (contactData) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData),
      });
      if (!response.ok) throw new Error("Failed to add contact");
      const savedContact = await response.json();
      setContacts([...contacts, savedContact]);
    } catch (error) {
      console.error(error);
      alert("Error adding contact");
    }
  };

  const removeContact = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?"))
      return;
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete contact");
      setContacts(contacts.filter((contact) => contact._id !== id));
    } catch (error) {
      console.error(error);
      alert("Error deleting contact");
    }
  };

  return (
    <div className="container">
      <h1>Contact Manager</h1>
      <ContactForm onAddContact={addNewContact} />

      <h2>Your Contacts</h2>
      {contacts.length === 0 ? (
        <p>No contacts yet. Add one above!</p>
      ) : (
        contacts.map((contact) => (
          <ContactCard
            key={contact._id}
            contact={contact}
            onDelete={() => removeContact(contact._id)}
          />
        ))
      )}
    </div>
  );
}

export default App;
