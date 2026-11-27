import * as THREE from 'three';
import { GLTFLoader } from '../vendor/loaders/GLTFLoader.js';
import { MarchingCubes } from '../vendor/objects/MarchingCubes.js';

const container = document.querySelector('.hero-object');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (container) {
  try {
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.append(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.z = 4.5;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x747474, 2));
    const light = new THREE.DirectionalLight(0xffffff, 2.2);
    light.position.set(3, 5, 5);
    scene.add(light);
    const display = new THREE.Group();
    scene.add(display);
    const loader = new GLTFLoader();
    const names = ['pollen', 'mao', 'crane', 'slide'];
    const colors = [new THREE.Color('#1684aa'), new THREE.Color('#988f7d'), new THREE.Color('#aa9d8a'), new THREE.Color('#e7e5dc')];
    const items = names.map(() => ({ model: null, field: null }));
    let visible = true, last = 0, elapsed = 0, frame, lastSurfaceUpdate = -Infinity;

    const material = new THREE.MeshStandardMaterial({ color: colors[0], roughness: 0.75, transparent: true, depthWrite: false });
    const volume = new MarchingCubes(64, material, false, false, 100000);
    volume.scale.setScalar(1.5);
    volume.isolation = 0;
    volume.visible = false;
    display.add(volume);

    function resize() {
      const size = container.clientWidth;
      if (size) renderer.setSize(size, size, false);
    }
    new ResizeObserver(resize).observe(container);
    resize();

    function prepare(root) {
      const box = new THREE.Box3().setFromObject(root);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const wrapper = new THREE.Group();
      root.position.sub(center);
      wrapper.add(root);
      wrapper.scale.setScalar(2.28 / Math.max(size.x, size.y, size.z));
      const meshes = [];
      root.traverse((child) => {
        if (!child.isMesh) return;
        child.material = (Array.isArray(child.material) ? child.material : [child.material]).map((original) => {
          const clone = original.clone();
          clone.transparent = true;
          return clone;
        });
        if (child.material.length === 1) child.material = child.material[0];
        meshes.push(child);
      });
      wrapper.visible = false;
      display.add(wrapper);
      return { wrapper, meshes };
    }
    function setOpacity(model, opacity) {
      model.wrapper.visible = opacity > 0;
      model.meshes.forEach((mesh) => (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach((m) => { m.opacity = opacity; }));
    }
    function updateVolume(from, to, t) {
      const a = items[from].field, b = items[to].field, target = volume.field;
      for (let i = 0; i < target.length; i++) target[i] = THREE.MathUtils.lerp(a[i], b[i], t);
      volume.normal_cache.fill(0);
      volume.update();
      material.color.copy(colors[from]).lerp(colors[to], t);
    }
    function render(now) {
      frame = undefined;
      const available = items.map((item, index) => item.model ? index : -1).filter((index) => index !== -1);
      if (!visible || !available.length) return;
      if (last) elapsed += (now - last) / 1000;
      last = now;
      const duration = 5, phase = elapsed % duration;
      const currentPosition = Math.floor(elapsed / duration) % available.length;
      const current = available[currentPosition];
      const next = available[(currentPosition + 1) % available.length];
      const t = available.length > 1 ? THREE.MathUtils.smoothstep(phase, 4.25, 5) : 0;
      const volumeOpacity = Math.min(1, t * 8, (1 - t) * 8);
      const hasVolumes = items[current].field && items[next].field;
      items.forEach(({ model }, i) => {
        if (!model) return;
        const opacity = i === current ? (hasVolumes ? Math.max(0, 1 - t * 8) : 1 - t) : i === next ? (hasVolumes ? Math.max(0, 1 - (1 - t) * 8) : t) : 0;
        setOpacity(model, opacity);
      });
      volume.visible = Boolean(hasVolumes && volumeOpacity > 0);
      if (volume.visible) {
        material.opacity = volumeOpacity;
        // The surface is recalculated at most 30 times per second.
        if (now - lastSurfaceUpdate >= 1000 / 30) {
          updateVolume(current, next, t);
          lastSurfaceUpdate = now;
        }
      }
      display.rotation.y = elapsed * 0.168;
      display.rotation.x = -0.12;
      renderer.render(scene, camera);
      if (!reducedMotion.matches) frame = requestAnimationFrame(render);
    }
    function start() { if (!frame && visible && items.some((item) => item.model)) { last = 0; frame = requestAnimationFrame(render); } }
    names.forEach((name, index) => {
      loader.loadAsync(`${container.dataset.modelPath}${name}.glb`).then((file) => {
        items[index].model = prepare(file.scene);
        start();
      }).catch((error) => console.error(`Unable to load the ${name} model:`, error));
      fetch(`${container.dataset.modelPath}volumes/${name}.bin`).then(async (response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.arrayBuffer();
        if (data.byteLength !== 64 ** 3 * 4) throw new Error('Invalid volume size');
        items[index].field = new Float32Array(data);
      }).catch((error) => console.warn(`Unable to load the ${name} transition volume:`, error));
    });
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); else { cancelAnimationFrame(frame); frame = undefined; } }).observe(container);
    reducedMotion.addEventListener('change', () => { cancelAnimationFrame(frame); frame = undefined; start(); });
  } catch (error) {
    console.warn('3D rendering is unavailable:', error);
    container.remove();
  }
}
