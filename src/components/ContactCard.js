function ContactCard({ contact, onDelete }) {
  return (
    <div className="contact-card">
      <div>
        <strong>{contact.fullName}</strong>
        <br />
        {contact.phoneNumber}
        <br />
        {contact.emailAddress || ""}
      </div>
      <button className="delete-btn" onClick={onDelete}>
        Delete
      </button>
    </div>
  );
}

export default ContactCard;
