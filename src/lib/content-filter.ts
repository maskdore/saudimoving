/**
 * Content Filter Utility
 * 
 * This utility provides functions for filtering offensive content and links
 * in user-generated content like reviews and replies.
 */

// List of common Arabic profanity words (simplified for demonstration)
const arabicProfanityList = [
  'كلب', 'حمار', 'غبي', 'احمق', 'خرا', 'زبالة', 'زفت', 'قذر', 'وسخ', 'حقير'
];

// List of common English profanity words (simplified for demonstration)
const englishProfanityList = [
  'ass', 'damn', 'shit', 'fuck', 'bitch', 'cunt', 'dick', 'bastard', 'idiot', 'stupid'
];

// Combined profanity list
const profanityList = [...arabicProfanityList, ...englishProfanityList];

/**
 * Checks if text contains profanity
 * @param text The text to check
 * @returns True if profanity is found, false otherwise
 */
export function containsProfanity(text: string): boolean {
  if (!text) return false;
  
  const lowerText = text.toLowerCase();
  
  // Check for exact matches (with word boundaries)
  for (const word of profanityList) {
    const regex = new RegExp(`\\b${word}\\b`, 'i');
    if (regex.test(lowerText)) {
      return true;
    }
  }
  
  return false;
}

/**
 * Checks if text contains URLs
 * @param text The text to check
 * @returns True if URLs are found, false otherwise
 */
export function containsUrls(text: string): boolean {
  if (!text) return false;
  
  // URL regex pattern
  const urlPattern = /https?:\/\/[^\s]+|www\.[^\s]+\.[^\s]+/gi;
  
  return urlPattern.test(text);
}

/**
 * Filters profanity from text by replacing with asterisks
 * @param text The text to filter
 * @returns Filtered text with profanity replaced by asterisks
 */
export function filterProfanity(text: string): string {
  if (!text) return text;
  
  let filteredText = text;
  
  // Replace profanity with asterisks
  for (const word of profanityList) {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    filteredText = filteredText.replace(regex, '*'.repeat(word.length));
  }
  
  return filteredText;
}

/**
 * Removes URLs from text
 * @param text The text to filter
 * @returns Text with URLs removed
 */
export function removeUrls(text: string): string {
  if (!text) return text;
  
  // URL regex pattern
  const urlPattern = /https?:\/\/[^\s]+|www\.[^\s]+\.[^\s]+/gi;
  
  // Replace URLs with a message
  return text.replace(urlPattern, '[تم إزالة الرابط]');
}

/**
 * Validates and filters content
 * @param text The text to validate and filter
 * @param options Configuration options
 * @returns Object with validation result and filtered text
 */
export function validateAndFilterContent(
  text: string,
  options: {
    allowUrls?: boolean;
    filterProfanity?: boolean;
    minLength?: number;
    maxLength?: number;
  } = {}
): { 
  isValid: boolean; 
  filteredText: string; 
  errors: string[];
} {
  const {
    allowUrls = false,
    filterProfanity: shouldFilterProfanity = true,
    minLength = 0,
    maxLength = Infinity
  } = options;
  
  let filteredText = text;
  const errors: string[] = [];
  
  // Check length
  if (text.length < minLength) {
    errors.push(`النص قصير جدًا. الحد الأدنى هو ${minLength} حرف.`);
  }
  
  if (text.length > maxLength) {
    errors.push(`النص طويل جدًا. الحد الأقصى هو ${maxLength} حرف.`);
  }
  
  // Check for profanity
  if (containsProfanity(text)) {
    errors.push('النص يحتوي على كلمات غير لائقة.');
    
    if (shouldFilterProfanity) {
      filteredText = filterProfanity(filteredText);
    }
  }
  
  // Check for URLs
  if (!allowUrls && containsUrls(text)) {
    errors.push('النص يحتوي على روابط غير مسموح بها.');
    filteredText = removeUrls(filteredText);
  }
  
  return {
    isValid: errors.length === 0,
    filteredText,
    errors
  };
}

/**
 * Advanced content analysis using AI (mock implementation)
 * In a real implementation, this would call an external AI service
 * @param text The text to analyze
 * @returns Analysis result
 */
export async function analyzeContentWithAI(text: string): Promise<{
  isSafe: boolean;
  toxicityScore: number;
  categories: {
    hate: number;
    harassment: number;
    selfHarm: number;
    sexual: number;
    violence: number;
  };
  filteredText: string;
}> {
  // This is a mock implementation
  // In a real app, this would call an external AI service like Google Perspective API
  
  // Simple toxicity detection based on profanity
  const hasProfanity = containsProfanity(text);
  const hasUrls = containsUrls(text);
  
  // Calculate mock toxicity score
  const toxicityScore = hasProfanity ? 0.8 : hasUrls ? 0.4 : 0.1;
  
  // Mock categories
  const categories = {
    hate: hasProfanity ? 0.7 : 0.1,
    harassment: hasProfanity ? 0.6 : 0.1,
    selfHarm: 0.1,
    sexual: hasProfanity ? 0.5 : 0.1,
    violence: hasProfanity ? 0.4 : 0.1
  };
  
  // Filter text
  const filteredText = hasProfanity ? filterProfanity(text) : text;
  const finalText = hasUrls ? removeUrls(filteredText) : filteredText;
  
  return {
    isSafe: toxicityScore < 0.7,
    toxicityScore,
    categories,
    filteredText: finalText
  };
}
