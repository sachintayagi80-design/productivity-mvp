import { useState, useEffect } from 'react';

export const useMetrics = (devId) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/metrics/${devId}`)
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      });
  }, [devId]);

  return { data, loading };
};