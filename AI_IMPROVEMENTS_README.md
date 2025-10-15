# Figma MCP AI Assistant Improvements

## Current State & Problems

The current Figma MCP tool is difficult for AI assistants to use effectively because:

### 🚫 Critical Issues (Some Now Fixed!)

1. **~~No Visual Feedback~~** ✅ **FIXED**
   - ~~AI creates elements blindly without seeing results~~
   - ✅ Added `preview_node` tool to render and save designs locally
   - ✅ AI can now view designs using Read tool with vision capabilities
   - ✅ Can iterate based on visual output

2. **Failed Property Applications** ⚠️ **PARTIALLY FIXED**
   - ~~Text colors silently fail~~ ✅ Fixed with automatic workaround
   - ⚠️ Plugin code updated but requires Figma plugin reload
   - ⚠️ Some text properties (fontFamily) still need work
   - No validation or error messages when properties are incorrect

3. **Manual Pixel Positioning** ❌ **NOT FIXED**
   - Must calculate exact x, y coordinates for every element
   - No relative positioning or smart alignment
   - No auto-layout or responsive design support

4. **Low-Level API** ❌ **NOT FIXED**
   - Requires multiple calls for simple operations
   - No high-level abstractions for common patterns
   - Can't reuse existing components effectively

## Recent Fixes & Workarounds

### ✅ Mode System Removed
- No more switching between read/write modes
- All tools available all the time
- WebSocket starts automatically
- Read operations always work (REST API)
- Write operations work when plugin connected

### ✅ Text Color Handling Fixed
The MCP now automatically handles text colors through a two-step process:
1. Creates text with size, weight, and position
2. Automatically applies color using `set_fill` if color specified

**Supported formats:**
```typescript
// Simple color format (recommended)
style: {
  fontSize: 14,
  color: { r: 0.5, g: 0.5, b: 0.5 }
}

// Figma fills format (also works)
style: {
  fills: [{
    type: 'SOLID',
    color: { r: 0.5, g: 0.5, b: 0.5 }
  }]
}
```

### ✅ Preview Capability Added
New `preview_node` tool enables visual feedback:
```typescript
preview_node({
  figmaUrl: "https://figma.com/...",
  nodeId: "3:107",
  outputPath: "/tmp/preview.png", // optional
  scale: 2 // optional
})
// Returns local file path for AI to view with Read tool
```

## Required Improvements

### 1. 🖼️ Visual Feedback System

#### Preview/Render Tool
```typescript
interface PreviewTool {
  // Get visual preview of created elements
  get_preview(args: {
    nodeId?: string;
    fileId?: string;
    format?: 'png' | 'svg';
    scale?: number;
  }): Promise<{
    imageUrl: string;
    base64?: string;
    dimensions: { width: number; height: number };
  }>;

  // Compare two designs visually
  compare_designs(args: {
    nodeId1: string;
    nodeId2: string;
  }): Promise<{
    similarity: number; // 0-100%
    differences: string[];
  }>;
}
```

### 2. 🎨 Smart Design Creation

#### High-Level Component Creation
```typescript
interface SmartComponents {
  // Create complete UI patterns
  create_form(args: {
    type: 'login' | 'signup' | 'contact' | 'checkout';
    theme: ColorTheme;
    fields: FormField[];
    style?: 'modern' | 'minimal' | 'rounded' | 'sharp';
  }): Promise<NodeId>;

  create_navigation(args: {
    type: 'header' | 'sidebar' | 'footer' | 'breadcrumb';
    items: NavItem[];
    logo?: LogoConfig;
    style: NavigationStyle;
  }): Promise<NodeId>;

  create_card(args: {
    title: string;
    content?: string;
    image?: ImageConfig;
    actions?: Button[];
    style: CardStyle;
  }): Promise<NodeId>;
}
```

