import { useState, useEffect, useRef, useCallback } from 'react';

// useDebounce
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

// useFetch
export function useFetch(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const mounted = useRef(true);

  const execute = useCallback(async () => {
    if (!fetchFn) return;
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFn();
      if (mounted.current) {
        setData(result);
        setLoading(false);
      }
    } catch (err) {
      if (mounted.current) {
        setError(err.message || 'An error occurred');
        setLoading(false);
      }
    }
  }, deps); // eslint-disable-line

  useEffect(() => {
    mounted.current = true;
    execute();
    return () => { mounted.current = false; };
  }, [execute]);

  return { data, loading, error, refetch: execute };
}

// usePagination
export function usePagination(total, perPage = 20) {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(total / perPage);
  const offset = page * perPage;

  const goToPage = (p) => setPage(Math.max(0, Math.min(p, totalPages - 1)));
  const nextPage = () => goToPage(page + 1);
  const prevPage = () => goToPage(page - 1);

  return { page, offset, totalPages, goToPage, nextPage, prevPage, setPage };
}

// useLocalStorage
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }, [key, value]);

  return [value, setValue];
}

// useIntersectionObserver for infinite scroll
export function useIntersectionObserver(callback, options = {}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) callback();
    }, { threshold: 0.1, ...options });
    observer.observe(el);
    return () => observer.disconnect();
  }, [callback]);
  return ref;
}

// useSearch
export function useSearch(items, keys) {
  const [query, setQuery] = useState('');
  const debounced = useDebounce(query, 200);

  const results = debounced
    ? items.filter(item =>
        keys.some(key => {
          const val = item[key];
          return val && String(val).toLowerCase().includes(debounced.toLowerCase());
        })
      )
    : items;

  return { query, setQuery, results, debounced };
}
