import * as THREE from "three";
import { LineMaterial } from "jsm/lines/LineMaterial.js";
import { LineGeometry } from "jsm/lines/LineGeometry.js";
import { Line2 } from "jsm/lines/Line2.js";
import getStarfield from "./src/getStarfield.js";
import { drawThreeGeo } from "./src/threeGeoJSON.js";

// Get the globe container
const globeContainer = document.getElementById('globe-container');
const w = globeContainer.clientWidth;
const h = globeContainer.clientHeight;
const scene = new THREE.Scene();

// Create circular gradient background (white to light grey)
const canvas = document.createElement('canvas');
canvas.width = 2048;
canvas.height = 2048;
const ctx = canvas.getContext('2d');
const gradient = ctx.createRadialGradient(
  canvas.width / 2, canvas.height / 2, 0,
  canvas.width / 2, canvas.height / 2, canvas.width / 2
);
gradient.addColorStop(0, '#ffffff'); // White center
gradient.addColorStop(1, '#91a1ba'); // Light grey edges
ctx.fillStyle = gradient;
ctx.fillRect(0, 0, canvas.width, canvas.height);
const texture = new THREE.CanvasTexture(canvas);
scene.background = texture;

// Adjust fog for light background
scene.fog = new THREE.FogExp2(0xffffff, 0.1);

const camera = new THREE.PerspectiveCamera(75, w / h, 1, 100);
// Position camera to frame globe in top right
const initialCameraZ = 5;
camera.position.set(-1, 0, initialCameraZ);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
globeContainer.appendChild(renderer.domElement);

// Custom controls to rotate globe instead of camera
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };
const initialTilt = Math.PI * 0.13; // Store initial tilt

// Mouse down - start dragging
renderer.domElement.addEventListener('mousedown', (e) => {
  isDragging = true;
  previousMousePosition = { x: e.clientX, y: e.clientY };
  renderer.domElement.style.cursor = 'grabbing';
});

// Mouse move - rotate globe
renderer.domElement.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  
  const deltaX = e.clientX - previousMousePosition.x;
  const deltaY = e.clientY - previousMousePosition.y;
  
  // Rotate globe around its own center
  // Horizontal drag rotates around Y axis
  globe.rotation.y += deltaX * 0.002;
  // Vertical drag rotates around X axis (relative to initial tilt)
  globe.rotation.x += deltaY * 0.002;
  
  previousMousePosition = { x: e.clientX, y: e.clientY };
});

// Mouse up - stop dragging
renderer.domElement.addEventListener('mouseup', () => {
  isDragging = false;
  renderer.domElement.style.cursor = 'grab';
});

// Mouse leave - stop dragging
renderer.domElement.addEventListener('mouseleave', () => {
  isDragging = false;
  renderer.domElement.style.cursor = 'default';
});

// Set initial cursor
renderer.domElement.style.cursor = 'grab';

const geometry = new THREE.SphereGeometry(2);
const lineMat = new THREE.LineBasicMaterial({ 
  color: 0x4169E1, // Blue color
  transparent: true,
  opacity: 0.4, 
});
const edges = new THREE.EdgesGeometry(geometry, 1);
const line = new THREE.LineSegments(edges, lineMat);

// Create a container for the globe (wireframe + countries) so they rotate together
const globe = new THREE.Group();
// Tilt the globe slightly (about 23.5 degrees, like Earth's axial tilt)
globe.rotation.x = Math.PI * 0.13; // approximately 23.4 degrees
globe.add(line);

// Create a positioning group to move globe to top right
// This keeps the rotation center on the globe itself
const globePositioner = new THREE.Group();
globePositioner.add(globe);
// Position globe in top right (adjust these values to fine-tune position)
// Positive X moves right, positive Y moves up
globePositioner.position.set(2.5, 1.5, 0);
scene.add(globePositioner);

const stars = getStarfield({ numStars: 1000, fog: false });
scene.add(stars);

