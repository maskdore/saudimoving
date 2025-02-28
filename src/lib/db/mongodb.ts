import { MongoClient, ServerApiVersion, Db } from 'mongodb';

// Primary MongoDB connection (for cities, services, etc.)
const PRIMARY_MONGODB_URI = process.env.PRIMARY_MONGODB_URI || 
  `mongodb+srv://saudimovingcom:${process.env.PRIMARY_MONGODB_PASSWORD || '1ezofjxwnUO2QnEb'}@cluster0.vfvo3.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Secondary MongoDB connection (for places, users, etc.)
const SECONDARY_MONGODB_URI = process.env.SECONDARY_MONGODB_URI || 
  `mongodb+srv://althaqelco:${process.env.SECONDARY_MONGODB_PASSWORD || 'NNxjVquQf9WqXxe4'}@cluster0.0z967.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// For development, use a local MongoDB if available
const USE_LOCAL_MONGODB = process.env.USE_LOCAL_MONGODB === 'true';
const LOCAL_MONGODB_URI = 'mongodb://localhost:27017/saudimoving';

const MONGODB_DB = process.env.MONGODB_DB || 'saudimoving';

// Check if we're in a production environment
const isProd = process.env.NODE_ENV === 'production';

// Connection options
const options = {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
  ssl: true,
  tls: true,
  // Fix for the conflicting TLS options error
  // Use only one of these options, not both
  ...(isProd ? {} : { tlsAllowInvalidCertificates: true }), // Only allow invalid certs in development
  tlsAllowInvalidHostnames: !isProd, // Only allow invalid hostnames in development
  // Remove minVersion and maxVersion as they're not supported
  rejectUnauthorized: isProd, // Reject unauthorized connections in production
  connectTimeoutMS: 30000, // 30 seconds
  socketTimeoutMS: 45000, // 45 seconds
  retryWrites: true,
  w: 'majority',
  // Removed deprecated options:
  // useNewUrlParser: true,
  // useUnifiedTopology: true,
};

// Simplified options for local connections
const localOptions = {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
  connectTimeoutMS: 30000,
  socketTimeoutMS: 45000,
};

// Global MongoDB client promises
let cachedPrimaryClient: MongoClient | null = null;
let cachedPrimaryDb: Db | null = null;

let cachedSecondaryClient: MongoClient | null = null;
let cachedSecondaryDb: Db | null = null;

// Collections to store in the secondary database
const SECONDARY_COLLECTIONS = ['places', 'users', 'analytics', 'logs'];

/**
 * Global function to connect to the primary MongoDB
 */
export async function connectToPrimaryDatabase() {
  // If we already have a connection, use it
  if (cachedPrimaryClient && cachedPrimaryDb) {
    return { client: cachedPrimaryClient, db: cachedPrimaryDb };
  }

  // Use local MongoDB for development if enabled
  const uri = USE_LOCAL_MONGODB ? LOCAL_MONGODB_URI : PRIMARY_MONGODB_URI;
  
  // Use appropriate options based on connection type
  const connectionOptions = USE_LOCAL_MONGODB ? localOptions : options;
  
  // Create a new connection
  const client = new MongoClient(uri, connectionOptions);

  try {
    await client.connect();
    console.log('Connected to Primary MongoDB');
    
    const db = client.db(MONGODB_DB);
    
    // Cache the connection
    cachedPrimaryClient = client;
    cachedPrimaryDb = db;
    
    return { client, db };
  } catch (error) {
    console.error('Primary MongoDB connection error:', error);
    throw error;
  }
}

/**
 * Global function to connect to the secondary MongoDB
 */
export async function connectToSecondaryDatabase() {
  // If we already have a connection, use it
  if (cachedSecondaryClient && cachedSecondaryDb) {
    return { client: cachedSecondaryClient, db: cachedSecondaryDb };
  }

  // Use local MongoDB for development if enabled
  const uri = USE_LOCAL_MONGODB ? LOCAL_MONGODB_URI : SECONDARY_MONGODB_URI;
  
  // Use appropriate options based on connection type
  const connectionOptions = USE_LOCAL_MONGODB ? localOptions : options;
  
  // Create a new connection
  const client = new MongoClient(uri, connectionOptions);

  try {
    await client.connect();
    console.log('Connected to Secondary MongoDB');
    
    const db = client.db(MONGODB_DB);
    
    // Cache the connection
    cachedSecondaryClient = client;
    cachedSecondaryDb = db;
    
    return { client, db };
  } catch (error) {
    console.error('Secondary MongoDB connection error:', error);
    throw error;
  }
}

/**
 * Smart function to connect to the appropriate database based on collection name
 */
export async function connectToDatabase(collectionName?: string) {
  try {
    // If collection name is provided and it's in the secondary list, use secondary DB
    if (collectionName && SECONDARY_COLLECTIONS.includes(collectionName)) {
      return await connectToSecondaryDatabase();
    }
    
    // Otherwise, use primary DB
    return await connectToPrimaryDatabase();
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
    
    // If USE_LOCAL_MONGODB is not enabled, try to use local MongoDB as fallback
    if (!USE_LOCAL_MONGODB) {
      console.log('Attempting to connect to local MongoDB as fallback...');
      
      try {
        const client = new MongoClient(LOCAL_MONGODB_URI, localOptions);
        await client.connect();
        console.log('Connected to local MongoDB (fallback)');
        
        const db = client.db(MONGODB_DB);
        return { client, db };
      } catch (fallbackError) {
        console.error('Failed to connect to local MongoDB fallback:', fallbackError);
        throw error; // Throw the original error
      }
    }
    
    throw error;
  }
}

/**
 * Create TTL index for Google Places API cache
 * This ensures that cached data expires after 180 days (6 months)
 */
export async function setupTTLIndex() {
  try {
    // Places collection is in the secondary database
    const { db } = await connectToSecondaryDatabase();
    
    // Create TTL index on the places collection
    await db.collection('places').createIndex(
      { "createdAt": 1 },
      { expireAfterSeconds: 15552000 } // 180 days in seconds
    );
    
    console.log('TTL index created for places collection');
  } catch (error) {
    console.error('Error creating TTL index:', error);
  }
}
