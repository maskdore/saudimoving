/**
 * Unified Database Stub Module
 * This is a standalone file that provides mock data implementations.
 * It does not rely on any external database connections.
 */

import { getMockCities, getMockServices, getMockCityBySlug, getMockServiceBySlug } from '../mock-data';

// ObjectId implementation for ID handling
export class ObjectId {
  private id: string;
  
  constructor(id?: string) {
    this.id = id || 'mock-id-' + Date.now() + Math.random().toString(36).substring(2, 15);
  }
  
  toString() {
    return this.id;
  }
  
  toHexString() {
    return this.id;
  }
  
  equals(otherId: ObjectId) {
    return this.id === otherId.toString();
  }
}

// Document and WithId type definitions
export interface Document {
  _id?: string | ObjectId;
  [key: string]: any;
}

export interface WithId<T> {
  _id: string | ObjectId;
  [key: string]: any;
}

// Mock data store for various collections
const mockCollections: Record<string, any[]> = {
  'cities': getMockCities(),
  'services': getMockServices(),
  'reviews': [],
  'replies': [],
  'users': [],
  'places': [],
  'reactions': [],
  'notifications': []
};

// Mock reviews data - adding to collections
function getMockReviews() {
  if (mockCollections.reviews.length === 0) {
    // Initialize with some mock data
    mockCollections.reviews = [
      {
        _id: new ObjectId('review-1'),
        company_id: 'sample-company-id',
        city_id: 'dammam',
        user_id: 'user-1',
        rating: 5,
        title: 'خدمة ممتازة',
        content: 'تجربة رائعة مع هذه الشركة، عمال محترفين وسرعة في الإنجاز',
        status: 'approved',
        created_at: new Date('2023-01-15'),
        updated_at: new Date('2023-01-15'),
        reaction_count: 5
      },
      {
        _id: new ObjectId('review-2'),
        company_id: 'sample-company-id',
        city_id: 'riyadh',
        user_id: 'user-2',
        rating: 4,
        title: 'خدمة جيدة',
        content: 'خدمة جيدة ولكن كان هناك بعض التأخير',
        status: 'approved',
        created_at: new Date('2023-02-20'),
        updated_at: new Date('2023-02-20'),
        reaction_count: 3
      },
      {
        _id: new ObjectId('review-3'),
        company_id: 'sample-company-id',
        city_id: 'dammam',
        user_id: 'user-3',
        rating: 3,
        title: 'خدمة متوسطة',
        content: 'الخدمة كانت متوسطة، هناك مجال للتحسين',
        status: 'approved',
        created_at: new Date('2023-03-10'),
        updated_at: new Date('2023-03-10'),
        reaction_count: 1
      }
    ];
  }
  return mockCollections.reviews;
}

// Mock replies data - adding to collections
function getMockReplies() {
  if (mockCollections.replies.length === 0) {
    mockCollections.replies = [
      {
        _id: new ObjectId('reply-1'),
        review_id: 'review-1',
        user_id: 'company-user-1',
        content: 'شكراً لتقييمكم الإيجابي، نسعد دائماً بخدمتكم',
        created_at: new Date('2023-01-16'),
        updated_at: new Date('2023-01-16')
      },
      {
        _id: new ObjectId('reply-2'),
        review_id: 'review-2',
        user_id: 'company-user-1',
        content: 'نعتذر عن التأخير ونعدكم بتحسين الخدمة',
        created_at: new Date('2023-02-21'),
        updated_at: new Date('2023-02-21')
      }
    ];
  }
  return mockCollections.replies;
}

// Mock users data - adding to collections
function getMockUsers() {
  if (mockCollections.users.length === 0) {
    mockCollections.users = [
      {
        _id: new ObjectId('user-1'),
        name: 'محمد أحمد',
        email: 'mohammed@example.com',
        role: 'user',
        created_at: new Date('2022-12-01'),
        updated_at: new Date('2022-12-01')
      },
      {
        _id: new ObjectId('user-2'),
        name: 'سارة خالد',
        email: 'sarah@example.com',
        role: 'user',
        created_at: new Date('2022-12-15'),
        updated_at: new Date('2022-12-15')
      },
      {
        _id: new ObjectId('company-user-1'),
        name: 'شركة النقل السريع',
        email: 'company@example.com',
        role: 'company',
        created_at: new Date('2022-11-01'),
        updated_at: new Date('2022-11-01')
      }
    ];
  }
  return mockCollections.users;
}

