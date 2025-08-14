import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "./ThemeProvider";

export default function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<THREE.Scene>();
  const rendererRef = useRef<THREE.WebGLRenderer>();
  const animationRef = useRef<number>();
  const { theme } = useTheme();

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current,
      alpha: true,
      antialias: true
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    sceneRef.current = scene;
    rendererRef.current = renderer;

    // Create unique neural network-like connections
    const nodes: THREE.Mesh[] = [];
    const connections: THREE.Line[] = [];
    const particleSystem = new THREE.Points();
    
    // Create node network
    const nodeGeometry = new THREE.SphereGeometry(0.05, 8, 8);
    const nodeColors = theme === 'dark' 
      ? [0x6366f1, 0x8b5cf6, 0x06b6d4, 0x10b981, 0xf59e0b]
      : [0x4f46e5, 0x7c3aed, 0x0891b2, 0x059669, 0xd97706];
    
    // Generate network nodes
    for (let i = 0; i < 50; i++) {
      const material = new THREE.MeshBasicMaterial({ 
        color: nodeColors[Math.floor(Math.random() * nodeColors.length)],
        transparent: true,
        opacity: theme === 'dark' ? 0.8 : 0.6
      });
      
      const node = new THREE.Mesh(nodeGeometry, material);
      
      // Position nodes in a 3D grid with some randomness
      const gridSize = 8;
      const spacing = 6;
      const x = ((i % gridSize) - gridSize/2) * spacing + (Math.random() - 0.5) * 2;
      const y = (Math.floor(i / gridSize) % gridSize - gridSize/2) * spacing + (Math.random() - 0.5) * 2;
      const z = (Math.floor(i / (gridSize * gridSize)) - 2) * spacing + (Math.random() - 0.5) * 2;
      
      node.position.set(x, y, z);
      
      // Store animation data
      (node as any).userData = {
        initialPosition: node.position.clone(),
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulseOffset: Math.random() * Math.PI * 2,
        connectionCount: 0
      };
      
      nodes.push(node);
      scene.add(node);
    }
    
    // Create connections between nearby nodes
    const connectionMaterial = new THREE.LineBasicMaterial({ 
      color: theme === 'dark' ? 0x6366f1 : 0x4f46e5,
      transparent: true,
      opacity: theme === 'dark' ? 0.3 : 0.2
    });
    
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const distance = nodes[i].position.distanceTo(nodes[j].position);
        
        if (distance < 8 && Math.random() > 0.7) {
          const geometry = new THREE.BufferGeometry().setFromPoints([
            nodes[i].position,
            nodes[j].position
          ]);
          
          const line = new THREE.Line(geometry, connectionMaterial);
          (line as any).userData = {
            nodeA: nodes[i],
            nodeB: nodes[j],
            opacity: connectionMaterial.opacity
          };
          
          connections.push(line);
          scene.add(line);
          
          (nodes[i] as any).userData.connectionCount++;
          (nodes[j] as any).userData.connectionCount++;
        }
      }
    }
    
    // Create floating particles
    const particleCount = 200;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleVelocities: THREE.Vector3[] = [];
    
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 100;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 100;
      
      particleVelocities.push(new THREE.Vector3(
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02
      ));
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
      color: theme === 'dark' ? 0x8b5cf6 : 0x7c3aed,
      size: 0.8,
      transparent: true,
      opacity: theme === 'dark' ? 0.6 : 0.4,
      blending: THREE.AdditiveBlending
    });
    
    particleSystem.geometry = particleGeometry;
    particleSystem.material = particleMaterial;
    scene.add(particleSystem);
    
    camera.position.z = 25;
    
    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetCameraX = 0;
    let targetCameraY = 0;
    
    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
      
      targetCameraX = mouseX * 5;
      targetCameraY = mouseY * 3;
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    
    // Animation loop
    function animate() {
      animationRef.current = requestAnimationFrame(animate);
      
      const time = Date.now() * 0.001;
      
      // Animate nodes with pulsing effect
      nodes.forEach((node, index) => {
        const userData = (node as any).userData;
        
        // Pulsing animation
        const pulse = Math.sin(time * userData.pulseSpeed + userData.pulseOffset) * 0.5 + 0.5;
        node.scale.setScalar(1 + pulse * 0.5);
        
        // Gentle floating motion
        node.position.x = userData.initialPosition.x + Math.sin(time * 0.5 + index) * 0.3;
        node.position.y = userData.initialPosition.y + Math.cos(time * 0.3 + index) * 0.3;
        node.position.z = userData.initialPosition.z + Math.sin(time * 0.4 + index) * 0.3;
        
        // Update material opacity based on connections
        const material = node.material as THREE.MeshBasicMaterial;
        material.opacity = (theme === 'dark' ? 0.5 : 0.3) + (userData.connectionCount * 0.1);
      });
      
      // Update connections
      connections.forEach(connection => {
        const userData = (connection as any).userData;
        const geometry = connection.geometry as THREE.BufferGeometry;
        const positions = geometry.attributes.position.array as Float32Array;
        
        // Update line positions
        positions[0] = userData.nodeA.position.x;
        positions[1] = userData.nodeA.position.y;
        positions[2] = userData.nodeA.position.z;
        positions[3] = userData.nodeB.position.x;
        positions[4] = userData.nodeB.position.y;
        positions[5] = userData.nodeB.position.z;
        
        geometry.attributes.position.needsUpdate = true;
        
        // Animate connection opacity
        const material = connection.material as THREE.LineBasicMaterial;
        material.opacity = userData.opacity + Math.sin(time * 2) * 0.1;
      });
      
      // Animate particles
      const positions = particleGeometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const velocity = particleVelocities[i];
        
        positions[i * 3] += velocity.x;
        positions[i * 3 + 1] += velocity.y;
        positions[i * 3 + 2] += velocity.z;
        
        // Boundary wrapping
        if (Math.abs(positions[i * 3]) > 50) velocity.x *= -1;
        if (Math.abs(positions[i * 3 + 1]) > 50) velocity.y *= -1;
        if (Math.abs(positions[i * 3 + 2]) > 50) velocity.z *= -1;
      }
      particleGeometry.attributes.position.needsUpdate = true;
      
      // Smooth camera movement
      camera.position.x += (targetCameraX - camera.position.x) * 0.05;
      camera.position.y += (targetCameraY - camera.position.y) * 0.05;
      camera.lookAt(scene.position);
      
      renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    
    window.addEventListener('resize', handleResize);
    
    // Cleanup
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      
      // Dispose of Three.js objects
      nodes.forEach(node => {
        scene.remove(node);
        node.geometry.dispose();
        (node.material as THREE.Material).dispose();
      });
      
      connections.forEach(connection => {
        scene.remove(connection);
        connection.geometry.dispose();
        (connection.material as THREE.Material).dispose();
      });
      
      scene.remove(particleSystem);
      particleGeometry.dispose();
      (particleMaterial as THREE.Material).dispose();
      
      renderer.dispose();
    };
  }, [theme]);

  return (
    <canvas 
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]"
      style={{ zIndex: -1 }}
    />
  );
}
