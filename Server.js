require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { Resend } = require("resend");

const app = express();
const PORT = process.env.PORT || 5000;

const resend = new Resend(process.env.RESEND_API_KEY);

app.use(express.json());
app.use(cors());

app.post("/send-review", async (req, res) => {
  const { name, review, date } = req.body;

  try {
    const data = await resend.emails.send({
      from: "Lettuce Cook Reviews <onboarding@resend.dev>",
      to: process.env.OWNER_EMAIL,
      subject: "New Customer Review Submitted",
      text: `A new customer review has been submitted:\n\nName: ${name}\nDate: ${date}\nReview: ${review}`,
    });

    console.log("✅ Email sent:", data);
    res.status(200).json({ message: "Email sent successfully!" });
  } catch (error) {
    console.error("❌ Error sending email:", error);
    res.status(400).json({ message: "Failed to send email." });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