// Datacenter locations (latitude, longitude)
const datacenterLocations = [
  // AWS Regions - US
  { lat: 40.7128, lon: -74.0060, name: "New York" },      // US East (N. Virginia)
  { lat: 37.7749, lon: -122.4194, name: "San Francisco" }, // US West (N. California)
  { lat: 33.7490, lon: -84.3880, name: "Atlanta" },       // US East
  { lat: 41.8781, lon: -87.6298, name: "Chicago" },       // US Central
  { lat: 29.7604, lon: -95.3698, name: "Houston" },       // US South
  { lat: 34.0522, lon: -118.2437, name: "Los Angeles" },  // US West
  { lat: 45.5152, lon: -122.6784, name: "Portland" },     // US West
  { lat: 39.7392, lon: -104.9903, name: "Denver" },       // US Central
  { lat: 32.7767, lon: -96.7970, name: "Dallas" },        // US Central
  { lat: 25.7617, lon: -80.1918, name: "Miami" },         // US East
  { lat: 47.6062, lon: -122.3321, name: "Seattle" },      // US West
  { lat: 45.5017, lon: -73.5673, name: "Montreal" },      // Canada
  { lat: 43.6532, lon: -79.3832, name: "Toronto" },       // Canada
  { lat: 49.2827, lon: -123.1207, name: "Vancouver" },    // Canada
  
  // AWS Regions - Europe
  { lat: 51.5074, lon: -0.1278, name: "London" },         // EU (London)
  { lat: 52.5200, lon: 13.4050, name: "Frankfurt" },      // EU (Frankfurt)
  { lat: 48.8566, lon: 2.3522, name: "Paris" },           // EU (Paris)
  { lat: 50.1109, lon: 8.6821, name: "Amsterdam" },       // West Europe
  { lat: 41.9028, lon: 12.4964, name: "Rome" },          // EU (Milan)
  { lat: 40.4168, lon: -3.7038, name: "Madrid" },         // EU (Spain)
  { lat: 59.3293, lon: 18.0686, name: "Stockholm" },     // EU (Stockholm)
  { lat: 55.6761, lon: 12.5683, name: "Copenhagen" },    // EU (Copenhagen)
  { lat: 52.2297, lon: 21.0122, name: "Warsaw" },        // EU (Poland)
  { lat: 50.0755, lon: 14.4378, name: "Prague" },         // EU (Czech Republic)
  { lat: 47.4979, lon: 19.0402, name: "Budapest" },      // EU (Hungary)
  { lat: 53.3498, lon: -6.2603, name: "Dublin" },         // EU (Ireland)
  
  // AWS Regions - Asia Pacific
  { lat: 35.6762, lon: 139.6503, name: "Tokyo" },        // Asia Pacific (Tokyo)
  { lat: 34.6937, lon: 135.5023, name: "Osaka" },         // Asia Pacific (Osaka)
  { lat: 1.3521, lon: 103.8198, name: "Singapore" },      // Asia Pacific (Singapore)
  { lat: -33.8688, lon: 151.2093, name: "Sydney" },      // Asia Pacific (Sydney)
  { lat: -37.8136, lon: 144.9631, name: "Melbourne" },   // Asia Pacific (Melbourne)
  { lat: 22.3193, lon: 114.1694, name: "Hong Kong" },     // Asia Pacific (Hong Kong)
  { lat: 25.0330, lon: 121.5654, name: "Taipei" },        // Asia Pacific (Taipei)
  { lat: 37.5665, lon: 126.9780, name: "Seoul" },         // Asia Pacific (Seoul)
  { lat: 13.7563, lon: 100.5018, name: "Bangkok" },        // Asia Pacific (Bangkok)
  { lat: -6.2088, lon: 106.8456, name: "Jakarta" },       // Asia Pacific (Jakarta)
  { lat: 14.5995, lon: 120.9842, name: "Manila" },        // Asia Pacific (Manila)
  { lat: 28.6139, lon: 77.2090, name: "Mumbai" },         // India
  { lat: 28.7041, lon: 77.1025, name: "New Delhi" },      // India
  { lat: 12.9716, lon: 77.5946, name: "Bangalore" },      // India
  { lat: 19.0760, lon: 72.8777, name: "Pune" },          // India
  { lat: 39.9042, lon: 116.4074, name: "Beijing" },       // China
  { lat: 31.2304, lon: 121.4737, name: "Shanghai" },      // China
  { lat: 22.5431, lon: 114.0579, name: "Shenzhen" },      // China
  
  // AWS Regions - South America
  { lat: -23.5505, lon: -46.6333, name: "São Paulo" },    // South America (São Paulo)
  { lat: -34.6037, lon: -58.3816, name: "Buenos Aires" }, // South America (Buenos Aires)
  { lat: -33.4489, lon: -70.6693, name: "Santiago" },     // South America (Santiago)
  { lat: 4.7110, lon: -74.0721, name: "Bogotá" },        // South America (Bogotá)
  { lat: -12.0464, lon: -77.0428, name: "Lima" },         // South America (Lima)
  
  // AWS Regions - Middle East & Africa
  { lat: 25.2048, lon: 55.2708, name: "Dubai" },          // Middle East
  { lat: 24.7136, lon: 46.6753, name: "Riyadh" },         // Middle East
  { lat: 31.7683, lon: 35.2137, name: "Tel Aviv" },        // Middle East
  { lat: -26.2041, lon: 28.0473, name: "Johannesburg" },  // Africa
  { lat: -33.9249, lon: 18.4241, name: "Cape Town" },     // Africa
  { lat: 6.5244, lon: 3.3792, name: "Lagos" },           // Africa
  { lat: 30.0444, lon: 31.2357, name: "Cairo" },          // Africa
  
  // Additional Major Datacenters
  { lat: 55.7558, lon: 37.6173, name: "Moscow" },         // Russia
  { lat: 59.9343, lon: 30.3351, name: "St. Petersburg" }, // Russia
  { lat: 60.1699, lon: 24.9384, name: "Helsinki" },      // Finland
  { lat: 64.1466, lon: -21.9426, name: "Reykjavik" },    // Iceland
  { lat: -36.8485, lon: 174.7633, name: "Auckland" },     // New Zealand
  { lat: -41.2865, lon: 174.7762, name: "Wellington" },  // New Zealand
];

