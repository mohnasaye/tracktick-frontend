import { useState, useEffect } from 'react';
import { countriesService } from '../lib/api/countries';

export const useCountries = (limit = null) => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCountries = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data } = await countriesService.getCountries();

      setCountries(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  console.log({ countries });

  useEffect(() => {
    fetchCountries();
  }, [limit]);

  return {
    countries,
    loading,
    error,
    refetch: fetchCountries,
  };
};
