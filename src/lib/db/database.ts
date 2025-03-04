/**
 * Database connection module (STUB)
 * This is a stub file that replaces the actual database connections (MongoDB/Firebase).
 * It always returns mock data instead of connecting to real databases.
 */

import { getMockCities, getMockServices, getMockCityBySlug, getMockServiceBySlug } from '../mock-data';

// Mock ObjectId generator to replace MongoDB ObjectId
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

// Mock reviews data
function getMockReviews() {
  return [
    {
      _id: 'review-1',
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
      _id: 'review-2',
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
      _id: 'review-3',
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

// Mock replies data
function getMockReplies() {
  return [
    {
      _id: 'reply-1',
      review_id: 'review-1',
      user_id: 'company-user-1',
      content: 'شكراً لتقييمكم الإيجابي، نسعد دائماً بخدمتكم',
      created_at: new Date('2023-01-16'),
      updated_at: new Date('2023-01-16')
    },
    {
      _id: 'reply-2',
      review_id: 'review-2',
      user_id: 'company-user-1',
      content: 'نعتذر عن التأخير ونعدكم بتحسين الخدمة',
      created_at: new Date('2023-02-21'),
      updated_at: new Date('2023-02-21')
    }
  ];
}

// Mock users data
function getMockUsers() {
  return [
    {
      _id: 'user-1',
      name: 'محمد أحمد',
      email: 'mohammed@example.com',
      role: 'user',
      created_at: new Date('2022-12-01'),
      updated_at: new Date('2022-12-01')
    },
    {
      _id: 'user-2',
      name: 'سارة خالد',
      email: 'sarah@example.com',
      role: 'user',
      created_at: new Date('2022-12-15'),
      updated_at: new Date('2022-12-15')
    },
    {
      _id: 'company-user-1',
      name: 'شركة النقل السريع',
      email: 'company@example.com',
      role: 'company',
      created_at: new Date('2022-11-01'),
      updated_at: new Date('2022-11-01')
    }
  ];
}

export async function connectToDatabase(collection?: string) {
  console.log(`Using mock database connection for ${collection || 'all collections'}`);
  
  // Create a unified mock database interface that works for both MongoDB and Firestore patterns
  return {
    db: {
      collection: (name: string) => {
        // Store collection data for query operations
        let collectionData: any[] = [];
        
        if (name === 'cities') {
          collectionData = getMockCities();
        } else if (name === 'services') {
          collectionData = getMockServices();
        } else if (name === 'reviews') {
          collectionData = getMockReviews();
        } else if (name === 'replies') {
          collectionData = getMockReplies();
        } else if (name === 'users') {
          collectionData = getMockUsers();
        }
        
        // Create a query builder to handle both MongoDB and Firestore patterns
        const createQueryBuilder = (data: any[] = collectionData) => {
          let filteredData = [...data];
          let sortField: string | null = null;
          let sortDirection: 'asc' | 'desc' = 'asc';
          let limitCount: number | null = null;
          let skipCount: number | null = null;
          
          return {
            // MongoDB style methods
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
              return createQueryBuilder(filteredData);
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
              
              return createQueryBuilder(filteredData);
            },
            
            count: () => {
              return {
                get: async () => {
                  return {
                    data: () => ({ count: filteredData.length }),
                    exists: true
                  };
                }
              };
            },
            sort: (sortOptions = {}) => {
              const sortEntries = Object.entries(sortOptions);
              if (sortEntries.length > 0) {
                const [field, direction] = sortEntries[0];
                sortField = field;
                sortDirection = direction === -1 ? 'desc' : 'asc';
              }
              return createQueryBuilder(filteredData);
            },
            limit: (limit: number) => {
              limitCount = limit;
              return createQueryBuilder(filteredData);
            },
            skip: (skip: number) => {
              skipCount = skip;
              return createQueryBuilder(filteredData);
            },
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
            },
            
            // Firestore style methods
            where: (field: string, operator: string, value: any) => {
              // Filter data based on where condition without modifying the original filteredData
              const newFilteredData = filteredData.filter(item => {
                if (operator === '==') return item[field] === value;
                if (operator === '!=') return item[field] !== value;
                if (operator === '>') return item[field] > value;
                if (operator === '>=') return item[field] >= value;
                if (operator === '<') return item[field] < value;
                if (operator === '<=') return item[field] <= value;
                if (operator === 'in' && Array.isArray(value)) return value.includes(item[field]);
                if (operator === 'not-in' && Array.isArray(value)) return !value.includes(item[field]);
                return false;
              });
              return createQueryBuilder(newFilteredData);
            },
            orderBy: (field: string, direction: 'asc' | 'desc' = 'asc') => {
              sortField = field;
              sortDirection = direction;
              return createQueryBuilder(filteredData);
            },
            offset: (offset: number) => {
              skipCount = offset;
              return createQueryBuilder(filteredData);
            },
            get: async () => {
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
              
              // Format result as Firestore snapshot
              return {
                docs: result.map(doc => ({
                  id: doc._id,
                  data: () => doc,
                  exists: true
                })),
                empty: result.length === 0,
                size: result.length,
                forEach: (callback: Function) => {
                  result.forEach((doc, index) => {
                    callback({
                      id: doc._id,
                      data: () => doc,
                      exists: true
                    }, index);
                  });
                }
              };
            },
            onSnapshot: (callback: Function) => {
              // Simulate a snapshot with the current data
              const snapshot = {
                docs: filteredData.map(doc => ({
                  id: doc._id,
                  data: () => doc,
                  exists: true
                })),
                empty: filteredData.length === 0,
                size: filteredData.length,
                forEach: (cb: Function) => {
                  filteredData.forEach((doc, index) => {
                    cb({
                      id: doc._id,
                      data: () => doc,
                      exists: true
                    }, index);
                  });
                }
              };
              
              // Call the callback with the snapshot
              callback(snapshot);
              
              // Return an unsubscribe function
              return () => {};
            }
          };
        };
        
        return {
          // MongoDB style methods
          find: (query = {}) => {
            const queryBuilder = createQueryBuilder().find(query);
            
            // Add support for chained MongoDB-style methods
            queryBuilder.sort = (sortOptions = {}) => {
              const sortEntries = Object.entries(sortOptions);
              if (sortEntries.length > 0) {
                const [field, direction] = sortEntries[0];
                const sortField = field;
                const sortDirection = direction === -1 ? 'desc' : 'asc';
              }
              return queryBuilder;
            };
            
            queryBuilder.limit = (limit: number) => {
              const limitCount = limit;
              return queryBuilder;
            };
            
            // Add project method to the query builder
            queryBuilder.project = (projection = {}) => {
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
            };
            
            return queryBuilder;
          },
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
                
                // Handle special MongoDB operators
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
          
          // Firestore style methods
          where: (field: string, operator: string, value: any) => {
            // Filter data based on where condition without recursive calls
            const newFilteredData = collectionData.filter(item => {
              if (operator === '==') return item[field] === value;
              if (operator === '!=') return item[field] !== value;
              if (operator === '>') return item[field] > value;
              if (operator === '>=') return item[field] >= value;
              if (operator === '<') return item[field] < value;
              if (operator === '<=') return item[field] <= value;
              if (operator === 'in' && Array.isArray(value)) return value.includes(item[field]);
              if (operator === 'not-in' && Array.isArray(value)) return !value.includes(item[field]);
              return false;
            });
            
            // Create a new query builder with the filtered data
            const queryBuilder = createQueryBuilder(newFilteredData);
            
            // Add count method to the query builder
            queryBuilder.count = () => {
              return {
                get: async () => {
                  return {
                    data: () => ({ count: newFilteredData.length }),
                    exists: true
                  };
                },
                // Support for chained where after count
                where: (field: string, operator: string, value: any) => {
                  // Filter the data based on the where condition
                  const furtherFilteredData = newFilteredData.filter(item => {
                    if (operator === '==') return item[field] === value;
                    if (operator === '!=') return item[field] !== value;
                    if (operator === '>') return item[field] > value;
                    if (operator === '>=') return item[field] >= value;
                    if (operator === '<') return item[field] < value;
                    if (operator === '<=') return item[field] <= value;
                    if (operator === 'in' && Array.isArray(value)) return value.includes(item[field]);
                    if (operator === 'not-in' && Array.isArray(value)) return !value.includes(item[field]);
                    return false;
                  });
                  
                  return {
                    get: async () => {
                      return {
                        data: () => ({ count: furtherFilteredData.length }),
                        exists: true
                      };
                    }
                  };
                }
              };
            };
            
            return queryBuilder;
          },
          orderBy: (field: string, direction: 'asc' | 'desc' = 'asc') => {
            const queryBuilder = createQueryBuilder().orderBy(field, direction);
            return queryBuilder;
          },
          limit: (limit: number) => {
            // Create a new query builder with the limit applied
            const queryBuilder = createQueryBuilder();
            limitCount = limit;
            return queryBuilder;
          },
          offset: (offset: number) => {
            const queryBuilder = createQueryBuilder().offset(offset);
            return queryBuilder;
          },
          count: () => {
            // Create a count object that returns the collection data length
            const countObj = {
              get: async () => {
                return {
                  data: () => ({ count: collectionData.length }),
                  exists: true
                };
              }
            };
            
            // Add where method to the count object to support chaining
            countObj.where = (field: string, operator: string, value: any) => {
              // Filter the data based on the where condition
              const newFilteredData = collectionData.filter(item => {
                if (operator === '==') return item[field] === value;
                if (operator === '!=') return item[field] !== value;
                if (operator === '>') return item[field] > value;
                if (operator === '>=') return item[field] >= value;
                if (operator === '<') return item[field] < value;
                if (operator === '<=') return item[field] <= value;
                if (operator === 'in' && Array.isArray(value)) return value.includes(item[field]);
                if (operator === 'not-in' && Array.isArray(value)) return !value.includes(item[field]);
                return false;
              });
              
              // Return a new count object with the filtered data and maintain the chain
              const newCountObj = {
                get: async () => {
                  return {
                    data: () => ({ count: newFilteredData.length }),
                    exists: true
                  };
                },
                where: function(field: string, operator: string, value: any) {
                  // Further filter the data
                  const furtherFilteredData = newFilteredData.filter(item => {
                    if (operator === '==') return item[field] === value;
                    if (operator === '!=') return item[field] !== value;
                    if (operator === '>') return item[field] > value;
                    if (operator === '>=') return item[field] >= value;
                    if (operator === '<') return item[field] < value;
                    if (operator === '<=') return item[field] <= value;
                    if (operator === 'in' && Array.isArray(value)) return value.includes(item[field]);
                    if (operator === 'not-in' && Array.isArray(value)) return !value.includes(item[field]);
                    return false;
                  });
                  
                  // Return a new count object with the filtered data
                  return {
                    get: async () => {
                      return {
                        data: () => ({ count: furtherFilteredData.length }),
                        exists: true
                      };
                    }
                  };
                }
              };
              
              return newCountObj;
            };
            
            return countObj;
          },
          // Support for chained count method
          // Removed recursive call that was causing stack overflow
          doc: (id: string) => ({
            get: async () => {
              const doc = collectionData.find(item => item._id === id || item.id === id);
              return {
                exists: !!doc,
                data: () => doc || null,
                id: id
              };
            },
            set: async (data: any) => {},
            update: async (data: any) => {},
            delete: async () => {}
          }),
          add: async (data: any) => ({ id: 'mock-id-' + Date.now() })
        };
      }
    },
    client: { close: () => {} },
    // For code that checks the database type
    type: 'mock'
  };
}

export function setupTTLIndex() {
  console.log('Mock TTL index setup (no-op)');
  return Promise.resolve();
}

/**
 * Find all documents in a collection
 * @param collectionName The name of the collection to query
 * @param query Optional query parameters
 * @returns Array of documents
 */
export async function findDocuments(collectionName: string, query: any = {}) {
  console.log(`Finding documents in ${collectionName} with query:`, query);
  const { db } = await connectToDatabase(collectionName);
  const collection = db.collection(collectionName);
  return await collection.find(query).toArray();
}

/**
 * Update a document in a collection
 * @param collectionName The name of the collection
 * @param query Query to find the document to update
 * @param update The update to apply
 * @returns Result of the update operation
 */
export async function updateDocument(collectionName: string, query: any, update: any) {
  console.log(`Updating document in ${collectionName} with query:`, query);
  console.log(`Update data:`, update);
  const { db } = await connectToDatabase(collectionName);
  const collection = db.collection(collectionName);
  
  // Find the document first
  const document = await collection.findOne(query);
  if (!document) {
    console.log(`Document not found in ${collectionName} with query:`, query);
    return null;
  }
  
  // Update the document (in a real DB this would be a proper update operation)
  // For our mock DB, we'll just return a success response
  console.log(`Document updated successfully in ${collectionName}`);
  return { 
    acknowledged: true, 
    modifiedCount: 1,
    matchedCount: 1
  };
}
