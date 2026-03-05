// Design Tokens for Semantic Abstraction Layer
// These tokens provide a consistent design system that Claude can use
// without needing to know raw Figma values

const DesignTokens = {
  // ============================================
  // COLOR TOKENS
  // ============================================
  colors: {
    // Brand
    primary: { r: 0.388, g: 0.4, b: 0.945, a: 1 },        // #6366F1 (Indigo)
    primaryHover: { r: 0.318, g: 0.333, b: 0.906, a: 1 }, // #5153E7
    primaryLight: { r: 0.933, g: 0.937, b: 0.988, a: 1 }, // #EEEFFC

    secondary: { r: 0.392, g: 0.867, b: 0.816, a: 1 },    // #64DDD0 (Teal)
    secondaryHover: { r: 0.318, g: 0.784, b: 0.729, a: 1 },
    secondaryLight: { r: 0.902, g: 0.976, b: 0.965, a: 1 },

    // Semantic
    success: { r: 0.133, g: 0.773, b: 0.369, a: 1 },      // #22C55E
    successLight: { r: 0.863, g: 0.988, b: 0.902, a: 1 },
    warning: { r: 0.961, g: 0.62, b: 0.043, a: 1 },       // #F59E0B
    warningLight: { r: 1, g: 0.976, b: 0.922, a: 1 },
    error: { r: 0.937, g: 0.267, b: 0.267, a: 1 },        // #EF4444
    errorLight: { r: 0.996, g: 0.929, b: 0.929, a: 1 },
    info: { r: 0.231, g: 0.51, b: 0.965, a: 1 },          // #3B82F6
    infoLight: { r: 0.937, g: 0.961, b: 1, a: 1 },

    // Neutrals
    white: { r: 1, g: 1, b: 1, a: 1 },
    black: { r: 0, g: 0, b: 0, a: 1 },

    gray50: { r: 0.976, g: 0.976, b: 0.98, a: 1 },        // #F9F9FB
    gray100: { r: 0.945, g: 0.949, b: 0.961, a: 1 },      // #F1F2F5
    gray200: { r: 0.894, g: 0.902, b: 0.922, a: 1 },      // #E4E6EB
    gray300: { r: 0.82, g: 0.831, b: 0.863, a: 1 },       // #D1D4DC
    gray400: { r: 0.62, g: 0.639, b: 0.69, a: 1 },        // #9EA3B0
    gray500: { r: 0.439, g: 0.463, b: 0.529, a: 1 },      // #707687
    gray600: { r: 0.29, g: 0.31, b: 0.373, a: 1 },        // #4A4F5F
    gray700: { r: 0.196, g: 0.216, b: 0.275, a: 1 },      // #323746
    gray800: { r: 0.122, g: 0.137, b: 0.184, a: 1 },      // #1F232F
    gray900: { r: 0.071, g: 0.078, b: 0.114, a: 1 },      // #12141D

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

  // ============================================
  // SPACING SCALE
  // ============================================
  spacing: {
    none: 0,
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    '2xl': 48,
    '3xl': 64,
    '4xl': 96,
  },

  // ============================================
  // BORDER RADIUS
  // ============================================
  radius: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    '2xl': 24,
    full: 9999,
  },

  // ============================================
  // TYPOGRAPHY
  // ============================================
  typography: {
    // Headings
    h1: { fontFamily: 'Inter', fontStyle: 'Bold', fontSize: 48, lineHeight: 1.2 },
    h2: { fontFamily: 'Inter', fontStyle: 'Bold', fontSize: 36, lineHeight: 1.25 },
    h3: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 28, lineHeight: 1.3 },
    h4: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 24, lineHeight: 1.35 },
    h5: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 20, lineHeight: 1.4 },
    h6: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 18, lineHeight: 1.4 },

    // Body
    bodyLg: { fontFamily: 'Inter', fontStyle: 'Regular', fontSize: 18, lineHeight: 1.6 },
    bodyMd: { fontFamily: 'Inter', fontStyle: 'Regular', fontSize: 16, lineHeight: 1.6 },
    bodySm: { fontFamily: 'Inter', fontStyle: 'Regular', fontSize: 14, lineHeight: 1.5 },
    bodyXs: { fontFamily: 'Inter', fontStyle: 'Regular', fontSize: 12, lineHeight: 1.5 },

    // UI
    label: { fontFamily: 'Inter', fontStyle: 'Medium', fontSize: 14, lineHeight: 1.4 },
    labelSm: { fontFamily: 'Inter', fontStyle: 'Medium', fontSize: 12, lineHeight: 1.4 },
    button: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 14, lineHeight: 1 },
    buttonSm: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 12, lineHeight: 1 },
    buttonLg: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 16, lineHeight: 1 },
    caption: { fontFamily: 'Inter', fontStyle: 'Regular', fontSize: 12, lineHeight: 1.4 },
    overline: { fontFamily: 'Inter', fontStyle: 'SemiBold', fontSize: 10, lineHeight: 1.4, letterSpacing: 0.1 },
  },

  // ============================================
  // SHADOWS (ELEVATION)
  // ============================================
  shadows: {
    none: [],

    sm: [{
      type: 'DROP_SHADOW',
      color: { r: 0, g: 0, b: 0, a: 0.05 },
      offset: { x: 0, y: 1 },
      radius: 2,
      spread: 0,
      visible: true,
      blendMode: 'NORMAL'
    }],

    md: [{
      type: 'DROP_SHADOW',
      color: { r: 0, g: 0, b: 0, a: 0.1 },
      offset: { x: 0, y: 4 },
      radius: 6,
      spread: -1,
      visible: true,
      blendMode: 'NORMAL'
    }, {
      type: 'DROP_SHADOW',
      color: { r: 0, g: 0, b: 0, a: 0.06 },
      offset: { x: 0, y: 2 },
      radius: 4,
      spread: 0,
      visible: true,
      blendMode: 'NORMAL'
    }],

    lg: [{
      type: 'DROP_SHADOW',
      color: { r: 0, g: 0, b: 0, a: 0.1 },
      offset: { x: 0, y: 10 },
      radius: 15,
      spread: -3,
      visible: true,
      blendMode: 'NORMAL'
    }, {
      type: 'DROP_SHADOW',
      color: { r: 0, g: 0, b: 0, a: 0.05 },
      offset: { x: 0, y: 4 },
      radius: 6,
      spread: 0,
      visible: true,
      blendMode: 'NORMAL'
    }],

    xl: [{
      type: 'DROP_SHADOW',
      color: { r: 0, g: 0, b: 0, a: 0.1 },
      offset: { x: 0, y: 20 },
      radius: 25,
      spread: -5,
      visible: true,
      blendMode: 'NORMAL'
    }, {
      type: 'DROP_SHADOW',
      color: { r: 0, g: 0, b: 0, a: 0.04 },
      offset: { x: 0, y: 8 },
      radius: 10,
      spread: 0,
      visible: true,
      blendMode: 'NORMAL'
    }],

    inner: [{
      type: 'INNER_SHADOW',
      color: { r: 0, g: 0, b: 0, a: 0.06 },
      offset: { x: 0, y: 2 },
      radius: 4,
      spread: 0,
      visible: true,
      blendMode: 'NORMAL'
    }],
  },

  // ============================================
  // SIZE PRESETS
  // ============================================
  sizes: {
    button: {
      sm: { height: 32, paddingX: 12, paddingY: 6, typography: 'buttonSm' },
      md: { height: 40, paddingX: 16, paddingY: 8, typography: 'button' },
      lg: { height: 48, paddingX: 20, paddingY: 12, typography: 'buttonLg' },
    },
    input: {
      sm: { height: 32, paddingX: 12 },
      md: { height: 40, paddingX: 14 },
      lg: { height: 48, paddingX: 16 },
    },
    icon: {
      xs: 12,
      sm: 16,
      md: 20,
      lg: 24,
      xl: 32,
    },
    avatar: {
      sm: 32,
      md: 40,
      lg: 56,
      xl: 80,
    },
  },
};

