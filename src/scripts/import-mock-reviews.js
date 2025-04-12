#!/usr/bin/env node

/**
 * Script to import mock reviews data into the database
 * This script reads the generated JSON files and inserts the data into the database
 */

const fs = require('fs');
const path = require('path');
const { MongoClient, ObjectId } = require('mongodb');

// MongoDB connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/saudimoving';

// Function to read JSON file
function readJsonFile(filePath) {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error);
    return null;
  }
}

// Main function to import mock reviews
async function importMockReviews() {
  let client;
  
  try {
    // Connect to MongoDB
    console.log(`Connecting to MongoDB at ${MONGODB_URI}...`);
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db();
    
    // Get mock data directory
    const mockDataDir = path.join(__dirname, '../../mock-data');
    
    // Check if mock data directory exists
    if (!fs.existsSync(mockDataDir)) {
      console.error(`Mock data directory ${mockDataDir} does not exist`);
      return;
    }
    
    // Import users
    const usersFile = path.join(mockDataDir, 'users.json');
    if (fs.existsSync(usersFile)) {
      const users = readJsonFile(usersFile);
      if (users && users.length > 0) {
        // Check if users already exist
        const existingUsers = await db.collection('users').find({}).toArray();
        
        if (existingUsers.length < 20) {
          console.log('Importing users...');
          
          // Prepare user documents
          const userDocs = users.map(user => ({
            ...user,
            _id: new ObjectId(),
            createdAt: new Date(user.createdAt),
            updatedAt: new Date(user.updatedAt)
          }));
          
          // Insert users
          const result = await db.collection('users').insertMany(userDocs);
          console.log(`Imported ${result.insertedCount} users`);
        } else {
          console.log('Users already exist in the database, skipping import');
        }
      }
    }
    
    // Import reviews
    const allReviewsFile = path.join(mockDataDir, 'all_reviews.json');
    if (fs.existsSync(allReviewsFile)) {
      const reviews = readJsonFile(allReviewsFile);
      if (reviews && reviews.length > 0) {
        console.log('Importing reviews...');
        
        // Check if reviews already exist
        const existingReviewsCount = await db.collection('reviews').countDocuments();
        
        if (existingReviewsCount < 50) {
          // Prepare review documents
          const reviewDocs = reviews.map(review => ({
            ...review,
            _id: new ObjectId(),
            city_id: review.city_id,
            createdAt: new Date(review.createdAt),
            updatedAt: new Date(review.updatedAt)
          }));
          
          // Insert reviews
          const result = await db.collection('reviews').insertMany(reviewDocs);
          console.log(`Imported ${result.insertedCount} reviews`);
          
          // Import replies
          const repliesDir = path.join(mockDataDir, 'replies');
          if (fs.existsSync(repliesDir)) {
            const replyFiles = fs.readdirSync(repliesDir).filter(file => file.endsWith('.json'));
            
            if (replyFiles.length > 0) {
              console.log('Importing replies...');
              
              let totalReplies = 0;
              
              for (const replyFile of replyFiles) {
                const replies = readJsonFile(path.join(repliesDir, replyFile));
                
                if (replies && replies.length > 0) {
                  // Find the corresponding review
                  const reviewId = replies[0].review_id;
                  const review = reviewDocs.find(r => r._id.toString() === reviewId);
                  
                  if (review) {
                    // Prepare reply documents
                    const replyDocs = replies.map(reply => ({
                      ...reply,
                      _id: new ObjectId(),
                      review_id: review._id,
                      created_at: new Date(reply.created_at),
                      updated_at: new Date(reply.updated_at)
                    }));
                    
                    // Insert replies
                    const result = await db.collection('replies').insertMany(replyDocs);
                    totalReplies += result.insertedCount;
                    
                    // Update review reply count
                    await db.collection('reviews').updateOne(
                      { _id: review._id },
                      { $set: { reply_count: replyDocs.length } }
                    );
                  }
                }
              }
              
              console.log(`Imported ${totalReplies} replies`);
            }
          }
        } else {
          console.log('Reviews already exist in the database, skipping import');
        }
      }
    }
    
    console.log('Mock reviews and replies imported successfully');
  } catch (error) {
    console.error('Error importing mock reviews:', error);
  } finally {
    if (client) {
      await client.close();
      console.log('MongoDB connection closed');
    }
  }
}

// Run the script
importMockReviews().catch(console.error);
