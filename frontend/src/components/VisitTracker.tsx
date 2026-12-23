import { useEffect } from 'react';
import { useIncrementVisits } from '../hooks/useQueries';

export default function VisitTracker() {
  const incrementVisits = useIncrementVisits();

  useEffect(() => {
    // Increment visit counter on mount
    incrementVisits.mutate();
  }, []);

  return null;
}
