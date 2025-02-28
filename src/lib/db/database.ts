import { connectToDatabase as connectToMongoDB } from './mongodb';
import * as firestoreDB from './firestore';
import * as admin from 'firebase-admin';

// Type alias for WhereFilterOp
type WhereFilterOp = admin.firestore.WhereFilterOp;

// Environment variable to control which database to use
const USE_FIRESTORE = process.env.USE_FIRESTORE === 'true';

/**
 * Connect to the appropriate database based on configuration
 * @param collectionName Collection name
 */
/**
 * Database connection result
 */
interface DatabaseConnection {
  db: any;
  type: 'mongodb' | 'firestore';
}

// Cache for database connections to avoid repeated initialization
let cachedConnection: DatabaseConnection | null = null;

/**
 * Connect to the appropriate database based on configuration
 * @param collectionName Collection name
 */
export async function connectToDatabase(collectionName?: string): Promise<DatabaseConnection> {
  // Return cached connection if available
  if (cachedConnection) {
    return cachedConnection;
  }

  try {
    if (USE_FIRESTORE) {
      // Use Firestore
      console.log('Using Firestore database');
      firestoreDB.initializeFirestore();
      cachedConnection = { db: firestoreDB, type: 'firestore' };
      return cachedConnection;
    } else {
      // Use MongoDB
      console.log('Using MongoDB database');
      const mongoConnection = await connectToMongoDB(collectionName);
      cachedConnection = { db: mongoConnection.db, type: 'mongodb' };
      return cachedConnection;
    }
  } catch (error) {
    console.error('Database connection error:', error);
    
    // If primary database fails, try the other one as fallback
    try {
      if (USE_FIRESTORE) {
        // Fallback to MongoDB
        console.log('Falling back to MongoDB');
        const mongoConnection = await connectToMongoDB(collectionName);
        cachedConnection = { db: mongoConnection.db, type: 'mongodb' };
        return cachedConnection;
      } else {
        // Fallback to Firestore
        console.log('Falling back to Firestore');
        firestoreDB.initializeFirestore();
        cachedConnection = { db: firestoreDB, type: 'firestore' };
        return cachedConnection;
      }
    } catch (fallbackError) {
      console.error('Fallback database connection error:', fallbackError);
      throw error; // Throw the original error
    }
  }
}

/**
 * Find documents in a collection
 * @param collectionName Collection name
 * @param query Query object or conditions
 * @param limit Maximum number of documents to return
 */
export async function findDocuments(collectionName: string, query: any = {}, limit?: number) {
  const { db, type } = await connectToDatabase(collectionName);
  
  if (type === 'mongodb') {
    // MongoDB query
    const collection = db.collection(collectionName);
    const cursor = collection.find(query);
    
    if (limit) {
      cursor.limit(limit);
    }
    
    return await cursor.toArray();
  } else {
    // Firestore query
    const queries = Object.entries(query).map(([field, value]) => ({
      field,
      operator: '==' as WhereFilterOp,
      value
    }));
    
    return await firestoreDB.queryDocuments(collectionName, queries, limit);
  }
}

/**
 * Find a single document in a collection
 * @param collectionName Collection name
 * @param query Query object or conditions
 */
export async function findOneDocument(collectionName: string, query: any = {}) {
  const { db, type } = await connectToDatabase(collectionName);
  
  if (type === 'mongodb') {
    // MongoDB query
    const collection = db.collection(collectionName);
    return await collection.findOne(query);
  } else {
    // Firestore query
    const queries = Object.entries(query).map(([field, value]) => ({
      field,
      operator: '==' as WhereFilterOp,
      value
    }));
    
    const results = await firestoreDB.queryDocuments(collectionName, queries, 1);
    return results[0] || null;
  }
}

/**
 * Insert a document into a collection
 * @param collectionName Collection name
 * @param document Document to insert
 */
export async function insertDocument(collectionName: string, document: any) {
  const { db, type } = await connectToDatabase(collectionName);
  
  if (type === 'mongodb') {
    // MongoDB insert
    const collection = db.collection(collectionName);
    const result = await collection.insertOne(document);
    return { ...document, _id: result.insertedId };
  } else {
    // Firestore insert
    return await firestoreDB.addDocument(collectionName, document);
  }
}

/**
 * Update a document in a collection
 * @param collectionName Collection name
 * @param query Query to find the document
 * @param update Update operations
 */
export async function updateDocument(collectionName: string, query: any, update: any) {
  const { db, type } = await connectToDatabase(collectionName);
  
  if (type === 'mongodb') {
    // MongoDB update
    const collection = db.collection(collectionName);
    return await collection.updateOne(query, { $set: update });
  } else {
    // Firestore update
    // First find the document
    const queries = Object.entries(query).map(([field, value]) => ({
      field,
      operator: '==' as WhereFilterOp,
      value
    }));
    
    const results = await firestoreDB.queryDocuments(collectionName, queries, 1);
    
    if (results.length === 0) {
      throw new Error('Document not found');
    }
    
    // Non-null assertion since we've checked results.length > 0
    return await firestoreDB.updateDocument(collectionName, results[0]!.id, update);
  }
}

/**
 * Delete a document from a collection
 * @param collectionName Collection name
 * @param query Query to find the document
 */
export async function deleteDocument(collectionName: string, query: any) {
  const { db, type } = await connectToDatabase(collectionName);
  
  if (type === 'mongodb') {
    // MongoDB delete
    const collection = db.collection(collectionName);
    return await collection.deleteOne(query);
  } else {
    // Firestore delete
    // First find the document
    const queries = Object.entries(query).map(([field, value]) => ({
      field,
      operator: '==' as WhereFilterOp,
      value
    }));
    
    const results = await firestoreDB.queryDocuments(collectionName, queries, 1);
    
    if (results.length === 0) {
      throw new Error('Document not found');
    }
    
    // Non-null assertion since we've checked results.length > 0
    return await firestoreDB.deleteDocument(collectionName, results[0]!.id);
  }
}

/**
 * Count documents in a collection
 * @param collectionName Collection name
 * @param query Query object or conditions
 */
export async function countDocuments(collectionName: string, query: any = {}) {
  const { db, type } = await connectToDatabase(collectionName);
  
  if (type === 'mongodb') {
    // MongoDB count
    const collection = db.collection(collectionName);
    return await collection.countDocuments(query);
  } else {
    // Firestore count (no direct count method, so we need to fetch and count)
    const queries = Object.entries(query).map(([field, value]) => ({
      field,
      operator: '==' as WhereFilterOp,
      value
    }));
    
    const results = await firestoreDB.queryDocuments(collectionName, queries);
    return results.length;
  }
}