// Function to convert lat/lon to 3D coordinates on sphere (matching threeGeoJSON.js conversion)
function latLonToXYZ(lat, lon, radius) {
  const x = Math.cos(lat * Math.PI / 180) * Math.cos(lon * Math.PI / 180) * radius;
  const y = Math.cos(lat * Math.PI / 180) * Math.sin(lon * Math.PI / 180) * radius;
  const z = Math.sin(lat * Math.PI / 180) * radius;
  
  return { x, y, z };
}

// Create a container for datacenter dots with the same rotation as countries
// This matches the rotation applied in threeGeoJSON.js (line 21)
const datacenterContainer = new THREE.Group();
datacenterContainer.rotation.x = -Math.PI * 0.5; // Match countries rotation
globe.add(datacenterContainer);

// Create pulsating dots for datacenters
const datacenterDots = [];
const datacenterPositions = []; // Store positions for creating connections

datacenterLocations.forEach((location) => {
  const { x, y, z } = latLonToXYZ(location.lat, location.lon, 2.05); // Slightly above globe surface
  
  // Store position for connections
  datacenterPositions.push({ x, y, z, location });
  
  // Create a sphere for the dot
  const dotGeometry = new THREE.SphereGeometry(0.03, 16, 16);
  const dotMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000, // Cyan color
    transparent: true,
    opacity: 0.8,
  });
  const dot = new THREE.Mesh(dotGeometry, dotMaterial);
  dot.position.set(x, y, z);
  
  // Store original scale and material for pulsation
  dot.userData.originalScale = 1;
  dot.userData.pulseOffset = Math.random() * Math.PI * 1; // Random phase for each dot
  
  datacenterContainer.add(dot);
  datacenterDots.push(dot);
});

// Function to create parabolic curve between two 3D points
function createParabolicCurve(point1, point2, segments = 50, arcHeight = 0.5) {
  const points = [];
  const globeRadius = 2; // Globe radius
  
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    
    // Linear interpolation between points
    let x = point1.x + (point2.x - point1.x) * t;
    let y = point1.y + (point2.y - point1.y) * t;
    let z = point1.z + (point2.z - point1.z) * t;
    
    // Calculate distance from center
    const distance = Math.sqrt(x * x + y * y + z * z);
    
    // Normalize to globe radius to ensure point is on sphere surface
    // This prevents points from going inside the globe
    if (distance > 0) {
      const scale = globeRadius / distance;
      x *= scale;
      y *= scale;
      z *= scale;
    }
    
    // Calculate direction vector (outward from center)
    const direction = { x: x / globeRadius, y: y / globeRadius, z: z / globeRadius };
    
    // Parabolic curve: height is maximum at midpoint (t = 0.5)
    const parabola = 4 * t * (1 - t); // Creates a smooth parabola from 0 to 1
    const height = arcHeight * parabola;
    
    // Extend point outward along the direction vector
    // This ensures the point is always above the globe surface
    const arcX = x + direction.x * height;
    const arcY = y + direction.y * height;
    const arcZ = z + direction.z * height;
    
    points.push(arcX, arcY, arcZ);
  }
  
  return points;
}

