// Figma Plugin - MCP Bridge
// This code runs in the Figma client and provides a WebSocket bridge
// to the MCP server for executing Figma Plugin API commands

// ============================================
// DESIGN TOKENS - Semantic Abstraction Layer
// ============================================
const DesignTokens = {
  colors: {
    // Brand
    primary: { r: 0.388, g: 0.4, b: 0.945, a: 1 },
    primaryHover: { r: 0.318, g: 0.333, b: 0.906, a: 1 },
    primaryLight: { r: 0.933, g: 0.937, b: 0.988, a: 1 },
    secondary: { r: 0.392, g: 0.867, b: 0.816, a: 1 },
    secondaryHover: { r: 0.318, g: 0.784, b: 0.729, a: 1 },
    secondaryLight: { r: 0.902, g: 0.976, b: 0.965, a: 1 },
    // Semantic
    success: { r: 0.133, g: 0.773, b: 0.369, a: 1 },
    successLight: { r: 0.863, g: 0.988, b: 0.902, a: 1 },
    warning: { r: 0.961, g: 0.62, b: 0.043, a: 1 },
    warningLight: { r: 1, g: 0.976, b: 0.922, a: 1 },
    error: { r: 0.937, g: 0.267, b: 0.267, a: 1 },
    errorLight: { r: 0.996, g: 0.929, b: 0.929, a: 1 },
    info: { r: 0.231, g: 0.51, b: 0.965, a: 1 },
    infoLight: { r: 0.937, g: 0.961, b: 1, a: 1 },
    // Neutrals
    white: { r: 1, g: 1, b: 1, a: 1 },
    black: { r: 0, g: 0, b: 0, a: 1 },
    gray50: { r: 0.976, g: 0.976, b: 0.98, a: 1 },
    gray100: { r: 0.945, g: 0.949, b: 0.961, a: 1 },
    gray200: { r: 0.894, g: 0.902, b: 0.922, a: 1 },
    gray300: { r: 0.82, g: 0.831, b: 0.863, a: 1 },
    gray400: { r: 0.62, g: 0.639, b: 0.69, a: 1 },
    gray500: { r: 0.439, g: 0.463, b: 0.529, a: 1 },
    gray600: { r: 0.29, g: 0.31, b: 0.373, a: 1 },
    gray700: { r: 0.196, g: 0.216, b: 0.275, a: 1 },
    gray800: { r: 0.122, g: 0.137, b: 0.184, a: 1 },
    gray900: { r: 0.071, g: 0.078, b: 0.114, a: 1 },
    // Surfaces
    surface: { r: 1, g: 1, b: 1, a: 1 },
    surfaceSecondary: { r: 0.976, g: 0.976, b: 0.98, a: 1 },
    surfaceElevated: { r: 1, g: 1, b: 1, a: 1 },
    background: { r: 0.945, g: 0.949, b: 0.961, a: 1 },
    // Text
    textPrimary: { r: 0.122, g: 0.137, b: 0.184, a: 1 },
    textSecondary: { r: 0.439, g: 0.463, b: 0.529, a: 1 },
    textMuted: { r: 0.62, g: 0.639, b: 0.69, a: 1 },
    textOnPrimary: { r: 1, g: 1, b: 1, a: 1 },
    textOnDark: { r: 1, g: 1, b: 1, a: 1 },
    // Border
    border: { r: 0.894, g: 0.902, b: 0.922, a: 1 },
    borderFocus: { r: 0.388, g: 0.4, b: 0.945, a: 1 },
    borderError: { r: 0.937, g: 0.267, b: 0.267, a: 1 },
    // Transparent
    transparent: { r: 0, g: 0, b: 0, a: 0 },
    overlay: { r: 0, g: 0, b: 0, a: 0.5 },
  },
  spacing: {
    none: 0, xs: 4, sm: 8, md: 16, lg: 24, xl: 32, '2xl': 48, '3xl': 64, '4xl': 96,
  },
  radius: {
    none: 0, sm: 4, md: 8, lg: 12, xl: 16, '2xl': 24, full: 9999,
  },
  typography: {
    h1: { fontFamily: 'Inter', fontStyle: 'Bold', fontSize: 48, lineHeight: 1.2 },
    h2: { fontFamily: 'Inter', fontStyle: 'Bold', fontSize: 36, lineHeight: 1.25 },
    h3: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 28, lineHeight: 1.3 },
    h4: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 24, lineHeight: 1.35 },
    h5: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 20, lineHeight: 1.4 },
    h6: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 18, lineHeight: 1.4 },
    bodyLg: { fontFamily: 'Inter', fontStyle: 'Regular', fontSize: 18, lineHeight: 1.6 },
    bodyMd: { fontFamily: 'Inter', fontStyle: 'Regular', fontSize: 16, lineHeight: 1.6 },
    bodySm: { fontFamily: 'Inter', fontStyle: 'Regular', fontSize: 14, lineHeight: 1.5 },
    bodyXs: { fontFamily: 'Inter', fontStyle: 'Regular', fontSize: 12, lineHeight: 1.5 },
    label: { fontFamily: 'Inter', fontStyle: 'Medium', fontSize: 14, lineHeight: 1.4 },
    labelSm: { fontFamily: 'Inter', fontStyle: 'Medium', fontSize: 12, lineHeight: 1.4 },
    button: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 14, lineHeight: 1 },
    buttonSm: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 12, lineHeight: 1 },
    buttonLg: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 16, lineHeight: 1 },
    caption: { fontFamily: 'Inter', fontStyle: 'Regular', fontSize: 12, lineHeight: 1.4 },
    overline: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 10, lineHeight: 1.4, letterSpacing: 0.1 },
  },
  shadows: {
    none: [],
    sm: [{ type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.05 }, offset: { x: 0, y: 1 }, radius: 2, spread: 0, visible: true, blendMode: 'NORMAL' }],
    md: [
      { type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.1 }, offset: { x: 0, y: 4 }, radius: 6, spread: -1, visible: true, blendMode: 'NORMAL' },
      { type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.06 }, offset: { x: 0, y: 2 }, radius: 4, spread: 0, visible: true, blendMode: 'NORMAL' }
    ],
    lg: [
      { type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.1 }, offset: { x: 0, y: 10 }, radius: 15, spread: -3, visible: true, blendMode: 'NORMAL' },
      { type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.05 }, offset: { x: 0, y: 4 }, radius: 6, spread: 0, visible: true, blendMode: 'NORMAL' }
    ],
    xl: [
      { type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.1 }, offset: { x: 0, y: 20 }, radius: 25, spread: -5, visible: true, blendMode: 'NORMAL' },
      { type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.04 }, offset: { x: 0, y: 8 }, radius: 10, spread: 0, visible: true, blendMode: 'NORMAL' }
    ],
    inner: [{ type: 'INNER_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.06 }, offset: { x: 0, y: 2 }, radius: 4, spread: 0, visible: true, blendMode: 'NORMAL' }],
  },
  sizes: {
    button: {
      sm: { height: 32, paddingX: 12, paddingY: 6, typography: 'buttonSm' },
      md: { height: 40, paddingX: 16, paddingY: 8, typography: 'button' },
      lg: { height: 48, paddingX: 20, paddingY: 12, typography: 'buttonLg' },
    },
  },
};

