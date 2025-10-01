'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Collection() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCollections = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('/api/collection');
      setItems(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const deleteItem = async (name) => {
    try {
      await axios.delete(`/api/collection/${name}`);
      fetchCollections();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCollections();
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white rounded-lg shadow-lg">
      <button
        onClick={fetchCollections}
        disabled={loading}
        className="w-full mb-4 bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-semibold transition"
      >
        {loading ? 'Loading...' : 'Refresh'}
      </button>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item} className="flex justify-between items-center p-4 shadow rounded-lg border border-gray-200">
            <span className="text-gray-900">{item}</span>
            <button
              onClick={() => deleteItem(item)}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
