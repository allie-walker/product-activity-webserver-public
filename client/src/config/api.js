// Dynamically determine the API base URL based on the current hostname
export const getApiUrl = () => {
  const hostname = window.location.hostname;
  
  // Map hostnames to their API endpoints
  const apiMap = {
    'localhost': 'http://localhost:3000',
    '127.0.0.1': 'http://localhost:3000',
    '18.116.88.36': 'http://18.116.88.36:3000',
    // Add your domain here once you have one
    // 'yourdomain.com': 'https://yourdomain.com'
  };
  
  // Return the mapped URL, or construct it from hostname
  return apiMap[hostname] || `http://${hostname}:3000`;
};

export const API_URL = getApiUrl();
