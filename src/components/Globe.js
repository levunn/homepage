// src/components/Globe.js
// ヒーロー部分だけに表示する地球儀。親要素の大きさに合わせて描画する。
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

import earthDayMap from '../assets/textures/earth_atmos_2048.jpg';
import earthNightMap from '../assets/textures/earth_lights_2048.png';
import earthCloudsMap from '../assets/textures/earth_clouds_1024.png';
import earthNormalMap from '../assets/textures/earth_normal_2048.jpg';

const PARTICLE_COLORS = ['#8FBCBB', '#88C0D0', '#81A1C1', '#A3BE8C', '#B48EAD'];

function Globe() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = () => mount.clientWidth;
    const height = () => mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width() / height(), 0.1, 100);
    camera.position.z = 5.2;

    // 背景を透明にしてページの背景色を見せる
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width(), height());
    mount.appendChild(renderer.domElement);

    // ドラッグで回転だけ可能にする（ズームはページのスクロールを妨げるので無効）
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enableZoom = false;
    controls.enablePan = false;

    scene.add(new THREE.AmbientLight('#D8DEE9', 0.3));
    const sun = new THREE.DirectionalLight(0xffffff, 1.5);
    sun.position.set(5, 0, 5);
    scene.add(sun);

    const loader = new THREE.TextureLoader();
    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 64, 64),
      new THREE.MeshStandardMaterial({
        map: loader.load(earthDayMap),
        emissiveMap: loader.load(earthNightMap),
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.8,
        normalMap: loader.load(earthNormalMap),
        roughness: 0.3,
      })
    );
    scene.add(earth);

    const cloudsTex = loader.load(earthCloudsMap);
    const clouds = new THREE.Mesh(
      new THREE.SphereGeometry(1.51, 64, 64),
      new THREE.MeshStandardMaterial({
        map: cloudsTex,
        alphaMap: cloudsTex,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
      })
    );
    scene.add(clouds);

    // 地球の周りの粒子（数を減らして控えめにする）
    const n = 300;
    const pos = [];
    const col = [];
    const palette = PARTICLE_COLORS.map((c) => new THREE.Color(c));
    for (let i = 0; i < n; i++) {
      const r = 1.9 + Math.random() * 0.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      pos.push(r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi));
      const c = palette[Math.floor(Math.random() * palette.length)];
      col.push(c.r, c.g, c.b);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ size: 0.03, vertexColors: true, transparent: true, opacity: 0.7 })
    );
    scene.add(particles);

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      earth.rotation.y += 0.001;
      clouds.rotation.y += 0.0015;
      particles.rotation.y += 0.0005;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // 親要素のサイズ変更に追従する
    const ro = new ResizeObserver(() => {
      camera.aspect = width() / height();
      camera.updateProjectionMatrix();
      renderer.setSize(width(), height());
    });
    ro.observe(mount);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(frameId);
      controls.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          Object.values(obj.material).forEach((v) => v && v.isTexture && v.dispose());
          obj.material.dispose();
        }
      });
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
}

export default Globe;
