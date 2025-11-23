import React from 'react';
import FileUploader from '../components/FileUploader';
import ColorPicker from '../components/ColorPicker';
import ModelViewer from '../components/ModelViewer';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <header className="home__header">
        <h1 className="home__title">🎨 3D STL Viewer</h1>
        
        <div className="home__controls">
          <FileUploader />
          <ColorPicker />
        </div>
      </header>

      <main className="home__main">
        <ModelViewer />
      </main>

      <footer className="home__footer">
        <p>Drag to rotate the model • Use scroll wheel to zoom</p>
      </footer>
    </div>
  );
}

export default Home;