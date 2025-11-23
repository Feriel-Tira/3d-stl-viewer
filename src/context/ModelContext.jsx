import React, { createContext, useState, useCallback } from 'react';
import { loadSTL } from '../utils/loadSTL';

const DEFAULT_COLOR = '#f07fe3ff';

export const ModelContext = createContext(null);

export function ModelProvider({ children }) {
  const [geometry, setGeometry] = useState(null);
  const [fileName, setFileName] = useState(null);
  const [color, setColor] = useState(DEFAULT_COLOR);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadModel = useCallback(async (file) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await loadSTL(file);
      setGeometry(data);
      setFileName(file.name);
    } catch (err) {
      setError(err.message);
      setGeometry(null);
      setFileName(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const changeColor = useCallback((newColor) => {
    setColor(newColor);
  }, []);

  const resetModel = useCallback(() => {
    setGeometry(null);
    setFileName(null);
    setColor(DEFAULT_COLOR);
    setError(null);
  }, []);

  const value = {
    geometry,
    fileName,
    color,
    isLoading,
    error,
    loadModel,
    changeColor,
    resetModel,
  };

  return (
    <ModelContext.Provider value={value}>
      {children}
    </ModelContext.Provider>
  );
}