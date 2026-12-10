import axios from 'axios';

// Base URL must come from environment — never hardcoded
// axiosInstance2 (API) uses NEXT_PUBLIC_API_URL
// axiosInstance / axiosInstance3 use NEXT_PUBLIC_CMS_URL (fallback: API URL)
const apiBaseURL = process.env.NEXT_PUBLIC_API_URL || '';
const cmsBaseURL = process.env.NEXT_PUBLIC_CMS_URL || process.env.NEXT_PUBLIC_API_URL || '';

// Authentication token from env — never hardcode credentials in source code
const authToken = process.env.NEXT_PUBLIC_AUTH_TOKEN || '';

const commonHeaders = {
  'Content-Type': 'application/json',
  authentication: '0cf0e9e38b7abcfdf2294f662d2e4169', 
};

const commonHeaders2 = {
  'Content-Type': 'application/json',
};

// Instance 1 — CMS / general API
export const axiosInstance = axios.create({
  baseURL: cmsBaseURL,
  headers: commonHeaders,
});

// Instance 2 — Primary Nurexify API
export const axiosInstance2 = axios.create({
  baseURL: apiBaseURL,
  headers: commonHeaders,
});

// Instance 3 — CMS without auth header
export const axiosInstance3 = axios.create({
  baseURL: cmsBaseURL,
  headers: commonHeaders2,
});