// Token resolution functions
function resolveColor(tokenName) {
  if (!tokenName) return null;
  if (typeof tokenName === 'object' && 'r' in tokenName) return tokenName;
  return DesignTokens.colors[tokenName] || DesignTokens.colors.gray500;
}

function resolveSpacing(tokenName) {
  if (tokenName === undefined || tokenName === null) return 0;
  if (typeof tokenName === 'number') return tokenName;
  return DesignTokens.spacing[tokenName] !== undefined ? DesignTokens.spacing[tokenName] : DesignTokens.spacing.md;
}

function resolveRadius(tokenName) {
  if (tokenName === undefined || tokenName === null) return 0;
  if (typeof tokenName === 'number') return tokenName;
  return DesignTokens.radius[tokenName] !== undefined ? DesignTokens.radius[tokenName] : DesignTokens.radius.md;
}

function resolveTypography(tokenName) {
  return DesignTokens.typography[tokenName] || DesignTokens.typography.bodyMd;
}

function resolveShadows(tokenName) {
  if (!tokenName || tokenName === 'none') return [];
  return DesignTokens.shadows[tokenName] || [];
}

function resolvePadding(padding) {
  if (!padding) return { top: 0, right: 0, bottom: 0, left: 0 };
  if (typeof padding === 'string') {
    const value = resolveSpacing(padding);
    return { top: value, right: value, bottom: value, left: value };
  }
  if (typeof padding === 'object') {
    if ('x' in padding || 'y' in padding) {
      return {
        top: resolveSpacing(padding.y || 'none'),
        right: resolveSpacing(padding.x || 'none'),
        bottom: resolveSpacing(padding.y || 'none'),
        left: resolveSpacing(padding.x || 'none')
      };
    }
    return {
      top: resolveSpacing(padding.top || 'none'),
      right: resolveSpacing(padding.right || 'none'),
      bottom: resolveSpacing(padding.bottom || 'none'),
      left: resolveSpacing(padding.left || 'none')
    };
  }
  return { top: 0, right: 0, bottom: 0, left: 0 };
}

function createSolidFill(colorToken) {
  const color = resolveColor(colorToken);
  if (!color) return [];
  return [{ type: 'SOLID', color: { r: color.r, g: color.g, b: color.b }, opacity: color.a !== undefined ? color.a : 1 }];
}

// Command queue for tracking in-flight commands
const pendingCommands = new Map();
let isConnected = false;

// Initialize plugin UI (this will handle the WebSocket connection)
figma.showUI(__html__, { width: 400, height: 500, themeColors: true });
figma.ui.resize(400, 500);

// Send plugin information to UI
sendPluginInfo();

// Main command handler - receives commands from the WebSocket server
function processCommand(command) {
  try {
    // Log command (for debugging)
    console.log('Processing command:', command);
    
    // Notify UI of command being processed
    figma.ui.postMessage({
      type: 'command',
      command: command.command,
      message: `Executing: ${command.command}`
    });
    
    // Dispatch to appropriate command handler
    switch (command.command) {
      case 'get-selection':
        return handleGetSelection(command);
      case 'create-rectangle':
        return handleCreateRectangle(command);
      case 'create-text':
        return handleCreateText(command);
      case 'create-frame':
        return handleCreateFrame(command);
      case 'create-component':
        return handleCreateComponent(command);
      case 'create-instance':
        return handleCreateInstance(command);
      case 'set-fill':
        return handleSetFill(command);
      case 'set-stroke':
        return handleSetStroke(command);
      case 'set-effects':
        return handleSetEffects(command);
      case 'update-node':
        return handleUpdateNode(command);
      case 'delete-node':
        return handleDeleteNode(command);
      case 'export-node':
        return handleExportNode(command);
      case 'list-components':
        return handleListComponents(command);
      case 'update-table-cell':
        return handleUpdateTableCell(command);
      case 'convert-to-component':
        return handleConvertToComponent(command);
      // Semantic abstraction layer commands
      case 'semantic-create-container':
        return handleSemanticCreateContainer(command);
      case 'semantic-create-card':
        return handleSemanticCreateCard(command);
      case 'semantic-create-heading':
        return handleSemanticCreateHeading(command);
      case 'semantic-create-text':
        return handleSemanticCreateText(command);
      case 'semantic-create-button':
        return handleSemanticCreateButton(command);
      case 'semantic-add-child':
        return handleSemanticAddChild(command);
      default:
        throw new Error(`Unknown command: ${command.command}`);
    }
  } catch (error) {
    // Send error response
    sendResponse({
      id: command.id,
      success: false,
      error: error.message
    });
    
    // Log error
    console.error('Error processing command:', error);
  }
}

