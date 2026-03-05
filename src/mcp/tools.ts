/**
 * MCP Tool definitions for the Figma MCP server
 */
import { FigmaTool } from '../core/types.js';

/**
 * Tool definitions for readonly mode
 */
export const READONLY_TOOLS = [
  {
    name: FigmaTool.VALIDATE_TOKEN,
    description: 'Test if the configured token has access to a Figma file',
    inputSchema: {
      type: 'object',
      properties: {
        figmaUrl: {
          type: 'string',
          description: 'Figma file URL (any format)',
        },
      },
      required: ['figmaUrl'],
    },
  },
  {
    name: FigmaTool.GET_FILE_INFO,
    description: 'Get basic metadata about a Figma file',
    inputSchema: {
      type: 'object',
      properties: {
        figmaUrl: {
          type: 'string',
          description: 'Figma file URL (any format)',
        },
      },
      required: ['figmaUrl'],
    },
  },
  {
    name: FigmaTool.GET_NODE_DETAILS,
    description: 'Get detailed information about a specific node (component, frame, etc.)',
    inputSchema: {
      type: 'object',
      properties: {
        figmaUrl: {
          type: 'string',
          description: 'Figma file URL (any format)',
        },
        nodeId: {
          type: 'string',
          description: 'Node ID (optional if URL contains node-id)',
        },
        detailLevel: {
          type: 'string',
          enum: ['summary', 'basic', 'full'],
          description: 'Level of detail to include (default: basic)',
        },
        properties: {
          type: 'array',
          items: {
            type: 'string'
          },
          description: 'Optional array of property paths to include (e.g., ["id", "name", "children.id"])',
        },
      },
      required: ['figmaUrl'],
    },
  },
  {
    name: FigmaTool.EXTRACT_STYLES,
    description: 'Extract color, text, and effect styles from a Figma file',
    inputSchema: {
      type: 'object',
      properties: {
        figmaUrl: {
          type: 'string',
          description: 'Figma file URL (any format)',
        },
      },
      required: ['figmaUrl'],
    },
  },
  {
    name: FigmaTool.GET_ASSETS,
    description: 'Get image URLs for nodes in a Figma file',
    inputSchema: {
      type: 'object',
      properties: {
        figmaUrl: {
          type: 'string',
          description: 'Figma file URL (any format)',
        },
        nodeId: {
          type: 'string',
          description: 'Node ID (optional if URL contains node-id)',
        },
        format: {
          type: 'string',
          enum: ['jpg', 'png', 'svg', 'pdf'],
          description: 'Image format (default: png)',
        },
        scale: {
          type: 'number',
          description: 'Image scale (default: 1)',
        },
      },
      required: ['figmaUrl'],
    },
  },
  {
    name: FigmaTool.GET_VARIABLES,
    description: 'Get variables and variable collections from a Figma file (new Figma Variables API)',
    inputSchema: {
      type: 'object',
      properties: {
        figmaUrl: {
          type: 'string',
          description: 'Figma file URL (any format)',
        },
      },
      required: ['figmaUrl'],
    },
  },
  {
    name: FigmaTool.IDENTIFY_COMPONENTS,
    description: 'Identify UI components in a Figma design (charts, tables, forms, etc.)',
    inputSchema: {
      type: 'object',
      properties: {
        figmaUrl: {
          type: 'string',
          description: 'Figma file URL (any format)',
        },
        nodeId: {
          type: 'string',
          description: 'Node ID (optional if URL contains node-id)',
        },
        maxDepth: {
          type: 'number',
          description: 'Maximum depth to traverse the node tree (default: unlimited). Use 1 for top-level only, 2 for top-level and their children, etc.',
        },
        nodeTypes: {
          type: 'array',
          items: {
            type: 'string'
          },
          description: 'Filter to only include specific node types (e.g., ["TABLE", "STICKY"]). If not specified, all types are included.',
        },
        limit: {
          type: 'number',
          description: 'Maximum number of components to return (default: unlimited)',
        },
      },
      required: ['figmaUrl'],
    },
  },
  {
    name: FigmaTool.DETECT_VARIANTS,
    description: 'Detect component variants and group them',
    inputSchema: {
      type: 'object',
      properties: {
        figmaUrl: {
          type: 'string',
          description: 'Figma file URL (any format)',
        },
      },
      required: ['figmaUrl'],
    },
  },
  {
    name: FigmaTool.DETECT_RESPONSIVE,
    description: 'Detect responsive variations of components',
    inputSchema: {
      type: 'object',
      properties: {
        figmaUrl: {
          type: 'string',
          description: 'Figma file URL (any format)',
        },
      },
      required: ['figmaUrl'],
    },
  },
];

