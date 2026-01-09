# Semantic Abstraction Layer Design

## Overview

This document defines the semantic abstraction layer for the Figma MCP server. Instead of exposing raw Figma primitives (frames, rectangles, x/y positioning), we provide semantic tools that encode design system knowledge.

## Design Philosophy

1. **Play to Claude's strengths**: Semantic understanding, composition, intent
2. **Hide Figma complexity**: Auto-layout config, effect stacking, font loading
3. **Guarantee consistency**: Design tokens enforced, no raw values
4. **Maintainable**: Update tokens in one place, all designs update

---

## Part 1: Design Token System

### 1.1 Color Tokens

```typescript
const colors = {
  // Brand
  primary: { r: 0.388, g: 0.4, b: 0.945, a: 1 },      // #6366F1 (Indigo)
  primaryHover: { r: 0.318, g: 0.333, b: 0.906, a: 1 }, // #5153E7
  primaryLight: { r: 0.933, g: 0.937, b: 0.988, a: 1 }, // #EEEFFC

  secondary: { r: 0.392, g: 0.867, b: 0.816, a: 1 },   // #64DDD0 (Teal)
  secondaryHover: { r: 0.318, g: 0.784, b: 0.729, a: 1 },

  // Semantic
  success: { r: 0.133, g: 0.773, b: 0.369, a: 1 },    // #22C55E
  successLight: { r: 0.863, g: 0.988, b: 0.902, a: 1 },
  warning: { r: 0.961, g: 0.62, b: 0.043, a: 1 },     // #F59E0B
  warningLight: { r: 1, g: 0.976, b: 0.922, a: 1 },
  error: { r: 0.937, g: 0.267, b: 0.267, a: 1 },      // #EF4444
  errorLight: { r: 0.996, g: 0.929, b: 0.929, a: 1 },
  info: { r: 0.231, g: 0.51, b: 0.965, a: 1 },        // #3B82F6
  infoLight: { r: 0.937, g: 0.961, b: 1, a: 1 },

  // Neutrals
  white: { r: 1, g: 1, b: 1, a: 1 },
  black: { r: 0, g: 0, b: 0, a: 1 },

  gray50: { r: 0.976, g: 0.976, b: 0.98, a: 1 },      // #F9F9FB
  gray100: { r: 0.945, g: 0.949, b: 0.961, a: 1 },    // #F1F2F5
  gray200: { r: 0.894, g: 0.902, b: 0.922, a: 1 },    // #E4E6EB
  gray300: { r: 0.82, g: 0.831, b: 0.863, a: 1 },     // #D1D4DC
  gray400: { r: 0.62, g: 0.639, b: 0.69, a: 1 },      // #9EA3B0
  gray500: { r: 0.439, g: 0.463, b: 0.529, a: 1 },    // #707687
  gray600: { r: 0.29, g: 0.31, b: 0.373, a: 1 },      // #4A4F5F
  gray700: { r: 0.196, g: 0.216, b: 0.275, a: 1 },    // #323746
  gray800: { r: 0.122, g: 0.137, b: 0.184, a: 1 },    // #1F232F
  gray900: { r: 0.071, g: 0.078, b: 0.114, a: 1 },    // #12141D

  // Surfaces
  surface: { r: 1, g: 1, b: 1, a: 1 },                // White
  surfaceSecondary: { r: 0.976, g: 0.976, b: 0.98, a: 1 }, // Gray50
  surfaceElevated: { r: 1, g: 1, b: 1, a: 1 },
  background: { r: 0.945, g: 0.949, b: 0.961, a: 1 }, // Gray100

  // Text
  textPrimary: { r: 0.122, g: 0.137, b: 0.184, a: 1 },   // Gray800
  textSecondary: { r: 0.439, g: 0.463, b: 0.529, a: 1 }, // Gray500
  textMuted: { r: 0.62, g: 0.639, b: 0.69, a: 1 },       // Gray400
  textOnPrimary: { r: 1, g: 1, b: 1, a: 1 },
  textOnDark: { r: 1, g: 1, b: 1, a: 1 },

  // Border
  border: { r: 0.894, g: 0.902, b: 0.922, a: 1 },        // Gray200
  borderFocus: { r: 0.388, g: 0.4, b: 0.945, a: 1 },     // Primary
  borderError: { r: 0.937, g: 0.267, b: 0.267, a: 1 },   // Error

  // Transparent
  transparent: { r: 0, g: 0, b: 0, a: 0 },
  overlay: { r: 0, g: 0, b: 0, a: 0.5 },
}
```

### 1.2 Spacing Scale

```typescript
const spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
  '4xl': 96,
}
```

### 1.3 Border Radius

```typescript
const radius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
}
```

### 1.4 Typography

