import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  CSS3DObject,
  CSS3DRenderer,
} from 'three/examples/jsm/renderers/CSS3DRenderer.js';
import CodeEditor from './CodeEditor';
import './Laptop3D.css';

function cubicBezier(p1x, p1y, p2x, p2y) {
  const sampleX = (t) =>
    3 * (1 - t) * (1 - t) * t * p1x + 3 * (1 - t) * t * t * p2x + t * t * t;
  const sampleY = (t) =>
    3 * (1 - t) * (1 - t) * t * p1y + 3 * (1 - t) * t * t * p2y + t * t * t;

  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0;
    let hi = 1;
    let t = x;
    for (let i = 0; i < 12; i++) {
      t = (lo + hi) * 0.5;
      const vx = sampleX(t);
      if (vx < x) lo = t;
      else hi = t;
    }
    return sampleY(t);
  };
}

const easeCinematic = cubicBezier(0.22, 1, 0.36, 1);

function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createBrushedMetalTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y++) {
    const shade = 112 + Math.floor(Math.random() * 32);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, 512, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createContactShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(256, 256, 40, 256, 256, 245);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.34)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  return new THREE.CanvasTexture(canvas);
}

export default function Laptop3D() {
  const mountRef = useRef(null);
  const screenDomRef = useRef(null);
  const [editorVisible, setEditorVisible] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    const screenEl = screenDomRef.current;
    if (!container || !screenEl) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.88;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Synced CSS3DRenderer for crisp HTML/CSS VS Code screen
    const cssRenderer = new CSS3DRenderer();
    cssRenderer.setSize(width, height);
    cssRenderer.domElement.className = 'laptop3d-css3d-layer';
    container.appendChild(cssRenderer.domElement);

    const scene = new THREE.Scene();
    const cssScene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04
    ).texture;
    scene.environment = envTexture;

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 50);
    const updateCameraForAspect = (w, h) => {
      const aspect = w / Math.max(1, h);
      camera.aspect = aspect;
      if (aspect < 0.95) {
        camera.position.set(0.08, 2.85, 8.6);
        camera.lookAt(0, 0.46, 0);
      } else if (aspect < 1.25) {
        camera.position.set(0.12, 2.55, 7.45);
        camera.lookAt(0, 0.48, 0);
      } else {
        camera.position.set(0.18, 2.25, 5.85);
        camera.lookAt(0, 0.54, 0);
      }
      camera.updateProjectionMatrix();
    };
    updateCameraForAspect(width, height);

    // Studio Lighting
    const keyLight = new THREE.DirectionalLight(0xf1f5f9, 1.15);
    keyLight.position.set(-2.6, 5.2, 4.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff6a1a, 0.58);
    rimLight.position.set(3.4, 2.5, -3.2);
    scene.add(rimLight);

    const fillLight = new THREE.AmbientLight(0xdbe2ec, 0.28);
    scene.add(fillLight);

    // Soft Ground Contact Shadow
    const contactShadowTex = createContactShadowTexture();
    const aoPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 3.2),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
      })
    );
    aoPlane.rotation.x = -Math.PI / 2;
    aoPlane.rotation.z = -0.34;
    aoPlane.position.y = -0.33;
    scene.add(aoPlane);

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 12),
      new THREE.ShadowMaterial({ opacity: 0.42 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.34;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // Laptop Root Group
    const laptopGroup = new THREE.Group();
    laptopGroup.rotation.y = -0.34;
    laptopGroup.position.y = -0.3;
    scene.add(laptopGroup);

    // Space-Grey Brushed Aluminum PBR Materials
    const brushedTex = createBrushedMetalTexture();
    const aluminumMat = new THREE.MeshPhysicalMaterial({
      color: 0x525760,
      metalness: 0.88,
      roughness: 0.3,
      roughnessMap: brushedTex,
      clearcoat: 0.14,
      clearcoatRoughness: 0.36,
      envMapIntensity: 0.72,
    });
    const darkAluminumMat = new THREE.MeshStandardMaterial({
      color: 0x131519,
      metalness: 0.65,
      roughness: 0.42,
    });
    const keyMat = new THREE.MeshStandardMaterial({
      color: 0x1a1c20,
      metalness: 0.1,
      roughness: 0.7,
    });
    const trackpadMat = new THREE.MeshPhysicalMaterial({
      color: 0x454a53,
      metalness: 0.78,
      roughness: 0.22,
      clearcoat: 0.2,
    });

    const W = 3.2;
    const D = 2.16;
    const baseThick = 0.056;

    // 1. Stationary Unibody Base
    const baseShape = createRoundedRectShape(W, D, 0.11);
    const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
      depth: baseThick,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 4,
    });
    baseGeo.rotateX(Math.PI / 2);

    const baseMesh = new THREE.Mesh(baseGeo, aluminumMat);
    baseMesh.position.y = baseThick;
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    laptopGroup.add(baseMesh);

    // Speaker Grilles
    const speakerMat = new THREE.MeshStandardMaterial({
      color: 0x22252b,
      metalness: 0.4,
      roughness: 0.6,
    });
    const speakerLeft = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.004, 0.92),
      speakerMat
    );
    speakerLeft.position.set(-1.34, baseThick + 0.007, -0.24);
    laptopGroup.add(speakerLeft);

    const speakerRight = speakerLeft.clone();
    speakerRight.position.x = 1.34;
    laptopGroup.add(speakerRight);

    // Recessed Keyboard Well
    const wellMesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.38, 0.008, 0.96),
      darkAluminumMat
    );
    wellMesh.position.set(0, baseThick + 0.007, -0.24);
    laptopGroup.add(wellMesh);

    // Individual 3D Keycaps
    const rows = [14, 14, 13, 12, 8];
    const keyGeo = new THREE.BoxGeometry(0.136, 0.014, 0.126);
    const spaceGeo = new THREE.BoxGeometry(0.74, 0.014, 0.126);
    const keyGroup = new THREE.Group();
    keyGroup.position.set(0, baseThick + 0.014, -0.62);

    rows.forEach((cols, rIdx) => {
      const rowZ = rIdx * 0.165;
      const totalWidth = rIdx === 4 ? 2.12 : cols * 0.16;
      let cursorX = -totalWidth / 2 + 0.08;

      for (let c = 0; c < cols; c++) {
        const isSpace = rIdx === 4 && c === 3;
        const mesh = new THREE.Mesh(isSpace ? spaceGeo : keyGeo, keyMat);
        if (isSpace) {
          cursorX += 0.3;
          mesh.position.set(cursorX, 0, rowZ);
          cursorX += 0.46;
        } else {
          mesh.position.set(cursorX, 0, rowZ);
          cursorX += 0.16;
        }
        keyGroup.add(mesh);
      }
    });
    laptopGroup.add(keyGroup);

    // Trackpad
    const trackpadBorder = new THREE.Mesh(
      new THREE.BoxGeometry(1.14, 0.005, 0.7),
      darkAluminumMat
    );
    trackpadBorder.position.set(0, baseThick + 0.006, 0.64);
    laptopGroup.add(trackpadBorder);

    const trackpadMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.11, 0.006, 0.67),
      trackpadMat
    );
    trackpadMesh.position.set(0, baseThick + 0.007, 0.64);
    laptopGroup.add(trackpadMesh);

    // Cylindrical Hinge
    const hingeGeo = new THREE.CylinderGeometry(0.026, 0.026, 2.34, 24);
    hingeGeo.rotateZ(Math.PI / 2);
    const hingeMesh = new THREE.Mesh(hingeGeo, darkAluminumMat);
    hingeMesh.position.set(0, baseThick + 0.014, -D / 2 + 0.04);
    laptopGroup.add(hingeMesh);

    // 2. Hinged 3D Display Lid
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, baseThick + 0.016, -D / 2 + 0.03);
    laptopGroup.add(lidPivot);

    const lidShape = createRoundedRectShape(W, D, 0.11);
    const lidGeo = new THREE.ExtrudeGeometry(lidShape, {
      depth: 0.024,
      bevelEnabled: true,
      bevelThickness: 0.007,
      bevelSize: 0.007,
      bevelSegments: 4,
    });
    lidGeo.translate(0, D / 2, -0.012);

    const lidMesh = new THREE.Mesh(lidGeo, aluminumMat);
    lidMesh.castShadow = true;
    lidPivot.add(lidMesh);

    // Thin Matte Display Bezel
    const bezelMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(W - 0.06, D - 0.06),
      new THREE.MeshStandardMaterial({
        color: 0x07080a,
        metalness: 0.2,
        roughness: 0.15,
      })
    );
    bezelMesh.position.set(0, D / 2, 0.02);
    lidPivot.add(bezelMesh);

    // Screen Anchor Plane (3.06 x 2.00 units) for exact CSS3DObject alignment
    const SCREEN_W = W - 0.14;
    const SCREEN_H = D - 0.16;
    const screenAnchor = new THREE.Mesh(
      new THREE.PlaneGeometry(SCREEN_W, SCREEN_H),
      new THREE.MeshBasicMaterial({ color: 0x0e1014 })
    );
    screenAnchor.position.set(0, D / 2 + 0.008, 0.022);
    lidPivot.add(screenAnchor);

    // Real HTML/CSS VS Code Screen Object
    const cssObject = new CSS3DObject(screenEl);
    cssScene.add(cssObject);

    const worldPos = new THREE.Vector3();
    const worldQuat = new THREE.Quaternion();
    const scaleX = SCREEN_W / 550;
    const scaleY = SCREEN_H / 360;

    // Opening Animation State (7.5s slow physical opening to 105deg)
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const CLOSED_ANGLE = Math.PI / 2; // 0deg open (flat closed on base)
    const OPEN_ANGLE = -((105 - 90) * Math.PI) / 180; // 105deg natural viewing angle

    lidPivot.rotation.x = reducedMotion ? OPEN_ANGLE : CLOSED_ANGLE;
    if (reducedMotion) {
      setEditorVisible(true);
    }

    const startTime = performance.now();
    const DELAY_MS = 500;
    const OPEN_DURATION_MS = 7500; // 7.5 seconds slow cinematic opening

    let targetMouseY = -0.34;
    let isVisible = true;
    let openingComplete = reducedMotion;
    let editorShown = reducedMotion;
    let rafId = 0;

    const onMouseMove = (e) => {
      if (!window.matchMedia('(min-width: 960px)').matches || reducedMotion)
        return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -0.34 + nx * 0.07;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const io = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(container);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 480;
      updateCameraForAspect(w, h);
      renderer.setSize(w, h);
      cssRenderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const animate = (now) => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      if (!reducedMotion) {
        const elapsed = Math.max(0, now - startTime - DELAY_MS);
        const progress = Math.min(1, elapsed / OPEN_DURATION_MS);

        if (!openingComplete) {
          const eased = easeCinematic(progress);
          lidPivot.rotation.x =
            CLOSED_ANGLE + (OPEN_ANGLE - CLOSED_ANGLE) * eased;
          if (progress >= 1) {
            lidPivot.rotation.x = OPEN_ANGLE;
            openingComplete = true;
          }
        }

        // Reveal and start typing immediately as the screen opens into view
        if (!editorShown && progress >= 0.45) {
          editorShown = true;
          setEditorVisible(true);
        }
      }

      laptopGroup.rotation.y += (targetMouseY - laptopGroup.rotation.y) * 0.05;
      laptopGroup.updateMatrixWorld(true);

      // Sync real HTML screen with 3D lid screen anchor
      screenAnchor.getWorldPosition(worldPos);
      screenAnchor.getWorldQuaternion(worldQuat);
      cssObject.position.copy(worldPos);
      cssObject.quaternion.copy(worldQuat);
      cssObject.scale.set(scaleX, scaleY, 1);

      renderer.render(scene, camera);
      cssRenderer.render(cssScene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      io.disconnect();
      ro.disconnect();
      pmremGenerator.dispose();
      envTexture.dispose();
      brushedTex?.dispose();
      contactShadowTex?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      if (cssRenderer.domElement.parentNode === container) {
        container.removeChild(cssRenderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="laptop3d-fallback">
        <CodeEditor visible />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="laptop3d-canvas-wrap"
      aria-label="Interactive 3D SAREN TECH Coding Laptop"
    >
      <div ref={screenDomRef} className="laptop3d-css-screen-host">
        <CodeEditor visible={editorVisible} />
      </div>
    </div>
  );
}
