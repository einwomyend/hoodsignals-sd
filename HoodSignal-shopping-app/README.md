# 🛒 Unified Shopping Essentials & Price Alerts App

A comprehensive shopping management application that combines essentials tracking, price alerts, shopping lists, and analytics into one powerful platform. Save money and time by tracking prices across multiple stores and getting notified when your favorite items go on sale!

## ✨ Features

### 📋 **Shopping Essentials Picker**
- Browse and select from 100+ pre-categorized shopping items
- Organize items by categories (Produce, Dairy, Meat, etc.)
- Quick search and filter functionality
- Bulk selection tools
- Export lists to CSV

### 🔔 **Price Alerts**
- Set custom price targets for any product
- Get notified via email, SMS, or push notifications
- Track price history and trends
- Support for multiple stores (Walmart, Kroger, Target, etc.)
- Smart alert recommendations based on historical data

### 📝 **Shopping Lists**
- Create and manage multiple shopping lists
- Share lists with family members
- Real-time collaboration
- Template lists for recurring purchases
- Check off items as you shop

### 📊 **Analytics Dashboard**
- Track your total savings
- View price trends for your favorite items
- See which stores offer the best deals
- Monthly/yearly spending reports
- Predictive price forecasting

### 👤 **User Management**
- Secure authentication with Supabase
- Personalized preferences
- Location-based store recommendations
- Subscription tiers (Free, Basic, Premium)

## 🚀 Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: Context API + React Query
- **Backend**: Supabase (Auth, Database, Real-time)
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod validation

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Supabase account (free tier works)
- Git

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd unified-shopping-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Set up Supabase Database**
   
   Run the following SQL in your Supabase SQL editor to create the required tables

5. **Start the development server**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:5173`

## 🎮 Usage

### Getting Started

1. **Create an Account**: Sign up with your email or use the demo account
2. **Select Your Store**: Choose your preferred shopping location
3. **Pick Your Essentials**: Browse categories and select items you buy regularly
4. **Set Price Alerts**: Define target prices for items you want to track
5. **Create Lists**: Generate shopping lists from your essentials
6. **Track Savings**: Monitor your dashboard for price drops and savings

### Demo Account

To explore the app without creating an account:
- Email: `demo@example.com`
- Password: `demo123456`

## 📱 Features by Subscription Tier

### Free Tier
- Track up to 20 items
- 5 active price alerts
- 3 shopping lists
- Basic analytics

### Basic Tier ($4.99/month)
- Track up to 100 items
- 25 active price alerts
- Unlimited shopping lists
- Advanced analytics
- Email notifications

### Premium Tier ($9.99/month)
- Unlimited item tracking
- Unlimited price alerts
- Real-time price updates
- SMS notifications
- API access
- Priority support

## 🏗️ Project Structure

```
unified-shopping-app/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── ui/          # shadcn/ui components
│   │   ├── Layout.tsx   # Main app layout
│   │   └── ...
│   ├── contexts/        # React contexts
│   │   ├── AuthContext.tsx
│   │   └── AppContext.tsx
│   ├── data/           # Static data (essentials categories)
│   ├── lib/            # Utilities and helpers
│   │   ├── supabase.ts
│   │   └── utils.ts
│   ├── pages/          # Page components
│   │   ├── Dashboard.tsx
│   │   ├── EssentialsPicker.tsx
│   │   ├── PriceAlerts.tsx
│   │   └── ...
│   ├── types/          # TypeScript type definitions
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles
├── public/             # Static assets
├── .env.example        # Environment variables template
├── package.json        # Dependencies
├── tsconfig.json       # TypeScript config
├── vite.config.ts      # Vite configuration
└── tailwind.config.ts  # Tailwind configuration
```

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Set environment variables in Netlify dashboard

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

This project is licensed under the MIT License.

## 🚦 Roadmap

- [ ] Barcode scanning
- [ ] Voice shopping lists
- [ ] Recipe integration
- [ ] Meal planning
- [ ] Budget tracking
- [ ] Store loyalty cards integration
- [ ] Price prediction AI
- [ ] Mobile app (React Native)

---

Built with ❤️ for smart shoppers everywhere!