// Initialize additional mock data
getMockReviews();
getMockReplies();
getMockUsers();

/**
 * Main database connection function - returns a stub implementation
 * that provides consistent interface for all database operations
 */
export async function connectToDatabase(collection?: string) {
  console.log(`Using mock database connection for ${collection || 'all collections'}`);
  
  return {
    db: {
      collection: (name: string) => {
        // Get the appropriate collection data
        let collectionData = mockCollections[name] || [];
        
        // Create a query builder to handle database query operations
        const createQueryBuilder = (data: any[] = collectionData) => {
          let filteredData = [...data];
          let sortField: string | null = null;
          let sortDirection: 'asc' | 'desc' = 'asc';
          let limitCount: number | null = null;
          let skipCount: number | null = null;
          
          const queryBuilder = {
            // Query methods
            find: (query = {}) => {
              // Apply filters based on query
              if (Object.keys(query).length > 0) {
                filteredData = filteredData.filter(item => {
                  return Object.entries(query).every(([key, value]) => {
                    if (key === '$or' && Array.isArray(value)) {
                      return (value as any[]).some(orCondition => {
                        return Object.entries(orCondition).some(([orKey, orValue]) => {
                          if (typeof orValue === 'object' && orValue !== null && '$regex' in orValue) {
                            const regex = new RegExp(String(orValue.$regex), (orValue as any).$options || '');
                            return regex.test(String(item[orKey]));
                          }
                          return item[orKey] === orValue;
                        });
                      });
                    }
                    if (key === '$in' && Array.isArray(value)) {
                      return value.includes(item[key]);
                    }
                    return item[key] === value;
                  });
                });
              }
              return queryBuilder;
            },
            
            project: (projection = {}) => {
              // Apply projection to the data
              // If projection has only fields with value 1, it's an inclusion
              // If projection has only fields with value 0, it's an exclusion
              const isInclusion = Object.values(projection).every(v => v === 1);
              const isExclusion = Object.values(projection).every(v => v === 0);
              
              if (isInclusion) {
                // Include only specified fields
                filteredData = filteredData.map(item => {
                  const result: any = {};
                  Object.keys(projection).forEach(key => {
                    if (key in item) {
                      result[key] = item[key];
                    }
                  });
                  return result;
                });
              } else if (isExclusion) {
                // Exclude specified fields
                filteredData = filteredData.map(item => {
                  const result = { ...item };
                  Object.keys(projection).forEach(key => {
                    delete result[key];
                  });
                  return result;
                });
              }
              
              return queryBuilder;
            },
            
            // Sorting, limit, and pagination
            sort: (sortOptions = {}) => {
              const sortEntries = Object.entries(sortOptions);
              if (sortEntries.length > 0) {
                const [field, direction] = sortEntries[0];
                sortField = field;
                sortDirection = direction === -1 ? 'desc' : 'asc';
              }
              return queryBuilder;
            },
            
            limit: (limit: number) => {
              limitCount = limit;
              return queryBuilder;
            },
            
            skip: (skip: number) => {
              skipCount = skip;
              return queryBuilder;
            },
            
            // Result retrieval
            toArray: async () => {
              // Apply sorting if specified
              if (sortField) {
                filteredData.sort((a, b) => {
                  if (a[sortField] < b[sortField]) return sortDirection === 'asc' ? -1 : 1;
                  if (a[sortField] > b[sortField]) return sortDirection === 'asc' ? 1 : -1;
                  return 0;
                });
              }
              
              // Apply pagination
              let result = filteredData;
              if (skipCount !== null) {
                result = result.slice(skipCount);
              }
              if (limitCount !== null) {
                result = result.slice(0, limitCount);
              }
              
              return result;
            }
          };
          
          return queryBuilder;
        };
        
        // Return collection operations
        return {
          find: (query = {}) => createQueryBuilder().find(query),
          
          findOne: async (query: any) => {
            if (name === 'cities' && query.englishSlug) {
              return getMockCityBySlug(query.englishSlug);
            } else if (name === 'services' && query.englishSlug) {
              return getMockServiceBySlug(query.englishSlug);
            } else {
              const result = collectionData.find(item => {
                return Object.entries(query).every(([key, value]) => item[key] === value);
              });
              return result || null;
            }
          },
          
          insertOne: async (doc: any) => {
            // Add _id if not present
            if (!doc._id) {
              doc._id = new ObjectId();
            }
            
            // Add timestamps
            doc.created_at = doc.created_at || new Date();
            doc.updated_at = doc.updated_at || new Date();
            
            // Add to collection
            collectionData.push(doc);
            
            return {
              insertedId: doc._id,
              acknowledged: true
            };
          },
          
          insertMany: async (docs: any[]) => {
            // Process each document
            const insertedIds = docs.map(doc => {
              // Add _id if not present
              if (!doc._id) {
                doc._id = new ObjectId();
              }
              
              // Add timestamps
              doc.created_at = doc.created_at || new Date();
              doc.updated_at = doc.updated_at || new Date();
              
              // Add to collection
              collectionData.push(doc);
              
              return doc._id;
            });
            
            return {
              insertedIds,
              insertedCount: docs.length,
              acknowledged: true
            };
          },
          
          updateOne: async (filter: any, update: any) => {
            // Find the document to update
            const index = collectionData.findIndex(item => {
              return Object.entries(filter).every(([key, value]) => item[key] === value);
            });
            
            if (index === -1) {
              return {
                matchedCount: 0,
                modifiedCount: 0,
                acknowledged: true
              };
            }
            
            // Apply the update
            const doc = collectionData[index];
            
            // Handle $set operator
            if (update.$set) {
              Object.entries(update.$set).forEach(([key, value]) => {
                doc[key] = value;
              });
            }
            
            // Handle $inc operator
            if (update.$inc) {
              Object.entries(update.$inc).forEach(([key, value]) => {
                doc[key] = (doc[key] || 0) + (value as number);
              });
            }
            
            // Handle $push operator
            if (update.$push) {
              Object.entries(update.$push).forEach(([key, value]) => {
                if (!Array.isArray(doc[key])) {
                  doc[key] = [];
                }
                doc[key].push(value);
              });
            }
            
            // Update timestamp
            doc.updated_at = new Date();
            
            // Update the document in the collection
            collectionData[index] = doc;
            
            return {
              matchedCount: 1,
              modifiedCount: 1,
              acknowledged: true
            };
          },
          
          deleteOne: async (filter: any) => {
            // Find the document to delete
            const index = collectionData.findIndex(item => {
              return Object.entries(filter).every(([key, value]) => item[key] === value);
            });
            
            if (index === -1) {
              return {
                deletedCount: 0,
                acknowledged: true
              };
            }
            
            // Remove the document
            collectionData.splice(index, 1);
            
            return {
              deletedCount: 1,
              acknowledged: true
            };
          },
          
          deleteMany: async (filter: any) => {
            // Find all documents to delete
            const initialLength = collectionData.length;
            
            // Remove matching documents
            const newCollectionData = collectionData.filter(item => {
              return !Object.entries(filter).every(([key, value]) => item[key] === value);
            });
            
            // Update the collection
            const deletedCount = initialLength - newCollectionData.length;
            collectionData.length = 0;
            collectionData.push(...newCollectionData);
            
            return {
              deletedCount,
              acknowledged: true
            };
          },
          
          countDocuments: async (query: any = {}) => {
            // If no query is provided, return collection length
            if (Object.keys(query).length === 0) {
              return collectionData.length;
            }
            
            // Filter collection based on query
            return collectionData.filter(item => {
              return Object.entries(query).every(([key, value]) => {
                // Handle nested fields (dot notation)
                if (key.includes('.')) {
                  const parts = key.split('.');
                  let nestedValue = item;
                  for (const part of parts) {
                    if (nestedValue && typeof nestedValue === 'object') {
                      nestedValue = nestedValue[part];
                    } else {
                      return false;
                    }
                  }
                  return nestedValue === value;
                }
                
                // Handle special operators
                if (key === '$or' && Array.isArray(value)) {
                  return (value as any[]).some(orCondition => {
                    return Object.entries(orCondition).some(([orKey, orValue]) => {
                      return item[orKey] === orValue;
                    });
                  });
                }
                
                // For normal fields, just compare values
                return item[key] === value;
              });
            }).length;
          },
          
          aggregate: (pipeline: any[]) => {
            // Simplified aggregation implementation
            let result = [...collectionData];
            
            // Process each pipeline stage
            for (const stage of pipeline) {
              if (stage.$match) {
                // Match stage - filter documents
                result = result.filter(item => {
                  return Object.entries(stage.$match).every(([key, value]) => {
                    return item[key] === value;
                  });
                });
              } else if (stage.$group) {
                // Group stage - simplified implementation
                const groups: Record<string, any> = {};
                const id = stage.$group._id;
                
                // Group documents
                result.forEach(item => {
                  let groupKey;
                  if (typeof id === 'string' && id.startsWith('$')) {
                    // Group by a single field
                    groupKey = String(item[id.substring(1)]);
                  } else {
                    // Default grouping
                    groupKey = 'all';
                  }
                  
                  // Initialize group if not exists
                  if (!groups[groupKey]) {
                    groups[groupKey] = { _id: groupKey };
                    
                    // Initialize accumulators
                    Object.entries(stage.$group).forEach(([key, value]) => {
                      if (key !== '_id') {
                        if (typeof value === 'object' && value !== null) {
                          if ('$sum' in value) {
                            groups[groupKey][key] = 0;
                          } else if ('$avg' in value) {
                            groups[groupKey][key] = { sum: 0, count: 0 };
                          } else if ('$min' in value) {
                            groups[groupKey][key] = Infinity;
                          } else if ('$max' in value) {
                            groups[groupKey][key] = -Infinity;
                          } else if ('$push' in value) {
                            groups[groupKey][key] = [];
                          }
                        }
                      }
                    });
                  }
                  
                  // Update accumulators
                  Object.entries(stage.$group).forEach(([key, value]) => {
                    if (key !== '_id') {
                      if (typeof value === 'object' && value !== null) {
                        if ('$sum' in value) {
                          const fieldToSum = String(value.$sum).startsWith('$')
                            ? item[String(value.$sum).substring(1)] || 0
                            : Number(value.$sum);
                          groups[groupKey][key] += fieldToSum;
                        } else if ('$avg' in value) {
                          const fieldToAvg = String(value.$avg).startsWith('$')
                            ? item[String(value.$avg).substring(1)] || 0
                            : Number(value.$avg);
                          groups[groupKey][key].sum += fieldToAvg;
                          groups[groupKey][key].count += 1;
                        } else if ('$min' in value) {
                          const fieldToMin = String(value.$min).startsWith('$')
                            ? item[String(value.$min).substring(1)] || 0
                            : Number(value.$min);
                          groups[groupKey][key] = Math.min(groups[groupKey][key], fieldToMin);
                        } else if ('$max' in value) {
                          const fieldToMax = String(value.$max).startsWith('$')
                            ? item[String(value.$max).substring(1)] || 0
                            : Number(value.$max);
                          groups[groupKey][key] = Math.max(groups[groupKey][key], fieldToMax);
                        } else if ('$push' in value) {
                          const fieldToPush = String(value.$push).startsWith('$')
                            ? item[String(value.$push).substring(1)]
                            : value.$push;
                          groups[groupKey][key].push(fieldToPush);
                        }
                      }
                    }
                  });
                });
                
                // Convert accumulators to final values
                Object.values(groups).forEach(group => {
                  Object.entries(group).forEach(([key, value]) => {
                    if (key !== '_id' && typeof value === 'object' && value !== null && 'sum' in value && 'count' in value) {
                      group[key] = value.count > 0 ? value.sum / value.count : 0;
                    }
                  });
                });
                
                // Convert groups to array
                result = Object.values(groups);
              }
            }
            
            return {
              toArray: async () => result
            };
          }
        };
      }
    },
    client: {
      close: () => Promise.resolve() // No-op for mock implementation
    }
  };
}

// TTL index setup - no-op for mock implementation
export function setupTTLIndex() {
  console.log('Mock TTL index setup (no-op)');
  return Promise.resolve();
}

// Document finder utility function
export async function findDocuments(collectionName: string, query: any = {}) {
  const { db } = await connectToDatabase();
  return db.collection(collectionName).find(query).toArray();
}

// Document update utility function
export async function updateDocument(collectionName: string, query: any, update: any) {
  const { db } = await connectToDatabase();
  return db.collection(collectionName).updateOne(query, update);
}
