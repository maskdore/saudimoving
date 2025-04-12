# سعودي موفينج

A comprehensive directory website for Saudi Arabian moving services, featuring 31,000+ city-service combination pages.

## Overview

سعودي موفينج is a Next.js-based website that provides a comprehensive directory of moving services across Saudi Arabia. The website features dynamic city-service combination pages, Google Places API integration, and a cost calculator to help users find and estimate the cost of moving services.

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
   # MongoDB Credentials
   PRIMARY_MONGODB_PASSWORD=your_primary_mongodb_password
   SECONDARY_MONGODB_PASSWORD=your_secondary_mongodb_password
   
   # MongoDB Connection Strings (optional, will be constructed from username and password if not provided)
   # PRIMARY_MONGODB_URI=your_primary_mongodb_connection_string
   # SECONDARY_MONGODB_URI=your_secondary_mongodb_connection_string
   
   # MongoDB Database Name
   MONGODB_DB=saudimoving
   
   # Use Local MongoDB (set to 'true' to use local MongoDB)
   # USE_LOCAL_MONGODB=true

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

### Vercel Deployment

The project is optimized for deployment on Vercel:

1. Connect your GitHub repository to Vercel
2. Add the following environment variables in the Vercel project settings:
   ```
   # MongoDB Credentials
   PRIMARY_MONGODB_PASSWORD=your_primary_mongodb_password
   SECONDARY_MONGODB_PASSWORD=your_secondary_mongodb_password
   
   # MongoDB Database Name
   MONGODB_DB=saudimoving
   
   # Google Places API
   GOOGLE_PLACES_API_KEY=your_google_places_api_key
   NEXT_PUBLIC_GOOGLE_PLACES_API_KEY=your_google_places_api_key
   
   # Site URL
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   ```

3. Deploy the project

### Manual Deployment

For other hosting providers:

1. Build the project:
   ```bash
   npm run build
   ```

2. Set up the environment variables as described above
3. Deploy the `.next` directory according to your hosting provider's instructions

### MongoDB Connection Issues

If you encounter MongoDB connection issues during deployment, check the following:

1. Ensure your MongoDB Atlas IP access list includes your deployment server's IP address
2. Verify that the MongoDB credentials are correct
3. Check that the TLS/SSL options in `src/lib/db/mongodb.ts` are appropriate for your environment

## License

This project is licensed under the MIT License - see the LICENSE file for details.
