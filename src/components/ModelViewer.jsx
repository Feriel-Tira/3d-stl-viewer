import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useModel } from '../hooks/useModel';
import './ModelViewer.css';

function ModelViewer() {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const meshRef = useRef(null);
  const controlsRef = useRef({
    isDragging: false,
    previousMousePosition: { x: 0, y: 0 }
  });

  const { geometry, color, fileName, isLoading, error } = useModel();

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f0f0);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(75, 600 / 500, 0.1, 1000);
    camera.position.z = 100;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(600, 500);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const light1 = new THREE.DirectionalLight(0xffffff, 1);
    light1.position.set(1, 1, 1);
    scene.add(light1);

    const light2 = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(light2);

    const handleMouseDown = (e) => {
      controlsRef.current.isDragging = true;
      controlsRef.current.previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
      if (!controlsRef.current.isDragging || !meshRef.current) return;

      const deltaX = e.clientX - controlsRef.current.previousMousePosition.x;
      const deltaY = e.clientY - controlsRef.current.previousMousePosition.y;

      meshRef.current.rotation.y += deltaX * 0.01;
      meshRef.current.rotation.x += deltaY * 0.01;

      controlsRef.current.previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      controlsRef.current.isDragging = false;
    };

    const handleWheel = (e) => {
      e.preventDefault();
      const delta = e.deltaY * 0.1;
      camera.position.z += delta;
      camera.position.z = Math.max(10, Math.min(500, camera.position.z));
    };

    const canvas = renderer.domElement;
    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('mouseleave', handleMouseUp);
    canvas.addEventListener('wheel', handleWheel);

    function animate() {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    }
    animate();

    return () => {
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseup', handleMouseUp);
      canvas.removeEventListener('mouseleave', handleMouseUp);
      canvas.removeEventListener('wheel', handleWheel);
      renderer.dispose();
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    if (!geometry || !sceneRef.current) return;

    if (meshRef.current) {
      sceneRef.current.remove(meshRef.current);
      meshRef.current.geometry.dispose();
      meshRef.current.material.dispose();
    }

    const threeGeometry = new THREE.BufferGeometry();
    threeGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(geometry.vertices, 3)
    );
    threeGeometry.setAttribute(
      'normal',
      new THREE.Float32BufferAttribute(geometry.normals, 3)
    );
    threeGeometry.computeVertexNormals();

    const material = new THREE.MeshPhongMaterial({ color: color });
    const mesh = new THREE.Mesh(threeGeometry, material);

    threeGeometry.computeBoundingBox();
    const box = threeGeometry.boundingBox;
    const center = new THREE.Vector3();
    box.getCenter(center);
    mesh.position.sub(center);

    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    mesh.scale.setScalar(50 / maxDim);

    sceneRef.current.add(mesh);
    meshRef.current = mesh;
  }, [geometry]);

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.material.color.setStyle(color);
    }
  }, [color]);

  return (
    <div className="model-viewer">
      <div ref={containerRef} className="model-viewer__canvas"></div>

      {isLoading && (
        <div className="model-viewer__overlay">
          <div className="model-viewer__spinner"></div>
          <p>Loading model...</p>
        </div>
      )}

      {error && (
        <div className="model-viewer__error">
          <span>⚠️</span>
          <p>{error}</p>
        </div>
      )}

      {!geometry && !isLoading && !error && (
        <div className="model-viewer__placeholder">
          <div className="model-viewer__icon">📦</div>
          <h3>No model loaded</h3>
          <p>Import an STL file to get started</p>
        </div>
      )}

      {fileName && !isLoading && (
        <div className="model-viewer__info">
          <span>📄 {fileName}</span>
          <span className="model-viewer__hint">
            Drag to rotate • Scroll to zoom
          </span>
        </div>
      )}
    </div>
  );
}

export default ModelViewer;