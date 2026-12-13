'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Shield, CloudRain, Eye, RotateCw, Layers } from 'lucide-react';

export default function BuildingVisualizer() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeLayer, setActiveLayer] = useState<string>('all');
  const [rainEnabled, setRainEnabled] = useState<boolean>(true);
  const [shieldActive, setShieldActive] = useState<boolean>(true);
  const [explodedView, setExplodedView] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const sceneObjectsRef = useRef<{
    layers: { [key: string]: THREE.Group };
    shieldMesh?: THREE.Mesh;
    rainParticles?: THREE.Points;
    rainGeo?: THREE.BufferGeometry;
    rainPositions?: Float32Array;
  }>({ layers: {} });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xFBFBFC);

    // Camera - Isometric Angle
    const aspect = width / height;
    const d = 5.5;
    const camera = new THREE.OrthographicCamera(-d * aspect, d * aspect, d, -d, 0.1, 1000);
    camera.position.set(20, 20, 20);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.4);
    mainLight.position.set(15, 25, 10);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 1024;
    mainLight.shadow.mapSize.height = 1024;
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0xC84B31, 0.35);
    fillLight.position.set(-15, 10, -10);
    scene.add(fillLight);

    const groundGrid = new THREE.GridHelper(16, 16, 0xDDDDDD, 0xEEEEEE);
    groundGrid.position.y = -2.8;
    scene.add(groundGrid);

    // Architectural Building Group
    const buildingGroup = new THREE.Group();
    scene.add(buildingGroup);

    // Materials Palette (Brick, Concrete, Glass, Shield)
    const brickMat = new THREE.MeshStandardMaterial({
      color: 0xB83A20,
      roughness: 0.5,
      metalness: 0.1
    });

    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0xE2E4E9,
      roughness: 0.85,
      metalness: 0.05
    });

    const darkCharcoalMat = new THREE.MeshStandardMaterial({
      color: 0x17181C,
      roughness: 0.6,
      metalness: 0.2
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xBAE6FD,
      transparent: true,
      opacity: 0.55,
      roughness: 0.1,
      transmission: 0.8,
      thickness: 0.5
    });

    const waterproofMembraneMat = new THREE.MeshStandardMaterial({
      color: 0xC84B31,
      roughness: 0.3,
      emissive: 0x9E2E16,
      emissiveIntensity: 0.3
    });

    // 1. Foundation & Basement Layer (Y = -2.2 to -1.0)
    const basementGroup = new THREE.Group();
    basementGroup.name = 'basement';

    // Basement floor slab
    const basementSlab = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.4, 6.2), concreteMat);
    basementSlab.position.y = -2.4;
    basementSlab.receiveShadow = true;
    basementGroup.add(basementSlab);

    // Retaining walls with waterproofing coat
    const retainingWall1 = new THREE.Mesh(new THREE.BoxGeometry(6.2, 1.2, 0.3), darkCharcoalMat);
    retainingWall1.position.set(0, -1.6, -3);
    basementGroup.add(retainingWall1);

    const retainingWall2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.2, 6.2), darkCharcoalMat);
    retainingWall2.position.set(-3, -1.6, 0);
    basementGroup.add(retainingWall2);

    // Basement Crystalline Waterproofing Layer
    const basementBarrier = new THREE.Mesh(
      new THREE.BoxGeometry(6.3, 0.1, 6.3),
      waterproofMembraneMat
    );
    basementBarrier.position.y = -2.15;
    basementGroup.add(basementBarrier);

    buildingGroup.add(basementGroup);

    // 2. Ground Floor & Bathroom Wet Area (Y = -0.8 to 0.8)
    const floorGroup = new THREE.Group();
    floorGroup.name = 'bathroom';

    const groundSlab = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.35, 6.0), concreteMat);
    groundSlab.position.y = -0.9;
    groundSlab.receiveShadow = true;
    floorGroup.add(groundSlab);

    // Columns
    const colGeo = new THREE.BoxGeometry(0.35, 1.6, 0.35);
    const col1 = new THREE.Mesh(colGeo, darkCharcoalMat);
    col1.position.set(-2.6, 0, -2.6);
    floorGroup.add(col1);

    const col2 = new THREE.Mesh(colGeo, darkCharcoalMat);
    col2.position.set(2.6, 0, -2.6);
    floorGroup.add(col2);

    const col3 = new THREE.Mesh(colGeo, darkCharcoalMat);
    col3.position.set(-2.6, 0, 2.6);
    floorGroup.add(col3);

    // Bathroom Pod with Sunken Slab Waterproofing
    const bathroomPod = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.5, 2.4), brickMat);
    bathroomPod.position.set(-1.4, 0, -1.4);
    floorGroup.add(bathroomPod);

    // Glass Partition
    const glassFacade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.4, 3.2), glassMat);
    glassFacade.position.set(2.8, 0, 0);
    floorGroup.add(glassFacade);

    buildingGroup.add(floorGroup);

    // 3. Terrace & Roof Layer (Y = 1.0 to 2.5)
    const roofGroup = new THREE.Group();
    roofGroup.name = 'roof';

    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.4, 6.4), concreteMat);
    roofSlab.position.y = 1.0;
    roofSlab.castShadow = true;
    roofSlab.receiveShadow = true;
    roofGroup.add(roofSlab);

    // Multi-Coat Terrace Waterproofing Layer (Brick red elastomer)
    const terraceMembrane = new THREE.Mesh(
      new THREE.BoxGeometry(6.42, 0.08, 6.42),
      waterproofMembraneMat
    );
    terraceMembrane.position.y = 1.24;
    roofGroup.add(terraceMembrane);

    // Parapet Walls
    const parapetN = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.5, 0.25), brickMat);
    parapetN.position.set(0, 1.5, -3.1);
    roofGroup.add(parapetN);

    const parapetS = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.5, 0.25), brickMat);
    parapetS.position.set(0, 1.5, 3.1);
    roofGroup.add(parapetS);

    const parapetE = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.5, 6.4), brickMat);
    parapetE.position.set(3.1, 1.5, 0);
    roofGroup.add(parapetE);

    const parapetW = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.5, 6.4), brickMat);
    parapetW.position.set(-3.1, 1.5, 0);
    roofGroup.add(parapetW);

    buildingGroup.add(roofGroup);

    // Store layers in ref for animation
    sceneObjectsRef.current.layers = {
      basement: basementGroup,
      bathroom: floorGroup,
      roof: roofGroup,
    };

    // 4. Glowing Defensive Shield Dome (Cyan/Blue Energy Arc)
    const shieldGeo = new THREE.SphereGeometry(4.8, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.52);
    const shieldMat = new THREE.MeshBasicMaterial({
      color: 0x0284C7,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
    shieldMesh.position.y = -0.5;
    scene.add(shieldMesh);
    sceneObjectsRef.current.shieldMesh = shieldMesh;

    // 5. Rain Particle System
    const rainCount = 450;
    const rainPositions = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      rainPositions[i * 3] = (Math.random() - 0.5) * 14;
      rainPositions[i * 3 + 1] = Math.random() * 10 + 2;
      rainPositions[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }

    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));

    const rainMat = new THREE.PointsMaterial({
      color: 0x38BDF8,
      size: 0.12,
      transparent: true,
      opacity: 0.75,
    });

    const rainParticles = new THREE.Points(rainGeo, rainMat);
    scene.add(rainParticles);

    sceneObjectsRef.current.rainParticles = rainParticles;
    sceneObjectsRef.current.rainGeo = rainGeo;
    sceneObjectsRef.current.rainPositions = rainPositions;

    setIsLoading(false);

    // Mouse Drag Rotation
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let targetRotationY = buildingGroup.rotation.y;
    let targetRotationX = buildingGroup.rotation.x;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      targetRotationY += deltaX * 0.008;
      targetRotationX += deltaY * 0.004;
      targetRotationX = Math.max(-0.4, Math.min(0.6, targetRotationX));

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    // Touch events for mobile
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - previousMousePosition.x;
      const deltaY = e.touches[0].clientY - previousMousePosition.y;

      targetRotationY += deltaX * 0.01;
      targetRotationX += deltaY * 0.005;

      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    domElement.addEventListener('touchstart', onTouchStart);
    window.addEventListener('touchmove', onTouchMove);
    window.addEventListener('touchend', onMouseUp);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth auto rotation if not dragging
      if (!isDragging) {
        targetRotationY += 0.0025;
      }

      buildingGroup.rotation.y += (targetRotationY - buildingGroup.rotation.y) * 0.05;
      buildingGroup.rotation.x += (targetRotationX - buildingGroup.rotation.x) * 0.05;

      // Shield animation
      if (shieldMesh) {
        shieldMesh.rotation.y = elapsedTime * 0.2;
        shieldMesh.visible = shieldActive;
      }

      // Rain particles animation
      if (rainParticles && rainPositions && rainGeo) {
        if (rainEnabled) {
          rainParticles.visible = true;
          for (let i = 0; i < rainCount; i++) {
            let y = rainPositions[i * 3 + 1];
            y -= 0.18; // Rain speed

            // Water barrier deflection condition
            const x = rainPositions[i * 3];
            const z = rainPositions[i * 3 + 2];
            const distFromCenter = Math.sqrt(x * x + z * z);

            // If shield active, deflect at shield dome or terrace
            const barrierY = shieldActive ? 1.5 : 1.1;

            if (y < barrierY && distFromCenter < 3.2) {
              // Splash or reset to sky
              y = Math.random() * 8 + 6;
            } else if (y < -2.8) {
              y = Math.random() * 8 + 6;
            }

            rainPositions[i * 3 + 1] = y;
          }
          rainGeo.attributes.position.needsUpdate = true;
        } else {
          rainParticles.visible = false;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      const asp = w / h;
      camera.left = -d * asp;
      camera.right = d * asp;
      camera.top = d;
      camera.bottom = -d;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      domElement.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      domElement.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onMouseUp);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [shieldActive, rainEnabled]);

  // Handle Layer isolation & Exploded view
  useEffect(() => {
    const layers = sceneObjectsRef.current.layers;
    if (!layers.roof || !layers.bathroom || !layers.basement) return;

    if (explodedView) {
      layers.roof.position.y = 1.2;
      layers.bathroom.position.y = 0;
      layers.basement.position.y = -1.2;
    } else {
      layers.roof.position.y = 0;
      layers.bathroom.position.y = 0;
      layers.basement.position.y = 0;
    }

    if (activeLayer === 'all') {
      layers.roof.visible = true;
      layers.bathroom.visible = true;
      layers.basement.visible = true;
    } else if (activeLayer === 'roof') {
      layers.roof.visible = true;
      layers.bathroom.visible = false;
      layers.basement.visible = false;
    } else if (activeLayer === 'bathroom') {
      layers.roof.visible = false;
      layers.bathroom.visible = true;
      layers.basement.visible = false;
    } else if (activeLayer === 'basement') {
      layers.roof.visible = false;
      layers.bathroom.visible = false;
      layers.basement.visible = true;
    }
  }, [activeLayer, explodedView]);

  return (
    <div className="relative w-full h-[520px] rounded-[12px] bg-white border border-[#E2DFD7] shadow-sm overflow-hidden flex flex-col group">
      {/* 3D Canvas Mount */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex items-center justify-center z-20">
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-3 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-semibold text-[#555555] uppercase tracking-wider">
              Rendering 3D Structural Simulator...
            </span>
          </div>
        </div>
      )}

      {/* Top Floating Badges */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
        <div className="bg-[#171717]/90 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1.5 rounded-[8px] flex items-center gap-2 pointer-events-auto">
          <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse-dot" />
          <span>Interactive 3D Structure Simulator</span>
        </div>

        <div className="bg-white/95 backdrop-blur-md border border-[#E2DFD7] text-[#171717] text-[11px] font-semibold px-2.5 py-1 rounded-[8px] pointer-events-auto hidden sm:flex items-center gap-1">
          <RotateCw className="w-3 h-3 text-[#D4AF37]" />
          <span>Drag to Orbit</span>
        </div>
      </div>

      {/* Bottom Interactive Control Panel */}
      <div className="absolute bottom-3 inset-x-3 bg-white/95 backdrop-blur-md border border-[#E2DFD7] p-2.5 rounded-[10px] shadow-sm flex flex-wrap items-center justify-between gap-2 z-10">
        {/* Layer Selector Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <button
            onClick={() => setActiveLayer('all')}
            className={`text-xs font-semibold px-2.5 py-1.5 rounded-[8px] transition-colors ${
              activeLayer === 'all'
                ? 'bg-[#171717] text-[#D4AF37]'
                : 'bg-[#F5F3EE] text-[#555555] hover:text-[#171717]'
            }`}
          >
            All Slabs
          </button>
          <button
            onClick={() => setActiveLayer('roof')}
            className={`text-xs font-semibold px-2.5 py-1.5 rounded-[8px] transition-colors ${
              activeLayer === 'roof'
                ? 'bg-[#171717] text-[#D4AF37]'
                : 'bg-[#F5F3EE] text-[#555555] hover:text-[#171717]'
            }`}
          >
            Roof/Terrace
          </button>
          <button
            onClick={() => setActiveLayer('bathroom')}
            className={`text-xs font-semibold px-2.5 py-1.5 rounded-[8px] transition-colors ${
              activeLayer === 'bathroom'
                ? 'bg-[#171717] text-[#D4AF37]'
                : 'bg-[#F5F3EE] text-[#555555] hover:text-[#171717]'
            }`}
          >
            Wet Areas
          </button>
          <button
            onClick={() => setActiveLayer('basement')}
            className={`text-xs font-semibold px-2.5 py-1.5 rounded-[8px] transition-colors ${
              activeLayer === 'basement'
                ? 'bg-[#171717] text-[#D4AF37]'
                : 'bg-[#F5F3EE] text-[#555555] hover:text-[#171717]'
            }`}
          >
            Basement
          </button>
        </div>

        {/* Feature Toggles */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShieldActive(!shieldActive)}
            title="Toggle Waterproof Barrier Shield"
            className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-md transition-all ${
              shieldActive
                ? 'bg-[#0284C7] text-white shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Shield</span>
          </button>

          <button
            onClick={() => setRainEnabled(!rainEnabled)}
            title="Toggle Rainfall Simulation"
            className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-md transition-all ${
              rainEnabled
                ? 'bg-sky-100 text-sky-700 border border-sky-300'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Rain</span>
          </button>

          <button
            onClick={() => setExplodedView(!explodedView)}
            title="Toggle Exploded Layer View"
            className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-md transition-all ${
              explodedView
                ? 'bg-[#0F1012] text-white shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Explode</span>
          </button>
        </div>
      </div>
    </div>
  );
}