/**
 * Switch to write mode tool - exported separately so it can be included in readonly mode
 */
export const SWITCH_TO_WRITE_MODE_TOOL = {
  name: FigmaTool.SWITCH_TO_WRITE_MODE,
  description: 'Switch to write mode to create or update designs',
  inputSchema: {
    type: 'object',
    properties: {
      prompt: {
        type: 'string',
        description: 'Custom prompt to show the user',
      },
    },
    required: [],
  },
};

/**
 * Tool definitions for write mode
 */
export const WRITE_TOOLS = [
  SWITCH_TO_WRITE_MODE_TOOL,
  {
    name: FigmaTool.CREATE_FRAME,
    description: 'Create a new frame/artboard in a Figma file',
    inputSchema: {
      type: 'object',
      properties: {
        parentNodeId: {
          type: 'string',
          description: 'ID of the parent node where the frame will be created',
        },
        name: {
          type: 'string',
          description: 'Name for the new frame',
        },
        x: {
          type: 'number',
          description: 'X position of the frame',
        },
        y: {
          type: 'number',
          description: 'Y position of the frame',
        },
        width: {
          type: 'number',
          description: 'Width of the frame',
        },
        height: {
          type: 'number',
          description: 'Height of the frame',
        },
      },
      required: ['parentNodeId', 'name', 'x', 'y', 'width', 'height'],
    },
  },
  {
    name: FigmaTool.CREATE_SHAPE,
    description: 'Create a new shape (rectangle, ellipse, polygon) in a Figma file',
    inputSchema: {
      type: 'object',
      properties: {
        parentNodeId: {
          type: 'string',
          description: 'ID of the parent node where the shape will be created',
        },
        type: {
          type: 'string',
          enum: ['rectangle', 'ellipse', 'polygon'],
          description: 'Type of shape to create',
        },
        name: {
          type: 'string',
          description: 'Name for the new shape',
        },
        x: {
          type: 'number',
          description: 'X position of the shape',
        },
        y: {
          type: 'number',
          description: 'Y position of the shape',
        },
        width: {
          type: 'number',
          description: 'Width of the shape',
        },
        height: {
          type: 'number',
          description: 'Height of the shape',
        },
        fill: {
          type: 'object',
          description: 'Optional fill properties',
        },
        cornerRadius: {
          type: 'number',
          description: 'Optional corner radius (for rectangles)',
        },
        points: {
          type: 'number',
          description: 'Optional number of points (for polygons)',
        },
      },
      required: ['parentNodeId', 'type', 'name', 'x', 'y', 'width', 'height'],
    },
  },
  {
    name: FigmaTool.CREATE_TEXT,
    description: 'Create a new text element in a Figma file',
    inputSchema: {
      type: 'object',
      properties: {
        parentNodeId: {
          type: 'string',
          description: 'ID of the parent node where the text will be created',
        },
        name: {
          type: 'string',
          description: 'Name for the new text element',
        },
        x: {
          type: 'number',
          description: 'X position of the text',
        },
        y: {
          type: 'number',
          description: 'Y position of the text',
        },
        width: {
          type: 'number',
          description: 'Width of the text box',
        },
        height: {
          type: 'number',
          description: 'Height of the text box',
        },
        characters: {
          type: 'string',
          description: 'Text content',
        },
        style: {
          type: 'object',
          description: 'Optional text style properties',
        },
      },
      required: ['parentNodeId', 'name', 'x', 'y', 'width', 'height', 'characters'],
    },
  },
  {
    name: FigmaTool.CREATE_COMPONENT,
    description: 'Create a new component in a Figma file',
    inputSchema: {
      type: 'object',
      properties: {
        parentNodeId: {
          type: 'string',
          description: 'ID of the parent node where the component will be created',
        },
        name: {
          type: 'string',
          description: 'Name for the new component',
        },
        x: {
          type: 'number',
          description: 'X position of the component',
        },
        y: {
          type: 'number',
          description: 'Y position of the component',
        },
        width: {
          type: 'number',
          description: 'Width of the component',
        },
        height: {
          type: 'number',
          description: 'Height of the component',
        },
        childrenData: {
          type: 'array',
          description: 'Optional data for child nodes',
        },
      },
      required: ['parentNodeId', 'name', 'x', 'y', 'width', 'height'],
    },
  },
  {
    name: FigmaTool.CREATE_COMPONENT_INSTANCE,
    description: 'Create an instance of a component in a Figma file',
    inputSchema: {
      type: 'object',
      properties: {
        parentNodeId: {
          type: 'string',
          description: 'ID of the parent node where the instance will be created',
        },
        componentKey: {
          type: 'string',
          description: 'Key of the component to instantiate',
        },
        name: {
          type: 'string',
          description: 'Name for the new instance',
        },
        x: {
          type: 'number',
          description: 'X position of the instance',
        },
        y: {
          type: 'number',
          description: 'Y position of the instance',
        },
        scaleX: {
          type: 'number',
          description: 'Optional X scale factor (1 = 100%)',
        },
        scaleY: {
          type: 'number',
          description: 'Optional Y scale factor (1 = 100%)',
        },
      },
      required: ['parentNodeId', 'componentKey', 'name', 'x', 'y'],
    },
  },
  {
    name: FigmaTool.UPDATE_NODE,
    description: 'Update properties of an existing node',
    inputSchema: {
      type: 'object',
      properties: {
        nodeId: {
          type: 'string',
          description: 'ID of the node to update',
        },
        properties: {
          type: 'object',
          description: 'Properties to update',
        },
      },
      required: ['nodeId', 'properties'],
    },
  },
  {
    name: FigmaTool.DELETE_NODE,
    description: 'Delete a node from a Figma file',
    inputSchema: {
      type: 'object',
      properties: {
        nodeId: {
          type: 'string',
          description: 'ID of the node to delete',
        },
      },
      required: ['nodeId'],
    },
  },
  {
    name: FigmaTool.SET_FILL,
    description: 'Set the fill properties of a node',
    inputSchema: {
      type: 'object',
      properties: {
        nodeId: {
          type: 'string',
          description: 'ID of the node',
        },
        fill: {
          type: 'object',
          description: 'Fill properties to set',
        },
      },
      required: ['nodeId', 'fill'],
    },
  },
  {
    name: FigmaTool.SET_STROKE,
    description: 'Set the stroke properties of a node',
    inputSchema: {
      type: 'object',
      properties: {
        nodeId: {
          type: 'string',
          description: 'ID of the node',
        },
        stroke: {
          type: 'object',
          description: 'Stroke properties to set',
        },
        strokeWeight: {
          type: 'number',
          description: 'Optional stroke weight',
        },
      },
      required: ['nodeId', 'stroke'],
    },
  },
  {
    name: FigmaTool.SET_EFFECTS,
    description: 'Set effects (shadows, blurs) on a node',
    inputSchema: {
      type: 'object',
      properties: {
        nodeId: {
          type: 'string',
          description: 'ID of the node',
        },
        effects: {
          type: 'array',
          description: 'Effects to set',
        },
      },
      required: ['nodeId', 'effects'],
    },
  },
  {
    name: FigmaTool.SMART_CREATE_ELEMENT,
    description: 'Create an element using existing components when available',
    inputSchema: {
      type: 'object',
      properties: {
        parentNodeId: {
          type: 'string',
          description: 'ID of the parent node',
        },
        type: {
          type: 'string',
          description: 'Type of element to create (rectangle, ellipse, text, etc.)',
        },
        name: {
          type: 'string',
          description: 'Name for the new element',
        },
        x: {
          type: 'number',
          description: 'X position',
        },
        y: {
          type: 'number',
          description: 'Y position',
        },
        width: {
          type: 'number',
          description: 'Width',
        },
        height: {
          type: 'number',
          description: 'Height',
        },
        properties: {
          type: 'object',
          description: 'Additional properties for the element',
        },
      },
      required: ['parentNodeId', 'type', 'name', 'x', 'y', 'width', 'height'],
    },
  },
  {
    name: FigmaTool.LIST_AVAILABLE_COMPONENTS,
    description: 'List all available components in a file grouped by type',
    inputSchema: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: FigmaTool.UPDATE_TABLE_CELL,
    description: 'Update a cell in a FigJam table',
    inputSchema: {
      type: 'object',
      properties: {
        tableId: {
          type: 'string',
          description: 'ID of the table node',
        },
        rowIndex: {
          type: 'number',
          description: 'Row index (0-based)',
        },
        columnIndex: {
          type: 'number',
          description: 'Column index (0-based)',
        },
        text: {
          type: 'string',
          description: 'Text content for the cell',
        },
        fill: {
          type: 'object',
          description: 'Optional fill properties for the cell',
        },
      },
      required: ['tableId', 'rowIndex', 'columnIndex'],
    },
  },
  {
    name: FigmaTool.CONVERT_TO_COMPONENT,
    description: 'Convert an existing frame or shape to a reusable component, preserving all styles and children',
    inputSchema: {
      type: 'object',
      properties: {
        nodeId: {
          type: 'string',
          description: 'ID of the node to convert to a component',
        },
        name: {
          type: 'string',
          description: 'Optional new name for the component',
        },
      },
      required: ['nodeId'],
    },
  },
];

