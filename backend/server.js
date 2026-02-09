import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";
const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());

dotenv.config();

app.post("/api/contact", async (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: "Alle Felder erforderlich" });
    }

    const payload = {
        content: "📩 **Neue Kontaktanfrage**",
        embeds: [
            {
                color: 0x4a9eff,
                fields: [
                    { name: "👤 Name", value: name },
                    { name: "📧 Email", value: email },
                    { name: "💬 Nachricht", value: message }
                ],
                timestamp: new Date().toISOString()
            }
        ]
    };

    try {
        await fetch(process.env.DISCORD_WEBHOOK_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Discord Fehler" });
    }
});

app.listen(process.env.PORT || 3001, () => {
    console.log("Backend läuft auf Port 3001");
});

console.log(process.env.PORT)
