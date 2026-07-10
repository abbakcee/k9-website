import express from 'express';
import cors from 'cors';
import path from 'path';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Routes
  app.post('/api/subscribe', async (req, res) => {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    try {
      // In a real application, you would save this to a database
      // Here we send an email notification as requested
      
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER || 'kninesupport@gmail.com',
          pass: process.env.EMAIL_PASS || 'dummy-password'
        }
      });

      const mailOptions = {
        from: process.env.EMAIL_USER || 'kninesupport@gmail.com',
        to: 'kninesupport@gmail.com',
        subject: 'New Newsletter Subscription - K-9',
        text: `You have a new newsletter subscriber: ${email}`
      };

      // We wrap the sendMail in a try-catch to avoid crashing if credentials aren't set
      try {
        if (process.env.EMAIL_PASS) {
          await transporter.sendMail(mailOptions);
        } else {
          console.log(`[Newsletter Simulation] New subscriber: ${email}`);
        }
      } catch (err) {
        console.error('Failed to send email:', err);
        // Continue and return success to user anyway since this is a demo environment constraint
      }

      res.status(200).json({ message: 'Successfully subscribed to newsletter' });
    } catch (error) {
      console.error('Subscription error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // For Express 4.x
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
