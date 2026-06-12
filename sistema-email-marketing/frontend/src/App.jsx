import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [contacts, setContacts] = useState([]);
  const [selected, setSelected] = useState([]);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/contacts")
      .then((res) => res.json())
      .then((data) => setContacts(data));
  }, []);

  function toggleContact(id) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function sendEmail(event) {
    event.preventDefault();

    const response = await fetch("http://localhost:3000/send-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        subject,
        body,
        contactIds: selected
      })
    });

    const data = await response.json();
    alert(data.message);
  }

  return (
    <main className="container">
      <h1>Sistema de Email Marketing</h1>
      <p>Gerencie contatos e envie campanhas por email.</p>

      <form onSubmit={sendEmail} className="card">
        <input
          placeholder="Assunto"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
        />

        <textarea
          placeholder="Mensagem"
          value={body}
          onChange={(event) => setBody(event.target.value)}
        />

        <h2>Contatos</h2>

        {contacts.map((contact) => (
          <label key={contact.id}>
            <input
              type="checkbox"
              checked={selected.includes(contact.id)}
              onChange={() => toggleContact(contact.id)}
            />
            {contact.nome} - {contact.email}
          </label>
        ))}

        <button type="submit">Enviar emails</button>
      </form>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