```typescript
const typography = {
  // Headings
  h1: { fontFamily: 'Inter', fontSize: 48, fontWeight: 700, lineHeight: 1.2 },
  h2: { fontFamily: 'Inter', fontSize: 36, fontWeight: 700, lineHeight: 1.25 },
  h3: { fontFamily: 'Inter', fontSize: 28, fontWeight: 600, lineHeight: 1.3 },
  h4: { fontFamily: 'Inter', fontSize: 24, fontWeight: 600, lineHeight: 1.35 },
  h5: { fontFamily: 'Inter', fontSize: 20, fontWeight: 600, lineHeight: 1.4 },
  h6: { fontFamily: 'Inter', fontSize: 18, fontWeight: 600, lineHeight: 1.4 },

  // Body
  bodyLg: { fontFamily: 'Inter', fontSize: 18, fontWeight: 400, lineHeight: 1.6 },
  bodyMd: { fontFamily: 'Inter', fontSize: 16, fontWeight: 400, lineHeight: 1.6 },
  bodySm: { fontFamily: 'Inter', fontSize: 14, fontWeight: 400, lineHeight: 1.5 },
  bodyXs: { fontFamily: 'Inter', fontSize: 12, fontWeight: 400, lineHeight: 1.5 },

  // UI
  label: { fontFamily: 'Inter', fontSize: 14, fontWeight: 500, lineHeight: 1.4 },
  labelSm: { fontFamily: 'Inter', fontSize: 12, fontWeight: 500, lineHeight: 1.4 },
  button: { fontFamily: 'Inter', fontSize: 14, fontWeight: 600, lineHeight: 1 },
  buttonSm: { fontFamily: 'Inter', fontSize: 12, fontWeight: 600, lineHeight: 1 },
  buttonLg: { fontFamily: 'Inter', fontSize: 16, fontWeight: 600, lineHeight: 1 },
  caption: { fontFamily: 'Inter', fontSize: 12, fontWeight: 400, lineHeight: 1.4 },
  overline: { fontFamily: 'Inter', fontSize: 10, fontWeight: 600, lineHeight: 1.4, letterSpacing: 0.1 },

  // Code
  code: { fontFamily: 'JetBrains Mono', fontSize: 14, fontWeight: 400, lineHeight: 1.6 },
  codeSm: { fontFamily: 'JetBrains Mono', fontSize: 12, fontWeight: 400, lineHeight: 1.5 },
}
```

### 1.5 Shadows (Elevation)

```typescript
const shadows = {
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

  // Inset shadow for inputs
  inner: [{
    type: 'INNER_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.06 },
    offset: { x: 0, y: 2 },
    radius: 4,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }],
}
```

### 1.6 Size Presets

```typescript
const sizes = {
  // Button heights
  buttonSm: { height: 32, paddingX: 12, paddingY: 6 },
  buttonMd: { height: 40, paddingX: 16, paddingY: 8 },
  buttonLg: { height: 48, paddingX: 20, paddingY: 12 },

  // Input heights
  inputSm: { height: 32, paddingX: 12 },
  inputMd: { height: 40, paddingX: 14 },
  inputLg: { height: 48, paddingX: 16 },

  // Icon sizes
  iconXs: 12,
  iconSm: 16,
  iconMd: 20,
  iconLg: 24,
  iconXl: 32,

  // Avatar sizes
  avatarSm: 32,
  avatarMd: 40,
  avatarLg: 56,
  avatarXl: 80,
}
```

---

## Part 2: Semantic MCP Tool Schemas

### 2.1 Layout Components

#### `create_container`
Creates a layout container with auto-layout.

```typescript
{
  name: 'create_container',
  description: 'Create a layout container (frame with auto-layout)',
  inputSchema: {
    type: 'object',
    properties: {
      name: { type: 'string', description: 'Container name' },
      parentId: { type: 'string', description: 'Parent node ID (optional, defaults to current page)' },

      // Layout
      direction: {
        type: 'string',
        enum: ['row', 'column'],
        default: 'column',
        description: 'Stack direction'
      },
      wrap: {
        type: 'boolean',
        default: false,
        description: 'Allow wrapping (for row direction)'
      },
      gap: {
        type: 'string',
        enum: ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'],
        default: 'md',
        description: 'Gap between children'
      },
      padding: {
        type: ['string', 'object'],
        description: 'Padding - token name or { top, right, bottom, left }',
        default: 'none'
      },

      // Alignment
      alignItems: {
        type: 'string',
        enum: ['start', 'center', 'end', 'stretch'],
        default: 'stretch',
        description: 'Cross-axis alignment'
      },
      justifyContent: {
        type: 'string',
        enum: ['start', 'center', 'end', 'space-between', 'space-around'],
        default: 'start',
        description: 'Main-axis alignment'
      },

      // Sizing
      width: {
        type: ['string', 'number'],
        description: '"fill" | "hug" | number (pixels)',
        default: 'hug'
      },
      height: {
        type: ['string', 'number'],
        description: '"fill" | "hug" | number (pixels)',
        default: 'hug'
      },
      minWidth: { type: 'number' },
      maxWidth: { type: 'number' },
      minHeight: { type: 'number' },
      maxHeight: { type: 'number' },

      // Position (only if parentId specified and parent is non-auto-layout)
      x: { type: 'number' },
      y: { type: 'number' },

      // Appearance
      background: {
        type: 'string',
        enum: Object.keys(colors),
        description: 'Background color token'
      },
      radius: {
        type: 'string',
        enum: ['none', 'sm', 'md', 'lg', 'xl', '2xl', 'full'],
        default: 'none'
      },
      shadow: {
        type: 'string',
        enum: ['none', 'sm', 'md', 'lg', 'xl'],
        default: 'none'
      },
      border: {
        type: 'object',
        properties: {
          color: { type: 'string', enum: Object.keys(colors) },
          width: { type: 'number', default: 1 }
        }
      }
    },
    required: ['name']
  }
}
```

