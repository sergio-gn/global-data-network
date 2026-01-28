# Global Data Network Visualization

An interactive 3D web application that visualizes worldwide datacenter connections and real-time data flow across a global network infrastructure.

## Overview

This project is a modern, interactive visualization tool built with Three.js that displays:

- **3D Interactive Globe**: A rotating, tiltable Earth visualization with country boundaries
- **70+ Datacenter Locations**: Visual markers showing major cloud infrastructure locations worldwide
- **Network Connections**: Parabolic arcs connecting datacenters, simulating data transfer routes
- **Real-Time Data Flow**: Animated particles traveling along connections, representing live data packets
- **Scroll-Based Zoom**: Smooth camera zoom synchronized with page scrolling

## Features

### 🌐 Interactive 3D Globe
- Fully interactive 3D Earth model with country outlines
- Customizable rotation and tilt
- Mouse drag controls for manual globe rotation
- Automatic rotation animation
- Scroll-based zoom functionality

### 📍 Datacenter Network
- **70+ Global Locations**: Major datacenters across:
  - North America (US, Canada)
  - Europe (UK, Germany, France, Netherlands, and more)
  - Asia Pacific (Japan, Singapore, Australia, India, China)
  - South America
  - Middle East & Africa
- Visual markers with cyan-colored indicators

### 🔗 Network Connections
- Parabolic connection arcs between datacenters
- Light grey connection lines
- Animated data transfer particles traveling along routes
- Real-time visualization of network traffic

### 🎨 Modern Web Design
- Responsive layout with fixed canvas background
- Smooth scrolling sections that overlay the globe
- Hero section with call-to-action
- Feature sections explaining network capabilities
- Modern gradient backgrounds and styling

## Technology Stack

- **Three.js**: 3D graphics and WebGL rendering
- **GeoJSON**: Geographic data for country boundaries
- **Line2/LineMaterial**: Advanced line rendering for connections
- **Vanilla JavaScript**: ES6 modules and modern JavaScript
- **HTML5/CSS3**: Modern web standards with responsive design

## Project Structure

```
├── index.html          # Main HTML file with website structure
├── index.js            # Three.js scene setup and globe logic
├── src/
│   ├── threeGeoJSON.js # GeoJSON rendering utilities
│   └── getStarfield.js # Starfield background generator
├── geojson/            # Geographic data files
│   └── ne_110m_land.json
└── README.md           # This file
```

## Key Functionality

### Globe Controls
- **Drag to Rotate**: Click and drag to manually rotate the globe
- **Auto Rotation**: Continuous automatic rotation around Y-axis
- **Scroll to Zoom**: Scroll the page to zoom in/out on the globe
- **Fixed Camera**: Camera position remains fixed while globe rotates

### Data Visualization
- **Static Datacenter Dots**: Cyan markers showing infrastructure locations
- **Connection Lines**: Light grey parabolic arcs between connected datacenters
- **Animated Particles**: Pulsating cyan particles traveling along connections
- **Country Outlines**: Cyan borders showing country boundaries

## Usage

1. Open `index.html` in a modern web browser
2. The globe will automatically start rotating
3. Drag the globe to manually rotate it
4. Scroll the page to zoom in/out on the globe
5. Scroll down to view additional information sections

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Any modern browser with WebGL support

## Customization

### Adjusting Globe Position
Edit the `globePositioner.position.set()` values in `index.js`:
```javascript
globePositioner.position.set(2.5, 1.5, 0); // X, Y, Z position
```

### Modifying Zoom Speed
Change the `zoomSpeed` value in the scroll event listener:
```javascript
const zoomSpeed = 0.001; // Lower = slower zoom
```

### Adding Datacenters
Add new locations to the `datacenterLocations` array in `index.js`:
```javascript
{ lat: 40.7128, lon: -74.0060, name: "New York" }
```

### Customizing Connections
Modify the `connections` array to change which datacenters are linked:
```javascript
[0, 2], // Connect datacenter at index 0 to index 2
```

## Performance

- Optimized for smooth 60fps rendering
- Efficient line rendering using Line2 geometry
- Interpolated coordinate calculations for smooth curves
- Responsive design for various screen sizes

## License

See LICENSE.md for details.

## Credits

- Three.js community
- Natural Earth GeoJSON data
- Three.js examples and documentation

