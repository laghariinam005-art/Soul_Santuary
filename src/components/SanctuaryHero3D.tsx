import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const _vec3 = new THREE.Vector3();

function createSoftGlowTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(248, 243, 224, 0.95)');
    g.addColorStop(0.35, 'rgba(218, 209, 178, 0.45)');
    g.addColorStop(1, 'rgba(218, 209, 178, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLeafGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.5);
  shape.bezierCurveTo(0.28, -0.25, 0.3, 0.25, 0, 0.65);
  shape.bezierCurveTo(-0.3, 0.25, -0.28, -0.25, 0, -0.5);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.025,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 14,
  });
  geo.center();

  // Subtle organic curve along the blade
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const bend = Math.sin((y + 0.5) * 2.4) * 0.09 + Math.abs(x) * 0.14;
    pos.setZ(i, z + bend);
  }
  geo.computeVertexNormals();
  return geo;
}

export function SanctuaryHero3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Respect reduced motion and keep mobile lightweight
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 768;
    if (prefersReduced || isSmallScreen) return;

    // Software WebGL probe
    const probeCanvas = document.createElement('canvas');
    const probeGl = probeCanvas.getContext('webgl2');
    if (!probeGl) return;
    const ext = probeGl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probeGl.RENDERER;
    const gpuStr = String(probeGl.getParameter(param));
    probeGl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpuStr);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Procedural Studio Environment Reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.2, 8.8);

    // Warm/Cool Lighting Rig
    const hemi = new THREE.HemisphereLight(0xf6f0dc, 0x183d32, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffebc2, 2.2);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa7b89f, 1.1);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    // Composite Sanctuary Sculpture (positioned serenely on right side of hero)
    const sculpture = new THREE.Group();
    sculpture.position.set(2.35, 0.05, 0);
    scene.add(sculpture);

    // 1. Delicate concentric brushed-brass meditation rings
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#c8b07b'),
      metalness: 0.88,
      roughness: 0.24,
      clearcoat: 0.25,
      transparent: true,
      opacity: 0.72,
    });

    const sageRingMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#a7b89f'),
      metalness: 0.35,
      roughness: 0.52,
      transparent: true,
      opacity: 0.55,
    });

    const outerRingGeo = new THREE.TorusGeometry(2.15, 0.016, 16, 110);
    const outerRing = new THREE.Mesh(outerRingGeo, brassMat);
    outerRing.rotation.set(0.45, -0.35, 0.2);
    sculpture.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(1.55, 0.012, 14, 96);
    const innerRing = new THREE.Mesh(innerRingGeo, sageRingMat);
    innerRing.rotation.set(-0.6, 0.4, -0.15);
    sculpture.add(innerRing);

    const coreHaloGeo = new THREE.TorusGeometry(0.95, 0.01, 12, 80);
    const coreHalo = new THREE.Mesh(coreHaloGeo, brassMat);
    coreHalo.rotation.set(0.9, 0.2, 0.4);
    sculpture.add(coreHalo);

    // 2. Sculpted floating organic botanical leaves (3 distinct matte/sheen variations)
    const leafGeo = createLeafGeometry();
    const leafMaterials = [
      new THREE.MeshStandardMaterial({
        color: '#a7b89f',
        roughness: 0.55,
        metalness: 0.08,
        transparent: true,
        opacity: 0.82,
      }),
      new THREE.MeshStandardMaterial({
        color: '#85845e',
        roughness: 0.65,
        metalness: 0.05,
        transparent: true,
        opacity: 0.78,
      }),
      new THREE.MeshStandardMaterial({
        color: '#e9e0d2',
        roughness: 0.42,
        metalness: 0.12,
        transparent: true,
        opacity: 0.75,
      }),
    ];

    interface LeafNode {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      baseRot: THREE.Euler;
      phase: number;
      speed: number;
      driftAmp: number;
    }

    const leafConfigs = [
      { pos: [-1.45, 1.35, 0.6], rot: [0.4, 0.6, -0.5], scale: 0.56, mat: 0, phase: 0.0 },
      { pos: [1.7, 1.0, -0.4], rot: [-0.3, -0.7, 0.8], scale: 0.48, mat: 2, phase: 1.4 },
      { pos: [1.15, -1.45, 0.8], rot: [0.5, 0.2, 1.2], scale: 0.52, mat: 1, phase: 2.3 },
      { pos: [-1.6, -0.8, 0.9], rot: [-0.2, 0.9, -1.1], scale: 0.44, mat: 2, phase: 3.1 },
      { pos: [0.1, 1.85, -0.6], rot: [0.6, -0.4, 0.3], scale: 0.4, mat: 0, phase: 4.2 },
      { pos: [-0.45, -1.75, -0.3], rot: [-0.5, 0.3, -0.7], scale: 0.46, mat: 1, phase: 5.0 },
      { pos: [-4.9, 1.65, -1.4], rot: [0.3, -0.6, 0.9], scale: 0.42, mat: 0, phase: 1.9 },
      { pos: [-4.3, -1.35, -0.9], rot: [-0.4, 0.5, -0.4], scale: 0.38, mat: 2, phase: 3.7 },
    ];

    const leaves: LeafNode[] = leafConfigs.map((cfg) => {
      const m = new THREE.Mesh(leafGeo, leafMaterials[cfg.mat]);
      m.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      m.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
      m.scale.setScalar(cfg.scale);
      sculpture.add(m);
      return {
        mesh: m,
        basePos: new THREE.Vector3(cfg.pos[0], cfg.pos[1], cfg.pos[2]),
        baseRot: new THREE.Euler(cfg.rot[0], cfg.rot[1], cfg.rot[2]),
        phase: cfg.phase,
        speed: 0.35 + (cfg.phase % 1) * 0.25,
        driftAmp: 0.14 + (cfg.mat * 0.04),
      };
    });

    // 3. Soft golden sunlit pollen / mist particles
    const particleCount = 68;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
      speeds[i] = 0.08 + Math.random() * 0.14;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const glowTex = createSoftGlowTexture();
    const particleMat = new THREE.PointsMaterial({
      map: glowTex,
      size: 0.16,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Mouse parallax target
    let targetMouseX = 0;
    let targetMouseY = 0;
    let curMouseX = 0;
    let curMouseY = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      curMouseX = THREE.MathUtils.damp(curMouseX, targetMouseX, 2.2, delta);
      curMouseY = THREE.MathUtils.damp(curMouseY, targetMouseY, 2.2, delta);

      // Gentle camera & sculpture parallax
      camera.position.x = curMouseX * 0.45;
      camera.position.y = 0.2 + curMouseY * 0.25;
      _vec3.set(0.5, 0, 0);
      camera.lookAt(_vec3);

      outerRing.rotation.z = 0.2 + t * 0.055;
      outerRing.rotation.y = -0.35 + Math.sin(t * 0.22) * 0.12 + curMouseX * 0.12;
      innerRing.rotation.z = -0.15 - t * 0.075;
      innerRing.rotation.x = -0.6 + Math.cos(t * 0.2) * 0.12 + curMouseY * 0.1;
      coreHalo.rotation.y = 0.2 + t * 0.09;

      for (let i = 0; i < leaves.length; i++) {
        const l = leaves[i];
        l.mesh.position.y = l.basePos.y + Math.sin(t * l.speed + l.phase) * l.driftAmp;
        l.mesh.position.x = l.basePos.x + Math.cos(t * l.speed * 0.7 + l.phase) * (l.driftAmp * 0.5);
        l.mesh.rotation.x = l.baseRot.x + Math.sin(t * 0.4 + l.phase) * 0.12;
        l.mesh.rotation.z = l.baseRot.z + Math.cos(t * 0.35 + l.phase) * 0.1;
      }

      const attr = particleGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let py = attr.getY(i) + speeds[i] * delta;
        let px = attr.getX(i) + Math.sin(t * 0.3 + i) * 0.03 * delta;
        if (py > 4.0) py = -4.0;
        if (px > 7.5) px = -7.5;
        attr.setXY(i, px, py);
      }
      attr.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      outerRingGeo.dispose();
      innerRingGeo.dispose();
      coreHaloGeo.dispose();
      leafGeo.dispose();
      particleGeo.dispose();
      glowTex.dispose();
      brassMat.dispose();
      sageRingMat.dispose();
      leafMaterials.forEach((m) => m.dispose());
      particleMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    />
  );
}
