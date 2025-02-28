import * as admin from 'firebase-admin';

// Firebase service account key (should be stored in environment variables in production)
// This is a placeholder. In production, you should use environment variables to store the service account key.
// The project ID should match the one in the client-side configuration: saudimoving-fdf64
const FIREBASE_SERVICE_ACCOUNT = process.env.FIREBASE_SERVICE_ACCOUNT || `{
  "type": "service_account",
  "project_id": "${process.env.FIREBASE_PROJECT_ID || 'saudimoving-fdf64'}",
  "private_key_id": "${process.env.FIREBASE_PRIVATE_KEY_ID || 'your-private-key-id'}",
  "private_key": "${process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n') || 'your-private-key'}",
  "client_email": "${process.env.FIREBASE_CLIENT_EMAIL || 'your-client-email'}",
  "client_id": "${process.env.FIREBASE_CLIENT_ID || 'your-client-id'}",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "${process.env.FIREBASE_CLIENT_X509_CERT_URL || 'your-cert-url'}"
}`;

// Client-side Firebase configuration (for reference)
// const firebaseConfig = {
//   apiKey: "AIzaSyB2eX_Ebla3NKRxQiorr71xfKc-vleoSW8",
//   authDomain: "saudimoving-fdf64.firebaseapp.com",
//   projectId: "saudimoving-fdf64",
//   storageBucket: "saudimoving-fdf64.firebasestorage.app",
//   messagingSenderId: "200672390405",
//   appId: "1:200672390405:web:2d834a158d44964f7adb6c",
//   measurementId: "G-YTTE27SK9V"
// };

// Global Firestore instance
let firestoreDb: admin.firestore.Firestore | null = null;

/**
 * Initialize Firebase Admin SDK and Firestore
 */
export function initializeFirestore() {
  try {
    // Check if Firebase is already initialized
    if (admin.apps.length === 0) {
      // Initialize Firebase Admin SDK
      let serviceAccount;
      
      try {
        serviceAccount = JSON.parse(FIREBASE_SERVICE_ACCOUNT);
      } catch (error) {
        console.error('Error parsing Firebase service account:', error);
        throw new Error('Invalid Firebase service account configuration');
      }
      
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        databaseURL: `https://${serviceAccount.project_id}.firebaseio.com`
      });
    }
    
    // Get Firestore instance
    firestoreDb = admin.firestore();
    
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
export function convertDocToObject(doc: admin.firestore.DocumentSnapshot) {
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
export function convertQueryToArray(snapshot: admin.firestore.QuerySnapshot) {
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
  queries: { field: string; operator: admin.firestore.WhereFilterOp; value: any }[] = [],
  limit?: number,
  orderBy?: string,
  orderDirection: 'asc' | 'desc' = 'asc'
) {
  const collection = getCollection(collectionName);
  let query: admin.firestore.Query = collection;
  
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
