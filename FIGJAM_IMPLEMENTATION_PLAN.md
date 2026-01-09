# FigJam Implementation Plan

## Overview

This document outlines the proposed changes to add full FigJam support to the Figma MCP Server.

## Research Findings

### Official Documentation
- **Plugin API**: https://developers.figma.com/docs/plugins/working-in-figjam/
- **REST API Spec**: https://github.com/figma/rest-api-spec/blob/main/dist/api_types.ts
- **Node Types Reference**: https://www.figma.com/plugin-docs/api/nodes/

### FigJam-Specific Node Types

FigJam files support 6 unique node types not available in regular Figma files:

1. **STICKY** (StickyNode) - Sticky notes
   - Default size: 240x240
   - Properties: `authorVisible` (boolean)
   - Can have other nodes "stuck" to them
   - Created via: `figma.createSticky()`

2. **CONNECTOR** (ConnectorNode) - Lines connecting nodes
   - Properties: `connectorStart`, `connectorEnd`, `connectorLineType`
   - Stroke caps: start and end
   - Text background support
   - Created via: `figma.createConnector()`

3. **SHAPE_WITH_TEXT** (ShapeWithTextNode) - Simple shapes with embedded text
   - Properties: `shapeType`
   - Supports corner radius
   - Has text sublayer
   - Created via: `figma.createShapeWithText()`

4. **CODE_BLOCK** (CodeBlockNode) - Code snippets
   - Created via: `figma.createCodeBlock()`

5. **MEDIA** (MediaNode) - GIFs and media
   - Created via: `figma.createGif()`

6. **TABLE** (TableNode) - Tables
   - Created via: `figma.createTable(numRows, numColumns)`

### Important Limitations
- Cannot create components in FigJam files (API restriction)
- Cannot create multiple pages via Plugin API (only REST API)
- FigJam timer is accessible but not modifiable

## Proposed Changes

### 1. Type Definitions (`src/core/types.ts`)

Add new interfaces:

```typescript
// FigJam-specific node types
export interface FigmaStickyNode extends FigmaNode {
  type: 'STICKY';
  authorVisible?: boolean;
}

export interface FigmaConnectorNode extends FigmaNode {
  type: 'CONNECTOR';
  connectorStart: ConnectorEndpoint;
  connectorEnd: ConnectorEndpoint;
  connectorStartStrokeCap?: ConnectorStrokeCap;
  connectorEndStrokeCap?: ConnectorStrokeCap;
  connectorLineType?: ConnectorLineType;
  textBackground?: ConnectorTextBackground;
}

export interface FigmaShapeWithTextNode extends FigmaNode {
  type: 'SHAPE_WITH_TEXT';
  shapeType: ShapeType;
}

export interface FigmaCodeBlockNode extends FigmaNode {
  type: 'CODE_BLOCK';
}

export interface FigmaMediaNode extends FigmaNode {
  type: 'MEDIA';
}

export interface FigmaTableNode extends FigmaNode {
  type: 'TABLE';
  rows?: number;
  columns?: number;
}

// Supporting types
export type ConnectorLineType = 'STRAIGHT' | 'BENT' | 'CURVED';
export type ConnectorStrokeCap = 'NONE' | 'ARROW' | 'CIRCLE' | 'DIAMOND' | 'TRIANGLE';
export type ShapeType = 'SQUARE' | 'ELLIPSE' | 'ROUNDED_RECTANGLE' | 'DIAMOND' | 'TRIANGLE_UP' | 'TRIANGLE_DOWN' | 'PARALLELOGRAM_RIGHT' | 'PARALLELOGRAM_LEFT';

export interface ConnectorEndpoint {
  endpointNodeId: string;
  position?: { x: number; y: number };
  magnet?: 'AUTO' | 'TOP' | 'BOTTOM' | 'LEFT' | 'RIGHT';
}

export interface ConnectorTextBackground {
  cornerRadius?: number;
  fills?: FigmaFill[];
}

// Tool argument types
export interface CreateStickyArgs {
  figmaUrl?: string;
  parentNodeId: string;
  name?: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  characters?: string;
  authorVisible?: boolean;
}

export interface CreateConnectorArgs {
  figmaUrl?: string;
  parentNodeId: string;
  name?: string;
  startNodeId: string;
  endNodeId: string;
  connectorLineType?: ConnectorLineType;
  connectorStartStrokeCap?: ConnectorStrokeCap;
  connectorEndStrokeCap?: ConnectorStrokeCap;
}

export interface CreateShapeWithTextArgs {
  figmaUrl?: string;
  parentNodeId: string;
  name?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  shapeType: ShapeType;
  characters?: string;
  fill?: FigmaFill;
}

export interface CreateCodeBlockArgs {
  figmaUrl?: string;
  parentNodeId: string;
  name?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  code: string;
  language?: string;
}

export interface CreateMediaArgs {
  figmaUrl?: string;
  parentNodeId: string;
  name?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  url: string;
}

export interface CreateTableArgs {
  figmaUrl?: string;
  parentNodeId: string;
  name?: string;
  x: number;
  y: number;
  numRows: number;
  numColumns: number;
}
```

