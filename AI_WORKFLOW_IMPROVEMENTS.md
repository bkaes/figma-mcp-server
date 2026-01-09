# AI Workflow Improvements for Figma MCP Server

**Date:** 2025-10-15
**Based on:** Testing session with FigJam file extraction

---

## Issues Encountered During AI Usage

### 1. URL Parsing Error ❌
**Error:** `Could not extract Figma file ID from URL`

**Context:** When using full FigJam URLs like:
```
https://www.figma.com/board/Kn6BBKnGCkv6v2xbQA1tqg/Signing-Workflows?node-id=0-1&p=f&t=UEjcHea3nDDUMUY2-0
```

**Root Cause:** The `extractFigmaIds()` function in `src/core/utils.ts` only checks for:
- `/file/`
- `/proto/`
- `/design/`

But **NOT** for `/board/` (FigJam URLs)

**Impact:** AI must manually strip URL down to just file ID, adding friction

---

### 2. Response Size Exceeds Token Limit ❌
**Error:** `MCP tool "get_node_details" response (2013988 tokens) exceeds maximum allowed tokens (25000)`

**Context:** When requesting `detailLevel: "full"` on a page with many nodes

**Root Cause:** No built-in pagination or automatic filtering for large responses

**Impact:** AI cannot get detailed information about complex pages

---

## Recommended Improvements

### Priority 1: Fix URL Parsing (Quick Fix)

#### Current Code (`src/core/utils.ts:30-49`):
```typescript
// Handle different Figma URL formats
if (pathParts.includes('file')) {
  // Format: https://www.figma.com/file/FILE_ID/...
  const fileIndex = pathParts.indexOf('file');
  if (fileIndex >= 0 && fileIndex + 1 < pathParts.length) {
    fileId = pathParts[fileIndex + 1];
  }
} else if (pathParts.includes('proto')) {
  // ...
} else if (pathParts.includes('design')) {
  // ...
}
```

#### Proposed Fix:
```typescript
// Handle different Figma URL formats
const urlTypes = ['file', 'proto', 'design', 'board']; // Add 'board' for FigJam

for (const type of urlTypes) {
  if (pathParts.includes(type)) {
    const typeIndex = pathParts.indexOf(type);
    if (typeIndex >= 0 && typeIndex + 1 < pathParts.length) {
      fileId = pathParts[typeIndex + 1];
      break;
    }
  }
}
```

**Benefits:**
- ✅ Works with FigJam URLs
- ✅ More maintainable (easier to add new URL types)
- ✅ AI can paste URLs directly without modification

---

### Priority 2: Add Smart Response Filtering

#### Problem:
`get_node_details` with `full` detail returns too much data

#### Solution 1: Add `max_depth` Parameter
```typescript
// In src/core/types.ts
export interface GetNodeDetailsArgs {
  figmaUrl: string;
  nodeId?: string;
  detailLevel?: 'summary' | 'basic' | 'full';
  properties?: string[];
  maxDepth?: number; // NEW: Limit tree traversal depth
}
```

#### Solution 2: Add FigJam-Specific Filter
```typescript
// New tool specifically for extracting sticky notes
export interface GetStickyNotesArgs {
  figmaUrl: string;
  nodeId?: string; // Optional: filter to specific section
}
```

This would return ONLY sticky note text content, avoiding all the layout data.

**Benefits:**
- ✅ AI can get summaries without hitting token limits
- ✅ More efficient for specific use cases (like extracting notes)
- ✅ Reduces token cost

---

### Priority 3: Add Batch Operations for Stickies

#### Proposed New Tool: `get_sticky_notes`

```typescript
{
  name: 'get_sticky_notes',
  description: 'Extract all sticky note content from a FigJam file (text only)',
  inputSchema: {
    type: 'object',
    properties: {
      figmaUrl: {
        type: 'string',
        description: 'FigJam file URL'
      },
      nodeId: {
        type: 'string',
        description: 'Optional: Only get stickies in this frame/section'
      },
      includePosition: {
        type: 'boolean',
        description: 'Include x,y coordinates (default: false)'
      }
    },
    required: ['figmaUrl']
  }
}
```

**Output Format:**
```json
{
  "stickies": [
    {
      "id": "2:1595",
      "text": "The user selects \"likely RON\"",
      "author": "brad.kaes",
      "position": { "x": -480, "y": -1888 } // Optional
    },
    // ... more stickies
  ],
  "count": 35,
  "summary": "35 sticky notes found"
}
```

**Benefits:**
- ✅ Purpose-built for AI note extraction
- ✅ Minimal token usage
- ✅ Fast response times
- ✅ Perfect for summarization tasks

