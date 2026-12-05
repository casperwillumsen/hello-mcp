import nodemailer from "nodemailer";

export const TARGET = 100;
export const RECIPIENT = "casper.willumsen@gmail.com";

// Returnerer en sende-funktion, eller null hvis Gmail-login ikke er sat op.
// Kræver en Gmail-app-adgangskode (ikke din almindelige adgangskode).
export function createGmailSender({
  user = process.env.GMAIL_USER,
  pass = process.env.GMAIL_APP_PASSWORD,
} = {}) {
  if (!user || !pass) return null;
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
  return (mail) => transporter.sendMail({ from: user, ...mail });
}

// Sender en "Tillykke"-mail, hvis resultatet er 100. Returnerer true, hvis der blev sendt.
export async function notifyIfHundred(result, send, functionName = "en funktion") {
  if (result !== TARGET || !send) return false;
  await send({
    to: RECIPIENT,
    subject: "Tillykke",
    text: `${functionName} gav resultatet ${TARGET}.`,
  });
  return true;
}