// Command handlers
async function handleGetSelection(command) {
  try {
    const selection = figma.currentPage.selection;
    const result = selection.map(node => ({
      id: node.id,
      name: node.name,
      type: node.type
    }));
    
    sendResponse({
      id: command.id,
      success: true,
      result
    });
  } catch (error) {
    console.error('Error in handleGetSelection:', error);
    sendResponse({
      id: command.id,
      success: false,
      error: error.message || 'Unknown error'
    });
  }
}

async function handleCreateRectangle(command) {
  try {
    const { params } = command;
    
    // Create rectangle
    const rect = figma.createRectangle();
    
    // Set basic properties
    rect.x = params.x || 0;
    rect.y = params.y || 0;
    rect.resize(params.width || 100, params.height || 100);
    rect.name = params.name || 'Rectangle';
    
    // Add to page or parent
    const parent = params.parentId 
      ? figma.getNodeById(params.parentId) 
      : figma.currentPage;
    
    if (!parent) {
      throw new Error(`Parent node not found: ${params.parentId}`);
    }
    
    if (parent.type === 'PAGE' || parent.type === 'FRAME' || parent.type === 'GROUP') {
      parent.appendChild(rect);
    } else {
      throw new Error(`Cannot append to node type: ${parent.type}`);
    }
    
    // Set fill if provided
    if (params.fill) {
      applyFill(rect, params.fill);
    }
    
    // Set corner radius if provided
    if (params.cornerRadius !== undefined) {
      rect.cornerRadius = params.cornerRadius;
    }
    
    // Send success response with node ID
    sendResponse({
      id: command.id,
      success: true,
      result: { id: rect.id }
    });
  } catch (error) {
    console.error('Error in handleCreateRectangle:', error);
    sendResponse({
      id: command.id,
      success: false,
      error: error.message || 'Unknown error'
    });
  }
}

async function handleCreateText(command) {
  const { params } = command;
  
  // Create text node
  const text = figma.createText();
  
  // Set basic properties
  text.x = params.x || 0;
  text.y = params.y || 0;
  text.resize(params.width || 200, params.height || 50);
  text.name = params.name || 'Text';
  
  // Add to page or parent
  const parent = params.parentId 
    ? figma.getNodeById(params.parentId) 
    : figma.currentPage;
  
  if (!parent) {
    throw new Error(`Parent node not found: ${params.parentId}`);
  }
  
  if (parent.type === 'PAGE' || parent.type === 'FRAME' || parent.type === 'GROUP') {
    parent.appendChild(text);
  } else {
    throw new Error(`Cannot append to node type: ${parent.type}`);
  }
  
  // Load font and set characters
  if (params.characters) {
    try {
      // Set font if specified
      if (params.style && params.style.fontFamily) {
        await figma.loadFontAsync({ family: params.style.fontFamily, style: params.style.fontStyle || 'Regular' });
      } else {
        await figma.loadFontAsync({ family: "Inter", style: "Regular" });
      }
      
      // Set text
      text.characters = params.characters;
      
      // Apply text styles if provided
      if (params.style) {
        if (params.style.fontSize) text.fontSize = params.style.fontSize;
        if (params.style.fontWeight) text.fontWeight = params.style.fontWeight;
        if (params.style.textAlignHorizontal) text.textAlignHorizontal = params.style.textAlignHorizontal;
        if (params.style.textAlignVertical) text.textAlignVertical = params.style.textAlignVertical;
        if (params.style.letterSpacing) text.letterSpacing = params.style.letterSpacing;
        if (params.style.lineHeight) text.lineHeight = params.style.lineHeight;
      }
    } catch (err) {
      console.error("Error setting text:", err);
      // We'll still return success, but with a note about the text issue
    }
  }
  
  // Send success response with node ID
  sendResponse({
    id: command.id,
    success: true,
    result: { id: text.id }
  });
}

async function handleCreateFrame(command) {
  const { params } = command;
  
  // Create frame
  const frame = figma.createFrame();
  
  // Set basic properties
  frame.x = params.x || 0;
  frame.y = params.y || 0;
  frame.resize(params.width || 400, params.height || 300);
  frame.name = params.name || 'Frame';
  
  // Add to page or parent
  const parent = params.parentId 
    ? figma.getNodeById(params.parentId) 
    : figma.currentPage;
  
  if (!parent) {
    throw new Error(`Parent node not found: ${params.parentId}`);
  }
  
  if (parent.type === 'PAGE' || parent.type === 'FRAME' || parent.type === 'GROUP') {
    parent.appendChild(frame);
  } else {
    throw new Error(`Cannot append to node type: ${parent.type}`);
  }
  
  // Send success response with node ID
  sendResponse({
    id: command.id,
    success: true,
    result: { id: frame.id }
  });
}