#### `create_grid`
Creates a CSS Grid-like layout.

```typescript
{
  name: 'create_grid',
  description: 'Create a grid layout container',
  inputSchema: {
    type: 'object',
    properties: {
      name: { type: 'string' },
      parentId: { type: 'string' },
      columns: { type: 'number', default: 2 },
      gap: { type: 'string', enum: spacingTokens, default: 'md' },
      rowGap: { type: 'string', enum: spacingTokens },
      columnGap: { type: 'string', enum: spacingTokens },
      padding: { type: 'string', enum: spacingTokens, default: 'none' },
      width: { type: ['string', 'number'], default: 'fill' },
      background: { type: 'string', enum: colorTokens },
    },
    required: ['name']
  }
}
```

### 2.2 Content Components

#### `create_card`
Creates a card component with predefined styling.

```typescript
{
  name: 'create_card',
  description: 'Create a card with consistent styling',
  inputSchema: {
    type: 'object',
    properties: {
      name: { type: 'string' },
      parentId: { type: 'string' },

      // Card variants
      variant: {
        type: 'string',
        enum: ['elevated', 'outlined', 'filled'],
        default: 'elevated',
        description: 'Card style variant'
      },

      // Sizing
      padding: {
        type: 'string',
        enum: ['sm', 'md', 'lg', 'xl'],
        default: 'lg'
      },
      width: { type: ['string', 'number'], default: 'hug' },
      height: { type: ['string', 'number'], default: 'hug' },

      // Content layout
      gap: { type: 'string', enum: spacingTokens, default: 'md' },

      // Optional header/footer
      hasHeader: { type: 'boolean', default: false },
      hasFooter: { type: 'boolean', default: false },

      // Position
      x: { type: 'number' },
      y: { type: 'number' }
    },
    required: ['name']
  }
}
```

#### `create_heading`
Creates a text heading with typography presets.

```typescript
{
  name: 'create_heading',
  description: 'Create a heading text element',
  inputSchema: {
    type: 'object',
    properties: {
      text: { type: 'string', description: 'Heading text content' },
      level: {
        type: 'number',
        enum: [1, 2, 3, 4, 5, 6],
        default: 2,
        description: 'Heading level (h1-h6)'
      },
      parentId: { type: 'string' },
      color: {
        type: 'string',
        enum: ['textPrimary', 'textSecondary', 'primary', 'white'],
        default: 'textPrimary'
      },
      align: {
        type: 'string',
        enum: ['left', 'center', 'right'],
        default: 'left'
      },
      width: { type: ['string', 'number'], default: 'fill' },
      maxWidth: { type: 'number' }
    },
    required: ['text']
  }
}
```

#### `create_text`
Creates body text with typography presets.

```typescript
{
  name: 'create_text',
  description: 'Create body text element',
  inputSchema: {
    type: 'object',
    properties: {
      text: { type: 'string' },
      variant: {
        type: 'string',
        enum: ['bodyLg', 'bodyMd', 'bodySm', 'bodyXs', 'caption', 'label', 'overline'],
        default: 'bodyMd'
      },
      parentId: { type: 'string' },
      color: {
        type: 'string',
        enum: ['textPrimary', 'textSecondary', 'textMuted', 'primary', 'error', 'success', 'white'],
        default: 'textPrimary'
      },
      align: { type: 'string', enum: ['left', 'center', 'right'], default: 'left' },
      width: { type: ['string', 'number'], default: 'fill' },
      maxWidth: { type: 'number' }
    },
    required: ['text']
  }
}
```

### 2.3 Interactive Components

#### `create_button`
Creates a button with variants and states.