Add to `FigmaTool` enum:
```typescript
// FigJam-specific tools
CREATE_STICKY = 'create_sticky',
CREATE_CONNECTOR = 'create_connector',
CREATE_SHAPE_WITH_TEXT = 'create_shape_with_text',
CREATE_CODE_BLOCK = 'create_code_block',
CREATE_MEDIA = 'create_media',
CREATE_TABLE = 'create_table',
```

### 2. MCP Tool Definitions (`src/mcp/tools.ts`)

Add 6 new tool definitions to `WRITE_TOOLS`:

```typescript
{
  name: FigmaTool.CREATE_STICKY,
  description: 'Create a sticky note in a FigJam file',
  inputSchema: {
    type: 'object',
    properties: {
      parentNodeId: { type: 'string', description: 'Parent node ID' },
      name: { type: 'string', description: 'Name for the sticky' },
      x: { type: 'number', description: 'X position' },
      y: { type: 'number', description: 'Y position' },
      width: { type: 'number', description: 'Width (default: 240)' },
      height: { type: 'number', description: 'Height (default: 240)' },
      characters: { type: 'string', description: 'Text content' },
      authorVisible: { type: 'boolean', description: 'Show author name' }
    },
    required: ['parentNodeId', 'x', 'y']
  }
}
```

(Similar definitions for other 5 tools)

### 3. Plugin Command Handlers (`plugin/code.js`)

Add command cases to `processCommand()`:
```javascript
case 'create-sticky':
  return handleCreateSticky(command);
case 'create-connector':
  return handleCreateConnector(command);
case 'create-shape-with-text':
  return handleCreateShapeWithText(command);
case 'create-code-block':
  return handleCreateCodeBlock(command);
case 'create-media':
  return handleCreateMedia(command);
case 'create-table':
  return handleCreateTable(command);
```

Implement handler functions:
```javascript
async function handleCreateSticky(command) {
  const { params } = command;
  const sticky = figma.createSticky();

  sticky.x = params.x || 0;
  sticky.y = params.y || 0;
  sticky.resize(params.width || 240, params.height || 240);
  sticky.name = params.name || 'Sticky';

  if (params.characters) {
    await figma.loadFontAsync({ family: "Inter", style: "Regular" });
    sticky.text.characters = params.characters;
  }

  if (params.authorVisible !== undefined) {
    sticky.authorVisible = params.authorVisible;
  }

  const parent = params.parentId
    ? figma.getNodeById(params.parentId)
    : figma.currentPage;

  if (parent && ('appendChild' in parent)) {
    parent.appendChild(sticky);
  }

  sendResponse({
    id: command.id,
    success: true,
    result: { id: sticky.id }
  });
}
```

(Similar implementations for other handlers)

### 4. Plugin Manifest (`plugin/manifest.json`)

Update `editorType`:
```json
{
  "editorType": ["figma", "figjam"]
}
```

### 5. Tool Handlers (`src/mcp/handlers.ts`)

Add handler functions for each new tool that send commands to the plugin bridge.

### 6. Readonly Mode Enhancements (`src/readonly/design-manager.ts`)

Add FigJam node type recognition:
```typescript
private identifyFigJamNodes(node: FigmaNode): string {
  switch (node.type) {
    case 'STICKY':
      return 'Sticky Note';
    case 'CONNECTOR':
      return 'Connector';
    case 'SHAPE_WITH_TEXT':
      return 'Shape with Text';
    case 'CODE_BLOCK':
      return 'Code Block';
    case 'MEDIA':
      return 'Media/GIF';
    case 'TABLE':
      return 'Table';
    default:
      return node.type;
  }
}
```

### 7. Documentation Updates

**README.md**: Add FigJam capabilities section
**docs/usage.md**: Add FigJam examples

## Testing Strategy

1. Unit tests for new type definitions
2. Integration tests for FigJam node creation
3. Manual testing with actual FigJam files

## Implementation Order

1. Type definitions (foundation)
2. Plugin handlers (core functionality)
3. Plugin manifest update (enable FigJam)
4. MCP tool definitions
5. MCP handlers
6. Readonly enhancements
7. Documentation
8. Testing

## Open Questions

1. Should we auto-detect editorType and show/hide FigJam tools accordingly?
2. How to handle connector endpoints when nodes don't exist yet?
3. Should we support widget creation or just core FigJam nodes?

## Success Criteria

- [ ] Can create all 6 FigJam node types via MCP tools
- [ ] Can read FigJam files and identify node types correctly
- [ ] Plugin works in both Figma and FigJam files
- [ ] Documentation includes FigJam examples
- [ ] Tests pass for all new functionality
