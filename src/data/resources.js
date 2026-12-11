export const resources = [
  // Slicers
  {
    id: 'cura',
    name: 'Ultimaker Cura',
    slug: 'cura',
    category: 'Slicers',
    description: 'The world\'s most popular 3D printing slicer, trusted by millions of users worldwide for its ease of use and powerful features.',
    shortDescription: 'Most popular 3D printing slicer by Ultimaker',
    icon: '/icons/cura.png',
    screenshot: '/screenshots/cura.webp',
    website: 'https://ultimaker.com/software/ultimaker-cura',
    price: 'Free',
    platforms: ['Windows', 'macOS', 'Linux'],
    tags: ['Slicer', 'Open Source', 'Beginner Friendly', 'Popular'],
    level: 'beginner'
  },
  {
    id: 'prusa-slicer',
    name: 'PrusaSlicer',
    slug: 'prusa-slicer',
    category: 'Slicers',
    description: 'Powerful, feature-rich slicer with professional-grade capabilities and advanced control over every aspect of printing.',
    shortDescription: 'Advanced 3D printing slicer by Prusa Research',
    icon: '/icons/prusaslicer.png',
    screenshot: '/screenshots/prusaslicer.png',
    website: 'https://www.prusa3d.com/prusaslicer/',
    price: 'Free',
    platforms: ['Windows', 'macOS', 'Linux'],
    tags: ['Slicer', 'Advanced', 'Professional', 'Open Source'],
    level: 'intermediate'
  },
  {
    id: 'bambu-studio',
    name: 'Bambu Studio',
    slug: 'bambu-studio',
    category: 'Slicers',
    description: 'Next-generation slicer with AI-powered features and advanced automation for exceptional print quality.',
    shortDescription: '3D slicer by Bambu Lab',
    icon: '/icons/bambustudio.png',
    screenshot: '/screenshots/bambu-studio.png',
    website: 'https://bambulab.com/en/download/studio',
    price: 'Free',
    platforms: ['Windows', 'macOS', 'Linux'],
    tags: ['Slicer', 'AI', 'Modern', 'Automation'],
    level: 'intermediate'
  },
  {
    id: 'orcaslicer',
    name: 'OrcaSlicer',
    slug: 'orcaslicer',
    category: 'Slicers',
    description: 'Advanced slicer for power users with cutting-edge features and rapid development cycle.',
    shortDescription: 'Advanced slicer for power users with rapid development',
    icon: '/icons/OrcaSlicer.ico',
    screenshot: '/screenshots/orca.png.avif',
    website: 'https://github.com/SoftFever/OrcaSlicer',
    price: 'Free',
    platforms: ['Windows', 'macOS', 'Linux'],
    tags: ['Slicer', 'Advanced', 'Open Source', 'Customizable'],
    level: 'advanced'
  },

  // Tools
  {
    id: 'qrcode2stl',
    name: 'QRcode2stl',
    slug: 'qrcode2stl',
    category: 'Tools',
    description: 'Create custom 3D-printable tags from QR codes and Spotify codes with customizable 3D models.',
    shortDescription: 'Create QR codes, Spotify codes, and Text tags for 3D printing',
    icon: '/icons/qr2stl-icon.png',
    screenshot: '/screenshots/qr2stl.png',
    website: 'https://printer.tools/qrcode2stl',
    price: 'Free',
    platforms: ['Web'],
    tags: ['QR Code', 'Spotify', 'NFC', 'Functional', 'Tags'],
    madeByMe: true,
  },
  {
    id: 'businesscard2stl',
    name: 'Businesscard2STL',
    slug: 'businesscard2stl',
    category: 'Tools',
    description: 'Design 3D-printable business cards with contact details, a QR code, icons, and a logo. Choose from six layouts, preview the card in your browser, and export STL files for single-color or multi-color printing. All processing stays on your device.',
    shortDescription: 'Design business cards with QR codes and logos for 3D printing',
    icon: '/icons/businesscard2stl.png',
    screenshot: '/screenshots/businesscard2stl.jpg',
    website: 'https://businesscard2stl.printer.tools',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Generator', 'Business Cards', 'QR Code', 'STL', 'Open Source', 'Local Processing'],
    madeByMe: true,
  },
  {
    id: 'coaster2stl',
    name: 'Coaster2STL',
    slug: 'coaster2stl',
    category: 'Tools',
    description: 'Design custom drink coasters for 3D printing with curved text, icons, patterns, and your own artwork. Add a cork recess or pockets for rubber feet, export STL files, or share your design in the community gallery.',
    shortDescription: 'Turn your artwork, patterns, and lettering into printable coasters',
    icon: '/icons/coaster2stl.png',
    screenshot: '/screenshots/coaster2stl.jpg',
    website: 'https://coaster2stl.printer.tools',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Generator', 'Coasters', 'STL', 'Patterns', 'Open Source', 'Community'],
    madeByMe: true,
  },
  {
    id: 'meshcast',
    name: 'MeshCast',
    slug: 'meshcast',
    category: 'Tools',
    description: 'Browser-based collection of 3D generators for creating print-ready molds, cookie cutters, name signs, planters, stamps, keychains, lithophanes, and more. MeshCast requires no installation and offers five free STL downloads per day.',
    shortDescription: 'Generate printable molds and maker projects in your browser',
    icon: '/icons/meshcast.svg',
    screenshot: '/screenshots/meshcast.jpg',
    website: 'https://meshcast.app/',
    price: 'Free (Pro available)',
    platforms: ['Web'],
    tags: ['Generator', 'Molds', 'STL', 'Cookie Cutters', 'Lithophane', 'Maker Tools']
  },
  {
    id: 'bumpmesh',
    name: 'BumpMesh',
    slug: 'bumpmesh',
    category: 'Tools',
    description: 'Add displacement textures to STL, OBJ, 3MF and STEP models in your browser. Layer patterns, stamp a logo onto a surface and export an STL or 3MF.',
    shortDescription: 'Add displacement textures to 3D models locally in your browser',
    icon: '/icons/bumpmesh.png',
    screenshot: '/screenshots/bumpmesh.jpg',
    website: 'https://bumpmesh.com/',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Textures', 'Displacement', 'STL', '3MF', 'OBJ', 'STEP', 'Mesh', 'Local Processing', 'CNC Kitchen']
  },
  {
    id: 'scanruler',
    name: 'ScanRuler',
    slug: 'scanruler',
    category: 'Tools',
    description: 'Measure 3D scans and compare them with CAD models. ScanRuler fits geometric features to a mesh and shows deviations and wall thickness.',
    shortDescription: 'Measure scans against CAD models',
    directoryGroup: 'Utilities',
    icon: '/icons/scanruler.svg',
    screenshot: '/screenshots/scanruler.webp',
    website: 'https://scanruler.com/',
    price: 'Free',
    platforms: ['Web'],
    tags: ['3D Scanning', 'Measurement', 'CAD', 'Mesh', 'Open Source', 'CNC Kitchen']
  },
  {
    id: 'filasim',
    name: 'filaSim',
    slug: 'filasim',
    category: 'Tools',
    description: 'An experimental finite element analysis tool estimates how FDM parts deform under load and exports variable infill regions as a 3MF project.',
    shortDescription: 'Simulate loads and vary infill',
    directoryGroup: 'Utilities',
    icon: '/icons/filasim.svg',
    screenshot: '/screenshots/filasim.webp',
    website: 'https://filasim.com/',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Simulation', 'Engineering', 'Infill', 'FDM', '3MF', 'Open Source', 'CNC Kitchen']
  },
  {
    id: 'meshstep',
    name: 'meshStep',
    slug: 'meshstep',
    category: 'Tools',
    description: 'View STEP and STP files, adjust mesh resolution and check for open edges before exporting an STL in your browser.',
    shortDescription: 'Convert STEP files to STL',
    directoryGroup: 'Utilities',
    icon: '/icons/meshstep.svg',
    screenshot: '/screenshots/meshstep.webp',
    website: 'https://cnckitchen.github.io/meshStep/',
    price: 'Free',
    platforms: ['Web'],
    tags: ['STEP', 'STL', 'CAD', 'Mesh', 'Converter', 'Open Source', 'CNC Kitchen']
  },
  {
    id: 'first-layer-renderer',
    name: 'First Layer Renderer',
    slug: 'first-layer-renderer',
    category: 'Tools',
    description: 'Render the first layer of a sliced G-code file as an SVG or PNG. Set separate colors for outlines and infill, or export with a transparent background.',
    shortDescription: 'Turn first-layer G-code into artwork',
    directoryGroup: 'Utilities',
    icon: '/icons/first-layer-renderer.svg',
    screenshot: '/screenshots/first-layer-renderer.webp',
    website: 'https://cnckitchen.github.io/FirstLayerRenderer/',
    price: 'Free',
    platforms: ['Web'],
    tags: ['GCode', 'SVG', 'PNG', 'Art', 'Visualization', 'CNC Kitchen']
  },
  {
    id: 'model-spiralizer',
    name: 'Model Spiralizer',
    slug: 'model-spiralizer',
    category: 'Tools',
    description: 'Bend a long, strip-shaped STL into a flat spiral. Set the inner radius, spacing and winding direction, then download a new STL.',
    shortDescription: 'Coil a long STL into a flat spiral',
    icon: '/icons/model-spiralizer.svg',
    screenshot: '/screenshots/model-spiralizer.webp',
    website: 'https://cnckitchen.github.io/modelSpiralizer/',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Generator', 'STL', 'Mesh', 'Parametric', 'CNC Kitchen']
  },
  {
    id: 'retraction-optimizer',
    name: 'Retraction Optimizer',
    slug: 'retraction-optimizer',
    category: 'Tools',
    description: 'Compare retraction speeds and distances in one calibration print. Look for settings that reduce strings without leaving gaps.',
    shortDescription: 'Test retraction speed and distance',
    directoryGroup: 'Utilities',
    icon: '/icons/retraction-optimizer.svg',
    screenshot: '/screenshots/retraction-optimizer.webp',
    website: 'https://cnckitchen.github.io/retraction-optimizer/',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Calibration', 'Retraction', 'GCode', 'FDM', 'Troubleshooting', 'CNC Kitchen']
  },
  {
    id: 'gridfinity-label-generator',
    name: 'Gridfinity Label Generator',
    slug: 'gridfinity-label-generator',
    category: 'Tools',
    description: 'Make printable STL labels for Gridfinity bins with embossed text and hardware symbols. Choose a preset or design a custom label in one of three widths.',
    shortDescription: 'Make labels for Gridfinity bins',
    icon: '/icons/gridfinity-label-generator.svg',
    screenshot: '/screenshots/gridfinity-label-generator.webp',
    website: 'https://cnckitchen.github.io/gridfinityLabelGenerator/',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Gridfinity', 'Generator', 'Organization', 'Labels', 'STL', 'CNC Kitchen']
  },
  {
    id: 'muggen',
    name: 'MugGen',
    slug: 'muggen',
    category: 'Tools',
    description: 'Design ceramic mugs for spiral vase printing. Shape the profile, add flutes or dimples and export the model as STL or 3MF.',
    shortDescription: 'Shape mugs for clay printing',
    icon: '/icons/muggen.svg',
    screenshot: '/screenshots/muggen.jpg',
    website: 'https://cnckitchen.github.io/mugGenerator/',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Generator', 'Ceramics', 'Vase Mode', 'Parametric', 'STL', '3MF', 'CNC Kitchen']
  },
  {
    id: 'prusa-pa-tuner',
    name: 'Prusa PA Tuner',
    slug: 'prusa-pa-tuner',
    category: 'Tools',
    description: 'Experimental pressure advance calibration for Prusa printers with a nozzle load cell. Compare sensor readings without printing a test pattern.',
    shortDescription: 'Tune pressure advance on Prusa printers',
    directoryGroup: 'Utilities',
    icon: '/icons/prusa-pa-tuner.svg',
    screenshot: '/screenshots/prusa-pa-tuner.webp',
    website: 'https://github.com/CNCKitchen/PrusaPATuner',
    price: 'Free',
    platforms: ['Windows', 'macOS', 'Linux'],
    tags: ['Calibration', 'Prusa', 'Pressure Advance', 'FDM', 'Open Source', 'CNC Kitchen']
  },
  {
    id: 'bento3d',
    name: 'Bento3D',
    slug: 'bento3d',
    category: 'Tools',
    description: 'Elegant online generator for creating custom 3D printable boxes and partitions for organization.',
    shortDescription: 'Custom box generator',
    icon: '/icons/bento3d.png',
    screenshot: '/screenshots/bento3d.png',
    website: 'https://bento3d.design',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Generator', 'Boxes', 'Organization', 'Parametric']
  },
  {
    id: 'gridfinity-generator',
    name: 'Gridfinity Generator',
    slug: 'gridfinity-generator',
    category: 'Tools',
    description: 'Generate custom Gridfinity base plates and bins for the popular modular organization system.',
    shortDescription: 'Modular organization system',
    icon: '/icons/gridfinitygenerator.png',
    screenshot: '/screenshots/gridfinitygenerator.png',
    website: 'https://gridfinity.xyz',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Gridfinity', 'Organization', 'Modular', 'Workshop']
  },
  {
    id: 'perplexing-labs-gridfinity',
    name: 'Perplexing Labs Gridfinity',
    slug: 'perplexing-labs-gridfinity',
    category: 'Tools',
    description: 'The most comprehensive Gridfinity generator with advanced features and professional-grade customization.',
    shortDescription: 'Advanced Gridfinity generator',
    icon: '/icons/gridfinity-perplexinglabs-icon.png',
    screenshot: '/screenshots/gridfinity-perplexinglabs-screenshot.png',
    website: 'https://gridfinity.perplexinglabs.com',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Gridfinity', 'Advanced', 'Professional', 'CAD']
  },
  {
    id: 'tooltrace',
    name: 'Tooltrace',
    slug: 'tooltrace',
    category: 'Tools',
    description: 'AI-powered tool that turns a top-down photo of your tools into cut-ready layouts for shadowbox/Kaizen foam or Gridfinity inserts. Edit the outlines, then export for CNC, laser, or to order cuts.',
    shortDescription: 'One-click tool inserts from a photo (Foam + Gridfinity)',
    icon: '/icons/tooltrace.svg',
    screenshot: '/screenshots/tooltrace.webp',
    website: 'https://www.tooltrace.ai',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Gridfinity', 'Foam', 'Kaizen', 'AI', 'Shadowbox', 'Generator']
  },
  {
    id: 'machineblocks',
    name: 'MachineBlocks',
    slug: 'machineblocks',
    category: 'Tools',
    description: 'Online building block editor optimized for 3D printing LEGO-compatible bricks. Generate customizable 3MF/STL models with precision fit, built-in calibration tools, and API for creating custom brick designs.',
    shortDescription: 'Generate custom LEGO-compatible bricks for 3D printing',
    icon: '/icons/machineblocks.png',
    screenshot: '/screenshots/machineblocks.png',
    website: 'https://machineblocks.com',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Generator', 'LEGO®', 'Bricks', 'Parametric', 'Educational']
  },
  {
    id: 'filamentcolors',
    name: 'Filamentcolors.xyz',
    slug: 'filamentcolors',
    category: 'Tools',
    description: 'A comprehensive, community-funded filament color catalog with 3,000+ measured swatches across 200+ manufacturers. Provides real, instrument-measured colors, automatic palettes, and a color-matching tool to find the closest filaments to any target color.',
    shortDescription: 'Measured filament colors, palettes, and color matching',
    icon: '/icons/filamentcolors.png',
    screenshot: '/screenshots/filamentcolors.png',
    website: 'https://filamentcolors.xyz',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Filament', 'Colors', 'Catalog', 'Palette', 'Color Matching']
  },
  {
    id: 'layer-lookup',
    name: 'Layer Lookup',
    slug: 'layer-lookup',
    category: 'Tools',
    description: 'Compare filament colors, material properties and print settings across brands. Use empty spool weights to estimate how much filament you have left.',
    shortDescription: 'Compare filaments and check how much is left on a spool',
    icon: '/icons/layer-lookup.svg',
    screenshot: '/screenshots/layer-lookup.jpg',
    website: 'https://layerlookup.com/',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Filament', 'Colors', 'Color Matching', 'Materials', 'Calculator']
  },
  {
    id: 'stlgears',
    name: 'STL Gears',
    slug: 'stlgears',
    category: 'Tools',
    description: 'Generate custom 3D printable gears with precise specifications for mechanical projects and repairs.',
    shortDescription: 'Parametric gear generator',
    icon: '/icons/stlgears.png',
    screenshot: '/screenshots/stlgears.png',
    website: 'https://stlgears.com',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Gears', 'Mechanical', 'Engineering', 'Functional']
  },
  {
    id: 'ratiolab',
    name: 'RatioLab',
    slug: 'ratiolab',
    category: 'Tools',
    description: 'Design gears and gearboxes, preview their motion in 3D and export STL files for printing or STEP files for further editing in CAD.',
    shortDescription: 'Design gearboxes and preview how the gears move',
    icon: '/icons/ratiolab.png',
    screenshot: '/screenshots/ratiolab.jpg',
    website: 'https://ratiolab.dev/app/',
    price: 'Free',
    platforms: ['Web', 'Windows', 'macOS', 'Linux'],
    tags: ['Gears', 'Mechanical', 'Engineering', 'Parametric', 'STEP', 'STL', 'Open Source']
  },
  {
    id: 'itslitho',
    name: 'ItsLitho',
    slug: 'itslitho',
    category: 'Tools',
    description: 'Transform your photos into stunning 3D printable lithophanes with easy-to-use online converter.',
    shortDescription: 'Photo to lithophane converter',
    icon: '/icons/itslitho.png',
    screenshot: '/screenshots/itslitho.png',
    website: 'https://itslitho.com',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Lithophane', 'Photos', 'Art', 'Gifts']
  },
  {
    id: 'kromacut',
    name: 'Kromacut',
    slug: 'kromacut',
    category: 'Tools',
    description: 'Turn photos and artwork into multicolor 3D prints. Choose filaments, preview the color layers and export an STL or 3MF with a filament swap plan.',
    shortDescription: 'Turn images into multicolor prints with filament swaps',
    icon: '/icons/kromacut.png',
    screenshot: '/screenshots/kromacut.jpg',
    website: 'https://kromacut.com/',
    price: 'Free',
    platforms: ['Web', 'Windows', 'macOS', 'Linux'],
    tags: ['Photos', 'Art', 'Filament', 'Multicolor', 'STL', '3MF', 'Open Source']
  },
  {
    id: 'fullcontrol',
    name: 'FullControl Design Library',
    slug: 'fullcontrol',
    category: 'Tools',
    description: 'Revolutionary tool for generating GCode for non-planar 3D printing and complex geometries.',
    shortDescription: 'Non-planar printing GCode generator',
    icon: '/icons/fullcontrol-favicon.png',
    screenshot: '/screenshots/fullcontrol.png',
    website: 'https://fullcontrol.xyz',
    price: 'Free',
    platforms: ['Web'],
    tags: ['GCode', 'Non-planar', 'Advanced', 'Research']
  },
  {
    id: 'octoeverywhere',
    name: 'OctoEverywhere',
    slug: 'octoeverywhere',
    category: 'Tools',
    description: 'Remote access and control for OctoPrint, allowing you to monitor and manage your 3D printer from anywhere.',
    shortDescription: 'Remote OctoPrint access and control',
    icon: '/icons/octoeverywhere.png',
    screenshot: '/screenshots/octoeverywhere.png',
    website: 'https://octoeverywhere.com',
    price: 'Free',
    platforms: ['Web', 'Android', 'iOS'],
    tags: ['Remote Control', 'OctoPrint', 'Monitoring', 'Mobile'],
  },
  {
    id: 'map2model',
    name: 'Map2Model',
    slug: 'map2model',
    category: 'Tools',
    description: 'Free web-based tool that converts real-world map data into 3D printable models. Select any area on OpenStreetMap and generate topographic terrain models with accurate elevation data, perfect for creating custom map displays, dioramas, and geographical models.',
    shortDescription: 'Convert real maps to 3D printable terrain models',
    icon: '/icons/map2model.png',
    screenshot: '/screenshots/map2model.png',
    website: 'https://map2model.com',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Maps', 'Terrain', 'Topography', 'Generator', 'Geographic', 'OpenStreetMap']
  },
  {
    id: 'topotrail',
    name: 'TopoTrail',
    slug: 'topotrail',
    category: 'Tools',
    description: 'Free online generator that creates detailed 3D printable trail maps from GPS track files (.gpx). Upload hiking, biking, or running routes and generate accurate topographic models with customizable colors for land, water, rocks, and trails, perfect for creating personalized outdoor adventure displays.',
    shortDescription: 'Generate 3D printable trail maps from GPS tracks',
    icon: '/icons/topotrail.png',
    screenshot: '/screenshots/topotrail.png',
    website: 'https://topotrail.com/generate',
    price: 'Free',
    platforms: ['Web'],
    tags: ['GPS', 'Trails', 'Hiking', 'Terrain', 'Generator', 'Outdoor', 'Maps']
  },
  {
    id: 'formware-online-stl-repair',
    name: 'Formware Online STL Repair',
    slug: 'formware-online-stl-repair',
    category: 'Tools',
    description: 'Free web-based tool for repairing problematic STL files before 3D printing. Automatically fixes common mesh issues like holes, inverted normals, and non-manifold geometry. Supports both binary and ASCII STL formats with fast processing and automatic cleanup for reliable printing results.',
    shortDescription: 'Free online STL file repair service',
    icon: '/icons/formware.png',
    screenshot: '/screenshots/formware-stlrepair.png',
    website: 'https://www.formware.co/onlinestlrepair',
    price: 'Free',
    platforms: ['Web'],
    tags: ['STL', 'Repair', 'Mesh', 'Fix', 'Pre-processing', 'File Preparation']
  },

  // Online Guides
  {
    id: '3d-sourced-troubleshooting',
    name: '44 Common 3D Print Problems',
    slug: '3d-sourced-troubleshooting',
    category: 'Online Guides',
    description: 'Comprehensive troubleshooting guide covering virtually every 3D printing problem with detailed solutions.',
    shortDescription: 'Ultimate troubleshooting guide',
    icon: '/icons/3dsourced.png',
    screenshot: '/screenshots/3dsourced-guide.png',
    website: 'https://www.3dsourced.com/rigid-ink/ultimate-3d-printing-troubleshooting-guide/',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Troubleshooting', 'Problems', 'Solutions', 'Guide']
  },
  {
    id: 'teaching-tech-calibration',
    name: 'Teaching Tech 3D Printer Calibration',
    slug: 'teaching-tech-calibration',
    category: 'Online Guides',
    description: 'The most comprehensive systematic approach to 3D printer calibration for perfect print quality.',
    shortDescription: 'Complete calibration guide series',
    icon: '/icons/tt.png',
    screenshot: '/screenshots/teachingtech-guide.jpeg',
    website: 'https://teachingtechyt.github.io/calibration.html',
    price: 'Free',
    platforms: ['Web', 'YouTube'],
    tags: ['Calibration', 'Education', 'Video Series', 'Setup']
  },
  {
    id: 'r3dprinting-beginners-guide',
    name: '/r/3Dprinting Beginner\'s Guide',
    slug: 'r3dprinting-beginners-guide',
    category: 'Online Guides',
    description: 'A beginner-friendly guide by the /r/3Dprinting community helping new users get started with 3D printing.',
    shortDescription: 'Beginner\'s guide by the /r/3Dprinting Reddit community',
    icon: '/icons/r3dprinting.png',
    screenshot: '/screenshots/r3dprinting.png',
    website: 'https://www.reddit.com/r/3Dprinting/wiki/gettingstarted/',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Beginner', 'Guide', 'Community', 'Reddit']
  },
  {
    id: 'simplify3d-print-quality',
    name: 'Simplify3D Print Quality Guide',
    slug: 'simplify3d-print-quality',
    category: 'Online Guides',
    description: 'In-depth guide to understanding and improving 3D print quality with practical tips and troubleshooting techniques.',
    shortDescription: 'In-depth print quality guide',
    icon: '/icons/simplify3d.ico',
    screenshot: '/screenshots/simplify3d.jpeg',
    website: 'https://www.simplify3d.com/resources/print-quality-troubleshooting/',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Print Quality', 'Troubleshooting', 'Guide', 'Professional']
    },
    {
      id: 'awesome-3d-printing',
      name: 'Awesome 3D Printing',
      slug: 'awesome-3d-printing',
      category: 'Other',
      description: 'Curated GitHub list of notable 3D printing software, tools, models, communities, and learning resources in one place.',
      shortDescription: 'Curated GitHub list of 3D printing resources',
      icon: '/icons/awesome-3d-printing.png',
      screenshot: '/screenshots/awesome-3d-printing.png',
      website: 'https://github.com/ad-si/awesome-3d-printing',
      price: 'Free',
      platforms: ['Web', 'GitHub'],
      tags: ['Curated List', 'Community', 'GitHub', 'Open Source']
  },

  // CAD Software
  {
    id: 'fusion-360',
    name: 'Autodesk Fusion 360',
    slug: 'fusion-360',
    category: 'CAD Software',
    description: 'Professional 3D CAD, CAM, CAE, and PCB software platform that brings together design, engineering, and manufacturing.',
    shortDescription: 'Professional 3D CAD software',
    icon: '/icons/fusion360.webp',
    screenshot: '/screenshots/fusion.png.avif',
    website: 'https://www.autodesk.com/products/fusion-360',
    price: 'Free for personal use',
    platforms: ['Windows', 'macOS', 'Web'],
    tags: ['CAD', 'Professional', 'Parametric', 'Design', 'Engineering']
  },
  {
    id: 'freecad',
    name: 'FreeCAD',
    slug: 'freecad',
    category: 'CAD Software',
    description: 'Open-source parametric 3D CAD modeler designed for mechanical engineering and product design.',
    shortDescription: 'Open-source parametric CAD',
    icon: '/icons/freecad.ico',
    screenshot: '/screenshots/freecad.avif',
    website: 'https://www.freecad.org',
    price: 'Free',
    platforms: ['Windows', 'macOS', 'Linux'],
    tags: ['CAD', 'Open Source', 'Parametric', 'Engineering']
  },
  {
    id: 'tinkercad',
    name: 'Tinkercad',
    slug: 'tinkercad',
    category: 'CAD Software',
    description: 'Beginner-friendly online CAD tool for creating 3D models, electronics, and coding projects.',
    shortDescription: 'Beginner-friendly online CAD',
    icon: '/icons/tinkercad-logo.png',
    screenshot: '/screenshots/tinkercad.webp',
    website: 'https://www.tinkercad.com',
    price: 'Free',
    platforms: ['Web'],
    tags: ['CAD', 'Beginner', 'Online', 'Education']
  },
  {
    id: 'openscad',
    name: 'OpenSCAD',
    slug: 'openscad',
    category: 'CAD Software',
    description: 'Script-based 3D CAD modeler that allows you to create complex models using a programming language.',
    shortDescription: 'Script-based 3D CAD',
    icon: '/icons/openscad.png',
    screenshot: '/screenshots/openscad.png',
    website: 'https://www.openscad.org',
    price: 'Free',
    platforms: ['Windows', 'macOS', 'Linux'],
    tags: ['CAD', 'Scripting', 'Programming', 'Advanced']
  },
  {
    id: 'blender',
    name: 'Blender',
    slug: 'blender',
    category: 'CAD Software',
    description: 'Powerful open-source 3D creation suite for modeling, animation, rendering, and more.',
    shortDescription: 'Open-source 3D creation suite',
    icon: '/icons/blender.png',
    screenshot: '/screenshots/blender.png',
    website: 'https://www.blender.org',
    price: 'Free',
    platforms: ['Windows', 'macOS', 'Linux'],
    tags: ['3D Modeling', 'Animation', 'Open Source', 'Professional']
  },
  {
    id: 'onshape',
    name: 'Onshape',
    slug: 'onshape',
    category: 'CAD Software',
    description: 'Cloud-based CAD platform that allows teams to collaborate on 3D designs in real-time from anywhere.',
    shortDescription: 'Cloud-based collaborative CAD',
    icon: '/icons/onshape.png',
    screenshot: '/screenshots/onshape.webp',
    website: 'https://www.onshape.com',
    price: 'Free for public projects',
    platforms: ['Web', 'iOS', 'Android'],
    tags: ['CAD', 'Cloud', 'Collaboration', 'Real-time']
  },
  {
    id: 'solidworks',
    name: 'SolidWorks',
    slug: 'solidworks',
    category: 'CAD Software',
    description: 'Industry-leading 3D CAD software for product design and engineering with advanced simulation capabilities.',
    shortDescription: 'Industry-leading 3D CAD',
    icon: '/icons/solidworks.ico',
    screenshot: '/screenshots/solidworks.jpg.webp',
    website: 'https://www.solidworks.com',
    price: 'Paid (trial available)',
    platforms: ['Windows'],
    tags: ['CAD', 'Professional', 'Engineering', 'Simulation']
  },
  {
    id: 'autocad',
    name: 'AutoCAD',
    slug: 'autocad',
    category: 'CAD Software',
    description: 'Professional 2D and 3D CAD software for drafting, design, and documentation in various industries.',
    shortDescription: 'Professional drafting and design software',
    icon: '/icons/autocad.png.avif',
    screenshot: '/screenshots/autocad.jpg.avif',
    website: 'https://www.autodesk.com/products/autocad',
    price: 'Paid',
    platforms: ['Windows', 'macOS'],
    tags: ['CAD', 'Drafting', 'Design', 'Documentation']
  },

  // Model Libraries
  {
    id: 'thingiverse',
    name: 'Thingiverse',
    slug: 'thingiverse',
    category: 'Model Libraries',
    description: 'The world\'s largest collection of free 3D printable designs with millions of models from the global maker community.',
    shortDescription: 'Probably the largest free 3D model repository. Owned by UltiMaker.',
    icon: '/icons/thingiverse.png',
    screenshot: '/screenshots/thingiverse-screen.jpeg',
    website: 'https://www.thingiverse.com',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Models', 'Community', 'Free', 'STL', 'Designs']
  },
  {
    id: 'printables',
    name: 'Printables',
    slug: 'printables',
    category: 'Model Libraries',
    description: 'Prusa\'s premium platform for high-quality 3D printing projects with detailed documentation and curated content.',
    shortDescription: '3D model platform by 3D printing experts Prusa Research',
    icon: '/icons/printables.webp',
    screenshot: '/screenshots/printables.jpeg',
    website: 'https://www.printables.com',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Models', 'Quality', 'Projects', 'Prusa', 'Community']
  },
  {
    id: 'grabcad',
    name: 'GrabCAD',
    slug: 'grabcad',
    category: 'Model Libraries',
    description: 'Professional-grade CAD model library with millions of high-quality models for engineering and design.',
    shortDescription: 'Professional CAD model library',
    icon: '/icons/grabcad.ico',
    screenshot: '/screenshots/grabcad.jpeg',
    website: 'https://grabcad.com/library',
    price: 'Free',
    platforms: ['Web'],
    tags: ['CAD', 'Models', 'Engineering', 'Professional', 'Library']
  },
  {
    id: '3dfindit',
    name: '3Dfindit',
    slug: '3dfindit',
    category: 'Model Libraries',
    description: 'Search manufacturer catalogs for CAD models of bearings, fasteners and other components. Free downloads require registration.',
    shortDescription: 'Find manufacturer CAD models for mechanical parts',
    icon: '/icons/3dfindit.ico',
    screenshot: '/screenshots/3dfindit.png',
    website: 'https://www.3dfindit.com/en/',
    price: 'Free',
    platforms: ['Web'],
    tags: ['CAD', 'Models', 'Engineering', 'Mechanical', 'Library']
  },
  {
    id: 'myminifactory',
    name: 'MyMiniFactory',
    slug: 'myminifactory',
    category: 'Model Libraries',
    description: 'Curated platform for high-quality 3D printable models with a focus on design and community engagement where users can also sell their designs.',
    shortDescription: '3D model platform with creator marketplace',
    icon: '/icons/myminifactory.png',
    screenshot: '/screenshots/myminifactory.jpeg',
    website: 'https://www.myminifactory.com',
    price: 'Free (paid models available)',
    platforms: ['Web'],
    tags: ['Models', 'Community', 'Curated', 'Design', '3D Printing']
  },
  {
    id: 'cults3d',
    name: 'Cults3D',
    slug: 'cults3d',
    category: 'Model Libraries',
    description: 'Marketplace for 3D models with a wide range of categories and high-quality assets.',
    shortDescription: '3D model marketplace with a wide range of categories',
    icon: '/icons/cults3d.png',
    screenshot: '/screenshots/cults3d.jpeg',
    website: 'https://cults3d.com',
    price: 'Free (paid models available)',
    platforms: ['Web'],
    tags: ['Models', 'Marketplace', '3D Assets', 'Community', 'Design']
  },
  {
    id: 'cgtrader',
    name: 'CGTrader',
    slug: 'cgtrader',
    category: 'Model Libraries',
    description: 'Marketplace for 3D models with a wide range of categories and professional-grade assets for various industries.',
    shortDescription: 'Professional 3D model marketplace',
    icon: '/icons/cgtrader.jpg',
    screenshot: '/screenshots/cgtrader.jpeg',
    website: 'https://www.cgtrader.com',
    price: 'Free (paid models available)',
    platforms: ['Web'],
    tags: ['Models', 'Marketplace', 'Professional', '3D Assets']
  },
  {
    id: 'makerworld',
    name: 'MakerWorld',
    slug: 'makerworld',
    category: 'Model Libraries',
    description: 'Bambu Lab\'s official 3D model library featuring high-quality, printer-optimized designs with detailed printing instructions and community support.',
    shortDescription: 'Official 3D model library by Bambu Lab',
    icon: '/icons/makerworld.png',
    screenshot: '/screenshots/makerworld.jpeg',
    website: 'https://makerworld.com',
    price: 'Free',
    platforms: ['Web'],
    tags: ['Models', 'Bambu Lab', 'Optimized', 'Community', '3D Printing']
  },
  {
    id: 'youmagine',
    name: 'YouMagine',
    slug: 'youmagine',
    category: 'Model Libraries',
    description: 'Community-driven 3D model sharing platform by MyMiniFactory, focused on RC hobbyists and makers.',
    shortDescription: '3D model community for RC hobbyists by MyMiniFactory',
    icon: '/icons/youmagine.png',
    screenshot: '/screenshots/youmagine.jpeg',
    website: 'https://youmagine.com',
    price: 'Paid models by creators',
    platforms: ['Web'],
    tags: ['Models', 'Community', 'RC', 'Hobby', '3D Printing']
  },

  // AI Tools
  {
    id: 'adam',
    name: 'Adam',
    slug: 'adam',
    category: 'AI Tools',
    description: 'AI-native CAD platform that blends text-to-mesh creativity with parametric editing, letting makers prompt, refine dimensions, and export watertight models ready for fabrication.',
    shortDescription: 'AI-native CAD for text-to-mesh and dimensional parts',
    icon: '/icons/adam.png',
    screenshot: '/screenshots/adam.png',
    website: 'https://adam.new',
    price: 'From $9.99/mo',
    platforms: ['Web'],
    tags: ['Text to CAD', 'Parametric', '3D Printing', 'AI']
  },
  {
    id: 'zoo-text-to-cad',
    name: 'Zoo Text-to-CAD',
    slug: 'zoo-text-to-cad',
    category: 'AI Tools',
    description: 'Zoo Design Studio couples traditional B-rep modeling with machine-learning powered Text-to-CAD, generating production-grade solids while keeping code-based KCL edits and desktop workflows in sync.',
    shortDescription: 'ML-powered CAD with usage-based Text-to-CAD',
    icon: '/icons/zoo.png',
    screenshot: '/screenshots/zoo.png',
    website: 'https://zoo.dev/text-to-cad',
    price: 'Free tier + usage-based',
    platforms: ['Web', 'Windows', 'macOS', 'Linux'],
    tags: ['Text to CAD', 'B-rep', 'Desktop App', 'API']
  },
  {
    id: 'meshy-ai',
    name: 'Meshy',
    slug: 'meshy-ai',
    category: 'AI Tools',
    description: 'Meshy accelerates 3D asset creation with text and image prompts, AI-assisted retopology, texture editing, and animation tools wrapped in a collaborative web studio and API.',
    shortDescription: 'All-in-one AI suite for generating, texturing, and animating 3D assets',
    icon: '/icons/meshy.png',
    screenshot: '/screenshots/meshy.jpeg',
    website: 'https://www.meshy.ai',
    price: 'Free tier + paid plans',
    platforms: ['Web'],
    tags: ['Text to 3D', 'Textures', 'Animation', 'API']
  },
  {
    id: 'hyper3d',
    name: 'Hyper3D',
    slug: 'hyper3d',
    category: 'AI Tools',
    description: 'Hyper3D\'s Rodin pipeline turns photos, multiview image sets, or text prompts into animatable 3D assets with WebGPU previews, omni-directional remixes, and credit-based business tiers.',
    shortDescription: 'Rodin AI suite for avatars, props, and multi-view 3D assets',
    icon: '/icons/hyper3d.png',
    screenshot: '/screenshots/hyper3d.jpeg',
    website: 'https://hyper3d.ai',
    price: 'From $24/mo (Creator)',
    platforms: ['Web'],
    tags: ['Text to 3D', 'Image to 3D', 'Avatars', 'Credits']
  },
  {
    id: 'sloyd',
    name: 'Sloyd',
    slug: 'sloyd',
    category: 'AI Tools',
    description: 'Sloyd combines AI generation with a vast library of parametric templates, letting you start from text or images, tweak form with sliders, and export optimized meshes for games or printers in minutes.',
    shortDescription: 'Hybrid AI + parametric toolset for fast 3D asset creation',
    icon: '/icons/sloyd.png',
    screenshot: '/screenshots/sloyd.jpeg',
    website: 'https://www.sloyd.ai',
    price: 'Free tier + credits',
    platforms: ['Web'],
    tags: ['Text to 3D', 'Templates', 'Parametric', 'Web App']
  },

  // Other
  {
    id: 'octoprint',
    name: 'OctoPrint',
    slug: 'octoprint',
    category: 'Other',
    description: 'Premier web-based interface for controlling and monitoring 3D printers remotely with advanced features.',
    shortDescription: 'Remote printer control and monitoring web interface',
    icon: '/icons/octoprint.png',
    screenshot: '/screenshots/octoprint.png',
    website: 'https://octoprint.org',
    price: 'Free',
    platforms: ['Raspberry Pi', 'Linux', 'Windows', 'macOS'],
    tags: ['Remote Control', 'Monitoring', 'Web Interface', 'Raspberry Pi']
  }
];

