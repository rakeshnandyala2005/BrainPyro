import fetch from 'node-fetch';

// Add timeout support to fetch
export function fetchWithTimeout(url, options = {}) {
  const { timeout = 30000, ...fetchOptions } = options;
  
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Request timeout after ${timeout}ms`));
    }, timeout);

    fetch(url, fetchOptions)
      .then(resolve)
      .catch(reject)
      .finally(() => clearTimeout(timer));
  });
}

// Replace global fetch
global.fetch = fetchWithTimeout;