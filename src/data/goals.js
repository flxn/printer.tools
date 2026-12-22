// Each entry reads as “I want to …”. The order of the tool slugs is the reading order
// within a goal. Use the copy to explain why this particular tool belongs here.
export const goals = [
  {
    slug: 'gridfinity', title: 'Organize with Gridfinity', color: '#ffe5c4',
    tools: {
      'gridfinity-generator': 'Plan a drawer on the 42 mm grid and find bin and baseplate generators.',
      'perplexing-labs-gridfinity': 'Customize bins with magnet holes, stacking lips and label tabs.',
      tooltrace: 'Turn an overhead photo of your tools into fitted Gridfinity inserts.',
      'gridfinity-label-generator': 'Print bin labels with raised text and fastener symbols.',
      pocketry: 'Trace a photo and cut pockets that match your own tools.',
      'connector-foundry': 'Attach camera, bike or wall mounts to a Gridfinity base.',
    },
  },
  {
    slug: 'find-models', title: 'Find a model to print', color: '#d8edff',
    tools: {
      printables: 'Check photos of other makers’ prints before downloading a model.',
      thingiverse: 'Browse free designs and remixes that adapt an existing model.',
      makerworld: 'Find models with shared print profiles for Bambu printers.',
      myminifactory: 'Browse collections of miniatures, terrain and decorative pieces.',
      cults3d: 'Find free and paid STL files from independent designers.',
      cgtrader: 'Look for print-ready versions of models and architectural assets.',
      youmagine: 'Find radio-controlled vehicles, boats and scale accessories.',
    },
  },
  {
    slug: 'gears', title: 'Build a gearbox', color: '#dfe6ff',
    tools: {
      ratiolab: 'Simulate gear ratios, shaft direction and center distances before exporting.',
      stlgears: 'Generate individual spur, bevel, rack and helical gears.',
      freecad: 'Model a housing around the shafts and imported STEP gears.',
      '3dfindit': 'Check the fit of bearings and fasteners with manufacturer CAD models.',
    },
  },
  {
    slug: 'filament', title: 'Match filament colors', color: '#e5f4d0',
    tools: {
      filamentcolors: 'Match a target color to measured swatches of printed filament.',
      'layer-lookup': 'Compare colors across brands and estimate how much of a spool remains.',
      kromacut: 'Preview the shades you can create by layering the filaments you own.',
      'bare-box': 'Weigh a spool and find small prints for the last few grams.',
    },
  },
  {
    slug: 'first-print', title: 'Make my first print', color: '#ffead0',
    tools: {
      'r3dprinting-beginners-guide': 'Choose a printer and work through setup with the community guide.',
      printables: 'Pick a simple model with successful makes and print notes.',
      cura: 'Select a printer profile and slice your first model with recommended settings.',
      tinkercad: 'Follow a beginner lesson and export your own first STL.',
      'awesome-3d-printing': 'Find community resources on hardware, software and materials.',
    },
  },
  {
    slug: 'gifts', title: 'Make a personal gift', color: '#ffdcd2',
    tools: {
      coaster2stl: 'Design a coaster with custom lettering or artwork.',
      itslitho: 'Turn a favorite photo into a backlit lithophane.',
      qrcode2stl: 'Print a tag that links to a playlist or a personal message.',
      topotrail: 'Turn a shared hike into a printable relief map.',
      meshcast: 'Create a personalized stamp, name sign or cookie cutter.',
      foreverse: 'Print a lamp with the night sky from a special date.',
      'keychain-factory': 'Make a name keychain with an icon and two colors.',
      '3d-layerart': 'Turn a picture into framed, layered wall art.',
    },
  },
  {
    slug: 'ai-models', title: 'Model with AI', color: '#cef2eb',
    tools: {
      adam: 'Describe a part and refine its dimensions in a parametric editor.',
      'zoo-text-to-cad': 'Turn a description into solid geometry for further CAD work.',
      'meshy-ai': 'Start from a prompt or image to generate and texture a mesh.',
      hyper3d: 'Combine reference views to build a 3D prop or figure.',
      sloyd: 'Customize a generated object using adjustable templates.',
      scribblecad: 'Draw a part by hand and mark up the generated CAD model.',
    },
  },
  {
    slug: 'terrain', title: 'Print a terrain map', color: '#d8f0fc',
    tools: {
      map2model: 'Choose a real location and turn the surrounding landscape into a relief model.',
      topotrail: 'Use a GPS track to show a hiking or cycling route on printed terrain.',
      '3dmap': 'Add buildings, roads and trees to a multicolor model of any place.',
      trailprint3d: 'Choose the outline and map details around an imported GPX trail.',
      framescapr: 'Find a finished miniature with a matching frame or request a new area.',
    },
  },
  {
    slug: 'design-parts', title: 'Design a part', color: '#d6ecff',
    tools: {
      tinkercad: 'Combine solids and holes to make a simple part in your browser.',
      freecad: 'Build a part from constrained sketches and revise dimensions later.',
      openscad: 'Write a script that generates multiple sizes of the same part.',
      'fusion-360': 'Design a part in the context of a larger assembly.',
      onshape: 'Share an editable model and collaborate on its dimensions.',
      solidworks: 'Design mechanical components and constrain them in an assembly.',
      autocad: 'Turn precise 2D profiles into solid geometry.',
      adam: 'Start a dimensioned model from a text description.',
      'zoo-text-to-cad': 'Describe a solid in words and continue editing it in CAD.',
      solidcraft: 'Model a part on an editable timeline and send it to your slicer.',
      scribblecad: 'Turn a sketch with dimensions into a STEP file.',
      'connector-foundry': 'Combine ready-made mounts into a custom adapter.',
      'actual3d-generator': 'Set the rows and columns of a flexible chainmail sheet.',
    },
  },
  {
    slug: 'calibration', title: 'Calibrate my printer', color: '#e9ddff',
    tools: {
      'teaching-tech-calibration': 'Work through extrusion, motion and temperature tests in sequence.',
      orcaslicer: 'Run flow, temperature and pressure advance tests in your slicer.',
      'retraction-optimizer': 'Compare retraction speeds and distances on one test print.',
      machineblocks: 'Check stud fit and tune clearances for interlocking bricks.',
      'temperature-tower-generator': 'Compare nozzle temperatures on a single labeled tower.',
      'bare-box': 'Print a test strip to find the right clearance for a peg.',
    },
  },
  {
    slug: 'qr-codes', title: 'Print a QR code', color: '#cbf1ed',
    tools: {
      qrcode2stl: 'Create a Wi-Fi tag or turn a link into a raised QR code.',
      businesscard2stl: 'Add a QR code and contact details to a printable business card.',
      'michaelq-qr-code-generator': 'Mount a QR code on a stand or add pockets for magnets.',
    },
  },
  {
    slug: 'textures', title: 'Add surface texture', color: '#e7deff',
    tools: {
      bumpmesh: 'Wrap an existing mesh in a pattern or stamp a logo onto it.',
      muggen: 'Shape a clay mug with flutes, waves or dimples.',
      coaster2stl: 'Add raised or recessed patterns to a coaster.',
      blender: 'Sculpt a surface or displace geometry with a texture map.',
      'wood-grain-studio': 'Turn a photo of wood into a two-color grain relief.',
    },
  },
  {
    slug: 'multicolor', title: 'Print in multiple colors', color: '#fff0bc',
    tools: {
      'bambu-studio': 'Assign filament colors to different parts of a model.',
      'prusa-slicer': 'Set up a multi-material print and inspect the sliced layers.',
      kromacut: 'Plan filament swaps for a single-nozzle photo print.',
      filamentcolors: 'Pick a palette from real filament swatches.',
      businesscard2stl: 'Export a card as separate parts for each color.',
      '3dmap': 'Assign filament colors to buildings, water and terrain.',
      lithochroma: 'Mix cyan, magenta, yellow and white into a full-color picture.',
      '3d-layerart': 'Split artwork into a stack of single-color plates.',
      'wood-grain-studio': 'Alternate two filaments to reveal a wood pattern.',
    },
  },
  {
    slug: 'photos', title: 'Print a photo', color: '#ffe1eb',
    tools: {
      itslitho: 'Set the shape and thickness of a lithophane for backlighting.',
      kromacut: 'Recreate an image in layers of different colored filaments.',
      meshcast: 'Generate a photo lithophane in the browser.',
      lithochroma: 'Make a full-color lithophane with four filaments.',
      '3d-layerart': 'Stack color plates in a frame for a paper-cut effect.',
    },
  },
  {
    slug: 'cad-parts', title: 'Find CAD components', color: '#fff1cb',
    tools: {
      '3dfindit': 'Search supplier catalogs by part number for exact hardware dimensions.',
      grabcad: 'Download community models of mechanical parts and assemblies.',
      meshstep: 'Inspect the faces of a downloaded STEP part before converting it to STL.',
    },
  },
  {
    slug: 'tool-storage', title: 'Organize my tools', color: '#ffded8',
    tools: {
      bento3d: 'Size a custom toolbox or subdivide a drawer with printable partitions.',
      tooltrace: 'Trace outlines from a photo to create foam cutouts or printed inserts.',
      'perplexing-labs-gridfinity': 'Build a modular layout of bins, baseplates and boxes.',
      'gridfinity-label-generator': 'Make matching labels for small hardware and fasteners.',
      pocketry: 'Lay out fitted pockets and finger cutouts for a set of tools.',
      'modulith-planner': 'Plan a drawer unit and get its parts list and assembly steps.',
      '3d-box-builder': 'Size a box with a hinge, sliding lid or drawers.',
    },
  },
  {
    slug: 'stl-prep', title: 'Prepare an STL', color: '#ffdee5',
    tools: {
      meshstep: 'Convert STEP to STL and check for open edges in the mesh.',
      'formware-online-stl-repair': 'Close holes and correct inverted faces before slicing.',
      blender: 'Edit mesh geometry by hand before exporting the STL.',
      'model-spiralizer': 'Coil a long flexible strip so it fits on a smaller bed.',
      'prusa-slicer': 'Repair a model and inspect the result layer by layer.',
      'bare-box': 'Extract one part or a whole build from a 3MF as STL.',
    },
  },
  {
    slug: 'print-defects', title: 'Fix a failed print', color: '#eee1ff',
    tools: {
      'simplify3d-print-quality': 'Match a defect on your print to reference photos and likely causes.',
      '3d-sourced-troubleshooting': 'Look up bed adhesion, surface quality and extrusion problems.',
      'retraction-optimizer': 'Run a retraction test to narrow down stringing or gaps.',
      'teaching-tech-calibration': 'Check the printer settings behind a recurring defect.',
      orcaslicer: 'Compare temperatures and flow rates with built-in calibration prints.',
      'temperature-tower-generator': 'Check whether a different temperature reduces stringing.',
      'bare-box': 'Narrow down the cause of stringing with a two-tower test.',
    },
  },
  {
    slug: 'slicing', title: 'Slice a model', color: '#d1f3eb',
    tools: {
      cura: 'Start with printer presets and adjust infill, support and wall settings.',
      'prusa-slicer': 'Slice filament or resin models and inspect the layers.',
      orcaslicer: 'Tune seams and wall spacing for a precise fit.',
      'bambu-studio': 'Arrange parts across plates and send a job to a Bambu printer.',
    },
  },
  {
    slug: 'monitoring', title: 'Monitor a print', color: '#d5e6ff',
    tools: {
      octoprint: 'Watch a webcam feed, track temperatures and manage jobs in the browser.',
      octoeverywhere: 'Check on a compatible printer from outside your home network.',
    },
  },
  {
    slug: 'test-parts', title: 'Check a part’s fit', color: '#ffe5c4',
    tools: {
      scanruler: 'Compare a scan of the printed part to the CAD model and measure deviations.',
      meshstep: 'Compare an STL surface to the original STEP geometry.',
      filasim: 'Estimate how orientation and infill affect deflection under load.',
      solidworks: 'Check how the part mates with neighboring components in an assembly.',
      makersim: 'Compare how wall count, infill and orientation change the flex.',
      'bare-box': 'Test five hole sizes for a peg on one printed strip.',
    },
  },
  {
    slug: 'gcode', title: 'Explore G-code', color: '#ffd9cf',
    tools: {
      fullcontrol: 'Write custom toolpaths in Python, including non-planar paths.',
      'first-layer-renderer': 'Turn the first layer of a G-code file into an SVG or PNG.',
      'prusa-slicer': 'Inspect the movements and extrusion paths in a G-code preview.',
      octoprint: 'Organize and send G-code files to a connected printer.',
    },
  },
  {
    slug: 'toys', title: 'Print toys & minis', color: '#efdeff',
    tools: {
      machineblocks: 'Design custom interlocking bricks, plates and slopes.',
      myminifactory: 'Browse tabletop miniatures and scenery from independent creators.',
      youmagine: 'Find parts for RC vehicles, scale models and boats.',
      cgtrader: 'Look for printable miniatures and architectural models.',
      makerworld: 'Find miniatures with prepared print profiles.',
    },
  },
  {
    slug: 'vase-mode', title: 'Print in vase mode', color: '#ffebd4',
    tools: {
      muggen: 'Shape a fluted mug for spiral vase printing in clay.',
      'perplexing-labs-gridfinity': 'Generate lightweight bins designed for vase mode.',
      'prusa-slicer': 'Set up a spiral vase print and inspect the continuous outer wall.',
      bumpmesh: 'Add relief to the surface of an existing vase model before slicing.',
    },
  },
];

export const goalPath = slug => `/goals/${slug}/`;