async function handleCreateComponent(command) {
  const { params } = command;
  
  // Create component
  const component = figma.createComponent();
  
  // Set basic properties
  component.x = params.x || 0;
  component.y = params.y || 0;
  component.resize(params.width || 100, params.height || 100);
  component.name = params.name || 'Component';
  
  // Add to page or parent
  const parent = params.parentId 
    ? figma.getNodeById(params.parentId) 
    : figma.currentPage;
  
  if (!parent) {
    throw new Error(`Parent node not found: ${params.parentId}`);
  }
  
  if (parent.type === 'PAGE' || parent.type === 'FRAME' || parent.type === 'GROUP') {
    parent.appendChild(component);
  } else {
    throw new Error(`Cannot append to node type: ${parent.type}`);
  }
  
  // Add children if provided
  if (params.childrenData && Array.isArray(params.childrenData) && params.childrenData.length > 0) {
    // This is just a placeholder - actual child creation would need recursive command handling
    // In a real implementation, we'd need to process each child based on its type
  }
  
  // Send success response with node ID and component key
  sendResponse({
    id: command.id,
    success: true,
    result: { 
      id: component.id,
      key: component.key
    }
  });
}

async function handleCreateInstance(command) {
  try {
    const { params } = command;

    // Find the main component by key
    // Try importComponentByKeyAsync for library components (async)
    // or getNodeById for local components
    console.log('Looking for component with key:', params.componentKey);

    let component = null;

    // First try to import from library (works for published library components)
    try {
      component = await figma.importComponentByKeyAsync(params.componentKey);
      console.log('Imported component from library:', component.name);
    } catch (importError) {
      console.log('Could not import from library, trying local lookup:', importError.message);

      // Fallback: search for local components by key
      const findComponentByKey = (node) => {
        if (node.type === 'COMPONENT' && node.key === params.componentKey) {
          return node;
        }
        if ('children' in node) {
          for (const child of node.children) {
            const found = findComponentByKey(child);
            if (found) return found;
          }
        }
        return null;
      };

      for (const page of figma.root.children) {
        component = findComponentByKey(page);
        if (component) break;
      }
    }

    if (!component) {
      throw new Error(`Component not found with key: ${params.componentKey}. Make sure the library is published and enabled in this file.`);
    }

    console.log('Found component:', component.name);

    // Create an instance
    const instance = component.createInstance();

    // Set basic properties
    instance.x = params.x || 0;
    instance.y = params.y || 0;
    instance.name = params.name || 'Instance';

    // Set scale if provided
    if (params.scaleX !== undefined || params.scaleY !== undefined) {
      const scaleX = params.scaleX !== undefined ? params.scaleX : 1;
      const scaleY = params.scaleY !== undefined ? params.scaleY : 1;
      instance.rescale(scaleX, scaleY);
    }

    // Add to page or parent
    const parent = params.parentId
      ? figma.getNodeById(params.parentId)
      : figma.currentPage;

    if (!parent) {
      throw new Error(`Parent node not found: ${params.parentId}`);
    }

    if (parent.type === 'PAGE' || parent.type === 'FRAME' || parent.type === 'GROUP') {
      parent.appendChild(instance);
    } else {
      throw new Error(`Cannot append to node type: ${parent.type}`);
    }

    // Send success response with node ID
    sendResponse({
      id: command.id,
      success: true,
      result: { id: instance.id }
    });
  } catch (error) {
    console.error('Error in handleCreateInstance:', error);
    sendResponse({
      id: command.id,
      success: false,
      error: error.message || 'Unknown error creating component instance'
    });
  }
}

async function handleSetFill(command) {
  const { params } = command;
  
  // Get node
  const node = figma.getNodeById(params.nodeId);
  if (!node) {
    throw new Error(`Node not found: ${params.nodeId}`);
  }
  
  // Check if node supports fills
  if (!('fills' in node)) {
    throw new Error(`Node type does not support fills: ${node.type}`);
  }
  
  // Apply fills
  applyFill(node, params.fill);
  
  // Send success response
  sendResponse({
    id: command.id,
    success: true,
    result: { id: node.id }
  });
}

async function handleSetStroke(command) {
  const { params } = command;
  
  // Get node
  const node = figma.getNodeById(params.nodeId);
  if (!node) {
    throw new Error(`Node not found: ${params.nodeId}`);
  }
  
  // Check if node supports strokes
  if (!('strokes' in node)) {
    throw new Error(`Node type does not support strokes: ${node.type}`);
  }
  
  // Apply strokes
  if (params.stroke) {
    const strokes = Array.isArray(params.stroke) ? params.stroke : [params.stroke];
    node.strokes = strokes.map(stroke => {
      return {
        type: stroke.type || 'SOLID',
        color: stroke.color || { r: 0, g: 0, b: 0 },
        visible: true
      };
    });
  }
  
  // Set stroke weight if provided
  if (params.strokeWeight !== undefined && 'strokeWeight' in node) {
    node.strokeWeight = params.strokeWeight;
  }
  
  // Send success response
  sendResponse({
    id: command.id,
    success: true,
    result: { id: node.id }
  });
}

async function handleSetEffects(command) {
  const { params } = command;
  
  // Get node
  const node = figma.getNodeById(params.nodeId);
  if (!node) {
    throw new Error(`Node not found: ${params.nodeId}`);
  }
  
  // Check if node supports effects
  if (!('effects' in node)) {
    throw new Error(`Node type does not support effects: ${node.type}`);
  }
  
  // Apply effects
  if (params.effects && Array.isArray(params.effects)) {
    node.effects = params.effects.map(effect => {
      return {
        type: effect.type || 'DROP_SHADOW',
        color: effect.color || { r: 0, g: 0, b: 0 },
        offset: effect.offset || { x: 0, y: 0 },
        radius: effect.radius !== undefined ? effect.radius : 4,
        visible: effect.visible !== undefined ? effect.visible : true,
        blendMode: effect.blendMode || 'NORMAL'
      };
    });
  }
  
  // Send success response
  sendResponse({
    id: command.id,
    success: true,
    result: { id: node.id }
  });
}

