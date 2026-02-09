<div align="center">
  <h1>☁️ CloudDB</h1>
  <p><strong>Modern Database Management Platform</strong></p>
  <p>Monitor, analyze, and manage all your databases from one unified platform with real-time insights and enterprise-grade security.</p>
  
  ![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat&logo=next.js)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)
  ![License](https://img.shields.io/badge/License-MIT-green?style=flat)
  ![Build](https://img.shields.io/badge/Build-Passing-brightgreen?style=flat)
</div>

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Screenshots](#-screenshots)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Project Structure](#-project-structure)
- [Database Support](#-database-support)
- [Pricing Tiers](#-pricing-tiers)
- [Contributing](#-contributing)
- [License](#-license)
- [Support](#-support)

---

## ✨ Features

### 🎯 Core Features
- **Real-Time Health Monitoring** - Track database performance, uptime, and resource utilization with live updates
- **Advanced Analytics Dashboard** - Deep insights into query performance with interactive visualizations
- **Multi-Database Support** - Works seamlessly with MongoDB, PostgreSQL, MySQL, Redis, and more
- **Table Explorer** - Browse, query, and manage your data with an intuitive interface
- **Security Shield** - Enterprise-grade security with encryption and access controls
- **Live Metrics** - Real-time visualization of database metrics and performance

### 🏢 Enterprise Features
- **Team Management** - Advanced role-based access control and permissions
- **API Access** - Full programmatic control via REST API
- **SOC 2 Compliance** - Enterprise security standards
- **Global Infrastructure** - Deploy across 30+ regions worldwide
- **Custom SLA** - Dedicated support and custom service level agreements
- **SSO Integration** - Single sign-on with enterprise identity providers

### 💎 Additional Features
- **Beautiful UI/UX** - Modern, responsive design with glass-morphism effects
- **Dark Mode** - Eye-friendly dark theme throughout the application
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Real-time Updates** - Live data refresh without page reloads
- **Comprehensive Settings** - Complete control over your account and databases
- **Audit Logs** - Track all database operations and changes

---

## 🛠 Tech Stack

### Frontend
- **[Next.js 16.1.6](https://nextjs.org/)** - React framework with App Router
- **[React 19.2.3](https://react.dev/)** - UI library
- **[TypeScript 5](https://www.typescriptlang.org/)** - Type-safe development
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first styling
- **[Framer Motion](https://www.framer.com/motion/)** - Smooth animations
- **[Recharts](https://recharts.org/)** - Data visualizations
- **[Lucide Icons](https://lucide.dev/)** - Beautiful icon set

### Backend & Database
- **[MongoDB](https://www.mongodb.com/)** - Primary database with Mongoose ODM
- **[PostgreSQL](https://www.postgresql.org/)** - Relational database support (via pg)
- **[MySQL](https://www.mysql.com/)** - MySQL database support (via mysql2)
- **[Redis](https://redis.io/)** - Caching and real-time features (via ioredis)

### Authentication & Authorization
- **[Clerk](https://clerk.com/)** - Complete user authentication and management

### UI Components
- **[Radix UI](https://www.radix-ui.com/)** - Accessible component primitives
- **[clsx](https://github.com/lukeed/clsx)** - Conditional className utility
- **[tailwind-merge](https://github.com/dcastil/tailwind-merge)** - Merge Tailwind classes

---

## 📸 Screenshots

> **Note:** Add your screenshots here after deployment

```markdown
### Landing Page
![Landing Page](./screenshots/landing.png)

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Database Health Monitoring
![Health Monitoring](./screenshots/health.png)

### Analytics
![Analytics](./screenshots/analytics.png)

### Table Explorer
![Table Explorer](./screenshots/explorer.png)

### Settings
![Settings](./screenshots/settings.png)
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **npm** or **yarn** or **pnpm**
- **MongoDB** instance (local or cloud)
- **Clerk** account for authentication

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/clouddb.git
   cd clouddb
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory (see [Environment Variables](#-environment-variables) section)

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

---

## 🔐 Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# MongoDB (for storing application data)
MONGODB_URI=mongodb://localhost:27017/clouddb
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/clouddb

# Optional: For production deployments
NODE_ENV=development
```

### Getting Clerk Keys

1. Sign up at [Clerk.com](https://clerk.com/)
2. Create a new application
3. Copy the API keys from the dashboard
4. Paste them into your `.env.local` file

### MongoDB Setup

**Local MongoDB:**
```bash
# Install MongoDB locally
# macOS
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community
```

**MongoDB Atlas (Cloud):**
1. Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Replace `MONGODB_URI` in `.env.local`

---

## 📁 Project Structure

```
clouddb/
├── app/
│   ├── (auth)/                      # Authentication routes
│   │   ├── sign-in/
│   │   └── sign-up/
│   ├── (dashboard)/                 # Protected dashboard routes
│   │   ├── dashboard/               # Main dashboard
│   │   ├── databases/               # Database management
│   │   │   └── [databaseId]/        # Individual database view
│   │   ├── plans/                   # Pricing plans
│   │   ├── profile/                 # User profile
│   │   ├── settings/                # Settings page
│   │   └── statistics/              # Statistics overview
│   ├── api/                         # API routes
│   │   └── databases/
│   │       ├── [dbId]/
│   │       │   ├── analytics/       # Database analytics
│   │       │   ├── explore/         # Database explorer
│   │       │   ├── health/          # Health checks
│   │       │   └── tables/          # Table operations
│   │       │       └── [tableName]/
│   │       │           ├── data/    # Table data
│   │       │           ├── rows/    # Row operations
│   │       │           └── schema/  # Schema information
│   │       └── route.ts             # Database CRUD
│   ├── globals.css                  # Global styles
│   ├── layout.tsx                   # Root layout
│   └── page.tsx                     # Landing page
├── components/
│   ├── landing/                     # Landing page components
│   │   ├── LandingHeader.tsx
│   │   ├── HeroSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── PricingSection.tsx
│   │   └── ...
│   ├── Sidebar.tsx                  # Dashboard sidebar
│   └── UpgradeBanner.tsx            # Upgrade prompts
├── lib/
│   ├── db.ts                        # Database connection
│   ├── plan-context.tsx             # Plan state management
│   └── utils.ts                     # Utility functions
├── models/
│   └── Database.ts                  # Database model
├── public/                          # Static assets
├── .env.local                       # Environment variables (not in repo)
├── next.config.ts                   # Next.js configuration
├── package.json                     # Dependencies
├── tailwind.config.ts               # Tailwind configuration
├── tsconfig.json                    # TypeScript configuration
└── README.md                        # This file
```

---

## 🗄️ Database Support

CloudDB supports multiple database types:

| Database | Status | Features |
|----------|--------|----------|
| **MongoDB** | ✅ Full Support | Health checks, analytics, table explorer, CRUD operations |
| **PostgreSQL** | ✅ Full Support | Health checks, analytics, table explorer, CRUD operations |
| **MySQL** | ✅ Full Support | Health checks, analytics, table explorer, CRUD operations |
| **Redis** | 🚧 Partial | Basic connection and key exploration |
| **MariaDB** | 📋 Planned | Coming soon |
| **SQLite** | 📋 Planned | Coming soon |

### Adding a Database

1. Navigate to **Dashboard** → **Add Database**
2. Select your database type
3. Enter connection details:
   - Connection String (recommended)
   - Or individual fields (host, port, username, password, database name)
4. Test the connection
5. Save and start monitoring!

---

## 💰 Pricing Tiers

CloudDB offers flexible pricing tiers to suit different needs:

| Feature | Free | Pro | Advance | Enterprise |
|---------|------|-----|---------|------------|
| **Price** | $0/mo | $29/mo | $99/mo | Custom |
| **Databases** | 5 | 25 | 100 | Unlimited |
| **Storage** | 10GB | 100GB | 500GB | Custom |
| **Queries/month** | 100K | 1M | 10M | Unlimited |
| **Team Members** | 1 | 5 | 20 | Unlimited |
| **Analytics** | Basic | Advanced | Advanced | Advanced |
| **Support** | Community | Email | Priority | Dedicated |
| **Backups** | ❌ | Daily | Hourly | Custom |
| **API Access** | ❌ | ✅ | ✅ | ✅ |
| **SSO** | ❌ | ❌ | ❌ | ✅ |
| **Custom SLA** | ❌ | ❌ | ❌ | ✅ |

---

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

### Ways to Contribute

1. **Report Bugs** - Open an issue with detailed information
2. **Suggest Features** - Share your ideas for improvements
3. **Submit Pull Requests** - Fix bugs or add new features
4. **Improve Documentation** - Help make the docs better
5. **Share Feedback** - Tell us what you think!

### Development Workflow

1. Fork the repository
2. Create a feature branch
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. Make your changes
4. Commit your changes
   ```bash
   git commit -m 'Add amazing feature'
   ```
5. Push to your branch
   ```bash
   git push origin feature/amazing-feature
   ```
6. Open a Pull Request

### Code Style

- Use TypeScript for type safety
- Follow the existing code style
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation as needed

### Running Tests

```bash
npm run lint
```

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2026 CloudDB

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🆘 Support

### Documentation

- **Getting Started Guide** - [Link to docs]
- **API Documentation** - [Link to API docs]
- **Tutorials** - [Link to tutorials]
- **FAQ** - [Link to FAQ]

### Community

- **GitHub Issues** - [Report bugs and request features](https://github.com/yourusername/clouddb/issues)
- **Discussions** - [Join the conversation](https://github.com/yourusername/clouddb/discussions)
- **Discord** - [Join our community](https://discord.gg/yourserver) *(optional)*
- **Twitter** - [@CloudDB](https://twitter.com/clouddb) *(optional)*

### Contact

- **Email** - support@clouddb.com *(replace with actual email)*
- **Website** - [https://clouddb.com](https://clouddb.com)

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Clerk](https://clerk.com/) - Authentication made easy
- [Vercel](https://vercel.com/) - Deployment platform
- [MongoDB](https://www.mongodb.com/) - Database platform
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework
- All our [contributors](https://github.com/ShahjahanAli/clouddb.com/graphs/contributors)

---

## 🗺️ Roadmap

- [x] Multi-database support (MongoDB, PostgreSQL, MySQL)
- [x] Real-time health monitoring
- [x] Advanced analytics dashboard
- [x] Table explorer and data management
- [x] SaaS pricing tiers
- [ ] Advanced query builder
- [ ] Automated backups
- [ ] Alert notifications
- [ ] CLI tool
- [ ] Database migration tools
- [ ] Performance optimization recommendations
- [ ] Mobile app

---

<div align="center">
  <p>Made with ❤️ by the CloudDB Team</p>
  <p>
    <a href="https://github.com/ShahjahanAli/clouddb.com">⭐ Star us on GitHub</a> •
    <a href="https://github.com/ShahjahanAli/clouddb.com/issues">🐛 Report Bug</a> •
    <a href="https://github.com/ShahjahanAli/clouddb.com/issues">✨ Request Feature</a>
  </p>
</div>
