# Saudi Moving Directory

A comprehensive directory website for Saudi Arabian moving services, featuring 31,000+ city-service combination pages.

## Overview

Saudi Moving Directory is a Next.js-based website that provides a comprehensive directory of moving services across Saudi Arabia. The website features dynamic city-service combination pages, Google Places API integration, and a cost calculator to help users find and estimate the cost of moving services.

## Features

- **Dynamic City-Service Pages**: 31,000+ automatically generated pages for each city-service combination
- **Google Places API Integration**: Real-time data about moving companies with 6-month caching
- **Cost Calculator**: Interactive tool to estimate moving costs
- **Mobile-First Design**: Responsive design optimized for all devices
- **Arabic RTL Support**: Full Arabic language support with Tajawal font
- **SEO Optimized**: Server-side rendering and static site generation for optimal SEO

## Tech Stack

- **Frontend**: Next.js, React, TypeScript, TailwindCSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB
- **API Integration**: Google Places API
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- MongoDB database
- Google Places API key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/saudimoving.git
   cd saudimoving
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory with the following variables:
   ```
   # MongoDB
   MONGODB_URI=your_mongodb_connection_string
   MONGODB_DB=saudimoving

   # Google Places API
   GOOGLE_PLACES_API_KEY=your_google_places_api_key
   NEXT_PUBLIC_GOOGLE_PLACES_API_KEY=your_google_places_api_key

   # Site URL
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

4. Import initial data:
   ```bash
   node src/scripts/import-data.js
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

## Project Structure

- `/src/app`: Next.js app directory with pages and layouts
- `/src/components`: React components
- `/src/lib`: Utility functions and API integrations
- `/src/models`: MongoDB models
- `/src/data`: CSV data files for cities and services
- `/public`: Static assets

## Key Pages

- `/`: Homepage with search functionality
- `/[city]/[service]`: Dynamic city-service pages (e.g., /riyadh/furniture-moving-company)
- `/cities`: Directory of all cities
- `/services`: Directory of all services
- `/calculator`: Moving cost calculator
- `/about`: About page
- `/contact`: Contact page

## Data Sources

- `saudi_Cities.csv`: Contains 313 Saudi cities with Arabic names and English slugs
- `keywords_movers.csv`: Contains 99 moving-related keywords in Arabic with English slugs

## Deployment

The project is optimized for deployment on Vercel:

```bash
npm run build
```

For other hosting providers, build the project and deploy the `.next` directory.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