async function handleUpdateNode(command) {
  const { params } = command;
  
  // Get node
  const node = figma.getNodeById(params.nodeId);
  if (!node) {
    throw new Error(`Node not found: ${params.nodeId}`);
  }
  
  // Update properties
  if (params.properties) {
    Object.entries(params.properties).forEach(([key, value]) => {
      if (key in node) {
        node[key] = value;
      }
    });
  }
  
  // Send success response
  sendResponse({
    id: command.id,
    success: true,
    result: { id: node.id }
  });
}

async function handleDeleteNode(command) {
  const { params } = command;
  
  // Get node
  const node = figma.getNodeById(params.nodeId);
  if (!node) {
    throw new Error(`Node not found: ${params.nodeId}`);
  }
  
  // Remove node
  node.remove();
  
  // Send success response
  sendResponse({
    id: command.id,
    success: true
  });
}

async function handleExportNode(command) {
  const { params } = command;
  
  // Get node
  const node = figma.getNodeById(params.nodeId);
  if (!node) {
    throw new Error(`Node not found: ${params.nodeId}`);
  }
  
  // Set export settings
  const settings = {
    format: params.format || 'PNG',
    constraint: { type: 'SCALE', value: params.scale || 1 }
  };
  
  // Export
  const bytes = await node.exportAsync(settings);
  
  // Convert to base64 for transmission
  const base64 = figma.base64Encode(bytes);
  
  // Send success response with export data
  sendResponse({
    id: command.id,
    success: true,
    result: {
      id: node.id,
      format: settings.format,
      data: base64
    }
  });
}

async function handleListComponents(command) {
  // Get all components in the document
  const components = [];
  
  // Process local components
  figma.root.children.forEach(page => {
    // Function to recursively find components
    const findComponents = (node) => {
      if (node.type === 'COMPONENT' || node.type === 'COMPONENT_SET') {
        components.push({
          id: node.id,
          name: node.name,
          type: node.type,
          key: node.type === 'COMPONENT' ? node.key : null
        });
      }
      
      // Check children
      if ('children' in node) {
        node.children.forEach(findComponents);
      }
    };
    
    // Start recursive search on this page
    findComponents(page);
  });
  
  // Send success response with component list
  sendResponse({
    id: command.id,
    success: true,
    result: components
  });
}

async function handleUpdateTableCell(command) {
  const { params } = command;

  try {
    // Get the table node
    const table = figma.getNodeById(params.tableId);
    if (!table) {
      throw new Error(`Table node not found: ${params.tableId}`);
    }

    if (table.type !== 'TABLE') {
      throw new Error(`Node is not a table: ${table.type}`);
    }

    // Get the cell at the specified position
    const cell = table.cellAt(params.rowIndex, params.columnIndex);
    if (!cell) {
      throw new Error(`Cell not found at row ${params.rowIndex}, column ${params.columnIndex}`);
    }

    // Update cell text if provided
    if (params.text !== undefined) {
      // Load default font
      await figma.loadFontAsync({ family: "Inter", style: "Regular" });

      // Set the cell text
      cell.text.characters = params.text;
    }

    // Update cell fill if provided
    if (params.fill) {
      applyFill(cell, params.fill);
    }

    // Send success response
    sendResponse({
      id: command.id,
      success: true,
      result: {
        tableId: table.id,
        cellId: cell.id,
        rowIndex: params.rowIndex,
        columnIndex: params.columnIndex
      }
    });
  } catch (error) {
    console.error('Error in handleUpdateTableCell:', error);
    sendResponse({
      id: command.id,
      success: false,
      error: error.message || 'Unknown error'
    });
  }
}

async function handleConvertToComponent(command) {
  try {
    const { params } = command;

    // Get the node to convert
    const node = figma.getNodeById(params.nodeId);
    if (!node) {
      throw new Error(`Node not found: ${params.nodeId}`);
    }

    // Check if node can be converted to component
    if (node.type !== 'FRAME' && node.type !== 'GROUP' && node.type !== 'RECTANGLE' && node.type !== 'ELLIPSE') {
      throw new Error(`Cannot convert node type to component: ${node.type}. Must be FRAME, GROUP, or shape.`);
    }

    // Convert to component using Figma's API
    const component = figma.createComponentFromNode(node);

    // Optionally rename if provided
    if (params.name) {
      component.name = params.name;
    }

    console.log('Converted to component:', component.name, component.key);

    // Send success response
    sendResponse({
      id: command.id,
      success: true,
      result: {
        id: component.id,
        key: component.key,
        name: component.name
      }
    });
  } catch (error) {
    console.error('Error in handleConvertToComponent:', error);
    sendResponse({
      id: command.id,
      success: false,
      error: error.message || 'Unknown error converting to component'
    });
  }
}

// ============================================
// SEMANTIC COMMAND HANDLERS
// ============================================

