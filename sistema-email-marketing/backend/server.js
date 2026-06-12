import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const contatos = [
  { id: 1, nome: "Cliente Exemplo", email: "cliente@email.com" },
  { id: 2, nome: "Empresa Teste", email: "contato@empresa.com" }
];

app.get("/contacts", (req, res) => {
  res.json(contatos);
});

app.post("/send-email", async (req, res) => {
  const { subject, body, contactIds } = req.body;

  const selecionados = contatos.filter((contato) =>
    contactIds.includes(contato.id)
  );

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  for (const contato of selecionados) {
    await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to: contato.email,
      subject,
      text: body
    });
  }

  res.json({
    message: "Emails enviados com sucesso",
    total: selecionados.length
  });
});

app.listen(3000, () => {
  console.log("Backend rodando em http://localhost:3000");
});
