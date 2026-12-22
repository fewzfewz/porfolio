"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Monitor } from "lucide-react";

export default function WorkstationModel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let disposed = false;
    let started = false;
    let visible = false;
    let frame = 0;
    let renderer: import("three").WebGLRenderer | undefined;
    let model: import("three").Group | undefined;
    const detailTextures: import("three").CanvasTexture[] = [];
    let controls: import("three/addons/controls/OrbitControls.js").OrbitControls | undefined;
    let resizeObserver: ResizeObserver | undefined;

    const start = async () => {
      if (started) return;
      started = true;
      const [THREE, { GLTFLoader }, { OrbitControls }] = await Promise.all([
        import("three"),
        import("three/addons/loaders/GLTFLoader.js"),
        import("three/addons/controls/OrbitControls.js"),
      ]);
      if (disposed) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      camera.position.set(3.4, 2.1, 4.4);
      const isDark = resolvedTheme === "dark";
      scene.add(new THREE.AmbientLight(0xffffff, isDark ? 1.35 : 1.7));
      const key = new THREE.DirectionalLight(0xffffff, 2.5);
      key.position.set(-3, 6, 5);
      scene.add(key);
      const rim = new THREE.DirectionalLight(isDark ? 0x7ce7ee : 0x78a8b3, 1.7);
      rim.position.set(3, 3, -4);
      scene.add(rim);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = isDark ? 1.2 : 1.05;
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enablePan = false;
      controls.enableZoom = false;
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.autoRotate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      controls.autoRotateSpeed = 0.6;
      controls.minPolarAngle = 0.7;
      controls.maxPolarAngle = 1.8;

      const grid = new THREE.GridHelper(5, 14, isDark ? 0x326577 : 0xb9c9c8, isDark ? 0x233f4d : 0xd4dddd);
      grid.position.y = -0.78;
      scene.add(grid);

      const fit = () => {
        if (!renderer) return;
        const width = Math.max(container.clientWidth, 1);
        const height = Math.max(container.clientHeight, 1);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };
      resizeObserver = new ResizeObserver(fit);
      resizeObserver.observe(container);
      fit();

      const loader = new GLTFLoader();
      loader.load("/models/workstation-laptop.glb", (asset) => {
        if (disposed) return;
        const screen = document.createElement("canvas");
        screen.width = 1024;
        screen.height = 640;
        const context = screen.getContext("2d");
        if (context) {
          context.fillStyle = "#1e1e1e";
          context.fillRect(0, 0, 1024, 640);
          context.fillStyle = "#323233";
          context.fillRect(0, 0, 1024, 40);
          context.fillStyle = "#cccccc";
          context.font = "18px Arial, sans-serif";
          context.fillText("File    Edit    Selection    View    Go    Run    Terminal", 72, 26);
          context.fillStyle = "#252526";
          context.fillRect(0, 40, 56, 574);
          context.fillStyle = "#8c8c8c";
          context.font = "bold 27px monospace";
          ["▤", "⌕", "⑂", "▣"].forEach((icon, index) => context.fillText(icon, 16, 93 + index * 65));
          context.fillStyle = "#181818";
          context.fillRect(56, 40, 250, 574);
          context.fillStyle = "#d4d4d4";
          context.font = "bold 18px Arial, sans-serif";
          context.fillText("EXPLORER", 82, 78);
          context.font = "18px monospace";
          ["▾ PORTFOLIO", "  ▾ app", "    page.tsx", "  ▾ components", "    Hero.tsx", "    Projects.tsx", "  ▾ lib", "    data.ts"].forEach((line, index) => {
            context.fillStyle = index === 3 || index === 5 ? "#82c8e8" : "#b8b8b8";
            context.fillText(line, 78, 126 + index * 48);
          });
          context.fillStyle = "#2d2d2d";
          context.fillRect(306, 40, 216, 40);
          context.fillStyle = "#d4d4d4";
          context.fillText("⌘  Projects.tsx", 328, 67);
          context.fillStyle = "#252526";
          context.fillRect(306, 80, 718, 34);
          context.fillStyle = "#9cdcfe";
          context.fillText("components  >  Projects.tsx", 330, 103);
          context.font = "20px monospace";
          const code = [
            ["01", "import", " { projects } from './data';"],
            ["02", "", ""],
            ["03", "export", " function Projects() {"],
            ["04", "  const", " selected = projects.filter("],
            ["05", "", "    (project) => project.featured"],
            ["06", "", "  );"],
            ["07", "", ""],
            ["08", "  return", " selected.map((project) => ("],
            ["09", "", "    <ProjectCard key={project.id}"],
            ["10", "", "      project={project} />"],
            ["11", "", "  ));"],
            ["12", "}", ""],
          ];
          code.forEach(([number, keyword, rest], index) => {
            const top = 149 + index * 36;
            context.fillStyle = "#72787e";
            context.fillText(number, 334, top);
            context.fillStyle = "#c586c0";
            context.fillText(keyword, 393, top);
            context.fillStyle = "#d4d4d4";
            context.fillText(rest, 393 + context.measureText(keyword).width, top);
          });
          context.fillStyle = "#007acc";
          context.fillRect(0, 614, 1024, 26);
          context.fillStyle = "#ffffff";
          context.font = "16px Arial, sans-serif";
          context.fillText("main*     TypeScript React", 22, 632);
          context.fillText("Ln 12, Col 2   UTF-8", 805, 632);
          const texture = new THREE.CanvasTexture(screen);
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.flipY = false;
          detailTextures.push(texture);
          asset.scene.traverse((object) => {
            if (!(object instanceof THREE.Mesh)) return;
            const materials = Array.isArray(object.material) ? object.material : [object.material];
            materials.forEach((material) => {
              if (material.name === "Aluminium" && material instanceof THREE.MeshStandardMaterial) {
                material.color.set(0x64717f);
                material.metalness = 0.68;
                material.roughness = 0.38;
                material.needsUpdate = true;
              }
              if (material.name !== "Screen" || !(material instanceof THREE.MeshStandardMaterial)) return;
              material.map = texture;
              material.color.set(0xffffff);
              material.emissive.set(0x141414);
              material.emissiveIntensity = 0.35;
              material.needsUpdate = true;
            });
          });
        }

        // The CC0 shell is deliberately low poly. These details sit on its
        // existing top surface so the open source model remains the base.
        const darkMetal = new THREE.MeshStandardMaterial({ color: 0x273548, metalness: 0.35, roughness: 0.58 });
        const keyMaterial = new THREE.MeshStandardMaterial({ color: 0x182433, metalness: 0.25, roughness: 0.72 });
        const keyboardBed = new THREE.Mesh(new THREE.BoxGeometry(0.278, 0.001, 0.091), darkMetal);
        keyboardBed.position.set(0, 0.0164, -0.008);
        asset.scene.add(keyboardBed);

        const keyGeometry = new THREE.BoxGeometry(0.015, 0.0016, 0.012);
        const keys = new THREE.InstancedMesh(keyGeometry, keyMaterial, 66);
        const transform = new THREE.Object3D();
        let keyIndex = 0;
        for (let row = 0; row < 5; row++) {
          for (let column = 0; column < 14; column++) {
            if (row === 4 && column >= 5 && column <= 8) continue;
            transform.position.set(-0.117 + column * 0.018, 0.018, -0.047 + row * 0.019);
            transform.updateMatrix();
            keys.setMatrixAt(keyIndex++, transform.matrix);
          }
        }
        keys.count = keyIndex;
        keys.instanceMatrix.needsUpdate = true;
        asset.scene.add(keys);
        const spacebar = new THREE.Mesh(new THREE.BoxGeometry(0.084, 0.0016, 0.012), keyMaterial.clone());
        spacebar.position.set(0.009, 0.018, 0.029);
        asset.scene.add(spacebar);

        const legends = document.createElement("canvas");
        legends.width = 1024;
        legends.height = 360;
        const legendsContext = legends.getContext("2d");
        if (legendsContext) {
          const rows = [
            ["esc", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "⌫"],
            ["tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"],
            ["caps", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", "↵", ""],
            ["⇧", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "↑", "⇧", ""],
            ["fn", "ctrl", "alt", "⌘", "", "", "", "", "", "⌘", "alt", "←", "↓", "→"],
          ];
          legendsContext.fillStyle = "#dbe5ed";
          legendsContext.font = "22px Arial, sans-serif";
          legendsContext.textAlign = "center";
          legendsContext.textBaseline = "middle";
          rows.forEach((row, rowIndex) => row.forEach((label, column) => {
            if (!label) return;
            const x = ((-0.117 + column * 0.018 + 0.126) / 0.252) * 1024;
            const z = -0.047 + rowIndex * 0.019;
            const y = ((z + 0.0535) / 0.089) * 360;
            legendsContext.fillText(label, x, y);
          }));
          const texture = new THREE.CanvasTexture(legends);
          texture.colorSpace = THREE.SRGBColorSpace;
          detailTextures.push(texture);
          const labels = new THREE.Mesh(
            new THREE.PlaneGeometry(0.252, 0.089),
            new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, side: THREE.DoubleSide }),
          );
          labels.rotation.x = -Math.PI / 2;
          labels.position.set(0, 0.019, -0.009);
          asset.scene.add(labels);
        }

        const trackpad = new THREE.Mesh(
          new THREE.BoxGeometry(0.115, 0.0005, 0.046),
          new THREE.MeshStandardMaterial({ color: 0x81909e, metalness: 0.7, roughness: 0.42 }),
        );
        trackpad.position.set(0, 0.0164, 0.104);
        asset.scene.add(trackpad);
        const cameraDot = new THREE.Mesh(new THREE.SphereGeometry(0.002, 8, 8), keyMaterial.clone());
        cameraDot.position.set(0, 0.226, -0.155);
        asset.scene.add(cameraDot);

        const logoCanvas = document.createElement("canvas");
        logoCanvas.width = 256;
        logoCanvas.height = 256;
        const logoContext = logoCanvas.getContext("2d");
        if (logoContext) {
          logoContext.fillStyle = "#bec9d3";
          logoContext.beginPath();
          logoContext.moveTo(127, 88);
          logoContext.bezierCurveTo(109, 74, 94, 82, 80, 87);
          logoContext.bezierCurveTo(45, 69, 25, 103, 34, 148);
          logoContext.bezierCurveTo(43, 190, 72, 216, 99, 205);
          logoContext.bezierCurveTo(118, 198, 127, 198, 145, 205);
          logoContext.bezierCurveTo(172, 216, 200, 185, 206, 146);
          logoContext.bezierCurveTo(179, 141, 171, 112, 194, 96);
          logoContext.bezierCurveTo(177, 78, 150, 74, 127, 88);
          logoContext.fill();
          logoContext.beginPath();
          logoContext.ellipse(150, 56, 29, 13, -0.65, 0, Math.PI * 2);
          logoContext.fill();
          const texture = new THREE.CanvasTexture(logoCanvas);
          texture.colorSpace = THREE.SRGBColorSpace;
          detailTextures.push(texture);
          const lidLogo = new THREE.Mesh(
            new THREE.PlaneGeometry(0.065, 0.065),
            new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, side: THREE.DoubleSide }),
          );
          lidLogo.rotation.x = 2.79;
          lidLogo.rotation.z = Math.PI;
          lidLogo.position.set(0, 0.124, -0.121);
          asset.scene.add(lidLogo);
        }

        const box = new THREE.Box3().setFromObject(asset.scene);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const scale = 2.4 / Math.max(size.x, size.y, size.z);
        asset.scene.position.sub(center);
        asset.scene.scale.setScalar(scale);
        model = new THREE.Group();
        model.add(asset.scene);
        scene.add(model);
        setReady(true);
      });

      const render = () => {
        if (disposed) return;
        if (visible) {
          controls?.update();
          renderer?.render(scene, camera);
        }
        frame = requestAnimationFrame(render);
      };
      render();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) void start();
    }, { rootMargin: "200px" });
    observer.observe(container);

    return () => {
      disposed = true;
      observer.disconnect();
      resizeObserver?.disconnect();
      cancelAnimationFrame(frame);
      controls?.dispose();
      model?.traverse((object) => {
        const mesh = object as import("three").Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry.dispose();
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        materials.forEach((material) => material.dispose());
      });
      detailTextures.forEach((texture) => texture.dispose());
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, [resolvedTheme]);

  return (
    <div ref={containerRef} className="relative h-full w-full" aria-label="Interactive 3D model of a developer laptop">
      {!ready && <div className="pointer-events-none absolute inset-0 grid place-items-center text-[var(--site-accent)]"><Monitor size={78} strokeWidth={1} /></div>}
    </div>
  );
}