// ============================================
// TOKEN RESOLUTION FUNCTIONS
// ============================================

function resolveColor(tokenName) {
  if (!tokenName) return null;

  // If it's already a color object, return it
  if (typeof tokenName === 'object' && 'r' in tokenName) {
    return tokenName;
  }

  const color = DesignTokens.colors[tokenName];
  if (!color) {
    console.warn(`Unknown color token: ${tokenName}, defaulting to gray500`);
    return DesignTokens.colors.gray500;
  }
  return color;
}

function resolveSpacing(tokenName) {
  if (tokenName === undefined || tokenName === null) return 0;
  if (typeof tokenName === 'number') return tokenName;

  const spacing = DesignTokens.spacing[tokenName];
  if (spacing === undefined) {
    console.warn(`Unknown spacing token: ${tokenName}, defaulting to md`);
    return DesignTokens.spacing.md;
  }
  return spacing;
}

function resolveRadius(tokenName) {
  if (tokenName === undefined || tokenName === null) return 0;
  if (typeof tokenName === 'number') return tokenName;

  const radius = DesignTokens.radius[tokenName];
  if (radius === undefined) {
    console.warn(`Unknown radius token: ${tokenName}, defaulting to md`);
    return DesignTokens.radius.md;
  }
  return radius;
}

