import React, { useRef } from 'react';
import { useModel } from '../hooks/useModel';
import './FileUploader.css';

function FileUploader() {
  const inputRef = useRef(null);
  const { loadModel, isLoading } = useModel();

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      loadModel(file);
    }
    event.target.value = '';
  };

  return (
    <div className="file-uploader">
      <input
        ref={inputRef}
        type="file"
        accept=".stl"
        onChange={handleChange}
        className="file-uploader__input"
        disabled={isLoading}
      />
      
      <button
        type="button"
        onClick={handleClick}
        className="file-uploader__button"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <span className="file-uploader__spinner"></span>
            <span>Loading...</span>
          </>
        ) : (
          <>
            <span>📁</span>
            <span>Import STL</span>
          </>
        )}
      </button>
    </div>
  );
}

export default FileUploader;