import * as THREE from 'three';

const MOODS = {
  day: {
    sky: new THREE.Color('#b8e7ff'),
    fog: new THREE.Color('#c7edff'),
    hemiSky: new THREE.Color('#f2fbff'),
    hemiGround: new THREE.Color('#7bc97d'),
    hemiIntensity: 1.08,
    sunColor: new THREE.Color('#fff6de'),
    sunIntensity: 1.65,
    sunPos: new THREE.Vector3(16, 26, 14),
    waterColor: new THREE.Color('#34bad9'),
    waterEmissive: new THREE.Color('#0c5470'),
    windowGlow: 0.45,
    fireflyOpacity: 0.16,
    beamOpacity: 0.08,
  },
  sunset: {
    sky: new THREE.Color('#ffcfa3'),
    fog: new THREE.Color('#ffba92'),
    hemiSky: new THREE.Color('#ffe2c2'),
    hemiGround: new THREE.Color('#925b4b'),
    hemiIntensity: 0.96,
    sunColor: new THREE.Color('#ff964f'),
    sunIntensity: 1.9,
    sunPos: new THREE.Vector3(-20, 12, 16),
    waterColor: new THREE.Color('#2c8eb0'),
    waterEmissive: new THREE.Color('#4d2a38'),
    windowGlow: 1.55,
    fireflyOpacity: 0.72,
    beamOpacity: 0.24,
  },
  night: {
    sky: new THREE.Color('#102036'),
    fog: new THREE.Color('#142742'),
    hemiSky: new THREE.Color('#4f7ab8'),
    hemiGround: new THREE.Color('#182929'),
    hemiIntensity: 0.68,
    sunColor: new THREE.Color('#9ec4ff'),
    sunIntensity: 0.78,
    sunPos: new THREE.Vector3(-14, 20, -12),
    waterColor: new THREE.Color('#113859'),
    waterEmissive: new THREE.Color('#081a2e'),
    windowGlow: 2.85,
    fireflyOpacity: 1.0,
    beamOpacity: 0.38,
  },
};

// Hong Kong outlying-island inspired layout:
// When an island is opened on desktop, camera frames ALL 5 main islands cleanly
// on the left half of the viewport while gently biasing toward the selected island!
export const ISLAND_META = {
  overview: {
    id: 'overview',
    camPos: [0.0, 14.5, 25.5],
    camTarget: [0.0, 0.2, 0.8],
  },
  hub: {
    id: 'hub',
    label: '主岛',
    sub: '总览 · 数据',
    emoji: '🏝️',
    pos: [-0.4, 0, -0.3],
    ringRadius: 4.1,
    pinPos: [-0.4, 4.1, -0.3],
    camPos: [9.4, 17.0, 31.0],
    camTarget: [8.4, 0.4, 0.6],
    mobileCamPos: [0.5, 8.2, 13.8],
    mobileCamTarget: [-0.4, 1.3, -0.2],
  },
  why: {
    id: 'why',
    label: '灯塔岛',
    sub: '群岛理念',
    emoji: '🗼',
    pos: [-9.2, 0.18, -4.4],
    ringRadius: 2.7,
    pinPos: [-9.2, 4.5, -4.4],
    camPos: [8.0, 16.6, 30.2],
    camTarget: [7.4, 0.5, 0.0],
    mobileCamPos: [-8.2, 8.8, 9.5],
    mobileCamTarget: [-9.2, 1.8, -4.4],
  },
  programs: {
    id: 'programs',
    label: '工坊风车岛',
    sub: '实战 Workshop',
    emoji: '🎡',
    pos: [9.2, 0.12, -4.8],
    ringRadius: 3.3,
    pinPos: [9.2, 4.2, -4.8],
    camPos: [10.8, 17.2, 31.2],
    camTarget: [9.2, 0.5, 0.1],
    mobileCamPos: [9.8, 8.2, 8.5],
    mobileCamTarget: [9.2, 1.5, -4.8],
  },
  events: {
    id: 'events',
    label: 'AI Bar 岛',
    sub: '开放麦 · 往期实拍',
    emoji: '🍺',
    pos: [-5.6, -0.04, 5.6],
    ringRadius: 2.4,
    pinPos: [-5.6, 2.2, 5.8],
    camPos: [8.2, 16.4, 31.8],
    camTarget: [7.6, 0.3, 1.3],
    mobileCamPos: [-4.8, 7.2, 16.5],
    mobileCamTarget: [-5.6, 0.7, 5.6],
  },
  join: {
    id: 'join',
    label: '邮筒岛',
    sub: '联系 · 加入群岛',
    emoji: '📮',
    pos: [7.6, -0.05, 5.4],
    ringRadius: 1.85,
    pinPos: [7.6, 2.5, 5.4],
    camPos: [10.4, 16.6, 31.6],
    camTarget: [9.0, 0.3, 1.2],
    mobileCamPos: [8.2, 6.8, 15.2],
    mobileCamTarget: [7.6, 0.9, 5.4],
  },
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function createMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.78,
    metalness: opts.metalness ?? 0.04,
    flatShading: opts.flatShading ?? true,
    ...opts,
  });
}