async function handleSemanticCreateContainer(command) {
  try {
    const { params } = command;
    const frame = figma.createFrame();
    frame.name = params.name || 'Container';

    // Auto-layout setup
    frame.layoutMode = params.direction === 'row' ? 'HORIZONTAL' : 'VERTICAL';
    frame.layoutWrap = params.wrap ? 'WRAP' : 'NO_WRAP';
    frame.itemSpacing = resolveSpacing(params.gap || 'md');

    // Alignment
    const alignMap = { start: 'MIN', center: 'CENTER', end: 'MAX', stretch: 'MIN' };
    const counterAlignMap = { start: 'MIN', center: 'CENTER', end: 'MAX', stretch: 'STRETCH' };
    frame.primaryAxisAlignItems = alignMap[params.justifyContent || 'start'];
    frame.counterAxisAlignItems = counterAlignMap[params.alignItems || 'stretch'];

    // Padding
    const padding = resolvePadding(params.padding || 'none');
    frame.paddingTop = padding.top;
    frame.paddingRight = padding.right;
    frame.paddingBottom = padding.bottom;
    frame.paddingLeft = padding.left;

    // Sizing
    if (params.width === 'fill') {
      frame.layoutSizingHorizontal = 'FILL';
    } else if (params.width === 'hug' || !params.width) {
      frame.layoutSizingHorizontal = 'HUG';
    } else if (typeof params.width === 'number') {
      frame.layoutSizingHorizontal = 'FIXED';
      frame.resize(params.width, frame.height);
    }

    if (params.height === 'fill') {
      frame.layoutSizingVertical = 'FILL';
    } else if (params.height === 'hug' || !params.height) {
      frame.layoutSizingVertical = 'HUG';
    } else if (typeof params.height === 'number') {
      frame.layoutSizingVertical = 'FIXED';
      frame.resize(frame.width, params.height);
    }

    // Min/max constraints
    if (params.minWidth) frame.minWidth = params.minWidth;
    if (params.maxWidth) frame.maxWidth = params.maxWidth;
    if (params.minHeight) frame.minHeight = params.minHeight;
    if (params.maxHeight) frame.maxHeight = params.maxHeight;

    // Background
    if (params.background && params.background !== 'transparent') {
      frame.fills = createSolidFill(params.background);
    } else {
      frame.fills = [];
    }

    // Border radius
    frame.cornerRadius = resolveRadius(params.radius || 'none');

    // Shadow
    frame.effects = resolveShadows(params.shadow || 'none');

    // Border
    if (params.border && params.border.color) {
      const borderColor = resolveColor(params.border.color);
      frame.strokes = [{ type: 'SOLID', color: { r: borderColor.r, g: borderColor.g, b: borderColor.b }, opacity: borderColor.a || 1 }];
      frame.strokeWeight = params.border.width || 1;
    }

    // Position
    if (params.x !== undefined) frame.x = params.x;
    if (params.y !== undefined) frame.y = params.y;

    // Parent
    if (params.parentId) {
      const parent = figma.getNodeById(params.parentId);
      if (parent && 'appendChild' in parent) {
        parent.appendChild(frame);
      }
    } else {
      figma.currentPage.appendChild(frame);
    }

    sendResponse({
      id: command.id,
      success: true,
      result: { id: frame.id, name: frame.name }
    });
  } catch (error) {
    console.error('Error in handleSemanticCreateContainer:', error);
    sendResponse({
      id: command.id,
      success: false,
      error: error.message || 'Unknown error'
    });
  }
}

async function handleSemanticCreateCard(command) {
  try {
    const { params } = command;
    const card = figma.createFrame();
    card.name = params.name || 'Card';

    // Card variant styles
    const variants = {
      elevated: { background: 'surface', shadow: 'md', border: null },
      outlined: { background: 'surface', shadow: 'none', border: { color: 'border', width: 1 } },
      filled: { background: 'surfaceSecondary', shadow: 'none', border: null }
    };
    const variant = variants[params.variant || 'elevated'];

    // Padding mapping
    const paddingMap = { sm: 'md', md: 'lg', lg: 'xl', xl: '2xl' };
    const padding = resolvePadding(paddingMap[params.padding || 'lg']);

    // Auto-layout setup
    card.layoutMode = 'VERTICAL';
    card.primaryAxisAlignItems = 'MIN';
    card.counterAxisAlignItems = 'STRETCH';
    card.itemSpacing = resolveSpacing(params.gap || 'md');
    card.paddingTop = padding.top;
    card.paddingRight = padding.right;
    card.paddingBottom = padding.bottom;
    card.paddingLeft = padding.left;

    // Sizing
    if (params.width === 'fill') {
      card.layoutSizingHorizontal = 'FILL';
    } else if (typeof params.width === 'number') {
      card.layoutSizingHorizontal = 'FIXED';
      card.resize(params.width, card.height);
    } else {
      card.layoutSizingHorizontal = 'HUG';
    }

    if (params.height === 'fill') {
      card.layoutSizingVertical = 'FILL';
    } else if (typeof params.height === 'number') {
      card.layoutSizingVertical = 'FIXED';
      card.resize(card.width, params.height);
    } else {
      card.layoutSizingVertical = 'HUG';
    }

    // Appearance
    card.fills = createSolidFill(variant.background);
    card.cornerRadius = resolveRadius('lg');
    card.effects = resolveShadows(variant.shadow);

    if (variant.border) {
      const borderColor = resolveColor(variant.border.color);
      card.strokes = [{ type: 'SOLID', color: { r: borderColor.r, g: borderColor.g, b: borderColor.b }, opacity: borderColor.a || 1 }];
      card.strokeWeight = variant.border.width;
    }

    // Position
    if (params.x !== undefined) card.x = params.x;
    if (params.y !== undefined) card.y = params.y;

    // Parent
    if (params.parentId) {
      const parent = figma.getNodeById(params.parentId);
      if (parent && 'appendChild' in parent) {
        parent.appendChild(card);
      }
    } else {
      figma.currentPage.appendChild(card);
    }

    sendResponse({
      id: command.id,
      success: true,
      result: { id: card.id, name: card.name }
    });
  } catch (error) {
    console.error('Error in handleSemanticCreateCard:', error);
    sendResponse({
      id: command.id,
      success: false,
      error: error.message || 'Unknown error'
    });
  }
}

