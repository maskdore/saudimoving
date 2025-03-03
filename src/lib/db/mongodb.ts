/**
 * MongoDB connection module (STUB)
 * This is a stub file that replaces the actual MongoDB connection.
 * It always returns mock data instead of connecting to a real database.
 */

import { getMockCities, getMockServices } from '../mock-data';

export async function connectToDatabase() {
  console.log('Using mock database connection');
  return {
    db: {
      collection: (name: string) => ({
        find: (query = {}) => ({
          sort: (sortOptions = {}) => ({
            toArray: async () => {
              if (name === 'cities') {
                return getMockCities();
              } else if (name === 'services') {
                return getMockServices();
              }
              return [];
            }
          }),
          limit: (limitNum: number) => ({
            skip: (skipNum: number) => ({
              toArray: async () => {
                if (name === 'cities') {
                  return getMockCities().slice(skipNum, skipNum + limitNum);
                } else if (name === 'services') {
                  return getMockServices().slice(skipNum, skipNum + limitNum);
                }
                return [];
              }
            })
          })
        }),
        findOne: async (query: any) => {
          if (name === 'cities' && query.englishSlug) {
            const cities = getMockCities();
            return cities.find(city => city.englishSlug === query.englishSlug) || null;
          }
          return null;
        }
      })
    },
    client: { close: () => {} }
  };
}

export function setupTTLIndex() {
  console.log('Mock TTL index setup (no-op)');
  return Promise.resolve();
}