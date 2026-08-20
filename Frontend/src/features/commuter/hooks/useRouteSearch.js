import { useState, useCallback } from 'react';
import { routesAPI } from '../../../services/api';

export const useRouteSearch = (initialFrom = '', initialTo = '') => {
  const [fromStopId, setFromStopId] = useState(initialFrom);
  const [toStopId, setToStopId] = useState(initialTo);
  const [searchResults, setSearchResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSwapStops = useCallback(() => {
    setFromStopId((prevFrom) => {
      setToStopId(prevFrom);
      return toStopId;
    });
  }, [toStopId]);

  const executeSearch = useCallback(async (e) => {
    if (e) e.preventDefault();
    if (!fromStopId || !toStopId) return;

    setHasSearched(true);
    setIsLoading(true);

    try {
      const results = await routesAPI.searchRoutes(fromStopId, toStopId);
      setSearchResults(results);
    } catch (err) {
      console.error('Route search error:', err);
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  }, [fromStopId, toStopId]);

  return {
    fromStopId,
    toStopId,
    setFromStopId,
    setToStopId,
    searchResults,
    hasSearched,
    isLoading,
    handleSwapStops,
    executeSearch,
  };
};

export default useRouteSearch;