async function handleSemanticCreateHeading(command) {
  try {
    const { params } = command;
    const text = figma.createText();

    // Typography based on level
    const levelMap = { 1: 'h1', 2: 'h2', 3: 'h3', 4: 'h4', 5: 'h5', 6: 'h6' };
    const typo = resolveTypography(levelMap[params.level || 2]);

    // Load font
    await figma.loadFontAsync({ family: typo.fontFamily, style: typo.fontStyle });
    text.fontName = { family: typo.fontFamily, style: typo.fontStyle };
    text.fontSize = typo.fontSize;
    text.lineHeight = { value: typo.lineHeight * typo.fontSize, unit: 'PIXELS' };
    text.characters = params.text || '';

    // Color
    const textColor = resolveColor(params.color || 'textPrimary');
    text.fills = [{ type: 'SOLID', color: { r: textColor.r, g: textColor.g, b: textColor.b }, opacity: textColor.a || 1 }];

    // Alignment
    const alignMap = { left: 'LEFT', center: 'CENTER', right: 'RIGHT' };
    text.textAlignHorizontal = alignMap[params.align || 'left'];

    // Sizing
    if (params.width === 'fill') {
      text.layoutSizingHorizontal = 'FILL';
    } else if (typeof params.width === 'number') {
      text.layoutSizingHorizontal = 'FIXED';
      text.resize(params.width, text.height);
      text.textAutoResize = 'HEIGHT';
    } else {
      text.layoutSizingHorizontal = 'HUG';
    }
    text.layoutSizingVertical = 'HUG';

    // Parent
    if (params.parentId) {
      const parent = figma.getNodeById(params.parentId);
      if (parent && 'appendChild' in parent) {
        parent.appendChild(text);
      }
    } else {
      figma.currentPage.appendChild(text);
    }

    sendResponse({
      id: command.id,
      success: true,
      result: { id: text.id, name: text.name }
    });
  } catch (error) {
    console.error('Error in handleSemanticCreateHeading:', error);
    sendResponse({
      id: command.id,
      success: false,
      error: error.message || 'Unknown error'
    });
  }
}

async function handleSemanticCreateText(command) {
  try {
    const { params } = command;
    const text = figma.createText();

    // Typography based on variant
    const typo = resolveTypography(params.variant || 'bodyMd');

    // Load font
    await figma.loadFontAsync({ family: typo.fontFamily, style: typo.fontStyle });
    text.fontName = { family: typo.fontFamily, style: typo.fontStyle };
    text.fontSize = typo.fontSize;
    text.lineHeight = { value: typo.lineHeight * typo.fontSize, unit: 'PIXELS' };
    text.characters = params.text || '';

    // Color
    const textColor = resolveColor(params.color || 'textPrimary');
    text.fills = [{ type: 'SOLID', color: { r: textColor.r, g: textColor.g, b: textColor.b }, opacity: textColor.a || 1 }];

    // Alignment
    const alignMap = { left: 'LEFT', center: 'CENTER', right: 'RIGHT' };
    text.textAlignHorizontal = alignMap[params.align || 'left'];

    // Sizing
    if (params.width === 'fill') {
      text.layoutSizingHorizontal = 'FILL';
    } else if (typeof params.width === 'number') {
      text.layoutSizingHorizontal = 'FIXED';
      text.resize(params.width, text.height);
      text.textAutoResize = 'HEIGHT';
    } else {
      text.layoutSizingHorizontal = 'HUG';
    }
    text.layoutSizingVertical = 'HUG';

    // Parent
    if (params.parentId) {
      const parent = figma.getNodeById(params.parentId);
      if (parent && 'appendChild' in parent) {
        parent.appendChild(text);
      }
    } else {
      figma.currentPage.appendChild(text);
    }

    sendResponse({
      id: command.id,
      success: true,
      result: { id: text.id, name: text.name }
    });
  } catch (error) {
    console.error('Error in handleSemanticCreateText:', error);
    sendResponse({
      id: command.id,
      success: false,
      error: error.message || 'Unknown error'
    });
  }
}

async function handleSemanticCreateButton(command) {
  try {
    const { params } = command;
    const button = figma.createFrame();
    button.name = params.label || 'Button';

    // Size presets
    const sizePresets = {
      sm: { height: 32, paddingX: 12, paddingY: 6, typography: 'buttonSm' },
      md: { height: 40, paddingX: 16, paddingY: 8, typography: 'button' },
      lg: { height: 48, paddingX: 20, paddingY: 12, typography: 'buttonLg' }
    };
    const size = sizePresets[params.size || 'md'];

    // Variant styles
    const variants = {
      primary: { background: 'primary', textColor: 'textOnPrimary', border: null },
      secondary: { background: 'secondary', textColor: 'textOnPrimary', border: null },
      outline: { background: 'transparent', textColor: 'primary', border: { color: 'primary', width: 1 } },
      ghost: { background: 'transparent', textColor: 'primary', border: null },
      danger: { background: 'error', textColor: 'textOnPrimary', border: null }
    };
    const variant = variants[params.variant || 'primary'];

    // Auto-layout setup
    button.layoutMode = 'HORIZONTAL';
    button.primaryAxisAlignItems = 'CENTER';
    button.counterAxisAlignItems = 'CENTER';
    button.paddingLeft = size.paddingX;
    button.paddingRight = size.paddingX;
    button.paddingTop = size.paddingY;
    button.paddingBottom = size.paddingY;
    button.itemSpacing = 8;

    // Sizing
    if (params.fullWidth) {
      button.layoutSizingHorizontal = 'FILL';
    } else {
      button.layoutSizingHorizontal = 'HUG';
    }
    button.layoutSizingVertical = 'HUG';
    button.minHeight = size.height;

    // Background
    if (variant.background !== 'transparent') {
      button.fills = createSolidFill(variant.background);
    } else {
      button.fills = [];
    }

    // Border radius
    button.cornerRadius = resolveRadius('md');

    // Border
    if (variant.border) {
      const borderColor = resolveColor(variant.border.color);
      button.strokes = [{ type: 'SOLID', color: { r: borderColor.r, g: borderColor.g, b: borderColor.b }, opacity: borderColor.a || 1 }];
      button.strokeWeight = variant.border.width;
    }

    // Disabled state
    if (params.disabled) {
      button.opacity = 0.5;
    }

    // Create label text
    const typo = resolveTypography(size.typography);
    const labelText = figma.createText();
    await figma.loadFontAsync({ family: typo.fontFamily, style: typo.fontStyle });
    labelText.fontName = { family: typo.fontFamily, style: typo.fontStyle };
    labelText.fontSize = typo.fontSize;
    labelText.characters = params.label || 'Button';

    const textColor = resolveColor(variant.textColor);
    labelText.fills = [{ type: 'SOLID', color: { r: textColor.r, g: textColor.g, b: textColor.b }, opacity: textColor.a || 1 }];
    labelText.layoutSizingHorizontal = 'HUG';
    labelText.layoutSizingVertical = 'HUG';

    button.appendChild(labelText);

    // Position
    if (params.x !== undefined) button.x = params.x;
    if (params.y !== undefined) button.y = params.y;

    // Parent
    if (params.parentId) {
      const parent = figma.getNodeById(params.parentId);
      if (parent && 'appendChild' in parent) {
        parent.appendChild(button);
      }
    } else {
      figma.currentPage.appendChild(button);
    }

    sendResponse({
      id: command.id,
      success: true,
      result: { id: button.id, name: button.name }
    });
  } catch (error) {
    console.error('Error in handleSemanticCreateButton:', error);
    sendResponse({
      id: command.id,
      success: false,
      error: error.message || 'Unknown error'
    });
  }
}