function resolveTypography(tokenName) {
  const typo = DesignTokens.typography[tokenName];
  if (!typo) {
    console.warn(`Unknown typography token: ${tokenName}, defaulting to bodyMd`);
    return DesignTokens.typography.bodyMd;
  }
  return typo;
}

function resolveShadows(tokenName) {
  if (!tokenName || tokenName === 'none') return [];

  const shadow = DesignTokens.shadows[tokenName];
  if (!shadow) {
    console.warn(`Unknown shadow token: ${tokenName}, defaulting to none`);
    return [];
  }
  return shadow;
}

function resolvePadding(padding) {
  if (!padding) return { top: 0, right: 0, bottom: 0, left: 0 };

  // Single token name - apply to all sides
  if (typeof padding === 'string') {
    const value = resolveSpacing(padding);
    return { top: value, right: value, bottom: value, left: value };
  }

  // Object with individual sides
  if (typeof padding === 'object') {
    // Support shorthand: { x, y } or { vertical, horizontal }
    if ('x' in padding || 'y' in padding) {
      return {
        top: resolveSpacing(padding.y || 'none'),
        right: resolveSpacing(padding.x || 'none'),
        bottom: resolveSpacing(padding.y || 'none'),
        left: resolveSpacing(padding.x || 'none')
      };
    }
    if ('vertical' in padding || 'horizontal' in padding) {
      return {
        top: resolveSpacing(padding.vertical || 'none'),
        right: resolveSpacing(padding.horizontal || 'none'),
        bottom: resolveSpacing(padding.vertical || 'none'),
        left: resolveSpacing(padding.horizontal || 'none')
      };
    }
    // Full object: { top, right, bottom, left }
    return {
      top: resolveSpacing(padding.top || 'none'),
      right: resolveSpacing(padding.right || 'none'),
      bottom: resolveSpacing(padding.bottom || 'none'),
      left: resolveSpacing(padding.left || 'none')
    };
  }

  return { top: 0, right: 0, bottom: 0, left: 0 };
}

// Create solid fill from color token
function createSolidFill(colorToken) {
  const color = resolveColor(colorToken);
  if (!color) return [];

  return [{
    type: 'SOLID',
    color: { r: color.r, g: color.g, b: color.b },
    opacity: color.a !== undefined ? color.a : 1
  }];
}

// Create stroke from color token
function createStroke(colorToken, width = 1) {
  const color = resolveColor(colorToken);
  if (!color) return { strokes: [], strokeWeight: 0 };

  return {
    strokes: [{
      type: 'SOLID',
      color: { r: color.r, g: color.g, b: color.b },
      opacity: color.a !== undefined ? color.a : 1
    }],
    strokeWeight: width
  };
}

// Export for use in main plugin code
// In Figma plugin environment, we'll attach these to the global scope
if (typeof window !== 'undefined') {
  window.DesignTokens = DesignTokens;
  window.resolveColor = resolveColor;
  window.resolveSpacing = resolveSpacing;
  window.resolveRadius = resolveRadius;
  window.resolveTypography = resolveTypography;
  window.resolveShadows = resolveShadows;
  window.resolvePadding = resolvePadding;
  window.createSolidFill = createSolidFill;
  window.createStroke = createStroke;
}
