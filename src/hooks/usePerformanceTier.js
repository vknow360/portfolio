import { useState, useEffect } from 'react';

export function usePerformanceTier() {
  const [tier, setTier] = useState('high'); // 'high', 'medium', 'low'

  useEffect(() => {
    // Simple heuristic based on hardware concurrency and device memory
    const cores = navigator.hardwareConcurrency || 4;
    const memory = navigator.deviceMemory || 4;
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    if (isMobile) {
      setTier(cores >= 6 && memory >= 4 ? 'medium' : 'low');
    } else {
      if (cores < 4 || memory < 4) {
        setTier('low');
      } else if (cores < 8 || memory < 8) {
        setTier('medium');
      } else {
        setTier('high');
      }
    }
  }, []);

  return tier;
}
