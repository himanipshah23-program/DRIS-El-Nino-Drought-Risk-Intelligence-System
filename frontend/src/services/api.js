// API endpoint selection:
// - Local Vite development uses the Flask server on 127.0.0.1:5000.
// - Production should set VITE_API_BASE_URL to the deployed Flask API URL.
const configuredApiUrl = import.meta.env.VITE_API_BASE_URL?.trim();

const API_BASE_URL = (
  configuredApiUrl ||
  (import.meta.env.DEV
    ? 'http://127.0.0.1:5000/api'
    : '/api')
).replace(/\/$/, '');

async function request(endpoint) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal: controller.signal,
      cache: 'no-store',
    });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(
        `The API request timed out after 15 seconds (${API_BASE_URL}). Check that the Flask backend is running.`
      );
    }

    throw new Error(
      `Cannot connect to the Flask API at ${API_BASE_URL}. Start the backend and check the API URL.`
    );
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    throw new Error(
      `API request failed: ${response.status} ${response.statusText} (${endpoint})`
    );
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      `The API returned a non-JSON response for ${endpoint}. Check the backend URL.`
    );
  }

  return response.json();
}

export async function getHealth() {
  return request('/health');
}

export async function getSummary() {
  return request('/summary');
}

export async function getRegions() {
  return request('/regions');
}

export async function getClimate(region = '') {
  const query = region
    ? `?region=${encodeURIComponent(region)}`
    : '';

  return request(`/climate${query}`);
}

export async function getForecast(region = '') {
  const query = region
    ? `?region=${encodeURIComponent(region)}`
    : '';

  return request(`/forecast${query}`);
}

export async function getDroughtData(region = '') {
  const query = region
    ? `?region=${encodeURIComponent(region)}`
    : '';

  return request(`/drought${query}`);
}

export async function getWaterData(region = '') {
  const query = region
    ? `?region=${encodeURIComponent(region)}`
    : '';

  return request(`/water${query}`);
}

export async function getDashboardData(region = '') {
  const query = region
    ? `?region=${encodeURIComponent(region)}`
    : '';

  return request(`/dashboard${query}`);
}

// Compatibility aliases used by existing components.
export async function getForecastData(region = '') {
  return getForecast(region);
}

export const apiService = {
  getHealth,
  getSummary,
  getRegions,
  getClimate,
  getForecast,
  getForecastData,
  getDroughtData,
  getWaterData,
  getDashboardData,
};