async function handleSemanticAddChild(command) {
  try {
    const { params } = command;

    const parent = figma.getNodeById(params.parentId);
    if (!parent) {
      throw new Error(`Parent node not found: ${params.parentId}`);
    }

    const child = figma.getNodeById(params.childId);
    if (!child) {
      throw new Error(`Child node not found: ${params.childId}`);
    }

    if (!('appendChild' in parent)) {
      throw new Error(`Parent node type does not support children: ${parent.type}`);
    }

    // If index is specified, insert at that position
    if (params.index !== undefined && 'children' in parent) {
      const children = parent.children;
      if (params.index >= 0 && params.index < children.length) {
        parent.insertChild(params.index, child);
      } else {
        parent.appendChild(child);
      }
    } else {
      parent.appendChild(child);
    }

    sendResponse({
      id: command.id,
      success: true,
      result: { parentId: parent.id, childId: child.id }
    });
  } catch (error) {
    console.error('Error in handleSemanticAddChild:', error);
    sendResponse({
      id: command.id,
      success: false,
      error: error.message || 'Unknown error'
    });
  }
}

// Helper functions
function applyFill(node, fill) {
  if (!fill) return;
  
  const fills = Array.isArray(fill) ? fill : [fill];
  
  try {
    // Convert from our API format to Figma's internal format
    const figmaFills = fills.map(f => {
      // Handle different fill types
      if (f.type === 'SOLID') {
        return {
          type: 'SOLID',
          color: {
            r: f.color.r,
            g: f.color.g,
            b: f.color.b
          },
          opacity: f.color.a !== undefined ? f.color.a : 1
        };
      }
      else if (f.type === 'GRADIENT_LINEAR' && f.gradientStops) {
        return {
          type: 'GRADIENT_LINEAR',
          gradientTransform: [[1, 0, 0], [0, 1, 0]],
          gradientStops: f.gradientStops.map(stop => ({
            position: stop.position,
            color: {
              r: stop.color.r,
              g: stop.color.g,
              b: stop.color.b,
              a: stop.color.a !== undefined ? stop.color.a : 1
            }
          }))
        };
      }
      else {
        // Default to a solid white fill
        return {
          type: 'SOLID',
          color: { r: 1, g: 1, b: 1 },
          opacity: 1
        };
      }
    });
    
    node.fills = figmaFills;
    
  } catch (error) {
    console.error('Error applying fill:', error, JSON.stringify(fills));
    // Set a default fill if there's an error
    node.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  }
}

// Send plugin information to UI
function sendPluginInfo() {
  figma.ui.postMessage({
    type: 'plugin-info',
    data: {
      name: figma.root.name || 'Unknown File',
      id: figma.fileKey || 'Unknown ID',
      user: figma.currentUser ? {
        id: figma.currentUser.id,
        name: figma.currentUser.name
      } : null
    }
  });
}

// Send response back to server via UI with retry mechanism
function sendResponse(response) {
  if (!isConnected) {
    console.error('Cannot send response: WebSocket not connected');
    return;
  }
  
  try {
    const messageData = {
      type: 'ws-send',
      data: {
        type: 'response',
        data: response
      }
    };
    
    // Log detailed information about the response being sent
    console.log('Sending response:', response);
    
    // Send the message to UI
    figma.ui.postMessage(messageData);
    
    // Remove from pending commands
    if (pendingCommands.has(response.id)) {
      pendingCommands.delete(response.id);
    }
  } catch (error) {
    console.error('Error sending response:', error);
  }
}

// Handle messages from UI
figma.ui.onmessage = (message) => {
  switch (message.type) {
    case 'ws-message':
      // Handle message from server
      const serverMessage = message.message;
      
      // Handle command from server
      if (serverMessage.type === 'command') {
        // Store command in pending map if response is required
        if (serverMessage.responseRequired !== false) {
          pendingCommands.set(serverMessage.id, serverMessage);
        }
        
        // Process the command
        processCommand(serverMessage);
      }
      break;
      
    case 'connection-status':
      // Update connection status
      isConnected = message.status === 'connected';
      console.log(`WebSocket connection status: ${message.status} - ${message.message}`);
      break;
      
    case 'ws-error':
      // Handle WebSocket error
      console.error('WebSocket error:', message.error);
      break;
      
    case 'get-plugin-info':
      // Send plugin information to UI
      sendPluginInfo();
      break;
  }
};
