'use client';

import { useRef } from 'react';

export default function Upload({ onUpload }) {
  const inputRef = useRef();

  const handleChange = async (e) => {
    const formData = new FormData();
    formData.append('file', e.target.files[0]);

    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    const data = await res.json();
    onUpload(data.pdf);
  };

  const handleClick = () => {
    inputRef.current.click();
  };

  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <div className="relative bg-white/10 backdrop-blur-md border border-white/30 rounded-xl p-6 shadow-lg text-center max-w-sm w-full">
        <input
          type="file"
          accept="application/pdf"
          onChange={handleChange}
          ref={inputRef}
          className="hidden"
        />
        <button
          onClick={handleClick}
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
        >
          Upload PDF
        </button>
        <p className="mt-3 text-sm text-white/80">Only PDF files allowed</p>
      </div>
    </div>
  );
}