#### Copy from Reference
```typescript
interface ReferenceCopy {
  // Recreate design from screenshot
  recreate_from_image(args: {
    imagePath: string;
    parentNodeId: string;
    matchStyle?: boolean;
    matchLayout?: boolean;
    matchColors?: boolean;
  }): Promise<{
    nodeId: string;
    confidence: number;
    adjustments: string[];
  }>;

  // Extract design tokens from image
  extract_design_system(args: {
    imagePath: string;
  }): Promise<{
    colors: Color[];
    typography: TextStyle[];
    spacing: number[];
    borderRadius: number[];
  }>;
}
```

### 3. 📐 Layout & Positioning

#### Auto-Layout Support
```typescript
interface AutoLayout {
  create_auto_layout(args: {
    direction: 'horizontal' | 'vertical';
    spacing: number;
    padding: Padding;
    alignment: Alignment;
    children?: LayoutChild[];
  }): Promise<NodeId>;

  add_to_auto_layout(args: {
    parentId: string;
    child: LayoutChild;
    index?: number;
  }): Promise<void>;
}
```

#### Relative Positioning
```typescript
interface RelativePosition {
  position_element(args: {
    nodeId: string;
    relativeTo: string;
    position: 'above' | 'below' | 'left' | 'right' | 'center';
    offset?: number;
    align?: 'start' | 'center' | 'end';
  }): Promise<void>;

  align_elements(args: {
    nodeIds: string[];
    alignment: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom';
    distribute?: boolean;
  }): Promise<void>;
}
```

### 4. 🎯 Style System

#### Validated Style Application
```typescript
interface StyleSystem {
  // Apply styles with validation
  apply_text_style(args: {
    nodeId: string;
    fontSize?: number;
    fontFamily?: string;
    fontWeight?: FontWeight;
    color?: string; // Accepts hex, rgb, or named colors
    lineHeight?: number | 'auto';
    letterSpacing?: number;
    textAlign?: TextAlign;
  }): Promise<{
    success: boolean;
    applied: string[];
    failed: { property: string; reason: string }[];
  }>;

  // Use design system presets
  apply_style_preset(args: {
    nodeId: string;
    preset: 'h1' | 'h2' | 'body' | 'caption' | 'button-primary' | 'button-secondary';
  }): Promise<void>;

  // Create and apply color themes
  apply_color_theme(args: {
    theme: 'light' | 'dark' | 'brand' | CustomTheme;
    nodeIds?: string[]; // Apply to specific nodes or entire document
  }): Promise<void>;
}
```

### 5. 🔄 Iterative Refinement

#### Adjustment Tools
```typescript
interface Refinement {
  // Adjust existing elements based on feedback
  adjust_element(args: {
    nodeId: string;
    adjustments: {
      makelarger?: boolean;
      makeSmaller?: boolean;
      morePadding?: boolean;
      lessPadding?: boolean;
      darken?: boolean;
      lighten?: boolean;
      moreRounded?: boolean;
    };
  }): Promise<void>;

  // Fix common issues automatically
  auto_fix(args: {
    nodeId: string;
    fixes: ('alignment' | 'spacing' | 'contrast' | 'hierarchy')[];
  }): Promise<{
    fixed: string[];
    suggestions: string[];
  }>;
}
```

### 6. 📊 Better Inspection

#### Semantic Understanding
```typescript
interface InspectionTools {
  // Get semantic information about design
  analyze_design(args: {
    nodeId: string;
  }): Promise<{
    purpose: string; // "login form", "navigation bar", etc.
    hierarchy: ElementHierarchy;
    accessibility: AccessibilityIssue[];
    usability: UsabilityIssue[];
  }>;

  // Get computed styles in readable format
  get_readable_styles(args: {
    nodeId: string;
  }): Promise<{
    visual: {
      color: string; // "green", "#4CAF50"
      size: string; // "large", "16px"
      weight: string; // "bold", "600"
    };
    layout: {
      position: string; // "centered", "top-left"
      spacing: string; // "tight", "8px"
    };
  }>;
}
```

### 7. 🔌 Import/Export

