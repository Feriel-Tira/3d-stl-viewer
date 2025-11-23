import React from 'react';
import { useModel } from '../hooks/useModel';
import './ColorPicker.css';

function ColorPicker() {
  const { color, changeColor, geometry } = useModel();

  const handleChange = (event) => {
    changeColor(event.target.value);
  };

  const isDisabled = !geometry;

  return (
    <div className={`color-picker ${isDisabled ? 'color-picker--disabled' : ''}`}>
      <label className="color-picker__label">
        Color
      </label>
      
      <input
        type="color"
        value={color}
        onChange={handleChange}
        className="color-picker__input"
        disabled={isDisabled}
        title={isDisabled ? 'Load a model first' : 'Choose a color'}
      />
      
      <span className="color-picker__value">{color}</span>
    </div>
  );
}

export default ColorPicker;