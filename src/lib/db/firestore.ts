import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';

// Firebase service account key (should be stored in environment variables in production)
const FIREBASE_SERVICE_ACCOUNT = process.env.FIREBASE_SERVICE_ACCOUNT || `{
  "type": "service_account",
  "project_id": "saudimoving-app",
  "private_key_id": "your-private-key-id",
  "private_key": "your-private-key",
  "client_email": "your-client-email",
  "client_id": "your-client-id",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "your-cert-url"
}`;

// Global Firestore instance
let firestoreDb: Firestore | null = null;

/**
 * Initialize Firebase Admin SDK and Firestore
 */
export function initializeFirestore() {
  try {
    // Check if Firebase is already initialized
    if (getApps().length === 0) {
      // Initialize Firebase Admin SDK
      let serviceAccount;
      
      try {
        serviceAccount = JSON.parse(FIREBASE_SERVICE_ACCOUNT);
      } catch (error) {
        console.error('Error parsing Firebase service account:', error);
        throw new Error('Invalid Firebase service account configuration');
      }
      
      initializeApp({
        credential: cert(serviceAccount),
        databaseURL: `https://${serviceAccount.project_id}.firebaseio.com`
      });
    }
    
    // Get Firestore instance
    firestoreDb = getFirestore();
    
    return firestoreDb;
  } catch (error) {
    console.error('Error initializing Firestore:', error);
    throw error;
  }
}

/**
 * Get Firestore instance
 */
export function getFirestoreDb() {
  if (!firestoreDb) {
    return initializeFirestore();
  }
  
  return firestoreDb;
}

/**
 * Get a collection from Firestore
 * @param collectionName Collection name
 */
export function getCollection(collectionName: string) {
  const db = getFirestoreDb();
  return db.collection(collectionName);
}

/**
 * Convert Firestore document to plain object
 * @param doc Firestore document
 */
export function convertDocToObject(doc: FirebaseFirestore.DocumentSnapshot) {
  const data = doc.data();
  
  if (!data) {
    return null;
  }
  
  return {
    id: doc.id,
    ...data
  };
}

/**
 * Convert Firestore query snapshot to array of plain objects
 * @param snapshot Firestore query snapshot
 */
export function convertQueryToArray(snapshot: FirebaseFirestore.QuerySnapshot) {
  return snapshot.docs.map(convertDocToObject).filter(Boolean);
}

/**
 * Add a document to a collection
 * @param collectionName Collection name
 * @param data Document data
 */
export async function addDocument(collectionName: string, data: any) {
  const collection = getCollection(collectionName);
  
  // Add timestamps
  const docData = {
    ...data,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  const docRef = await collection.add(docData);
  return { id: docRef.id, ...docData };
}

/**
 * Get a document by ID
 * @param collectionName Collection name
 * @param id Document ID
 */
export async function getDocument(collectionName: string, id: string) {
  const collection = getCollection(collectionName);
  const doc = await collection.doc(id).get();
  
  return convertDocToObject(doc);
}

/**
 * Update a document
 * @param collectionName Collection name
 * @param id Document ID
 * @param data Document data
 */
export async function updateDocument(collectionName: string, id: string, data: any) {
  const collection = getCollection(collectionName);
  
  // Add updated timestamp
  const docData = {
    ...data,
    updatedAt: new Date()
  };
  
  await collection.doc(id).update(docData);
  return { id, ...docData };
}

/**
 * Delete a document
 * @param collectionName Collection name
 * @param id Document ID
 */
export async function deleteDocument(collectionName: string, id: string) {
  const collection = getCollection(collectionName);
  await collection.doc(id).delete();
  return { id };
}

/**
 * Query documents
 * @param collectionName Collection name
 * @param queries Array of query conditions
 * @param limit Maximum number of documents to return
 * @param orderBy Field to order by
 * @param orderDirection Order direction ('asc' or 'desc')
 */
export async function queryDocuments(
  collectionName: string,
  queries: { field: string; operator: FirebaseFirestore.WhereFilterOp; value: any }[] = [],
  limit?: number,
  orderBy?: string,
  orderDirection: 'asc' | 'desc' = 'asc'
) {
  let query = getCollection(collectionName);
  
  // Apply queries
  queries.forEach(q => {
    query = query.where(q.field, q.operator, q.value);
  });
  
  // Apply order
  if (orderBy) {
    query = query.orderBy(orderBy, orderDirection);
  }
  
  // Apply limit
  if (limit) {
    query = query.limit(limit);
  }
  
  const snapshot = await query.get();
  return convertQueryToArray(snapshot);
}