#### Common Format Support
```typescript
interface ImportExport {
  // Import from common formats
  import_html(args: {
    html: string;
    css?: string;
    parentNodeId: string;
  }): Promise<NodeId>;

  import_tailwind(args: {
    jsx: string;
    parentNodeId: string;
  }): Promise<NodeId>;

  // Export to code
  export_to_code(args: {
    nodeId: string;
    format: 'react' | 'vue' | 'html' | 'tailwind';
  }): Promise<string>;
}
```

### 8. 🤖 AI-Specific Features

#### Intent-Based Design
```typescript
interface AIFeatures {
  // Create from natural language
  create_from_description(args: {
    description: string; // "Create a modern login form with email and password"
    style?: DesignStyle;
    parentNodeId: string;
  }): Promise<NodeId>;

  // Suggest improvements
  suggest_improvements(args: {
    nodeId: string;
    goals: ('accessibility' | 'usability' | 'aesthetics' | 'consistency')[];
  }): Promise<Suggestion[]>;

  // Match existing design system
  match_design_system(args: {
    nodeId: string;
    referenceNodeId: string;
  }): Promise<void>;
}
```

## Implementation Priority

### Phase 1: Foundation (Critical)
1. ✅ Fix mode switching issues (COMPLETED)
2. 🔴 Add preview/render capability
3. 🔴 Fix style application (colors, fonts, etc.)
4. 🔴 Add validation and error feedback

### Phase 2: Usability (High Priority)
1. 🟡 Add auto-layout support
2. 🟡 Implement relative positioning
3. 🟡 Create high-level component tools
4. 🟡 Add style presets

### Phase 3: Intelligence (Medium Priority)
1. 🟡 Screenshot recreation tool
2. 🟡 Design analysis and suggestions
3. 🟡 Import from HTML/CSS
4. 🟡 Intent-based creation

### Phase 4: Advanced (Nice to Have)
1. ⚪ Design system extraction
2. ⚪ Code export
3. ⚪ Accessibility checking
4. ⚪ Batch operations

## Technical Requirements

### API Changes Needed

1. **Figma Plugin API**
   - Support for rendering previews
   - Better error messages for failed operations
   - Batch operation support

2. **MCP Protocol**
   - Support for binary data (images)
   - Streaming responses for long operations
   - Transaction/rollback support

3. **WebSocket Communication**
   - Bi-directional feedback during operations
   - Progress indicators for long tasks
   - Real-time preview updates

### Development Tools Needed

1. **Testing Framework**
   - Visual regression testing
   - Mock Figma API for development
   - Automated screenshot comparison

2. **Documentation**
   - Visual examples for each operation
   - Common patterns cookbook
   - Error handling guide

## Success Metrics

- **Accuracy**: AI can recreate a screenshot with >80% visual similarity
- **Efficiency**: Common operations take <5 API calls instead of 20+
- **Reliability**: <5% silent failures (all errors reported)
- **Usability**: AI can create usable designs without human intervention

## Example: Improved Workflow

### Current Workflow (Poor)
```typescript
// 20+ individual calls to create a simple login form
create_frame() // Hope positioning is right
create_shape() // Hope color works
create_text() // Hope font applies
// ... many more calls
// No idea if it looks right!
```

### Improved Workflow (Good)
```typescript
// Single call with validation and preview
const result = await create_form({
  type: 'login',
  theme: 'woodgrove_green',
  preview: true
});

// Check preview
const preview = await get_preview({ nodeId: result.nodeId });
// AI can now see and verify the result!

// Make adjustments if needed
if (preview.analysis.colorContrast < 4.5) {
  await adjust_element({
    nodeId: result.nodeId,
    adjustments: { darken: true }
  });
}
```

## Next Steps

1. **Immediate**: Fix style application bugs in current implementation
2. **Short-term**: Add preview capability (most critical for AI usage)
3. **Medium-term**: Implement high-level component creation
4. **Long-term**: Build AI-specific features for intent-based design

---

**Note**: This document represents the ideal state for AI-assisted design in Figma. Implementation should focus on the most impactful improvements first, particularly visual feedback and style validation.