```typescript
{
  name: 'create_button',
  description: 'Create a button component',
  inputSchema: {
    type: 'object',
    properties: {
      label: { type: 'string', description: 'Button text' },
      parentId: { type: 'string' },

      variant: {
        type: 'string',
        enum: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
        default: 'primary'
      },
      size: {
        type: 'string',
        enum: ['sm', 'md', 'lg'],
        default: 'md'
      },

      // Optional icons (using Figma components if available)
      iconLeft: { type: 'string', description: 'Icon name (e.g., "arrow-left")' },
      iconRight: { type: 'string', description: 'Icon name (e.g., "arrow-right")' },
      iconOnly: { type: 'boolean', default: false },

      // State
      disabled: { type: 'boolean', default: false },
      loading: { type: 'boolean', default: false },

      // Sizing
      fullWidth: { type: 'boolean', default: false },

      // Position
      x: { type: 'number' },
      y: { type: 'number' }
    },
    required: ['label']
  }
}
```

#### `create_input`
Creates a form input field.

```typescript
{
  name: 'create_input',
  description: 'Create a form input field',
  inputSchema: {
    type: 'object',
    properties: {
      name: { type: 'string', description: 'Input name (for form)' },
      parentId: { type: 'string' },

      label: { type: 'string', description: 'Label text (optional)' },
      placeholder: { type: 'string', default: '' },
      helperText: { type: 'string', description: 'Helper text below input' },

      type: {
        type: 'string',
        enum: ['text', 'email', 'password', 'search', 'number', 'textarea'],
        default: 'text'
      },
      size: {
        type: 'string',
        enum: ['sm', 'md', 'lg'],
        default: 'md'
      },

      // State
      error: { type: 'string', description: 'Error message (shows error state)' },
      disabled: { type: 'boolean', default: false },
      required: { type: 'boolean', default: false },

      // Icons
      iconLeft: { type: 'string' },
      iconRight: { type: 'string' },

      // Sizing
      width: { type: ['string', 'number'], default: 'fill' },

      // Position
      x: { type: 'number' },
      y: { type: 'number' }
    },
    required: ['name']
  }
}
```

#### `create_checkbox` / `create_radio` / `create_toggle`
Creates form controls.

```typescript
{
  name: 'create_checkbox',
  description: 'Create a checkbox control',
  inputSchema: {
    type: 'object',
    properties: {
      label: { type: 'string' },
      parentId: { type: 'string' },
      checked: { type: 'boolean', default: false },
      disabled: { type: 'boolean', default: false },
      size: { type: 'string', enum: ['sm', 'md'], default: 'md' }
    },
    required: ['label']
  }
}
```

### 2.4 Data Display Components

#### `create_avatar`
Creates an avatar component.

```typescript
{
  name: 'create_avatar',
  description: 'Create an avatar component',
  inputSchema: {
    type: 'object',
    properties: {
      name: { type: 'string', description: 'For initials fallback' },
      parentId: { type: 'string' },
      size: { type: 'string', enum: ['sm', 'md', 'lg', 'xl'], default: 'md' },
      imageUrl: { type: 'string', description: 'Avatar image URL' },
      showInitials: { type: 'boolean', default: true },
      backgroundColor: { type: 'string', enum: colorTokens }
    },
    required: ['name']
  }
}
```

#### `create_badge`
Creates a badge/tag component.

```typescript
{
  name: 'create_badge',
  description: 'Create a badge/tag component',
  inputSchema: {
    type: 'object',
    properties: {
      text: { type: 'string' },
      parentId: { type: 'string' },
      variant: {
        type: 'string',
        enum: ['default', 'primary', 'success', 'warning', 'error', 'info'],
        default: 'default'
      },
      size: { type: 'string', enum: ['sm', 'md'], default: 'md' },
      rounded: { type: 'boolean', default: false }
    },
    required: ['text']
  }
}
```

#### `create_divider`
Creates a divider line.

```typescript
{
  name: 'create_divider',
  description: 'Create a divider/separator',
  inputSchema: {
    type: 'object',
    properties: {
      parentId: { type: 'string' },
      direction: { type: 'string', enum: ['horizontal', 'vertical'], default: 'horizontal' },
      color: { type: 'string', enum: colorTokens, default: 'border' },
      spacing: { type: 'string', enum: spacingTokens, default: 'md' }
    }
  }
}
```

### 2.5 Navigation Components

#### `create_navbar`
Creates a navigation bar.

