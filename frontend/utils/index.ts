/**
 * Utility functions for the VectorShift Pipeline Builder
 */

/**
 * Generates a deep clone of an object using structured cloning.
 * Safer than JSON.parse(JSON.stringify()) for complex objects.
 */
export function deepClone<T>(obj: T): T {
  // Use structuredClone if available (modern browsers), fallback to JSON method
  if (typeof structuredClone === 'function') {
    return structuredClone(obj);
  }
  
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Debounces a function call to prevent excessive executions.
 * Useful for search inputs or resize handlers.
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

/**
 * Generates a random ID string for nodes.
 * More robust than simple incrementing counters.
 */
export function generateId(prefix = 'id'): string {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substring(2, 8);
  return `${prefix}-${timestamp}-${randomPart}`;
}

/**
 * Validates if a string is a valid node type.
 */
export function isValidNodeType(type: string): boolean {
  const validTypes = [
    'inputNode', 'outputNode', 'llmNode', 'textNode',
    'mathNode', 'dateNode', 'logNode', 'randomNode', 'apiCallNode'
  ];
  return validTypes.includes(type);
}