/**
 * Semantic abstraction layer tools - high-level design primitives with built-in design tokens
 */
export const SEMANTIC_TOOLS = [
  {
    name: FigmaTool.SEMANTIC_CREATE_CONTAINER,
    description: 'Create a layout container with auto-layout. Uses design tokens for consistent spacing, colors, and styling.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Container name' },
        parentId: { type: 'string', description: 'Parent node ID (optional, defaults to current page)' },
        direction: {
          type: 'string',
          enum: ['row', 'column'],
          description: 'Stack direction (default: column)',
        },
        wrap: { type: 'boolean', description: 'Allow wrapping for row direction (default: false)' },
        gap: {
          type: 'string',
          enum: ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'],
          description: 'Gap between children using design tokens (default: md)',
        },
        padding: {
          type: 'string',
          description: 'Padding using design tokens: none, xs, sm, md, lg, xl, 2xl (default: none)',
        },
        alignItems: {
          type: 'string',
          enum: ['start', 'center', 'end', 'stretch'],
          description: 'Cross-axis alignment (default: stretch)',
        },
        justifyContent: {
          type: 'string',
          enum: ['start', 'center', 'end', 'space-between', 'space-around'],
          description: 'Main-axis alignment (default: start)',
        },
        width: {
          type: ['string', 'number'],
          description: '"fill" | "hug" | number in pixels (default: hug)',
        },
        height: {
          type: ['string', 'number'],
          description: '"fill" | "hug" | number in pixels (default: hug)',
        },
        minWidth: { type: 'number', description: 'Minimum width constraint' },
        maxWidth: { type: 'number', description: 'Maximum width constraint' },
        minHeight: { type: 'number', description: 'Minimum height constraint' },
        maxHeight: { type: 'number', description: 'Maximum height constraint' },
        x: { type: 'number', description: 'X position (if not using auto-layout parent)' },
        y: { type: 'number', description: 'Y position (if not using auto-layout parent)' },
        background: {
          type: 'string',
          description: 'Background color token: primary, secondary, surface, surfaceSecondary, white, gray100-900, etc.',
        },
        radius: {
          type: 'string',
          enum: ['none', 'sm', 'md', 'lg', 'xl', '2xl', 'full'],
          description: 'Border radius token (default: none)',
        },
        shadow: {
          type: 'string',
          enum: ['none', 'sm', 'md', 'lg', 'xl'],
          description: 'Shadow/elevation token (default: none)',
        },
        border: {
          type: 'object',
          properties: {
            color: { type: 'string', description: 'Border color token' },
            width: { type: 'number', description: 'Border width in pixels (default: 1)' },
          },
          description: 'Optional border styling',
        },
      },
      required: ['name'],
    },
  },
  {
    name: FigmaTool.SEMANTIC_CREATE_CARD,
    description: 'Create a card component with consistent styling including shadows, borders, and padding.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Card name' },
        parentId: { type: 'string', description: 'Parent node ID (optional)' },
        variant: {
          type: 'string',
          enum: ['elevated', 'outlined', 'filled'],
          description: 'Card style variant (default: elevated). Elevated has shadow, outlined has border, filled has background.',
        },
        padding: {
          type: 'string',
          enum: ['sm', 'md', 'lg', 'xl'],
          description: 'Internal padding (default: lg)',
        },
        gap: {
          type: 'string',
          enum: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
          description: 'Gap between child elements (default: md)',
        },
        width: {
          type: ['string', 'number'],
          description: '"fill" | "hug" | number in pixels (default: hug)',
        },
        height: {
          type: ['string', 'number'],
          description: '"fill" | "hug" | number in pixels (default: hug)',
        },
        x: { type: 'number', description: 'X position' },
        y: { type: 'number', description: 'Y position' },
      },
      required: ['name'],
    },
  },
  {
    name: FigmaTool.SEMANTIC_CREATE_HEADING,
    description: 'Create a heading with typography presets (h1-h6).',
    inputSchema: {
      type: 'object',
      properties: {
        text: { type: 'string', description: 'Heading text content' },
        level: {
          type: 'number',
          enum: [1, 2, 3, 4, 5, 6],
          description: 'Heading level h1-h6 (default: 2). h1 is largest, h6 is smallest.',
        },
        parentId: { type: 'string', description: 'Parent node ID (optional)' },
        color: {
          type: 'string',
          enum: ['textPrimary', 'textSecondary', 'primary', 'white', 'error', 'success'],
          description: 'Text color token (default: textPrimary)',
        },
        align: {
          type: 'string',
          enum: ['left', 'center', 'right'],
          description: 'Text alignment (default: left)',
        },
        width: {
          type: ['string', 'number'],
          description: '"fill" | "hug" | number in pixels (default: hug)',
        },
      },
      required: ['text'],
    },
  },
  {
    name: FigmaTool.SEMANTIC_CREATE_TEXT,
    description: 'Create body text with typography presets.',
    inputSchema: {
      type: 'object',
      properties: {
        text: { type: 'string', description: 'Text content' },
        variant: {
          type: 'string',
          enum: ['bodyLg', 'bodyMd', 'bodySm', 'bodyXs', 'caption', 'label', 'overline'],
          description: 'Typography variant (default: bodyMd)',
        },
        parentId: { type: 'string', description: 'Parent node ID (optional)' },
        color: {
          type: 'string',
          enum: ['textPrimary', 'textSecondary', 'textMuted', 'primary', 'error', 'success', 'white'],
          description: 'Text color token (default: textPrimary)',
        },
        align: {
          type: 'string',
          enum: ['left', 'center', 'right'],
          description: 'Text alignment (default: left)',
        },
        width: {
          type: ['string', 'number'],
          description: '"fill" | "hug" | number in pixels (default: hug)',
        },
      },
      required: ['text'],
    },
  },
  {
    name: FigmaTool.SEMANTIC_CREATE_BUTTON,
    description: 'Create a button with variant styles and sizes.',
    inputSchema: {
      type: 'object',
      properties: {
        label: { type: 'string', description: 'Button text' },
        parentId: { type: 'string', description: 'Parent node ID (optional)' },
        variant: {
          type: 'string',
          enum: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
          description: 'Button style variant (default: primary)',
        },
        size: {
          type: 'string',
          enum: ['sm', 'md', 'lg'],
          description: 'Button size (default: md)',
        },
        fullWidth: { type: 'boolean', description: 'Make button fill container width (default: false)' },
        disabled: { type: 'boolean', description: 'Show disabled state (default: false)' },
        x: { type: 'number', description: 'X position' },
        y: { type: 'number', description: 'Y position' },
      },
      required: ['label'],
    },
  },
  {
    name: FigmaTool.SEMANTIC_ADD_CHILD,
    description: 'Add an existing node as a child of a container.',
    inputSchema: {
      type: 'object',
      properties: {
        parentId: { type: 'string', description: 'ID of the parent container' },
        childId: { type: 'string', description: 'ID of the node to add as child' },
        index: { type: 'number', description: 'Position to insert at (optional, appends if not specified)' },
      },
      required: ['parentId', 'childId'],
    },
  },
];

/**
 * All tool definitions
 */
export const ALL_TOOLS = [...READONLY_TOOLS, ...WRITE_TOOLS, ...SEMANTIC_TOOLS];