```typescript
{
  name: 'create_navbar',
  description: 'Create a navigation bar',
  inputSchema: {
    type: 'object',
    properties: {
      name: { type: 'string', default: 'Navbar' },
      parentId: { type: 'string' },

      variant: {
        type: 'string',
        enum: ['light', 'dark', 'transparent'],
        default: 'light'
      },

      // Brand
      brandText: { type: 'string' },

      // Nav items structure
      items: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            label: { type: 'string' },
            active: { type: 'boolean', default: false }
          }
        }
      },

      // Actions (buttons on right)
      actions: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            label: { type: 'string' },
            variant: { type: 'string', enum: ['primary', 'secondary', 'outline', 'ghost'] }
          }
        }
      },

      sticky: { type: 'boolean', default: false },
      width: { type: ['string', 'number'], default: 'fill' }
    }
  }
}
```

#### `create_sidebar`
Creates a sidebar navigation.

```typescript
{
  name: 'create_sidebar',
  description: 'Create a sidebar navigation',
  inputSchema: {
    type: 'object',
    properties: {
      name: { type: 'string', default: 'Sidebar' },
      parentId: { type: 'string' },

      width: { type: 'number', default: 256 },
      variant: { type: 'string', enum: ['light', 'dark'], default: 'light' },

      // Navigation structure
      sections: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            items: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  label: { type: 'string' },
                  icon: { type: 'string' },
                  active: { type: 'boolean', default: false },
                  badge: { type: 'string' }
                }
              }
            }
          }
        }
      },

      // Footer content
      hasFooter: { type: 'boolean', default: false }
    }
  }
}
```

### 2.6 Feedback Components

#### `create_alert`
Creates an alert/notification component.

```typescript
{
  name: 'create_alert',
  description: 'Create an alert/notification',
  inputSchema: {
    type: 'object',
    properties: {
      message: { type: 'string' },
      parentId: { type: 'string' },

      variant: {
        type: 'string',
        enum: ['info', 'success', 'warning', 'error'],
        default: 'info'
      },
      title: { type: 'string' },
      dismissible: { type: 'boolean', default: false },

      width: { type: ['string', 'number'], default: 'fill' }
    },
    required: ['message']
  }
}
```

#### `create_toast`
Creates a toast notification.

```typescript
{
  name: 'create_toast',
  description: 'Create a toast notification',
  inputSchema: {
    type: 'object',
    properties: {
      message: { type: 'string' },
      parentId: { type: 'string' },
      variant: { type: 'string', enum: ['default', 'success', 'error'], default: 'default' },
      position: { type: 'string', enum: ['top-right', 'top-center', 'bottom-right', 'bottom-center'], default: 'top-right' },
      hasAction: { type: 'boolean', default: false },
      actionLabel: { type: 'string' }
    },
    required: ['message']
  }
}
```

### 2.7 Utility Tools

#### `add_child`
Adds an existing node as a child of a container.

```typescript
{
  name: 'add_child',
  description: 'Add a node as a child of a container',
  inputSchema: {
    type: 'object',
    properties: {
      parentId: { type: 'string' },
      childId: { type: 'string' },
      index: { type: 'number', description: 'Insert at specific position' }
    },
    required: ['parentId', 'childId']
  }
}
```

#### `set_styles`
Apply multiple style tokens to a node.

```typescript
{
  name: 'set_styles',
  description: 'Apply style tokens to a node',
  inputSchema: {
    type: 'object',
    properties: {
      nodeId: { type: 'string' },
      background: { type: 'string', enum: colorTokens },
      textColor: { type: 'string', enum: colorTokens },
      border: {
        type: 'object',
        properties: {
          color: { type: 'string', enum: colorTokens },
          width: { type: 'number' }
        }
      },
      radius: { type: 'string', enum: radiusTokens },
      shadow: { type: 'string', enum: shadowTokens },
      padding: { type: ['string', 'object'] },
      gap: { type: 'string', enum: spacingTokens }
    },
    required: ['nodeId']
  }
}
```

---

## Part 3: Plugin Translation Layer

### 3.1 Token Resolution

```javascript
// plugin/design-tokens.js

const tokens = {
  colors: { /* as defined above */ },
  spacing: { /* as defined above */ },
  radius: { /* as defined above */ },
  typography: { /* as defined above */ },
  shadows: { /* as defined above */ },
  sizes: { /* as defined above */ }
};

function resolveColor(tokenName) {
  const color = tokens.colors[tokenName];
  if (!color) {
    console.warn(`Unknown color token: ${tokenName}`);
    return tokens.colors.gray500;
  }
  return color;
}

function resolveSpacing(tokenName) {
  if (typeof tokenName === 'number') return tokenName;
  const spacing = tokens.spacing[tokenName];
  if (spacing === undefined) {
    console.warn(`Unknown spacing token: ${tokenName}`);
    return tokens.spacing.md;
  }
  return spacing;
}

function resolveRadius(tokenName) {
  if (typeof tokenName === 'number') return tokenName;
  const radius = tokens.radius[tokenName];
  if (radius === undefined) {
    console.warn(`Unknown radius token: ${tokenName}`);
    return tokens.radius.md;
  }
  return radius;
}

function resolveTypography(tokenName) {
  const typo = tokens.typography[tokenName];
  if (!typo) {
    console.warn(`Unknown typography token: ${tokenName}`);
    return tokens.typography.bodyMd;
  }
  return typo;
}

function resolveShadows(tokenName) {
  const shadow = tokens.shadows[tokenName];
  if (!shadow) {
    console.warn(`Unknown shadow token: ${tokenName}`);
    return tokens.shadows.none;
  }
  return shadow;
}

function resolvePadding(padding) {
  if (typeof padding === 'string') {
    const value = resolveSpacing(padding);
    return { top: value, right: value, bottom: value, left: value };
  }
  if (typeof padding === 'object') {
    return {
      top: resolveSpacing(padding.top || 'none'),
      right: resolveSpacing(padding.right || 'none'),
      bottom: resolveSpacing(padding.bottom || 'none'),
      left: resolveSpacing(padding.left || 'none')
    };
  }
  return { top: 0, right: 0, bottom: 0, left: 0 };
}
```