// Create connections between datacenters (connecting major hubs)
// You can customize which datacenters connect to each other
const connections = [
  // US East Coast connections
  [0, 2], [0, 3], [0, 9], [0, 14], [0, 15], [0, 16], // New York connections
  [2, 3], [2, 9], // Atlanta connections
  [3, 8], [3, 9], // Chicago connections
  [9, 14], [9, 15], // Miami connections
  
  // US West Coast connections
  [1, 6], [1, 10], [1, 11], [1, 13], // San Francisco connections
  [6, 10], [6, 11], // Los Angeles connections
  [10, 11], [10, 12], [10, 13], // Seattle connections
  
  // US Central connections
  [4, 5], [4, 7], [4, 8], [5, 7], [5, 8], // Texas connections
  [7, 3], // Denver connections
  
  // Canada connections
  [11, 12], [11, 13], [12, 13], [12, 14], [13, 14], // Canadian cities
  
  // Europe - Major hubs
  [15, 16], [15, 17], [15, 18], [15, 19], [15, 20], // London connections
  [16, 17], [16, 18], [16, 19], [16, 20], [16, 21], // Frankfurt connections
  [17, 18], [17, 19], [17, 20], // Paris connections
  [18, 19], [18, 20], [18, 21], // Amsterdam connections
  [19, 20], [19, 21], [20, 21], // European network
  [21, 22], [21, 23], [22, 23], // Nordic connections
  [24, 25], [24, 26], [25, 26], // Eastern Europe
  
  // Asia Pacific - Major hubs
  [27, 28], [27, 29], [27, 30], [27, 31], [27, 32], // Tokyo connections
  [28, 29], [28, 30], // Osaka connections
  [29, 30], [29, 31], [29, 32], [29, 33], [29, 34], // Singapore connections
  [30, 31], [30, 33], [30, 34], // Sydney connections
  [31, 32], [31, 33], [31, 34], // Hong Kong connections
  [32, 33], [32, 34], [33, 34], // Asia network
  
  // India connections
  [35, 36], [35, 37], [35, 38], [36, 37], [36, 38], [37, 38], // Indian cities
  
  // China connections
  [39, 40], [39, 41], [40, 41], // Chinese cities
  
  // South America
  [42, 43], [42, 44], [42, 45], [42, 46], // São Paulo connections
  [43, 44], [43, 45], [43, 46], // South American network
  
  // Middle East & Africa
  [47, 48], [47, 49], [47, 50], // Dubai connections
  [50, 51], [50, 52], [51, 52], // African network
  
  // Russia & Eastern Europe
  [53, 54], [53, 55], [54, 55], // Russia connections
  
  // Oceania
  [56, 57], // New Zealand
  
  // Major intercontinental connections
  [0, 15], [0, 16], [0, 27], [0, 42], // New York to major hubs
  [1, 27], [1, 29], [1, 10], // San Francisco to major hubs
  [15, 27], [15, 29], [15, 47], // London to major hubs
  [16, 27], [16, 29], [16, 35], // Frankfurt to major hubs
  [27, 29], [27, 30], [27, 35], [27, 39], // Tokyo to major hubs
  [29, 35], [29, 39], [29, 47], // Singapore to major hubs
  [30, 56], // Sydney to Auckland
  [42, 0], [42, 15], // São Paulo to major hubs
  [47, 15], [47, 29], [47, 35], // Dubai to major hubs
];

// Create parabolic lines between connected datacenters
const connectionLines = [];
const connectionCurves = []; // Store curve data for animation

connections.forEach(([index1, index2]) => {
  if (index1 < datacenterPositions.length && index2 < datacenterPositions.length) {
    const pos1 = datacenterPositions[index1];
    const pos2 = datacenterPositions[index2];
    
    const curvePoints = createParabolicCurve(
      { x: pos1.x, y: pos1.y, z: pos1.z },
      { x: pos2.x, y: pos2.y, z: pos2.z },
      50,
      0.3 // Arc height above the sphere
    );
    
    // Store curve points for animation
    const curveData = {
      points: [],
      segments: 50
    };
    for (let i = 0; i < curvePoints.length; i += 3) {
      curveData.points.push({
        x: curvePoints[i],
        y: curvePoints[i + 1],
        z: curvePoints[i + 2]
      });
    }
    connectionCurves.push(curveData);
    
    const lineGeo = new LineGeometry();
    lineGeo.setPositions(curvePoints);
    
    const lineMaterial = new LineMaterial({
      color: 0xd3d3d3, // Light grey color
      linewidth: 2,
      transparent: true,
      opacity: 0.6,
      fog: true
    });
    
    const line = new Line2(lineGeo, lineMaterial);
    line.computeLineDistances();
    
    datacenterContainer.add(line);
    connectionLines.push(line);
    
    // Create pulsating light particle for this connection
    const particleGeometry = new THREE.SphereGeometry(0.02, 16, 16);
    const particleMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ffff, // Cyan color
      transparent: true,
      opacity: 1.0,
      emissive: 0x00ffff,
      emissiveIntensity: 1.0
    });
    const particle = new THREE.Mesh(particleGeometry, particleMaterial);
    
    // Add glow effect using a larger transparent sphere
    const glowGeometry = new THREE.SphereGeometry(0.03, 16, 16);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.3,
      emissive: 0x00ffff,
      emissiveIntensity: 0.5
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    particle.add(glow);
    
    // Store animation data
    particle.userData.curveData = curveData;
    particle.userData.animationOffset = Math.random() * Math.PI * 2; // Random start phase
    particle.userData.speed = 0.3 + Math.random() * 0.2; // Varying speeds
    
    datacenterContainer.add(particle);
    connectionCurves[connectionCurves.length - 1].particle = particle;
  }
});