---

### Priority 4: Better Error Messages

#### Current Error:
```
Invalid Figma URL: Could not extract Figma file ID from URL
```

#### Improved Error:
```
Invalid Figma URL: Could not extract file ID from URL.

Supported formats:
  • https://www.figma.com/file/FILE_ID/...
  • https://www.figma.com/board/FILE_ID/... (FigJam)
  • https://www.figma.com/design/FILE_ID/...
  • https://www.figma.com/proto/FILE_ID/...

Your URL: https://www.figma.com/board/Kn6BBKnGCkv6v2xbQA1tqg/...

Try: https://www.figma.com/file/Kn6BBKnGCkv6v2xbQA1tqg
```

**Benefits:**
- ✅ AI understands what went wrong
- ✅ AI can self-correct
- ✅ Shows valid examples

---

### Priority 5: Add `get_file_summary` Tool

#### Proposed Tool:
```typescript
{
  name: 'get_file_summary',
  description: 'Get a high-level summary of a Figma/FigJam file without full node tree',
  inputSchema: {
    type: 'object',
    properties: {
      figmaUrl: { type: 'string' }
    }
  }
}
```

**Output:**
```json
{
  "name": "Signing Workflows",
  "editorType": "figjam",
  "lastModified": "2025-10-15T15:48:49Z",
  "pages": [
    {
      "id": "0:1",
      "name": "Page 1",
      "nodeCount": 120,
      "nodeTypes": {
        "STICKY": 35,
        "SHAPE_WITH_TEXT": 45,
        "CONNECTOR": 25,
        "FRAME": 15
      }
    }
  ],
  "totalStickies": 35,
  "totalConnectors": 25
}
```

**Benefits:**
- ✅ AI can understand file structure quickly
- ✅ Minimal tokens (~200 vs 2M)
- ✅ Helps AI decide what to query next

---

## Implementation Priority

### Phase 1: Quick Wins (1-2 hours)
1. ✅ Fix URL parsing to support `/board/`
2. ✅ Improve error messages with examples
3. ✅ Add `maxDepth` parameter to `get_node_details`

### Phase 2: FigJam-Specific Tools (2-4 hours)
4. ✅ Add `get_sticky_notes` tool
5. ✅ Add `get_file_summary` tool
6. ✅ Add FigJam node type identification in responses

### Phase 3: Advanced Features (4-8 hours)
7. Add auto-pagination for large responses
8. Add caching for repeated queries
9. Add `search_stickies` with text search

---

## Testing Recommendations

After implementing fixes, test with:

1. **Various URL formats:**
   ```
   https://www.figma.com/board/FILE_ID/...
   https://www.figma.com/file/FILE_ID/...
   https://www.figma.com/board/FILE_ID/Name?node-id=X-Y&...
   ```

2. **Large files:**
   - Files with 100+ nodes
   - Files with deep nesting (5+ levels)
   - Files with 50+ sticky notes

3. **Edge cases:**
   - Empty FigJam files
   - Files with no stickies
   - Files with only connectors
   - Private files (permission errors)

---

## Expected AI Workflow Improvement

### Before (Current):
```
AI: Let me get file info
AI: Now get node details with full... [ERROR: Too large]
AI: Let me try basic... [Still lots of data]
AI: Let me manually parse all nodes...
AI: [5+ minutes of processing]
```

### After (Improved):
```
AI: Let me get file summary
AI: I see 35 stickies, let me extract those
AI: [Uses get_sticky_notes]
AI: [Organizes into markdown in 30 seconds]
```

**Time Savings:** ~5 minutes → ~30 seconds (10x faster)
**Token Savings:** ~2M tokens → ~5K tokens (400x reduction)

---

## Alternative: AI Prompt Improvements

If code changes aren't feasible immediately, update the MCP tool descriptions:

```typescript
{
  name: 'get_node_details',
  description: `Get detailed information about a specific node.

  ⚠️ AI Note: For large FigJam files, use detailLevel='summary' first.
  For sticky note extraction, request only STICKY node types.
  Full detail may exceed token limits on complex pages.`,
  // ...
}
```

This gives AI guidance on how to avoid errors.

---

## Conclusion

The most impactful improvements are:

1. **Fix `/board/` URL parsing** (10 lines of code, huge UX improvement)
2. **Add `get_sticky_notes` tool** (Purpose-built for common AI task)
3. **Better error messages** (Self-service problem solving)

These three changes would eliminate both errors encountered and make the MCP 10x more efficient for AI workflows.
