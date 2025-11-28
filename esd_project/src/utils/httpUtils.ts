import axios from 'axios';

export class HTTPUtils {
  /**
   * Sends a GET request to the specified URL.
   * @param url The URL to send the request to.
   * @returns A Promise that resolves to the response data.
   */
  static async get(url: string): Promise<any> {
    try {
      const envBase = (import.meta as any).env?.VITE_API_BASE_URL || "http://localhost:8080";

      const base = envBase && String(envBase).trim().length > 0
        ? String(envBase)
        : (typeof window !== 'undefined' && window.location && window.location.port === '5173'
            ? 'http://localhost:8080'
            : '');
      const token = localStorage.getItem('token');
      const response = await axios.get(base + url, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      const err = error as any;
      const msg = err?.response?.data?.message || err?.message || String(error);
      throw new Error(msg);
    }
  }

  /**
   * Sends a POST request to the specified URL with the provided data.
   * @param url The URL to send the request to.
   * @param data The data to send in the request body.
   * @returns A Promise that resolves to the response data.
   */
  static async post(url: string, data?: any): Promise<any> {
    try {
      const envBase = (import.meta as any)?.env?.VITE_API_BASE_URL;
      const base = envBase && String(envBase).trim().length > 0
        ? String(envBase)
        : (typeof window !== 'undefined' && window.location && window.location.port === '5173'
            ? 'http://localhost:8080'
            : '');
      const token = localStorage.getItem('token');
      const response = await axios.post(base + url, data ?? {}, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      const err = error as any;
      const msg = err?.response?.data?.message || err?.message || String(error);
      throw new Error(msg);
    }
  }
}