// check here for more datasets ...
// https://github.com/martynafford/natural-earth-geojson
// non-geojson datasets: https://www.naturalearthdata.com/downloads/
fetch('./geojson/ne_110m_land.json')
  .then(response => response.text())
  .then(text => {
    const data = JSON.parse(text);
    const countries = drawThreeGeo({
      json: data,
      radius: 2,
      materialOptions: {
        color: 0x000000,
        transparent: true,
        opacity: 0.5,
        fog: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.5,
        fog: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
      },
    });
    globe.add(countries);
  });

function animate() {
  requestAnimationFrame(animate);
  
  // Rotate the entire globe as one unit (rotation center stays on globe itself)
  const rotationSpeed = 0.0005;
  globe.rotation.y += rotationSpeed;
  
  // Datacenter dots - no pulsation, keep static
  const time = Date.now() * 0.001;
  
  // Animate data transfer particles along parabolic curves
  connectionCurves.forEach((curve) => {
    if (curve.particle) {
      const particle = curve.particle;
      const curveData = particle.userData.curveData;
      const offset = particle.userData.animationOffset;
      const speed = particle.userData.speed;
      
      // Calculate position along curve (0 to 1, looping)
      // Use sine wave to create forward and backward motion
      const t = (Math.sin(time * speed + offset) + 1) / 2; // Normalize to 0-1
      
      // Get point along curve
      const pointIndex = Math.floor(t * (curveData.points.length - 1));
      const nextIndex = Math.min(pointIndex + 1, curveData.points.length - 1);
      const point1 = curveData.points[pointIndex];
      const point2 = curveData.points[nextIndex];
      
      // Interpolate between points for smooth movement
      const localT = (t * (curveData.points.length - 1)) - pointIndex;
      const x = point1.x + (point2.x - point1.x) * localT;
      const y = point1.y + (point2.y - point1.y) * localT;
      const z = point1.z + (point2.z - point1.z) * localT;
      
      // Update particle position
      particle.position.set(x, y, z);
      
      // Pulsate the particle (size and opacity) - smaller effect
      const pulse = Math.sin(time * 8) * 0.1 + 1; // Smaller pulse (0.9 to 1.1)
      particle.scale.set(pulse, pulse, pulse);
      particle.material.opacity = 0.7 + Math.sin(time * 8) * 0.1; // Smaller opacity variation
      particle.children[0].scale.set(pulse * 1.2, pulse * 1.2, pulse * 1.2); // Smaller glow effect
      particle.children[0].material.opacity = 0.2 + Math.sin(time * 8) * 0.1; // Smaller glow opacity variation
    }
  });
  
  renderer.render(scene, camera);
}

animate();

function handleWindowResize () {
  const newWidth = globeContainer.clientWidth;
  const newHeight = globeContainer.clientHeight;
  camera.aspect = newWidth / newHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(newWidth, newHeight);
}
window.addEventListener('resize', handleWindowResize, false);

// Scroll-based zoom for globe
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const scrollDelta = scrollY - lastScrollY;
  
  // Adjust camera zoom based on scroll
  // Scrolling down (positive delta) zooms in (decreases z)
  // Scrolling up (negative delta) zooms out (increases z)
  const zoomSpeed = 0.001;
  const newZ = camera.position.z - (scrollDelta * zoomSpeed);
  
  // Clamp zoom between min and max values
  const minZoom = 2;
  const maxZoom = 6;
  camera.position.z = Math.max(minZoom, Math.min(maxZoom, newZ));
  
  lastScrollY = scrollY;
});