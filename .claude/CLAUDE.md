# Figma MCP Server - Project Guidelines

## Project Overview

This is a Model Context Protocol (MCP) server for interacting with Figma and FigJam files. The server provides both readonly and write capabilities through the Figma REST API and Plugin API.

## Current Branch: add-figjam-capabilities

This branch is focused on adding full FigJam support to the MCP server.

## Architecture

### Modes
- **Readonly Mode**: Uses Figma REST API to read file information
- **Write Mode**: Uses WebSocket connection to Figma plugin for creating/modifying designs

### Key Components
- `src/core/`: Core configuration, types, and utilities
- `src/readonly/`: REST API client and design information extraction
- `src/write/`: Plugin bridge and design creation utilities
- `src/mcp/`: MCP server implementation and tool definitions
- `plugin/`: Figma plugin code that runs in the desktop app

## Development Guidelines

### TypeScript Standards
- Use explicit types for all function parameters and return values
- Organize related types in `src/core/types.ts`
- Follow existing naming conventions (e.g., `FigmaXxx` for Figma-related types)

### Testing
- Unit tests in `tests/unit/`
- Integration tests in `tests/integration/`
- Run tests with: `npm test` or `npm run test:all`

### Plugin Development
- Plugin code is in `plugin/code.js` (JavaScript, not TypeScript)
- Plugin communicates with MCP server via WebSocket
- Commands follow pattern: `handle{CommandName}(command)`

## Current Task

Adding FigJam capabilities including:
- Sticky notes (StickyNode)
- Connectors (ConnectorNode)
- Shapes with text (ShapeWithTextNode)
- Code blocks (CodeBlockNode)
- Media/GIFs (MediaNode)
- Tables (TableNode)

## API Documentation

- Figma Plugin API: https://developers.figma.com/docs/plugins/
- FigJam Specifics: https://developers.figma.com/docs/plugins/working-in-figjam/
- REST API Spec: https://github.com/figma/rest-api-spec/
