/**
 * Mock data import functions (stub)
 * 
 * These functions replace the actual MongoDB data import functions.
 * They don't perform any database operations and just return success responses.
 */

/**
 * Mock function for importing cities
 */
export async function importCities() {
  console.log('MOCK: Importing cities (no-op)');
  return { success: true, count: 286 };
}

/**
 * Mock function for importing services
 */
export async function importServices() {
  console.log('MOCK: Importing services (no-op)');
  return { success: true, count: 72 };
}

/**
 * Mock function for importing all data
 */
export async function importAllData() {
  console.log('MOCK: Importing all data (no-op)');
  return {
    cities: { success: true, count: 286 },
    services: { success: true, count: 72 },
  };
}