export const categories = [
  'Tools',
  'Slicers',
  'Online Guides',
  'Books',
  'Model Libraries',
  'CAD Software',
  'AI Tools',
  'Other'
];

export const getResourceBySlug = (slug) => {
  return resources.find(resource => resource.slug === slug);
};

export const getResourcesByCategory = (category) => {
  return resources.filter(resource => resource.category === category);
};

export const slugify = (value) => {
  return value
    .toString()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const getAllTags = () => {
  return [...new Set(resources.flatMap(resource => resource.tags || []))]
    .sort((a, b) => a.localeCompare(b));
};

export const getResourcesByTag = (tag) => {
  return resources.filter(resource =>
    (resource.tags || []).some(resourceTag => slugify(resourceTag) === slugify(tag))
  );
};

export const getResourceScore = (resource, reference) => {
  if (resource.slug === reference.slug) return -1;

  const sharedTags = (resource.tags || []).filter(tag =>
    (reference.tags || []).some(referenceTag => slugify(referenceTag) === slugify(tag))
  ).length;

  const sharedPlatforms = (resource.platforms || []).filter(platform =>
    (reference.platforms || []).includes(platform)
  ).length;

  const sameCategory = resource.category === reference.category ? 4 : 0;
  const samePriceType = resource.price === reference.price ? 1 : 0;

  return sameCategory + sharedTags * 2 + sharedPlatforms + samePriceType;
};

export const getRelatedResources = (reference, limit = 4) => {
  return resources
    .map(resource => ({
      ...resource,
      relevanceScore: getResourceScore(resource, reference)
    }))
    .filter(resource => resource.relevanceScore > 0)
    .sort((a, b) => b.relevanceScore - a.relevanceScore || a.name.localeCompare(b.name))
    .slice(0, limit);
};

export const getFreeResources = () => {
  return resources.filter(resource => resource.price === 'Free');
};

export const getBeginnerResources = () => {
  return resources.filter(resource =>
    resource.level === 'beginner' ||
    (resource.tags || []).some(tag => ['beginner', 'beginner friendly', 'education', 'guide'].includes(tag.toLowerCase()))
  );
};
