'use client';

import React, { useState } from 'react';
import axios from 'axios';

export default function FileUpload() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setProgress(0);
  };

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      await axios.post('/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (evt) => {
          const percent = Math.round((evt.loaded * 100) / evt.total);
          setProgress(percent);
        },
      });
      alert('File uploaded successfully!');
    } catch (err) {
      alert('Upload failed!');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 bg-white rounded-lg shadow-lg">
      <input
        type="file"
        onChange={handleFileChange}
        className="mb-4 w-full text-black border border-gray-300 rounded-lg p-2"
      />
      <button
        onClick={handleUpload}
        disabled={!file}
        className="w-full bg-blue-600 hover:bg-blue-700 text-black py-2 px-4 rounded-lg disabled:bg-blue-300 transition"
      >
        Upload
      </button>
      {progress > 0 && (
        <div className="w-full bg-gray-200 rounded-full mt-4 h-4">
          <div
            className="bg-blue-600 h-4 rounded-full text-xs text-black flex items-center justify-center"
            style={{ width: `${progress}%` }}
          >
            {progress}%
          </div>
        </div>
      )}
    </div>
  );
}
