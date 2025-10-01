'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function HealthIndicator() {
  const [isHealthy, setIsHealthy] = useState(false);

  const checkHealth = async () => {
    try {
      await axios.get('/api/health');
      setIsHealthy(true);
    } catch {
      setIsHealthy(false);
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className={`px-3 py-1 rounded-full font-semibold text-xs ${
        isHealthy ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
      }`}
    >
      {isHealthy ? 'Healthy' : 'Down'}
    </span>
  );
}
