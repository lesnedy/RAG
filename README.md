# AfyaCare Health Chatbot Web App

A modern, responsive Health Chatbot UI focused on educational information for:

- HIV/AIDS
- Malaria
- COVID-19
- Chickenpox
- Sexually Transmitted Infections (STDs/STIs)

## Features

- ChatGPT-style conversational interface
- Structured responses: explanation, symptoms, prevention, treatment suggestions
- Safety-first medical disclaimer and emergency guidance
- Responsive mobile + desktop design
- Health-themed UI colors (green, white, blue)
- FAQ section + disease search + quick-reply buttons
- Language support: English and Swahili
- WhatsApp channel shortcut to `+255789611390`

## Trusted Sources

This app references trusted organizations in responses:

- WHO: <https://www.who.int>
- CDC: <https://www.cdc.gov>

> Note: The current implementation uses a simulated local medical knowledge base for demo purposes.
> For production, connect to verified clinical content APIs and implement medical review workflows.

## WhatsApp Integration (Production Options)

The UI includes a direct link:

- <https://wa.me/255789611390>

To implement two-way bot automation in production:

1. Register a WhatsApp Business account.
2. Use WhatsApp Business Platform (Cloud API) or Twilio WhatsApp API.
3. Point webhook events to your backend chatbot service.
4. Add moderation/safety guardrails and human escalation.

## Run locally

Because this is a static web app:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080>.