export function initArchipelagoScene(canvas, options = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  scene.background = MOODS.day.sky.clone();
  scene.fog = new THREE.FogExp2(MOODS.day.fog.getHex(), 0.0085);

  const camera = new THREE.PerspectiveCamera(
    39,
    window.innerWidth / window.innerHeight,
    0.1,
    160
  );
  camera.position.set(...ISLAND_META.overview.camPos);

  // Lights
  const hemiLight = new THREE.HemisphereLight(
    MOODS.day.hemiSky,
    MOODS.day.hemiGround,
    MOODS.day.hemiIntensity
  );
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(MOODS.day.sunColor, MOODS.day.sunIntensity);
  sunLight.position.copy(MOODS.day.sunPos);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 75;
  sunLight.shadow.camera.left = -28;
  sunLight.shadow.camera.right = 28;
  sunLight.shadow.camera.top = 28;
  sunLight.shadow.camera.bottom = -28;
  sunLight.shadow.bias = -0.0008;
  scene.add(sunLight);

  const barGlowLight = new THREE.PointLight('#ffaa4c', 1.6, 10, 1.8);
  barGlowLight.position.set(-0.2, 2.2, 0.8);
  scene.add(barGlowLight);

  const campfireLight = new THREE.PointLight('#ff7a33', 1.4, 8, 1.8);
  campfireLight.position.set(-5.5, 1.1, 5.6);
  scene.add(campfireLight);

  const postLanternLight = new THREE.PointLight('#ffd166', 1.2, 7, 1.8);
  postLanternLight.position.set(8.2, 1.9, 5.2);
  scene.add(postLanternLight);

  // Shared materials
  const matGrass = createMat('#66c96e', { roughness: 0.82 });
  const matGrassLight = createMat('#83db77', { roughness: 0.82 });
  const matSand = createMat('#f7df9c', { roughness: 0.9 });
  const matDirt = createMat('#c98555', { roughness: 0.88 });
  const matRock = createMat('#8d9ca6', { roughness: 0.86 });
  const matWood = createMat('#9c633b', { roughness: 0.85 });
  const matWoodLight = createMat('#c98f5c', { roughness: 0.82 });
  const matCream = createMat('#fff7e8', { roughness: 0.72 });
  const matRoofCoral = createMat('#e56b55', { roughness: 0.7 });
  const matRoofTeal = createMat('#2f8f9d', { roughness: 0.68 });
  const matFerryGreen = createMat('#2d8a5e', { roughness: 0.65 });
  const matYellow = createMat('#ffcf56', { roughness: 0.65 });
  const matWindow = new THREE.MeshStandardMaterial({
    color: '#ffe599',
    emissive: '#ffaa3b',
    emissiveIntensity: MOODS.day.windowGlow,
    roughness: 0.3,
  });
  const matHolo = new THREE.MeshStandardMaterial({
    color: '#6bf0d8',
    emissive: '#22d3ee',
    emissiveIntensity: 1.15,
    roughness: 0.2,
    metalness: 0.1,
    flatShading: true,
  });

  // Animated Ocean Plane
  const waterGeo = new THREE.PlaneGeometry(190, 190, 56, 56);
  waterGeo.rotateX(-Math.PI / 2);
  const waterPosAttr = waterGeo.attributes.position;
  const waterBaseY = new Float32Array(waterPosAttr.count);
  for (let i = 0; i < waterPosAttr.count; i++) {
    waterBaseY[i] = waterPosAttr.getY(i);
  }
  const waterMat = new THREE.MeshStandardMaterial({
    color: MOODS.day.waterColor.clone(),
    emissive: MOODS.day.waterEmissive.clone(),
    emissiveIntensity: 0.25,
    roughness: 0.28,
    metalness: 0.08,
    flatShading: true,
  });
  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.position.y = -0.32;
  waterMesh.receiveShadow = true;
  scene.add(waterMesh);

  const animatedTrees = [];
  const foamRings = [];
  const smokePuffs = [];
  const islandGroups = new Map();
  const interactiveList = [];
  const decorativeIslets = [];
  const allIslands = [];
  const islandColliders = [];

  function addVoxelBlock(parent, x, y, z, w, h, d, mat) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  function addAnimalCrossingTree(parent, x, y, z, scale = 1, tint = '#4eb862') {
    const group = new THREE.Group();
    group.position.set(x, y, z);

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11 * scale, 0.16 * scale, 0.72 * scale, 7),
      matWood
    );
    trunk.position.y = 0.36 * scale;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    group.add(trunk);

    const leafMat = createMat(tint, { roughness: 0.76 });
    [
      [0, 0.92, 0, 0.52],
      [0.26, 0.78, 0.16, 0.34],
      [-0.25, 0.8, -0.14, 0.35],
      [0.05, 1.15, -0.1, 0.32],
    ].forEach(([px, py, pz, r]) => {
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r * scale, 1), leafMat);
      puff.position.set(px * scale, py * scale, pz * scale);
      puff.castShadow = true;
      puff.receiveShadow = true;
      group.add(puff);
    });

    parent.add(group);
    animatedTrees.push({
      group,
      phase: Math.random() * Math.PI * 2,
      speed: 1.1 + Math.random() * 0.5,
    });
    return group;
  }

  function addFlowers(parent, positions) {
    const colors = ['#ff7d87', '#ffd65c', '#ffffff', '#ff9b54', '#a7f3d0'];
    positions.forEach(([x, y, z], idx) => {
      const mat = createMat(colors[idx % colors.length], { roughness: 0.6 });
      const flower = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.16), mat);
      flower.position.set(x, y + 0.06, z);
      parent.add(flower);
    });
  }

  function createIslandBase(id, x, y, z, radiusX, radiusZ, layers = 2, isInteractive = true) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    group.userData = {
      id,
      baseY: y,
      bounceVel: 0,
      bounceOffset: 0,
      hoverLift: 0,
      floatPhase: Math.random() * Math.PI * 2,
    };

    // Beach skirt
    addVoxelBlock(group, 0, -0.18, 0, radiusX * 2.15, 0.42, radiusZ * 2.05, matSand);
    addVoxelBlock(group, 0.22, -0.22, 0.18, radiusX * 1.82, 0.38, radiusZ * 2.22, matSand);

    // Earth cliff
    addVoxelBlock(group, 0, 0.18, 0, radiusX * 1.8, 0.48, radiusZ * 1.72, matDirt);

    // Grass top
    addVoxelBlock(group, 0, 0.48, 0, radiusX * 1.88, 0.2, radiusZ * 1.8, matGrass);
    addVoxelBlock(group, -0.22, 0.52, -0.14, radiusX * 1.22, 0.14, radiusZ * 1.18, matGrassLight);

    if (layers >= 2) {
      addVoxelBlock(group, -0.45, 0.82, -0.45, radiusX * 0.95, 0.55, radiusZ * 0.85, matDirt);
      addVoxelBlock(group, -0.45, 1.12, -0.45, radiusX * 1.02, 0.18, radiusZ * 0.92, matGrassLight);
    }

    // Underwater rocky keel
    const keel = new THREE.Mesh(
      new THREE.CylinderGeometry(radiusX * 0.9, radiusX * 0.42, 1.6, 6),
      matRock
    );
    keel.position.y = -1.1;
    group.add(keel);

    // Sea foam ring
    const foam = new THREE.Mesh(
      new THREE.RingGeometry(
        Math.max(radiusX, radiusZ) * 1.12,
        Math.max(radiusX, radiusZ) * 1.27,
        24
      ),
      new THREE.MeshBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
      })
    );
    foam.rotation.x = -Math.PI / 2;
    foam.position.set(x, -0.27, z);
    scene.add(foam);
    foamRings.push({ mesh: foam, phase: Math.random() * Math.PI * 2 });

    scene.add(group);
    allIslands.push(group);
    islandColliders.push({
      id,
      x,
      z,
      radius: Math.max(radiusX, radiusZ) * 1.18,
      isInteractive,
    });
    if (isInteractive) {
      islandGroups.set(id, group);
      interactiveList.push(group);
    } else {
      group.traverse((obj) => {
        if (obj.isMesh) {
          obj.castShadow = false;
          obj.receiveShadow = false;
        }
      });
      decorativeIslets.push(group);
    }
    return group;
  }

  // ========================================================
  // 1. HUB ISLAND (Largest Main Island — like Hong Kong Island)
  // ========================================================
  const hubIsland = createIslandBase('hub', -0.4, 0, -0.3, 3.45, 2.95, 2);
  const cabin = new THREE.Group();
  cabin.position.set(-0.55, 1.22, -0.55);
  addVoxelBlock(cabin, 0, 0.65, 0, 2.05, 1.3, 1.7, matCream);
  [[-1.0, -0.82], [1.0, -0.82], [-1.0, 0.82], [1.0, 0.82]].forEach(([bx, bz]) => {
    addVoxelBlock(cabin, bx, 0.65, bz, 0.16, 1.34, 0.16, matWood);
  });
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.78, 1.05, 4), matRoofCoral);
  roof.position.set(0, 1.78, 0);
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  roof.receiveShadow = true;
  cabin.add(roof);
  addVoxelBlock(cabin, 0.58, 1.75, -0.35, 0.34, 0.85, 0.34, matDirt);
  addVoxelBlock(cabin, -0.45, 0.68, 0.86, 0.48, 0.42, 0.08, matWindow);
  addVoxelBlock(cabin, 0.45, 0.68, 0.86, 0.48, 0.42, 0.08, matWindow);
  addVoxelBlock(cabin, 1.03, 0.68, 0.0, 0.08, 0.44, 0.58, matWindow);
  addVoxelBlock(cabin, 0, 0.42, 0.86, 0.44, 0.78, 0.1, matWood);
  addVoxelBlock(cabin, 0, 1.02, 1.08, 1.88, 0.12, 0.48, matRoofTeal);
  hubIsland.add(cabin);

  for (let i = 0; i < 4; i++) {
    const puff = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.18, 1),
      new THREE.MeshStandardMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.72,
        roughness: 1,
        flatShading: true,
      })
    );
    hubIsland.add(puff);
    smokePuffs.push({
      mesh: puff,
      origin: new THREE.Vector3(0.03, 3.5, -0.9),
      offset: i / 4,
    });
  }

  addVoxelBlock(hubIsland, 1.05, 0.62, 1.0, 1.95, 0.14, 1.45, matWoodLight);
  [[0.7, 0.88, 0.95], [1.5, 0.88, 1.1]].forEach(([tx, ty, tz]) => {
    addVoxelBlock(hubIsland, tx, ty, tz, 0.42, 0.08, 0.42, matWood);
    addVoxelBlock(hubIsland, tx, ty - 0.12, tz, 0.1, 0.24, 0.1, matWood);
    addVoxelBlock(hubIsland, tx + 0.08, ty + 0.1, tz, 0.09, 0.14, 0.09, matWindow);
  });
  // Small ferry pier on East side of Hub
  addVoxelBlock(hubIsland, 3.45, 0.15, 0.1, 1.45, 0.14, 0.72, matWoodLight);
  [[3.1, -0.1, -0.2], [4.0, -0.1, -0.2], [3.1, -0.1, 0.4], [4.0, -0.1, 0.4]].forEach(
    ([px, py, pz]) => addVoxelBlock(hubIsland, px, py, pz, 0.12, 0.65, 0.12, matWood)
  );
  addAnimalCrossingTree(hubIsland, -2.25, 0.58, 0.95, 1.08, '#52be65');
  addAnimalCrossingTree(hubIsland, 2.15, 0.58, -1.35, 0.96, '#73d168');
  addAnimalCrossingTree(hubIsland, -2.05, 1.2, -1.45, 0.82, '#45a85f');
  addFlowers(hubIsland, [
    [-1.2, 0.58, 1.75], [-0.75, 0.58, 1.9], [2.1, 0.58, 0.2], [1.75, 0.58, -0.45],
  ]);

  // ========================================================
  // 2. WHY ISLAND (Medium-Tall Outlying Lighthouse Island — NW)
  // ========================================================
  const whyIsland = createIslandBase('why', -9.2, 0.18, -4.4, 2.05, 1.85, 1);
  const lighthouse = new THREE.Group();
  lighthouse.position.set(-0.3, 0.58, -0.35);
  [
    { y: 0.35, r1: 0.68, r2: 0.58, mat: matCream },
    { y: 1.05, r1: 0.58, r2: 0.49, mat: matRoofCoral },
    { y: 1.75, r1: 0.49, r2: 0.42, mat: matCream },
    { y: 2.35, r1: 0.42, r2: 0.38, mat: matRoofCoral },
  ].forEach((l) => {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(l.r2, l.r1, 0.72, 8), l.mat);
    seg.position.y = l.y;
    seg.castShadow = true;
    seg.receiveShadow = true;
    lighthouse.add(seg);
  });
  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.45, 8), matWindow);
  lantern.position.y = 2.9;
  lighthouse.add(lantern);
  const lhCap = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.45, 8), matRoofTeal);
  lhCap.position.y = 3.32;
  lhCap.castShadow = true;
  lighthouse.add(lhCap);

  const beamPivot = new THREE.Group();
  beamPivot.position.y = 2.9;
  const beamMat = new THREE.MeshBasicMaterial({
    color: '#ffe599',
    transparent: true,
    opacity: MOODS.day.beamOpacity,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const beamCone = new THREE.Mesh(new THREE.ConeGeometry(1.15, 5.6, 12, 1, true), beamMat);
  beamCone.rotation.z = Math.PI / 2;
  beamCone.position.x = 2.8;
  beamPivot.add(beamCone);
  lighthouse.add(beamPivot);
  whyIsland.add(lighthouse);

  addVoxelBlock(whyIsland, 0.95, 0.62, 0.72, 1.35, 0.14, 1.05, matWoodLight);
  addVoxelBlock(whyIsland, 0.95, 1.0, 0.72, 0.06, 0.62, 0.06, matRock);
  const micHead = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), matHolo);
  micHead.position.set(0.95, 1.36, 0.72);
  whyIsland.add(micHead);
  // Small boat dock on SE corner
  addVoxelBlock(whyIsland, 2.25, 0.12, 0.95, 1.25, 0.12, 0.65, matWoodLight);
  addAnimalCrossingTree(whyIsland, -1.4, 0.58, 0.88, 0.94, '#5ec96e');
  addAnimalCrossingTree(whyIsland, 1.2, 0.58, -1.05, 0.76, '#84de77');
  addFlowers(whyIsland, [[-1.05, 0.58, 1.25], [0.2, 0.58, 1.38]]);

  // ========================================================
  // 3. PROGRAMS ISLAND (Second-Largest Outlying Windmill Island — NE)
  // ========================================================
  const workIsland = createIslandBase('programs', 9.2, 0.12, -4.8, 2.65, 2.35, 1);
  const mill = new THREE.Group();
  mill.position.set(0.4, 0.58, -0.45);
  addVoxelBlock(mill, 0, 0.95, 0, 1.35, 1.9, 1.35, matCream);
  addVoxelBlock(mill, 0, 0.52, 0.69, 0.4, 0.65, 0.08, matWood);
  addVoxelBlock(mill, 0, 1.32, 0.69, 0.42, 0.36, 0.08, matWindow);
  const millRoof = new THREE.Mesh(new THREE.ConeGeometry(1.18, 0.88, 4), matRoofTeal);
  millRoof.position.y = 2.34;
  millRoof.rotation.y = Math.PI / 4;
  millRoof.castShadow = true;
  mill.add(millRoof);

  const windmillBlades = new THREE.Group();
  windmillBlades.position.set(0, 1.55, 0.76);
  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Group();
    arm.rotation.z = (i * Math.PI) / 2;
    addVoxelBlock(arm, 0, 0.68, 0, 0.1, 1.35, 0.06, matWood);
    addVoxelBlock(arm, 0.16, 0.82, 0.02, 0.3, 0.88, 0.04, matCream);
    windmillBlades.add(arm);
  }
  mill.add(windmillBlades);
  workIsland.add(mill);

  addVoxelBlock(workIsland, -0.95, 0.82, 0.65, 0.95, 0.48, 0.7, matWoodLight);
  const holoCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), matHolo);
  holoCrystal.position.set(-0.95, 1.65, 0.65);
  holoCrystal.castShadow = true;
  workIsland.add(holoCrystal);
  addAnimalCrossingTree(workIsland, -1.5, 0.58, -0.9, 0.88, '#52be65');
  addAnimalCrossingTree(workIsland, 1.6, 0.58, 1.0, 0.84, '#7ad671');
  addFlowers(workIsland, [[-0.2, 0.58, 1.32], [0.55, 0.58, 1.38]]);

  // ========================================================
  // 4. EVENTS ISLAND (Cozy Medium-Small Harbor Island — SW, linked by 1 bridge to Hub)
  // ========================================================
  const harborIsland = createIslandBase('events', -5.6, -0.04, 5.6, 1.8, 1.6, 1);
  const fireGroup = new THREE.Group();
  fireGroup.position.set(0.05, 0.58, 0.0);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), matRock);
    stone.position.set(Math.cos(a) * 0.42, 0.08, Math.sin(a) * 0.42);
    fireGroup.add(stone);
  }
  const flameMesh = new THREE.Mesh(
    new THREE.ConeGeometry(0.24, 0.55, 5),
    new THREE.MeshStandardMaterial({
      color: '#ff9442',
      emissive: '#ff5e1a',
      emissiveIntensity: 1.6,
      flatShading: true,
    })
  );
  flameMesh.position.y = 0.28;
  fireGroup.add(flameMesh);
  addVoxelBlock(fireGroup, -0.85, 0.14, 0.1, 0.28, 0.22, 0.95, matWood);
  addVoxelBlock(fireGroup, 0.1, 0.14, 0.88, 0.95, 0.22, 0.28, matWood);
  harborIsland.add(fireGroup);

  addVoxelBlock(harborIsland, 1.95, 0.16, 0.65, 1.75, 0.14, 0.72, matWoodLight);
  [[1.4, -0.1, 0.35], [2.55, -0.1, 0.35], [1.4, -0.1, 0.95], [2.55, -0.1, 0.95]].forEach(
    ([px, py, pz]) => addVoxelBlock(harborIsland, px, py, pz, 0.14, 0.7, 0.14, matWood)
  );
  addAnimalCrossingTree(harborIsland, -1.2, 0.58, -0.85, 0.95, '#66c96e');
  addFlowers(harborIsland, [[-0.5, 0.58, -1.15], [0.85, 0.58, -0.88]]);

  // ========================================================
  // 5. JOIN ISLAND (Compact Petite Postbox Islet — SE, NO bridge!)
  // ========================================================
  const joinIsland = createIslandBase('join', 7.6, -0.05, 5.4, 1.28, 1.2, 1);
  const postbox = new THREE.Group();
  postbox.position.set(-0.2, 0.58, 0.15);
  addVoxelBlock(postbox, 0, 0.35, 0, 0.18, 0.7, 0.18, matWood);
  addVoxelBlock(postbox, 0, 0.85, 0, 0.68, 0.48, 0.52, matRoofCoral);
  const pbTop = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.68, 8), matRoofCoral);
  pbTop.rotation.z = Math.PI / 2;
  pbTop.position.y = 1.09;
  pbTop.castShadow = true;
  postbox.add(pbTop);
  addVoxelBlock(postbox, 0.37, 0.98, 0.12, 0.06, 0.32, 0.06, matYellow);
  addVoxelBlock(postbox, 0.37, 1.12, 0.22, 0.06, 0.12, 0.2, matYellow);
  joinIsland.add(postbox);

  const signpost = new THREE.Group();
  signpost.position.set(0.68, 0.58, -0.2);
  addVoxelBlock(signpost, 0, 0.72, 0, 0.12, 1.44, 0.12, matWood);
  addVoxelBlock(signpost, -0.22, 1.32, 0, 0.58, 0.1, 0.1, matWood);
  const lanternBulb = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), matWindow);
  lanternBulb.position.set(-0.44, 1.12, 0);
  signpost.add(lanternBulb);
  joinIsland.add(signpost);

  const envelopeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.08), matCream);
  envelopeMesh.position.set(-0.2, 2.02, 0.15);
  envelopeMesh.castShadow = true;
  joinIsland.add(envelopeMesh);
  addAnimalCrossingTree(joinIsland, -0.9, 0.58, -0.62, 0.8, '#7ad671');
  addFlowers(joinIsland, [[0.55, 0.58, 0.75], [0.05, 0.58, 0.85]]);

  // ========================================================
  // RICH HONG KONG ARCHIPELAGO: 20+ OUTLYING ISLETS & SEA STACKS
  // Creates true "群岛" depth across mid-ground and horizon!
  // ========================================================
  const matTent = createMat('#ff7a6b', { roughness: 0.72 });
  const matUmbrella = createMat('#38bdf8', { roughness: 0.65 });
  const matDarkGreen = createMat('#3b9c57', { roughness: 0.82 });

  function addRockCluster(parent, x, y, z, scale = 1) {
    const r1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45 * scale, 0), matRock);
    r1.position.set(x, y + 0.25 * scale, z);
    r1.castShadow = true;
    parent.add(r1);
    const r2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28 * scale, 0), matRock);
    r2.position.set(x + 0.34 * scale, y + 0.14 * scale, z + 0.2 * scale);
    r2.castShadow = true;
    parent.add(r2);
  }

  // --- Mid-ground Tiny Character Islets (petite scale for crisp contrast vs 5 main islands) ---
  // 1. North Tiny Pavilion Islet
  const isletHillN = createIslandBase('iso-hill-n', 0.2, -0.08, -9.2, 0.82, 0.72, 1, false);
  addAnimalCrossingTree(isletHillN, -0.35, 0.56, -0.2, 0.52, '#4eb862');
  addVoxelBlock(isletHillN, 0.2, 0.76, 0.08, 0.34, 0.3, 0.34, matWoodLight);
  const pavRoof = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.26, 4), matRoofCoral);
  pavRoof.position.set(0.2, 1.04, 0.08);
  pavRoof.rotation.y = Math.PI / 4;
  pavRoof.castShadow = true;
  isletHillN.add(pavRoof);

  // 2. Far-West Tiny Camping Islet
  const isletCampW = createIslandBase('iso-camp-w', -14.2, -0.1, 1.6, 0.76, 0.66, 1, false);
  const tent = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.42, 4), matTent);
  tent.position.set(0.15, 0.76, 0.08);
  tent.rotation.y = Math.PI / 4;
  tent.castShadow = true;
  isletCampW.add(tent);
  addAnimalCrossingTree(isletCampW, -0.35, 0.56, -0.18, 0.48, '#52be65');

  // 3. South-Center Tiny Sandy Sandbar
  const isletSandS = createIslandBase('iso-sand-s', 1.1, -0.14, 9.4, 0.74, 0.58, 1, false);
  addVoxelBlock(isletSandS, 0.16, 0.74, 0.04, 0.05, 0.38, 0.05, matWood);
  const umb = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.18, 6), matUmbrella);
  umb.position.set(0.16, 0.96, 0.04);
  umb.castShadow = true;
  isletSandS.add(umb);
  addAnimalCrossingTree(isletSandS, -0.32, 0.55, -0.1, 0.44, '#84de77');

  // 4. Far-East Tiny Stilt-Hut Islet
  const isletStiltE = createIslandBase('iso-stilt-e', 14.5, -0.1, 0.8, 0.74, 0.64, 1, false);
  addVoxelBlock(isletStiltE, -0.08, 0.78, -0.05, 0.52, 0.4, 0.46, matCream);
  const hutRoof = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.3, 4), matRoofTeal);
  hutRoof.position.set(-0.08, 1.12, -0.05);
  hutRoof.rotation.y = Math.PI / 4;
  hutRoof.castShadow = true;
  isletStiltE.add(hutRoof);
  addAnimalCrossingTree(isletStiltE, 0.38, 0.56, 0.2, 0.45, '#66c96e');

  // 5. NW Tiny Sea-Beacon Reef
  const isletBeaconNW = createIslandBase('iso-beacon-nw', -15.4, -0.14, -8.8, 0.56, 0.52, 1, false);
  addRockCluster(isletBeaconNW, -0.15, 0.54, 0.08, 0.62);
  addVoxelBlock(isletBeaconNW, 0.18, 0.82, -0.1, 0.18, 0.54, 0.18, matRoofCoral);
  addVoxelBlock(isletBeaconNW, 0.18, 1.16, -0.1, 0.15, 0.15, 0.15, matWindow);

  // 6. NE Tiny Twin-Reef Pair
  const isletTwinA = createIslandBase('iso-twin-a', 15.6, -0.12, -9.4, 0.64, 0.58, 1, false);
  addAnimalCrossingTree(isletTwinA, -0.12, 0.56, -0.1, 0.5, '#3b9c57');
  const isletTwinB = createIslandBase('iso-twin-b', 18.0, -0.15, -7.6, 0.48, 0.44, 1, false);
  addRockCluster(isletTwinB, 0, 0.52, 0, 0.56);

  // 7. SW Tiny Flower Islet
  const isletFlowerSW = createIslandBase('iso-flower-sw', -12.4, -0.13, 8.8, 0.68, 0.58, 1, false);
  addAnimalCrossingTree(isletFlowerSW, -0.22, 0.56, -0.12, 0.5, '#66c96e');
  addFlowers(isletFlowerSW, [[0.15, 0.56, 0.15], [0.32, 0.56, -0.1], [-0.25, 0.56, 0.22]]);

  // 8. SE Tiny Rocky Outcrop
  const isletRockSE = createIslandBase('iso-rock-se', 13.8, -0.14, 9.6, 0.62, 0.54, 1, false);
  addRockCluster(isletRockSE, 0.1, 0.54, -0.05, 0.66);
  addAnimalCrossingTree(isletRockSE, -0.26, 0.55, 0.12, 0.44, '#4eb862');

  // --- 22 Tiny Scattered Outlying Islets & Sea Stacks (true "群岛" archipelago scatter!) ---
  const outerSeeds = [
    // Inner-mid scatter (tiny stepping reefs & single-tree islets)
    [-5.8, -9.8, 0.52, 0.46, 1],
    [5.6, -9.6, 0.56, 0.48, 1],
    [-11.8, -0.6, 0.46, 0.42, 1],
    [12.2, -0.8, 0.48, 0.42, 1],
    [-2.4, 9.8, 0.44, 0.38, 1],
    [4.4, 9.2, 0.48, 0.42, 1],
    [11.2, 5.2, 0.46, 0.4, 1],
    [-10.4, 4.8, 0.5, 0.44, 1],
    // Outer archipelago ring
    [-20.8, -12.8, 0.78, 0.66, 2],
    [-11.8, -14.8, 0.68, 0.58, 1],
    [-4.2, -15.6, 0.85, 0.68, 2],
    [5.4, -15.0, 0.74, 0.62, 2],
    [12.0, -16.2, 0.62, 0.52, 1],
    [21.6, -12.2, 0.82, 0.66, 2],
    [22.4, -2.5, 0.66, 0.54, 1],
    [20.2, 6.6, 0.72, 0.58, 1],
    [16.4, 14.2, 0.58, 0.48, 1],
    [6.8, 14.4, 0.68, 0.56, 1],
    [-6.6, 14.2, 0.72, 0.6, 1],
    [-17.8, 12.2, 0.64, 0.54, 1],
    [-21.4, 4.8, 0.76, 0.62, 2],
    [-21.8, -4.4, 0.68, 0.56, 1],
  ];
  const treeTints = ['#4eb862', '#66c96e', '#7ad671', '#3b9c57', '#84de77'];
  outerSeeds.forEach(([ox, oz, rx, rz, treeCount], i) => {
    const isl = createIslandBase(`outer-${i}`, ox, -0.14, oz, rx, rz, 1, false);
    for (let t = 0; t < treeCount; t++) {
      const a = (t / treeCount) * Math.PI * 2 + i * 0.9;
      const dist = treeCount === 1 ? 0.08 : rx * 0.36;
      addAnimalCrossingTree(
        isl,
        Math.cos(a) * dist,
        0.55,
        Math.sin(a) * dist,
        0.38 + (i % 3) * 0.08,
        treeTints[(i + t) % treeTints.length]
      );
    }
    if (i % 2 === 0) {
      addRockCluster(isl, rx * 0.32, 0.52, rz * 0.25, 0.48);
    }
  });

  // ========================================================
  // ONLY ONE SIGNATURE BRIDGE (Hub <-> Harbor, like Ap Lei Chau Bridge)
  // Other islands are true outlying islands connected by sailing boats!
  // ========================================================
  function buildBridge(start, end, archHeight = 0.62) {
    const steps = 11;
    const group = new THREE.Group();
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const x = lerp(start[0], end[0], t);
      const z = lerp(start[2], end[2], t);
      const y = lerp(start[1], end[1], t) + Math.sin(t * Math.PI) * archHeight;
      const plank = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.74), matWoodLight);
      plank.position.set(x, y, z);
      plank.lookAt(end[0], y, end[2]);
      plank.castShadow = true;
      plank.receiveShadow = true;
      group.add(plank);
    }
    scene.add(group);
  }
  buildBridge([-2.2, 0.32, 2.0], [-4.2, 0.25, 4.1], 0.65);
  // Tiny local footbridge connecting the NE Twin Islets
  buildBridge([16.4, 0.2, -8.8], [17.7, 0.18, -7.8], 0.35);

  // ========================================================
  // SAILING BOATS & HONG KONG FERRIES (海上航行的船只)
  // ========================================================
  const sailingVessels = [];

  function createStarFerry() {
    const g = new THREE.Group();
    // Classic green & cream Hong Kong Star Ferry silhouette
    addVoxelBlock(g, 0, 0.14, 0, 0.68, 0.26, 1.55, matFerryGreen);
    addVoxelBlock(g, 0, 0.34, 0, 0.62, 0.22, 1.25, matCream);
    addVoxelBlock(g, 0, 0.52, 0, 0.56, 0.1, 1.15, matFerryGreen);
    // Warm glowing cabin windows
    addVoxelBlock(g, 0.32, 0.35, 0, 0.03, 0.12, 0.85, matWindow);
    addVoxelBlock(g, -0.32, 0.35, 0, 0.03, 0.12, 0.85, matWindow);
    // Funnel
    addVoxelBlock(g, 0, 0.66, -0.1, 0.18, 0.24, 0.18, matYellow);
    return g;
  }

  function createSailboat() {
    const g = new THREE.Group();
    addVoxelBlock(g, 0, 0.12, 0, 0.55, 0.26, 1.15, matRoofCoral);
    addVoxelBlock(g, 0, 0.26, 0, 0.45, 0.08, 0.95, matWoodLight);
    addVoxelBlock(g, 0, 0.84, 0, 0.07, 1.22, 0.07, matWood);
    const sail = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.95, 3), matCream);
    sail.position.set(0, 0.92, 0.12);
    sail.rotation.x = 0.1;
    sail.castShadow = true;
    g.add(sail);
    return g;
  }

  function createSampan() {
    const g = new THREE.Group();
    addVoxelBlock(g, 0, 0.1, 0, 0.46, 0.2, 0.95, matWood);
    addVoxelBlock(g, 0, 0.3, -0.05, 0.44, 0.22, 0.5, matYellow);
    addVoxelBlock(g, 0, 0.26, 0.25, 0.12, 0.14, 0.12, matWindow);
    return g;
  }

  function addSailingVessel(mesh, points, speed, startOffset = 0) {
    const curve = new THREE.CatmullRomCurve3(
      points.map(([x, z]) => new THREE.Vector3(x, -0.2, z)),
      true,
      'catmullrom',
      0.5
    );
    scene.add(mesh);

    // Wake foam rings behind the boat
    const wakes = [];
    for (let i = 0; i < 4; i++) {
      const w = new THREE.Mesh(
        new THREE.RingGeometry(0.14, 0.26, 12),
        new THREE.MeshBasicMaterial({
          color: '#ffffff',
          transparent: true,
          opacity: 0.45,
          side: THREE.DoubleSide,
        })
      );
      w.rotation.x = -Math.PI / 2;
      scene.add(w);
      wakes.push(w);
    }

    sailingVessels.push({ mesh, curve, speed, offset: startOffset, wakes });
  }

  // Vessel 1: Star Ferry cruising the wide northern & central sea channel between Hub, Lighthouse & Windmill
  addSailingVessel(
    createStarFerry(),
    [
      [-4.8, -1.6],
      [-5.2, -5.8],
      [-1.5, -5.2],
      [4.2, -5.5],
      [5.4, -1.4],
      [4.4, 2.2],
      [0.4, 3.6],
      [-2.8, 1.4],
    ],
    0.024,
    0.12
  );

  // Vessel 2: Coral Sailboat cruising the outer southern harbor & islets
  addSailingVessel(
    createSailboat(),
    [
      [-1.5, 6.2],
      [3.8, 8.2],
      [10.8, 7.6],
      [11.4, 2.8],
      [4.8, 2.8],
      [1.8, 5.2],
    ],
    0.02,
    0.45
  );

  // Vessel 3: Yellow-canopy Sampan shuttling around Western cove & Lighthouse
  addSailingVessel(
    createSampan(),
    [
      [-9.8, 1.2],
      [-11.8, -1.8],
      [-7.2, -0.2],
      [-8.6, 4.2],
    ],
    0.032,
    0.7
  );

  // Vessel 4: Outer-Channel Star Ferry cruising between North & East outlying islands
  addSailingVessel(
    createStarFerry(),
    [
      [-6.5, -10.5],
      [4.5, -11.2],
      [13.4, -7.5],
      [12.2, -1.8],
      [4.6, -7.2],
    ],
    0.018,
    0.35
  );

  // Vessel 5: Southern Archipelago Sailboat weaving around South islets
  addSailingVessel(
    createSailboat(),
    [
      [-8.8, 10.6],
      [-1.5, 11.8],
      [6.2, 10.4],
      [11.2, 11.2],
      [3.8, 7.6],
      [-3.5, 9.8],
    ],
    0.022,
    0.6
  );

  // ========================================================
  // PLAYABLE EXPLORER BOAT (WASD / Arrow Keys + Space Horn!)
  // ========================================================
  const ISLAND_BUBBLES = {
    hub: { text: '「周三晚铜锣湾，下班先喝一杯再聊 AI」', pos: [-0.4, 3.2, -0.3], isMain: true },
    why: { text: '「每座岛都独立，但海面上的光会彼此看见」', pos: [-9.2, 3.4, -4.4], isMain: true },
    programs: { text: '「带电脑来，从零配置一路做出你的第一个 AI 作品」', pos: [9.2, 3.3, -4.8], isMain: true },
    events: { text: '「周三晚铜锣湾：10 分钟开放麦 + 小酌认识同频朋友」', pos: [-5.6, 2.2, 5.6], isMain: true },
    join: { text: '「3 位万粉主理人合办！加客服微信 QundaoNative 一起来玩」', pos: [7.6, 2.3, 5.4], isMain: true },
    'iso-hill-n': { text: '「从山顶看铜锣湾日落，今晚刚好周三」', pos: [0.2, 1.8, -9.2] },
    'iso-camp-w': { text: '「躲到离岛搭个帐篷，顺便跑个 AI Agent」', pos: [-14.2, 1.8, 1.6] },
    'iso-sand-s': { text: '「摸鱼也是 AI Native 工作流的重要一环 ⛱️」', pos: [1.1, 1.6, 9.4] },
    'iso-stilt-e': { text: '「大澳风高脚屋：海风很舒服，Wi-Fi 也很稳」', pos: [14.5, 1.8, 0.8] },
    'iso-beacon-nw': { text: '「滴滴——前方有同频的人正在靠近」', pos: [-15.4, 1.8, -8.8] },
    'iso-twin-a': { text: '「两座小礁搭起一座木桥，像刚认识的群友」', pos: [15.6, 1.7, -9.4] },
    'iso-flower-sw': { text: '「风里都是野花香，不聊 KPI 只聊好玩的作品」', pos: [-12.4, 1.7, 8.8] },
    'iso-rock-se': { text: '「听说按 Space 鸣笛，附近的小岛会跟着跳舞！」', pos: [13.8, 1.7, 9.6] },
  };

  const matMint = createMat('#3dd6b5', { roughness: 0.55 });
  const playerBoat = new THREE.Group();
  playerBoat.position.set(1.6, -0.18, 4.2);
  // Hull (cream & mint Nintendo explorer boat)
  addVoxelBlock(playerBoat, 0, 0.14, 0, 0.72, 0.28, 1.38, matCream);
  addVoxelBlock(playerBoat, 0, 0.24, 0, 0.78, 0.1, 1.44, matMint);
  addVoxelBlock(playerBoat, 0, 0.34, -0.15, 0.52, 0.2, 0.65, matWoodLight);
  // Bow glowing lantern
  const bowLantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), matWindow);
  bowLantern.position.set(0, 0.44, 0.62);
  playerBoat.add(bowLantern);
  // Mast + fluttering coral pennant flag
  addVoxelBlock(playerBoat, 0, 0.85, -0.05, 0.07, 1.05, 0.07, matWood);
  const playerSail = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.92, 3), matCream);
  playerSail.position.set(0, 0.88, 0.14);
  playerSail.rotation.x = 0.08;
  playerSail.castShadow = true;
  playerBoat.add(playerSail);
  const pennant = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.32), matRoofCoral);
  pennant.position.set(0, 1.32, -0.2);
  playerBoat.add(pennant);
  scene.add(playerBoat);

  // Player boat wake rings
  const playerWakes = [];
  for (let i = 0; i < 6; i++) {
    const w = new THREE.Mesh(
      new THREE.RingGeometry(0.14, 0.28, 14),
      new THREE.MeshBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
      })
    );
    w.rotation.x = -Math.PI / 2;
    w.position.y = -0.26;
    scene.add(w);
    playerWakes.push({ mesh: w, age: 1 });
  }
  let wakeTimer = 0;
  let wakeIdx = 0;

  // Expanding horn shockwave ring
  const hornRing = new THREE.Mesh(
    new THREE.RingGeometry(0.35, 0.55, 24),
    new THREE.MeshBasicMaterial({
      color: '#fff7d6',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    })
  );
  hornRing.rotation.x = -Math.PI / 2;
  scene.add(hornRing);
  let hornAnim = 1;

  // Gentle synthesized Nintendo-style boat horn via Web Audio API
  let audioCtx = null;
  function playCozyHorn() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      [392, 523.25].forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.11);
        gain.gain.setValueAtTime(0.001, now + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.11 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.28);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.11);
        osc.stop(now + idx * 0.11 + 0.3);
      });
    } catch {
      // Ignore audio restrictions
    }
  }

  const playerState = {
    x: 1.6,
    z: 4.2,
    vx: 0,
    vz: 0,
    heading: Math.PI * 0.85,
    speed: 0,
    turnVel: 0,
    isSailingCamera: false,
    nearMainIsland: null,
  };
  const camForwardXZ = new THREE.Vector3();
  const camRightXZ = new THREE.Vector3();

  const keys = { up: false, down: false, left: false, right: false };

  function triggerHorn() {
    hornAnim = 0;
    hornRing.position.set(playerState.x, -0.22, playerState.z);
    playCozyHorn();
    // Bounce all nearby islands within radius 9.5!
    allIslands.forEach((isl) => {
      const dx = isl.position.x - playerState.x;
      const dz = isl.position.z - playerState.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 9.5) {
        isl.userData.bounceVel = Math.max(isl.userData.bounceVel || 0, 0.2 * (1 - dist / 11));
      }
    });
  }

  function onKeyDown(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    const k = e.key.toLowerCase();
    if (activeIslandId !== 'overview') return;

    if (k === 'w' || e.key === 'ArrowUp') {
      keys.up = true;
      playerState.isSailingCamera = true;
      e.preventDefault();
    } else if (k === 's' || e.key === 'ArrowDown') {
      keys.down = true;
      playerState.isSailingCamera = true;
      e.preventDefault();
    } else if (k === 'a' || e.key === 'ArrowLeft') {
      keys.left = true;
      playerState.isSailingCamera = true;
      e.preventDefault();
    } else if (k === 'd' || e.key === 'ArrowRight') {
      keys.right = true;
      playerState.isSailingCamera = true;
      e.preventDefault();
    } else if (e.code === 'Space') {
      e.preventDefault();
      triggerHorn();
    } else if ((k === 'e' || e.key === 'Enter') && playerState.nearMainIsland) {
      if (options.onSelectIsland) options.onSelectIsland(playerState.nearMainIsland);
    }
  }

  function onKeyUp(e) {
    const k = e.key.toLowerCase();
    if (k === 'w' || e.key === 'ArrowUp') keys.up = false;
    if (k === 's' || e.key === 'ArrowDown') keys.down = false;
    if (k === 'a' || e.key === 'ArrowLeft') keys.left = false;
    if (k === 'd' || e.key === 'ArrowRight') keys.right = false;
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  // ========================================================
  // PUFFY CLOUDS & SPARKS
  // ========================================================
  const clouds = [];
  const cloudMat = createMat('#ffffff', { roughness: 0.95 });
  [
    [-14, 9.2, -12, 1.3],
    [13, 9.8, -13, 1.4],
    [-2, 10.6, -18, 1.2],
    [16, 8.2, 3, 1.05],
    [-16, 7.8, 6, 1.1],
  ].forEach(([cx, cy, cz, s]) => {
    const cloud = new THREE.Group();
    cloud.position.set(cx, cy, cz);
    [
      [0, 0, 0, 1.05],
      [0.95, -0.1, 0.1, 0.78],
      [-0.9, -0.12, -0.05, 0.75],
      [0.35, 0.32, -0.1, 0.68],
    ].forEach(([px, py, pz, r]) => {
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), cloudMat);
      puff.position.set(px * s, py * s, pz * s);
      cloud.add(puff);
    });
    scene.add(cloud);
    clouds.push({ group: cloud, speed: 0.18 + Math.random() * 0.15 });
  });

  const sparkCount = 56;
  const sparkPositions = new Float32Array(sparkCount * 3);
  const sparkSeeds = [];
  for (let i = 0; i < sparkCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 2.0 + Math.random() * 11.5;
    const y = 0.8 + Math.random() * 4.2;
    sparkPositions[i * 3] = Math.cos(angle) * radius;
    sparkPositions[i * 3 + 1] = y;
    sparkPositions[i * 3 + 2] = Math.sin(angle) * radius;
    sparkSeeds.push({ angle, radius, y, speed: 0.12 + Math.random() * 0.22, bob: Math.random() * 6 });
  }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
  const sparkMat = new THREE.PointsMaterial({
    color: '#ffe999',
    size: 0.24,
    transparent: true,
    opacity: MOODS.day.fireflyOpacity,
    depthWrite: false,
  });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  scene.add(sparks);

  // Glowing sea halo ring to highlight whichever main island is currently selected
  const selectHaloMat = new THREE.MeshBasicMaterial({
    color: '#ffdf78',
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const selectHalo = new THREE.Mesh(new THREE.RingGeometry(0.92, 1.12, 32), selectHaloMat);
  selectHalo.rotation.x = -Math.PI / 2;
  selectHalo.position.y = -0.22;
  scene.add(selectHalo);

  // ========================================================
  // INTERACTIVE STATE
  // ========================================================
  let targetMoodKey = options.initialMood || 'day';
  let activeIslandId = 'overview';
  let hoveredIslandId = null;

  let orbitYaw = 0;
  let targetOrbitYaw = 0;
  let orbitPitch = 0;
  let targetOrbitPitch = 0;
  let isDragging = false;
  let dragMoved = false;
  let dragStart = { x: 0, y: 0 };

  const currentCamPos = new THREE.Vector3(...ISLAND_META.overview.camPos);
  const currentLookAt = new THREE.Vector3(...ISLAND_META.overview.camTarget);
  const desiredCamPos = new THREE.Vector3(...ISLAND_META.overview.camPos);
  const desiredLookAt = new THREE.Vector3(...ISLAND_META.overview.camTarget);

  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  const projVec = new THREE.Vector3();

  function bounceIsland(id) {
    const grp = islandGroups.get(id);
    if (grp) grp.userData.bounceVel = 0.17;
  }

  function focusIsland(id) {
    if (!ISLAND_META[id]) id = 'overview';
    activeIslandId = id;
    playerState.isSailingCamera = false;
    if (id !== 'overview') {
      bounceIsland(id);
      targetOrbitYaw = 0;
      targetOrbitPitch = 0;
    }
  }

  function setMood(moodKey) {
    if (MOODS[moodKey]) targetMoodKey = moodKey;
  }

  function pickIslandAt(clientX, clientY) {
    pointerNDC.x = (clientX / window.innerWidth) * 2 - 1;
    pointerNDC.y = -(clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(interactiveList, true);
    if (hits.length > 0) {
      let obj = hits[0].object;
      while (obj.parent && !interactiveList.includes(obj)) {
        obj = obj.parent;
      }
      if (interactiveList.includes(obj)) return obj.userData.id;
    }
    return null;
  }

  function onPointerDown(e) {
    if (e.target !== canvas) return;
    isDragging = true;
    dragMoved = false;
    dragStart.x = e.clientX;
    dragStart.y = e.clientY;
  }

  function onPointerMove(e) {
    if (isDragging) {
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMoved = true;
      if (activeIslandId === 'overview') {
        targetOrbitYaw = Math.max(-0.62, Math.min(0.62, targetOrbitYaw - dx * 0.0035));
        targetOrbitPitch = Math.max(-0.22, Math.min(0.24, targetOrbitPitch + dy * 0.0022));
      }
      dragStart.x = e.clientX;
      dragStart.y = e.clientY;
      return;
    }
    if (e.target === canvas) {
      const hitId = pickIslandAt(e.clientX, e.clientY);
      hoveredIslandId = hitId;
      canvas.style.cursor = hitId ? 'pointer' : activeIslandId === 'overview' ? 'grab' : 'default';
    } else {
      hoveredIslandId = null;
    }
  }

  function onPointerUp(e) {
    if (!isDragging) return;
    isDragging = false;
    if (!dragMoved && e.target === canvas) {
      const hitId = pickIslandAt(e.clientX, e.clientY);
      if (hitId) {
        if (options.onSelectIsland) options.onSelectIsland(hitId);
      } else if (activeIslandId !== 'overview') {
        if (options.onSelectIsland) options.onSelectIsland('overview');
      }
    }
  }

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('resize', onResize);

  const clock = new THREE.Clock();
  let rafId = 0;

  function animate() {
    rafId = requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.getElapsedTime();

    // Mood interpolation
    const mood = MOODS[targetMoodKey];
    const moodLerp = Math.min(1, dt * 3.4);
    scene.background.lerp(mood.sky, moodLerp);
    scene.fog.color.lerp(mood.fog, moodLerp);
    hemiLight.color.lerp(mood.hemiSky, moodLerp);
    hemiLight.groundColor.lerp(mood.hemiGround, moodLerp);
    hemiLight.intensity = lerp(hemiLight.intensity, mood.hemiIntensity, moodLerp);
    sunLight.color.lerp(mood.sunColor, moodLerp);
    sunLight.intensity = lerp(sunLight.intensity, mood.sunIntensity, moodLerp);
    sunLight.position.lerp(mood.sunPos, moodLerp);
    waterMat.color.lerp(mood.waterColor, moodLerp);
    waterMat.emissive.lerp(mood.waterEmissive, moodLerp);
    matWindow.emissiveIntensity = lerp(matWindow.emissiveIntensity, mood.windowGlow, moodLerp);
    sparkMat.opacity = lerp(sparkMat.opacity, mood.fireflyOpacity, moodLerp);
    beamMat.opacity = lerp(beamMat.opacity, mood.beamOpacity, moodLerp);

    // Ocean waves
    for (let i = 0; i < waterPosAttr.count; i++) {
      const vx = waterPosAttr.getX(i);
      const vz = waterPosAttr.getZ(i);
      const wave =
        Math.sin(vx * 0.32 + elapsed * 1.3) * 0.09 +
        Math.cos(vz * 0.3 + elapsed * 1.05) * 0.08;
      waterPosAttr.setY(i, waterBaseY[i] + wave);
    }
    waterPosAttr.needsUpdate = true;

    foamRings.forEach((f) => {
      const s = 1 + Math.sin(elapsed * 1.8 + f.phase) * 0.045;
      f.mesh.scale.set(s, s, 1);
    });

    // Interactive islands bob + hover + click boing + active elevation
    interactiveList.forEach((isl) => {
      const d = isl.userData;
      d.bounceOffset += d.bounceVel;
      d.bounceVel -= d.bounceOffset * 0.14;
      d.bounceVel *= 0.84;
      const targetHover = activeIslandId === d.id ? 0.34 : hoveredIslandId === d.id ? 0.16 : 0;
      d.hoverLift = lerp(d.hoverLift, targetHover, Math.min(1, dt * 8));
      const idleBob = Math.sin(elapsed * 0.9 + d.floatPhase) * 0.045;
      isl.position.y = d.baseY + idleBob + d.bounceOffset + d.hoverLift;
    });

    // Animate glowing selection halo around active island
    if (activeIslandId !== 'overview' && ISLAND_META[activeIslandId]?.pos) {
      const m = ISLAND_META[activeIslandId];
      selectHalo.position.x = lerp(selectHalo.position.x, m.pos[0], Math.min(1, dt * 9));
      selectHalo.position.z = lerp(selectHalo.position.z, m.pos[2], Math.min(1, dt * 9));
      const pulse = 1 + Math.sin(elapsed * 3.2) * 0.05;
      const r = (m.ringRadius || 2.8) * pulse;
      selectHalo.scale.set(r, r, 1);
      selectHaloMat.opacity = lerp(selectHaloMat.opacity, 0.82, Math.min(1, dt * 8));
    } else {
      selectHaloMat.opacity = lerp(selectHaloMat.opacity, 0, Math.min(1, dt * 8));
    }

    // Small decorative islets gentle bob + horn bounce
    decorativeIslets.forEach((isl) => {
      const d = isl.userData;
      d.bounceOffset = (d.bounceOffset || 0) + (d.bounceVel || 0);
      d.bounceVel = ((d.bounceVel || 0) - d.bounceOffset * 0.14) * 0.84;
      isl.position.y = d.baseY + Math.sin(elapsed * 0.85 + d.floatPhase) * 0.04 + d.bounceOffset;
    });

    // Update playable explorer boat physics (Screen-space Up/Down/Left/Right!)
    const inForward = (keys.up ? 1 : 0) - (keys.down ? 1 : 0);
    const inRight = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);

    camera.getWorldDirection(camForwardXZ);
    camForwardXZ.y = 0;
    if (camForwardXZ.lengthSq() < 0.0001) camForwardXZ.set(0, 0, -1);
    camForwardXZ.normalize();
    camRightXZ.set(-camForwardXZ.z, 0, camForwardXZ.x).normalize();

    let moveX = camForwardXZ.x * inForward + camRightXZ.x * inRight;
    let moveZ = camForwardXZ.z * inForward + camRightXZ.z * inRight;
    const inputLen = Math.hypot(moveX, moveZ);

    const maxSpeed = 6.2;
    if (inputLen > 0.01) {
      moveX /= inputLen;
      moveZ /= inputLen;
      const accelLerp = Math.min(1, dt * 6.5);
      playerState.vx = lerp(playerState.vx, moveX * maxSpeed, accelLerp);
      playerState.vz = lerp(playerState.vz, moveZ * maxSpeed, accelLerp);

      // Smoothly turn boat bow toward movement direction (shortest angular path)
      const targetHeading = Math.atan2(moveX, moveZ);
      let diff = targetHeading - playerState.heading;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      playerState.turnVel = lerp(playerState.turnVel, diff * 4.5, Math.min(1, dt * 10));
      playerState.heading += diff * Math.min(1, dt * 9.5);
    } else {
      const drag = Math.pow(0.08, dt);
      playerState.vx *= drag;
      playerState.vz *= drag;
      playerState.turnVel = lerp(playerState.turnVel, 0, Math.min(1, dt * 8));
    }

    playerState.speed = Math.hypot(playerState.vx, playerState.vz);
    playerState.x += playerState.vx * dt;
    playerState.z += playerState.vz * dt;

    // Keep within archipelago bounds
    playerState.x = Math.max(-23, Math.min(23, playerState.x));
    playerState.z = Math.max(-17, Math.min(17, playerState.z));

    // Soft circular collision with all 35 islands
    for (let i = 0; i < islandColliders.length; i++) {
      const c = islandColliders[i];
      const dx = playerState.x - c.x;
      const dz = playerState.z - c.z;
      const dist = Math.hypot(dx, dz);
      const minDist = c.radius + 0.72;
      if (dist < minDist && dist > 0.001) {
        const push = minDist - dist;
        playerState.x += (dx / dist) * push;
        playerState.z += (dz / dist) * push;
        playerState.vx *= 0.75;
        playerState.vz *= 0.75;
      }
    }

    playerBoat.position.set(
      playerState.x,
      -0.19 + Math.sin(elapsed * 2.4) * 0.045,
      playerState.z
    );
    playerBoat.rotation.y = playerState.heading;
    playerBoat.rotation.z = Math.max(-0.26, Math.min(0.26, -playerState.turnVel * 0.08));
    playerBoat.rotation.x = -playerState.speed * 0.018;
    pennant.rotation.y = Math.sin(elapsed * 7 + playerState.speed) * 0.28;

    // Emit wake rings while moving
    if (Math.abs(playerState.speed) > 0.45) {
      wakeTimer += dt;
      if (wakeTimer > 0.14) {
        wakeTimer = 0;
        const wk = playerWakes[wakeIdx];
        wk.age = 0;
        wk.mesh.position.set(
          playerState.x - Math.sin(playerState.heading) * 0.65,
          -0.25,
          playerState.z - Math.cos(playerState.heading) * 0.65
        );
        wakeIdx = (wakeIdx + 1) % playerWakes.length;
      }
    }
    playerWakes.forEach((wk) => {
      if (wk.age < 1) {
        wk.age += dt * 0.9;
        const s = 0.6 + wk.age * 2.1;
        wk.mesh.scale.set(s, s, 1);
        wk.mesh.material.opacity = Math.max(0, (1 - wk.age) * 0.48);
      } else {
        wk.mesh.material.opacity = 0;
      }
    });

    // Horn shockwave animation
    if (hornAnim < 1) {
      hornAnim += dt * 1.4;
      const hs = 1 + hornAnim * 12;
      hornRing.scale.set(hs, hs, 1);
      hornRing.material.opacity = Math.max(0, (1 - hornAnim) * 0.65);
    } else {
      hornRing.material.opacity = 0;
    }

    animatedTrees.forEach((t) => {
      t.group.rotation.z = Math.sin(elapsed * t.speed + t.phase) * 0.04;
      t.group.rotation.x = Math.cos(elapsed * t.speed * 0.8 + t.phase) * 0.03;
    });

    beamPivot.rotation.y = elapsed * 0.68;
    windmillBlades.rotation.z = -elapsed * 1.1;
    holoCrystal.rotation.y = elapsed * 1.25;
    holoCrystal.position.y = 1.65 + Math.sin(elapsed * 2.2) * 0.12;
    envelopeMesh.rotation.y = elapsed * 1.1;
    envelopeMesh.position.y = 2.02 + Math.sin(elapsed * 2.4) * 0.1;
    flameMesh.scale.y = 0.88 + Math.sin(elapsed * 12) * 0.16;
    campfireLight.intensity = (targetMoodKey === 'day' ? 0.5 : 1.8) + Math.sin(elapsed * 10) * 0.25;
    barGlowLight.intensity = targetMoodKey === 'day' ? 0.6 : targetMoodKey === 'sunset' ? 1.8 : 2.8;
    postLanternLight.intensity = targetMoodKey === 'day' ? 0.4 : 1.9;

    // Animate sailing vessels + wakes along sea routes
    sailingVessels.forEach((v, idx) => {
      const t = (elapsed * v.speed + v.offset) % 1;
      const p = v.curve.getPointAt(t);
      const ahead = v.curve.getPointAt((t + 0.015) % 1);
      v.mesh.position.set(p.x, p.y + Math.sin(elapsed * 2.2 + idx * 2) * 0.045, p.z);
      v.mesh.lookAt(ahead.x, v.mesh.position.y, ahead.z);
      v.mesh.rotation.z += Math.sin(elapsed * 1.8 + idx) * 0.045;

      v.wakes.forEach((w, wi) => {
        const wt = (t - (wi + 1) * 0.018 + 1) % 1;
        const wp = v.curve.getPointAt(wt);
        w.position.set(wp.x, -0.26, wp.z);
        const s = 0.7 + wi * 0.45;
        w.scale.set(s, s, 1);
        w.material.opacity = Math.max(0, 0.42 - wi * 0.1);
      });
    });

    smokePuffs.forEach((p) => {
      const cycle = (elapsed * 0.28 + p.offset) % 1;
      p.mesh.position.set(
        p.origin.x + Math.sin(cycle * 5) * 0.14,
        p.origin.y + cycle * 1.65,
        p.origin.z - cycle * 0.35
      );
      p.mesh.scale.setScalar(0.55 + cycle * 1.15);
      p.mesh.material.opacity = (1 - cycle) * 0.65;
    });

    clouds.forEach((c) => {
      c.group.position.x += c.speed * dt;
      if (c.group.position.x > 26) c.group.position.x = -26;
    });

    const pos = sparkGeo.attributes.position;
    for (let i = 0; i < sparkCount; i++) {
      const s = sparkSeeds[i];
      const a = s.angle + elapsed * s.speed * 0.35;
      pos.setXYZ(
        i,
        Math.cos(a) * s.radius,
        s.y + Math.sin(elapsed * 1.6 + s.bob) * 0.35,
        Math.sin(a) * s.radius
      );
    }
    pos.needsUpdate = true;

    // Camera flight & gentle orbit
    orbitYaw = lerp(orbitYaw, targetOrbitYaw, Math.min(1, dt * 6));
    orbitPitch = lerp(orbitPitch, targetOrbitPitch, Math.min(1, dt * 6));

    const isMobile = window.innerWidth < 860;
    const meta = ISLAND_META[activeIslandId] || ISLAND_META.overview;
    if (activeIslandId === 'overview') {
      if (playerState.isSailingCamera) {
        desiredCamPos.set(
          playerState.x + 2.2,
          isMobile ? 11.2 : 9.6,
          playerState.z + (isMobile ? 15.8 : 13.8)
        );
        desiredLookAt.set(playerState.x, 0.5, playerState.z - 0.8);
      } else {
        const radius = isMobile ? 35.0 : 25.8;
        const baseHeight = isMobile ? 19.5 : 14.5;
        const autoDrift = Math.sin(elapsed * 0.16) * 0.07;
        const yaw = orbitYaw + autoDrift;
        desiredCamPos.set(
          Math.sin(yaw) * radius,
          baseHeight + orbitPitch * 7.5,
          Math.cos(yaw) * radius
        );
        desiredLookAt.set(0.0, 0.2, 0.6);
      }
    } else {
      const cp = isMobile && meta.mobileCamPos ? meta.mobileCamPos : meta.camPos;
      const ct = isMobile && meta.mobileCamTarget ? meta.mobileCamTarget : meta.camTarget;
      desiredCamPos.set(cp[0] + Math.sin(elapsed * 0.5) * 0.22, cp[1], cp[2]);
      desiredLookAt.set(ct[0], ct[1], ct[2]);
    }

    const camEase = Math.min(1, dt * 4.2);
    currentCamPos.lerp(desiredCamPos, camEase);
    currentLookAt.lerp(desiredLookAt, camEase);
    camera.position.copy(currentCamPos);
    camera.lookAt(currentLookAt);

    renderer.render(scene, camera);

    // Project 3D island pins
    if (options.onPinsUpdate) {
      const pins = {};
      const w = window.innerWidth;
      const h = window.innerHeight;
      ['hub', 'why', 'programs', 'events', 'join'].forEach((id) => {
        const m = ISLAND_META[id];
        const grp = islandGroups.get(id);
        const dy = grp ? grp.position.y - grp.userData.baseY : 0;
        projVec.set(m.pinPos[0], m.pinPos[1] + dy, m.pinPos[2]);
        projVec.project(camera);
        pins[id] = {
          x: (projVec.x * 0.5 + 0.5) * w,
          y: (-projVec.y * 0.5 + 0.5) * h,
          visible: projVec.z < 1,
          hovered: hoveredIslandId === id,
        };
      });
      options.onPinsUpdate(pins);
    }

    // Check proximity to islands for cozy sailing discovery bubbles
    if (options.onBubbleUpdate) {
      if (activeIslandId !== 'overview' || !playerState.isSailingCamera) {
        playerState.nearMainIsland = null;
        options.onBubbleUpdate(null);
      } else {
        let closest = null;
        let bestDist = Infinity;
        for (const [bid, info] of Object.entries(ISLAND_BUBBLES)) {
          const dist = Math.hypot(playerState.x - info.pos[0], playerState.z - info.pos[2]);
          const triggerDist = info.isMain ? 5.2 : 3.6;
          if (dist < triggerDist && dist < bestDist) {
            bestDist = dist;
            closest = { id: bid, ...info };
          }
        }
        playerState.nearMainIsland = closest && closest.isMain ? closest.id : null;
        if (closest) {
          projVec.set(closest.pos[0], closest.pos[1], closest.pos[2]);
          projVec.project(camera);
          options.onBubbleUpdate({
            id: closest.id,
            text: closest.text,
            isMain: Boolean(closest.isMain),
            x: (projVec.x * 0.5 + 0.5) * window.innerWidth,
            y: (-projVec.y * 0.5 + 0.5) * window.innerHeight,
            visible: projVec.z < 1,
          });
        } else {
          options.onBubbleUpdate(null);
        }
      }
    }
  }

  animate();

  return {
    focusIsland,
    setMood,
    destroy() {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      renderer.dispose();
    },
  };
}