### 3.2 Component Builders

```javascript
// plugin/semantic-components.js

async function createContainer(args) {
  const frame = figma.createFrame();
  frame.name = args.name;

  // Auto-layout
  frame.layoutMode = args.direction === 'row' ? 'HORIZONTAL' : 'VERTICAL';
  frame.layoutWrap = args.wrap ? 'WRAP' : 'NO_WRAP';
  frame.itemSpacing = resolveSpacing(args.gap || 'md');

  // Alignment
  const alignMap = { start: 'MIN', center: 'CENTER', end: 'MAX', stretch: 'STRETCH' };
  frame.counterAxisAlignItems = alignMap[args.alignItems || 'stretch'];

  const justifyMap = {
    start: 'MIN',
    center: 'CENTER',
    end: 'MAX',
    'space-between': 'SPACE_BETWEEN',
    'space-around': 'SPACE_AROUND'
  };
  frame.primaryAxisAlignItems = justifyMap[args.justifyContent || 'start'];

  // Padding
  const padding = resolvePadding(args.padding || 'none');
  frame.paddingTop = padding.top;
  frame.paddingRight = padding.right;
  frame.paddingBottom = padding.bottom;
  frame.paddingLeft = padding.left;

  // Sizing
  if (args.width === 'fill') {
    frame.layoutSizingHorizontal = 'FILL';
  } else if (args.width === 'hug' || !args.width) {
    frame.layoutSizingHorizontal = 'HUG';
  } else {
    frame.layoutSizingHorizontal = 'FIXED';
    frame.resize(args.width, frame.height);
  }

  if (args.height === 'fill') {
    frame.layoutSizingVertical = 'FILL';
  } else if (args.height === 'hug' || !args.height) {
    frame.layoutSizingVertical = 'HUG';
  } else {
    frame.layoutSizingVertical = 'FIXED';
    frame.resize(frame.width, args.height);
  }

  // Min/max constraints
  if (args.minWidth) frame.minWidth = args.minWidth;
  if (args.maxWidth) frame.maxWidth = args.maxWidth;
  if (args.minHeight) frame.minHeight = args.minHeight;
  if (args.maxHeight) frame.maxHeight = args.maxHeight;

  // Appearance
  if (args.background) {
    frame.fills = [{ type: 'SOLID', color: resolveColor(args.background) }];
  } else {
    frame.fills = [];
  }

  frame.cornerRadius = resolveRadius(args.radius || 'none');
  frame.effects = resolveShadows(args.shadow || 'none');

  // Border
  if (args.border) {
    frame.strokes = [{ type: 'SOLID', color: resolveColor(args.border.color) }];
    frame.strokeWeight = args.border.width || 1;
  }

  // Position
  if (args.x !== undefined) frame.x = args.x;
  if (args.y !== undefined) frame.y = args.y;

  // Parent
  if (args.parentId) {
    const parent = figma.getNodeById(args.parentId);
    if (parent && 'appendChild' in parent) {
      parent.appendChild(frame);
    }
  } else {
    figma.currentPage.appendChild(frame);
  }

  return { id: frame.id, name: frame.name };
}

async function createButton(args) {
  const button = figma.createFrame();
  button.name = args.label;

  // Size presets
  const sizePresets = {
    sm: { height: 32, paddingX: 12, paddingY: 6, fontSize: 'buttonSm' },
    md: { height: 40, paddingX: 16, paddingY: 8, fontSize: 'button' },
    lg: { height: 48, paddingX: 20, paddingY: 12, fontSize: 'buttonLg' }
  };
  const size = sizePresets[args.size || 'md'];

  // Variant styles
  const variants = {
    primary: {
      background: 'primary',
      textColor: 'textOnPrimary',
      border: null
    },
    secondary: {
      background: 'secondary',
      textColor: 'textOnPrimary',
      border: null
    },
    outline: {
      background: 'transparent',
      textColor: 'primary',
      border: { color: 'primary', width: 1 }
    },
    ghost: {
      background: 'transparent',
      textColor: 'primary',
      border: null
    },
    danger: {
      background: 'error',
      textColor: 'textOnPrimary',
      border: null
    }
  };
  const variant = variants[args.variant || 'primary'];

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
  if (args.fullWidth) {
    button.layoutSizingHorizontal = 'FILL';
  } else {
    button.layoutSizingHorizontal = 'HUG';
  }
  button.layoutSizingVertical = 'HUG';
  button.minHeight = size.height;

  // Appearance
  if (variant.background !== 'transparent') {
    button.fills = [{ type: 'SOLID', color: resolveColor(variant.background) }];
  } else {
    button.fills = [];
  }

  button.cornerRadius = resolveRadius('md');

  if (variant.border) {
    button.strokes = [{ type: 'SOLID', color: resolveColor(variant.border.color) }];
    button.strokeWeight = variant.border.width;
  }

  // Disabled state
  if (args.disabled) {
    button.opacity = 0.5;
  }

  // Create label text
  const text = figma.createText();
  await figma.loadFontAsync({ family: 'Inter', style: 'SemiBold' });
  text.fontName = { family: 'Inter', style: 'SemiBold' };
  text.characters = args.label;
  const typo = resolveTypography(size.fontSize);
  text.fontSize = typo.fontSize;
  text.fills = [{ type: 'SOLID', color: resolveColor(variant.textColor) }];
  text.layoutSizingHorizontal = 'HUG';
  text.layoutSizingVertical = 'HUG';

  button.appendChild(text);

  // Position
  if (args.x !== undefined) button.x = args.x;
  if (args.y !== undefined) button.y = args.y;

  // Parent
  if (args.parentId) {
    const parent = figma.getNodeById(args.parentId);
    if (parent && 'appendChild' in parent) {
      parent.appendChild(button);
    }
  } else {
    figma.currentPage.appendChild(button);
  }

  return { id: button.id, name: button.name };
}

async function createCard(args) {
  const card = figma.createFrame();
  card.name = args.name || 'Card';

  // Card variants
  const variants = {
    elevated: {
      background: 'surface',
      shadow: 'md',
      border: null
    },
    outlined: {
      background: 'surface',
      shadow: 'none',
      border: { color: 'border', width: 1 }
    },
    filled: {
      background: 'surfaceSecondary',
      shadow: 'none',
      border: null
    }
  };
  const variant = variants[args.variant || 'elevated'];

  // Padding
  const paddingMap = { sm: 'md', md: 'lg', lg: 'xl', xl: '2xl' };
  const padding = resolvePadding(paddingMap[args.padding || 'lg']);

  // Auto-layout
  card.layoutMode = 'VERTICAL';
  card.primaryAxisAlignItems = 'MIN';
  card.counterAxisAlignItems = 'STRETCH';
  card.itemSpacing = resolveSpacing(args.gap || 'md');
  card.paddingTop = padding.top;
  card.paddingRight = padding.right;
  card.paddingBottom = padding.bottom;
  card.paddingLeft = padding.left;

  // Sizing
  if (args.width === 'fill') {
    card.layoutSizingHorizontal = 'FILL';
  } else if (typeof args.width === 'number') {
    card.layoutSizingHorizontal = 'FIXED';
    card.resize(args.width, card.height);
  } else {
    card.layoutSizingHorizontal = 'HUG';
  }

  if (args.height === 'fill') {
    card.layoutSizingVertical = 'FILL';
  } else if (typeof args.height === 'number') {
    card.layoutSizingVertical = 'FIXED';
    card.resize(card.width, args.height);
  } else {
    card.layoutSizingVertical = 'HUG';
  }

  // Appearance
  card.fills = [{ type: 'SOLID', color: resolveColor(variant.background) }];
  card.cornerRadius = resolveRadius('lg');
  card.effects = resolveShadows(variant.shadow);

  if (variant.border) {
    card.strokes = [{ type: 'SOLID', color: resolveColor(variant.border.color) }];
    card.strokeWeight = variant.border.width;
  }

  // Position
  if (args.x !== undefined) card.x = args.x;
  if (args.y !== undefined) card.y = args.y;

  // Parent
  if (args.parentId) {
    const parent = figma.getNodeById(args.parentId);
    if (parent && 'appendChild' in parent) {
      parent.appendChild(card);
    }
  } else {
    figma.currentPage.appendChild(card);
  }

  return { id: card.id, name: card.name };
}

async function createHeading(args) {
  const text = figma.createText();

  // Typography based on level
  const levelMap = {
    1: 'h1', 2: 'h2', 3: 'h3', 4: 'h4', 5: 'h5', 6: 'h6'
  };
  const typo = resolveTypography(levelMap[args.level || 2]);

  await figma.loadFontAsync({ family: typo.fontFamily, style: 'Bold' });
  text.fontName = { family: typo.fontFamily, style: typo.fontWeight >= 600 ? 'Bold' : 'SemiBold' };
  text.fontSize = typo.fontSize;
  text.lineHeight = { value: typo.lineHeight * typo.fontSize, unit: 'PIXELS' };
  text.characters = args.text;

  // Color
  text.fills = [{ type: 'SOLID', color: resolveColor(args.color || 'textPrimary') }];

  // Alignment
  const alignMap = { left: 'LEFT', center: 'CENTER', right: 'RIGHT' };
  text.textAlignHorizontal = alignMap[args.align || 'left'];

  // Sizing
  if (args.width === 'fill') {
    text.layoutSizingHorizontal = 'FILL';
  } else if (typeof args.width === 'number') {
    text.layoutSizingHorizontal = 'FIXED';
    text.resize(args.width, text.height);
    text.textAutoResize = 'HEIGHT';
  } else {
    text.layoutSizingHorizontal = 'HUG';
  }
  text.layoutSizingVertical = 'HUG';

  // Max width
  if (args.maxWidth) {
    text.maxWidth = args.maxWidth;
  }

  // Parent
  if (args.parentId) {
    const parent = figma.getNodeById(args.parentId);
    if (parent && 'appendChild' in parent) {
      parent.appendChild(text);
    }
  } else {
    figma.currentPage.appendChild(text);
  }

  return { id: text.id, name: text.name };
}

// ... more component builders
```

