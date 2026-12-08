
require("dotenv").config();

const nodemailer = require("nodemailer");

async function sendEmail() {
    try {
        // Connexion à Gmail
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        // Contenu de l'e-mail
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            subject: "Mon premier e-mail avec Node.js",
            text: "Bonjour ! Ceci est mon premier e-mail envoyé avec Node.js et Nodemailer."
        };

        // Envoi de l'e-mail
        const info = await transporter.sendMail(mailOptions);

        console.log("E-mail envoyé avec succès !");
        console.log("Identifiant :", info.messageId);

    } catch (error) {
        console.log("Erreur lors de l'envoi :", error.message);
    }
}

sendEmail();
