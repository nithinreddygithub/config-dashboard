import { useState, useEffect } from 'react';
import { dataSourceRegistry } from '../data/mockData';

interface UseDataSourceResult<T = any> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface DateRange {
  startDate: Date;
  endDate: Date;
}

// Fetches data for a widget by dataSource key
// Simulates an API call 
export function useDataSource<T = any>(
  dataSource: string,
  delay: number = 500,
  dateRange?: DateRange
): UseDataSourceResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      try {
        if (dataSourceRegistry[dataSource]) {
          const rawData = dataSourceRegistry[dataSource] as T;

          setData(rawData);
        } else {
          setError(`Data source "${dataSource}" not found`);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [dataSource, delay, dateRange]);

  return { data, loading, error };
}