### 3.3 Command Router

```javascript
// plugin/code.js - Add semantic command handling

async function handleSemanticCommand(command) {
  const { type, args } = command;

  switch (type) {
    case 'CREATE_CONTAINER':
      return await createContainer(args);
    case 'CREATE_CARD':
      return await createCard(args);
    case 'CREATE_BUTTON':
      return await createButton(args);
    case 'CREATE_HEADING':
      return await createHeading(args);
    case 'CREATE_TEXT':
      return await createText(args);
    case 'CREATE_INPUT':
      return await createInput(args);
    case 'CREATE_BADGE':
      return await createBadge(args);
    case 'CREATE_ALERT':
      return await createAlert(args);
    case 'CREATE_DIVIDER':
      return await createDivider(args);
    case 'CREATE_NAVBAR':
      return await createNavbar(args);
    case 'CREATE_SIDEBAR':
      return await createSidebar(args);
    case 'ADD_CHILD':
      return await addChild(args);
    case 'SET_STYLES':
      return await setStyles(args);
    default:
      throw new Error(`Unknown semantic command: ${type}`);
  }
}
```

---

## Part 4: Implementation Phases

### Phase 1: Core Foundation
1. Create `plugin/design-tokens.js` with all token definitions
2. Add token resolution functions
3. Implement `createContainer` and `createCard`
4. Add basic MCP tool definitions

