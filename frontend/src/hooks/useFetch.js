import { useEffect, useState } from 'react';
import api from '../services/api';

/**
 * Fetches data from a Django API endpoint and tracks loading and error state.
 */
export function useFetch(endpoint, immediate = true) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const execute = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(endpoint);
      setData(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data || err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (immediate && endpoint) {
      execute();
    }
  }, [endpoint, immediate]);

  return { data, loading, error, refetch: execute };
}
