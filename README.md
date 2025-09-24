# DualCitizenshipRights - Advocacy Platform

A comprehensive web platform advocating for dual citizenship rights for the Indian diaspora. Built with Next.js 15, Prisma, and modern web technologies.

## Features

- 🏛️ **Advocacy Focus**: Dedicated platform for dual citizenship rights awareness
- 👥 **Community Forums**: Discussion spaces for members to share experiences  
- 📰 **News System**: Admin-managed news articles with member engagement (likes/comments)
- 📧 **Contact System**: Direct communication with administrators
- 🔐 **Secure Authentication**: Complete user management with password reset
- 💰 **Donation System**: Support the advocacy cause
- 📱 **Responsive Design**: Works on all devices with Indian flag color theming

## Tech Stack

- **Framework**: Next.js 15.5.3 with App Router
- **Database**: MySQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Email**: SendGrid integration
- **Styling**: Modern CSS with responsive design
- **Deployment**: Vercel-ready with PlanetScale database support

## Getting Started

### Prerequisites

- Node.js 18.18.0 or higher
- MySQL database
- SendGrid account for email functionality

### Installation

1. Clone the repository:
```bash
git clone https://github.com/StanPalantinis/dualcitizenship-platform.git
cd dualcitizenship-platform
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Configure your `.env.local` file with:
   - Database connection string
   - NextAuth secret and URL
   - SendGrid API key and from email

5. Set up the database:
```bash
npx prisma db push
```

6. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