### Phase 2: Text & Content
1. Implement `createHeading` and `createText`
2. Add typography loading and caching
3. Implement `createBadge` and `createDivider`

### Phase 3: Interactive Components
1. Implement `createButton` with all variants
2. Implement `createInput` with states
3. Add checkbox, radio, toggle builders

### Phase 4: Navigation & Layout
1. Implement `createNavbar`
2. Implement `createSidebar`
3. Implement `createGrid`

### Phase 5: Feedback & Polish
1. Implement `createAlert` and `createToast`
2. Add utility tools (`addChild`, `setStyles`)
3. Error handling and validation

---

## Part 5: Example Usage

### Creating a Login Card

Claude calls:
```json
[
  { "tool": "create_card", "args": { "name": "Login Card", "variant": "elevated", "padding": "xl", "width": 400 } },
  { "tool": "create_heading", "args": { "text": "Welcome Back", "level": 3, "parentId": "<card_id>" } },
  { "tool": "create_text", "args": { "text": "Sign in to continue", "variant": "bodyMd", "color": "textSecondary", "parentId": "<card_id>" } },
  { "tool": "create_input", "args": { "name": "email", "label": "Email", "placeholder": "you@example.com", "parentId": "<card_id>" } },
  { "tool": "create_input", "args": { "name": "password", "type": "password", "label": "Password", "parentId": "<card_id>" } },
  { "tool": "create_button", "args": { "label": "Sign In", "variant": "primary", "fullWidth": true, "parentId": "<card_id>" } }
]
```

Result: A polished login card with:
- Proper shadows and rounded corners
- Consistent spacing
- Typography hierarchy
- Accessible form inputs
- Full-width primary button
