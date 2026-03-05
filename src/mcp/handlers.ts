/**
 * MCP Tool handlers for the Figma MCP server
 */
import { 
  CallToolRequestSchema,
  ErrorCode, 
  McpError
} from '@modelcontextprotocol/sdk/types.js';
import {
  FigmaTool,
  ValidateTokenArgs,
  GetFileInfoArgs,
  GetNodeDetailsArgs,
  ExtractStylesArgs,
  GetAssetsArgs,
  CreateFrameArgs,
  CreateShapeArgs,
  CreateTextArgs,
  CreateComponentArgs,
  CreateComponentInstanceArgs,
  UpdateNodeArgs,
  SetFillArgs,
  SetStrokeArgs,
  SetEffectsArgs,
  SmartCreateElementArgs,
  DeleteNodeArgs,
  UpdateTableCellArgs
} from '../core/types.js';
import { ModeManager } from '../mode-manager.js';
import { ConfigManager } from '../core/config.js';
import { Logger, createLogger } from '../core/logger.js';

/**
 * MCP Tool handlers for the Figma MCP server
 */
export class ToolHandlers {
  private modeManager: ModeManager;
  private configManager: ConfigManager;
  private logger: Logger;
  
  /**
   * Create new Tool Handlers
   * @param modeManager Mode manager
   * @param configManager Configuration manager
   */
  constructor(modeManager: ModeManager, configManager: ConfigManager) {
    this.modeManager = modeManager;
    this.configManager = configManager;
    this.logger = createLogger('ToolHandlers', configManager);
    
    this.logger.debug('Tool Handlers initialized');
  }
  
  /**
   * Handle a tool call
   * @param request Tool call request
   * @returns Tool call response
   */
  async handleToolCall(request: any): Promise<any> {
    try {
      const toolName = request.params.name;
      const args = request.params.arguments as Record<string, unknown>;
      
      this.logger.debug(`Handling tool call: ${toolName}`, args);
      
      // Validate that arguments is an object
      if (!args || typeof args !== 'object') {
        throw new McpError(ErrorCode.InvalidParams, 'Arguments must be an object');
      }
      
      // Handle the tool call based on the tool name
      switch (toolName) {
        // Readonly mode tools
        case FigmaTool.VALIDATE_TOKEN:
          return await this.validateToken({
            figmaUrl: args.figmaUrl as string
          });
        case FigmaTool.GET_FILE_INFO:
          return await this.getFileInfo({
            figmaUrl: args.figmaUrl as string
          });
        case FigmaTool.GET_NODE_DETAILS:
          return await this.getNodeDetails({
            figmaUrl: args.figmaUrl as string,
            nodeId: args.nodeId as string | undefined,
            detailLevel: args.detailLevel as 'summary' | 'basic' | 'full' | undefined,
            properties: args.properties as string[] | undefined
          });
        case FigmaTool.EXTRACT_STYLES:
          return await this.extractStyles({
            figmaUrl: args.figmaUrl as string
          });
        case FigmaTool.GET_ASSETS:
          return await this.getAssets({
            figmaUrl: args.figmaUrl as string,
            nodeId: args.nodeId as string | undefined,
            format: args.format as 'jpg' | 'png' | 'svg' | 'pdf' | undefined,
            scale: args.scale as number | undefined
          });
        case FigmaTool.GET_VARIABLES:
          return await this.getVariables({
            figmaUrl: args.figmaUrl as string
          });
        case FigmaTool.IDENTIFY_COMPONENTS:
          return await this.identifyComponents({
            figmaUrl: args.figmaUrl as string,
            nodeId: args.nodeId as string | undefined
          });
        case FigmaTool.DETECT_VARIANTS:
          return await this.detectVariants({
            figmaUrl: args.figmaUrl as string
          });
        case FigmaTool.DETECT_RESPONSIVE:
          return await this.detectResponsive({
            figmaUrl: args.figmaUrl as string
          });
          
        // Write mode tools
        case FigmaTool.SWITCH_TO_WRITE_MODE:
          return await this.switchToWriteMode({
            prompt: args.prompt as string | undefined
          });
        case FigmaTool.CREATE_FRAME:
          return await this.createFrame({
            parentNodeId: args.parentNodeId as string,
            name: args.name as string,
            x: args.x as number,
            y: args.y as number,
            width: args.width as number,
            height: args.height as number
          });
        case FigmaTool.CREATE_SHAPE:
          return await this.createShape({
            parentNodeId: args.parentNodeId as string,
            type: args.type as 'rectangle' | 'ellipse' | 'polygon',
            name: args.name as string,
            x: args.x as number,
            y: args.y as number,
            width: args.width as number,
            height: args.height as number,
            fill: args.fill as any,
            cornerRadius: args.cornerRadius as number | undefined,
            points: args.points as number | undefined
          });
        case FigmaTool.CREATE_TEXT:
          return await this.createText({
            parentNodeId: args.parentNodeId as string,
            name: args.name as string,
            x: args.x as number,
            y: args.y as number,
            width: args.width as number,
            height: args.height as number,
            characters: args.characters as string,
            style: args.style as any
          });
        case FigmaTool.CREATE_COMPONENT:
          return await this.createComponent({
            parentNodeId: args.parentNodeId as string,
            name: args.name as string,
            x: args.x as number,
            y: args.y as number,
            width: args.width as number,
            height: args.height as number,
            childrenData: args.childrenData as any[] | undefined
          });
        case FigmaTool.CREATE_COMPONENT_INSTANCE:
          return await this.createComponentInstance({
            parentNodeId: args.parentNodeId as string,
            componentKey: args.componentKey as string,
            name: args.name as string,
            x: args.x as number,
            y: args.y as number,
            scaleX: args.scaleX as number | undefined,
            scaleY: args.scaleY as number | undefined
          });
        case FigmaTool.UPDATE_NODE:
          return await this.updateNode({
            nodeId: args.nodeId as string,
            properties: args.properties as any
          });
        case FigmaTool.DELETE_NODE:
          return await this.deleteNode({
            nodeId: args.nodeId as string
          });
        case FigmaTool.SET_FILL:
          return await this.setFill({
            nodeId: args.nodeId as string,
            fill: args.fill as any
          });
        case FigmaTool.SET_STROKE:
          return await this.setStroke({
            nodeId: args.nodeId as string,
            stroke: args.stroke as any,
            strokeWeight: args.strokeWeight as number | undefined
          });
        case FigmaTool.SET_EFFECTS:
          return await this.setEffects({
            nodeId: args.nodeId as string,
            effects: args.effects as any[]
          });
        case FigmaTool.SMART_CREATE_ELEMENT:
          return await this.smartCreateElement({
            parentNodeId: args.parentNodeId as string,
            type: args.type as string,
            name: args.name as string,
            x: args.x as number,
            y: args.y as number,
            width: args.width as number,
            height: args.height as number,
            properties: args.properties as any
          });
        case FigmaTool.LIST_AVAILABLE_COMPONENTS:
          return await this.listAvailableComponents();
        case FigmaTool.UPDATE_TABLE_CELL:
          return await this.updateTableCell({
            tableId: args.tableId as string,
            rowIndex: args.rowIndex as number,
            columnIndex: args.columnIndex as number,
            text: args.text as string | undefined,
            fill: args.fill as any
          });

        case FigmaTool.CONVERT_TO_COMPONENT:
          return await this.convertToComponent({
            nodeId: args.nodeId as string,
            name: args.name as string | undefined
          });

        // Semantic abstraction layer tools
        case FigmaTool.SEMANTIC_CREATE_CONTAINER:
          return await this.semanticCreateContainer(args);
        case FigmaTool.SEMANTIC_CREATE_CARD:
          return await this.semanticCreateCard(args);
        case FigmaTool.SEMANTIC_CREATE_HEADING:
          return await this.semanticCreateHeading(args);
        case FigmaTool.SEMANTIC_CREATE_TEXT:
          return await this.semanticCreateText(args);
        case FigmaTool.SEMANTIC_CREATE_BUTTON:
          return await this.semanticCreateButton(args);
        case FigmaTool.SEMANTIC_ADD_CHILD:
          return await this.semanticAddChild(args);

        default:
          throw new McpError(
            ErrorCode.MethodNotFound,
            `Unknown tool: ${toolName}`
          );
      }
    } catch (error) {
      this.logger.error(`Error handling tool call: ${request.params.name}`, error);
      
      if (error instanceof McpError) {
        throw error;
      }
      
      throw new McpError(
        ErrorCode.InternalError,
        `Unexpected error: ${(error as Error).message}`
      );
    }
  }
  
  /**
   * Validate token
   * @param args Validate token arguments
   * @returns Validation result
   */
  private async validateToken(args: ValidateTokenArgs): Promise<any> {
    try {
      this.logger.debug(`Validating token for ${args.figmaUrl}`);
      
      // Get the design manager from the mode manager
      const designManager = this.modeManager.getReadonlyModeClient();
      
      // Use getFileInfo to validate token
      await designManager.getFileInfo(args.figmaUrl);
      
      return {
        content: [
          {
            type: 'text',
            text: `Token validation successful. You have access to this Figma file.`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error validating token for ${args.figmaUrl}`, error);
      
      return {
        content: [
          {
            type: 'text',
            text: `Token validation failed. You do not have access to this Figma file.`,
          },
        ],
        isError: true,
      };
    }
  }
  
  /**
   * Get file info
   * @param args Get file info arguments
   * @returns File info
   */
  private async getFileInfo(args: GetFileInfoArgs): Promise<any> {
    try {
      this.logger.debug(`Getting file info for ${args.figmaUrl}`);
      
      // Get the design manager from the mode manager
      const designManager = this.modeManager.getReadonlyModeClient();
      
      // Get file info
      const fileInfo = await designManager.getFileInfo(args.figmaUrl);
      
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(fileInfo, null, 2),
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error getting file info for ${args.figmaUrl}`, error);
      throw error;
    }
  }
  
  /**
   * Get node details
   * @param args Get node details arguments
   * @returns Node details
   */
  private async getNodeDetails(args: GetNodeDetailsArgs): Promise<any> {
    try {
      this.logger.debug(`Getting node details for ${args.figmaUrl}`);
      
      // Get the design manager from the mode manager
      const designManager = this.modeManager.getReadonlyModeClient();
      
      // Get node details
      const nodeDetails = await designManager.getNodeDetails(
        args.figmaUrl,
        args.nodeId,
        args.detailLevel,
        args.properties
      );
      
      // Add a note about the detail level in the response
      let responseText = '';
      if (args.detailLevel === 'summary') {
        responseText = 'Node details (summary level - showing essential properties only):\n\n';
      } else if (args.detailLevel === 'basic') {
        responseText = 'Node details (basic level - showing common properties with limited depth):\n\n';
      } else if (args.detailLevel === 'full') {
        responseText = 'Node details (full level - showing all properties):\n\n';
      } else if (args.properties) {
        responseText = `Node details (custom properties: ${args.properties.join(', ')}):\n\n`;
      } else {
        responseText = 'Node details (basic level):\n\n';
      }
      
      responseText += JSON.stringify(nodeDetails, null, 2);
      
      return {
        content: [
          {
            type: 'text',
            text: responseText,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error getting node details for ${args.figmaUrl}`, error);
      
      if (error instanceof Error && error.message.includes('Node not found')) {
        throw new McpError(
          ErrorCode.InvalidRequest,
          `Node not found: ${error.message}`
        );
      }
      
      throw error;
    }
  }
  
  /**
   * Extract styles
   * @param args Extract styles arguments
   * @returns Extracted styles
   */
  private async extractStyles(args: ExtractStylesArgs): Promise<any> {
    try {
      this.logger.debug(`Extracting styles for ${args.figmaUrl}`);
      
      // Get the design manager from the mode manager
      const designManager = this.modeManager.getReadonlyModeClient();
      
      // Extract styles
      const styles = await designManager.extractStyles(args.figmaUrl);
      
      // Format styles as object
      const formattedStyles = designManager.formatStylesAsObject(styles);
      
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(formattedStyles, null, 2),
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error extracting styles for ${args.figmaUrl}`, error);
      throw error;
    }
  }
  
  /**
   * Get assets
   * @param args Get assets arguments
   * @returns Assets
   */
  private async getAssets(args: GetAssetsArgs): Promise<any> {
    try {
      this.logger.debug(`Getting assets for ${args.figmaUrl}`);
      
      // Get the design manager from the mode manager
      const designManager = this.modeManager.getReadonlyModeClient();
      
      // Get assets
      const images = await designManager.getAssets(
        args.figmaUrl,
        args.nodeId,
        args.format,
        args.scale
      );
      
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(images, null, 2),
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error getting assets for ${args.figmaUrl}`, error);
      throw error;
    }
  }
  
  /**
   * Get variables
   * @param args Get variables arguments
   * @returns Variables
   */
  private async getVariables(args: { figmaUrl: string }): Promise<any> {
    try {
      this.logger.debug(`Getting variables for ${args.figmaUrl}`);
      
      // Get the design manager from the mode manager
      const designManager = this.modeManager.getReadonlyModeClient();
      
      // Get variables
      const variables = await designManager.getVariables(args.figmaUrl);
      
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(variables, null, 2),
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error getting variables for ${args.figmaUrl}`, error);
      throw error;
    }
  }
  
  /**
   * Identify components
   * @param args Identify components arguments
   * @returns Identified components
   */
  private async identifyComponents(args: { figmaUrl: string; nodeId?: string; maxDepth?: number; nodeTypes?: string[]; limit?: number }): Promise<any> {
    try {
      this.logger.debug(`Identifying components for ${args.figmaUrl}`);
      
      // Get the design manager from the mode manager
      const designManager = this.modeManager.getReadonlyModeClient();
      
      // Identify components
      const components = await designManager.identifyUIComponents(
        args.figmaUrl,
        args.nodeId,
        args.maxDepth,
        args.nodeTypes,
        args.limit
      );
      
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(components, null, 2),
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error identifying components for ${args.figmaUrl}`, error);
      throw error;
    }
  }
  
  /**
   * Detect variants
   * @param args Detect variants arguments
   * @returns Detected variants
   */
  private async detectVariants(args: { figmaUrl: string }): Promise<any> {
    try {
      this.logger.debug(`Detecting variants for ${args.figmaUrl}`);
      
      // Get the design manager from the mode manager
      const designManager = this.modeManager.getReadonlyModeClient();
      
      // Detect variants
      const variants = await designManager.detectComponentVariants(args.figmaUrl);
      
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(variants, null, 2),
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error detecting variants for ${args.figmaUrl}`, error);
      throw error;
    }
  }
  
  /**
   * Detect responsive components
   * @param args Detect responsive components arguments
   * @returns Detected responsive components
   */
  private async detectResponsive(args: { figmaUrl: string }): Promise<any> {
    try {
      this.logger.debug(`Detecting responsive components for ${args.figmaUrl}`);
      
      // Get the design manager from the mode manager
      const designManager = this.modeManager.getReadonlyModeClient();
      
      // Detect responsive components
      const responsiveComponents = await designManager.detectResponsiveComponents(args.figmaUrl);
      
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(responsiveComponents, null, 2),
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error detecting responsive components for ${args.figmaUrl}`, error);
      throw error;
    }
  }
  
  /**
   * Switch to write mode (connect to Figma plugin)
   * @param args Switch to write mode arguments
   * @returns Switch result
   */
  private async switchToWriteMode(args: { prompt?: string }): Promise<any> {
    try {
      this.logger.debug('Connecting to Figma plugin...');
      console.log('[ToolHandlers] Connecting to Figma plugin...');

      // Check if already connected
      if (this.modeManager.isPluginConnected()) {
        console.log('[ToolHandlers] Plugin already connected');
        return {
          content: [
            {
              type: 'text',
              text: 'Plugin already connected. You can now create and update designs while also reading file info.',
            },
          ],
        };
      }

      // Start the plugin bridge (WebSocket server)
      console.log('[ToolHandlers] Starting plugin bridge...');
      const success = await this.modeManager.connectPlugin();

      if (!success) {
        console.log('[ToolHandlers] Failed to start plugin bridge');
        return {
          content: [
            {
              type: 'text',
              text: 'Failed to start plugin bridge. Please check the server logs.',
            },
          ],
          isError: true,
        };
      }

      // Wait for the plugin to connect with a timeout
      console.log('[ToolHandlers] Plugin bridge started, waiting for plugin to connect...');

      let connected = false;
      let attempts = 0;
      const maxAttempts = 10; // Try up to 10 times (10 seconds)

      while (!connected && attempts < maxAttempts) {
        console.log(`[ToolHandlers] Connection attempt ${attempts + 1}/${maxAttempts}`);

        if (this.modeManager.isPluginConnected()) {
          connected = true;
          console.log('[ToolHandlers] Plugin connected successfully');
          break;
        }

        // Wait for 1 second before checking again
        await new Promise(resolve => setTimeout(resolve, 1000));
        attempts++;
      }

      // Use custom prompt if provided, otherwise use default
      const promptText = args.prompt || '';

      if (connected) {
        return {
          content: [
            {
              type: 'text',
              text: `Successfully switched to write mode. ${promptText}`,
            },
          ],
        };
      } else {
        // Plugin bridge is running but plugin hasn't connected yet
        // This is OK - the user just needs to start the plugin in Figma
        return {
          content: [
            {
              type: 'text',
              text: `Write mode enabled. Please open Figma and run the "Figma MCP Bridge" plugin to connect. ${promptText}`,
            },
          ],
        };
      }
    } catch (error) {
      this.logger.error('Error connecting to plugin', error);
      console.error('[ToolHandlers] Error connecting to plugin:', error);
      throw error;
    }
  }
  
  /**
   * Create frame
   * @param args Create frame arguments
   * @returns Created frame
   */
  private async createFrame(args: CreateFrameArgs): Promise<any> {
    try {
      this.logger.debug(`Creating frame: ${args.name}`);
      
      // Check if in write mode
      this.ensurePluginConnected();
      
      // Get the design creator from the mode manager
      const designCreator = this.modeManager.getWriteModeBridge();
      
      // Create frame
      const frameId = await designCreator.createFrame(args);
      
      return {
        content: [
          {
            type: 'text',
            text: `Created frame "${args.name}" with ID ${frameId}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error creating frame: ${args.name}`, error);
      throw error;
    }
  }
  
  /**
   * Create shape
   * @param args Create shape arguments
   * @returns Created shape
   */
  private async createShape(args: CreateShapeArgs): Promise<any> {
    try {
      this.logger.debug(`Creating shape: ${args.name} (${args.type})`);
      
      // Check if in write mode
      this.ensurePluginConnected();
      
      // Get the design creator from the mode manager
      const designCreator = this.modeManager.getWriteModeBridge();
      
      // Create shape
      const shapeId = await designCreator.createShape(args);
      
      return {
        content: [
          {
            type: 'text',
            text: `Created ${args.type} "${args.name}" with ID ${shapeId}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error creating shape: ${args.name}`, error);
      throw error;
    }
  }
  
  /**
   * Create text
   * @param args Create text arguments
   * @returns Created text
   */
  private async createText(args: CreateTextArgs): Promise<any> {
    try {
      this.logger.debug(`Creating text: ${args.name}`);
      
      // Check if in write mode
      this.ensurePluginConnected();
      
      // Get the design creator from the mode manager
      const designCreator = this.modeManager.getWriteModeBridge();
      
      // Create text
      const textId = await designCreator.createText(args);
      
      return {
        content: [
          {
            type: 'text',
            text: `Created text element "${args.name}" with ID ${textId}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error creating text: ${args.name}`, error);
      throw error;
    }
  }
  
  /**
   * Create component
   * @param args Create component arguments
   * @returns Created component
   */
  private async createComponent(args: CreateComponentArgs): Promise<any> {
    try {
      this.logger.debug(`Creating component: ${args.name}`);
      
      // Check if in write mode
      this.ensurePluginConnected();
      
      // Get the design creator from the mode manager
      const designCreator = this.modeManager.getWriteModeBridge();
      
      // Create component
      const result = await designCreator.createComponent(args);
      
      return {
        content: [
          {
            type: 'text',
            text: `Created component "${args.name}" with ID ${result.id} and key ${result.key}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error creating component: ${args.name}`, error);
      throw error;
    }
  }
  
  /**
   * Create component instance
   * @param args Create component instance arguments
   * @returns Created component instance
   */
  private async createComponentInstance(args: CreateComponentInstanceArgs): Promise<any> {
    try {
      this.logger.debug(`Creating component instance: ${args.name}`);
      
      // Check if in write mode
      this.ensurePluginConnected();
      
      // Get the design creator from the mode manager
      const designCreator = this.modeManager.getWriteModeBridge();
      
      // Create component instance
      const instanceId = await designCreator.createComponentInstance(args);
      
      return {
        content: [
          {
            type: 'text',
            text: `Created component instance "${args.name}" with ID ${instanceId}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error creating component instance: ${args.name}`, error);
      throw error;
    }
  }
  
  /**
   * Update node
   * @param args Update node arguments
   * @returns Update result
   */
  private async updateNode(args: UpdateNodeArgs): Promise<any> {
    try {
      this.logger.debug(`Updating node: ${args.nodeId}`);
      
      // Check if in write mode
      this.ensurePluginConnected();
      
      // Get the design creator from the mode manager
      const designCreator = this.modeManager.getWriteModeBridge();
      
      // Update node
      await designCreator.updateNode(args);
      
      return {
        content: [
          {
            type: 'text',
            text: `Updated node with ID ${args.nodeId}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error updating node: ${args.nodeId}`, error);
      throw error;
    }
  }
  
  /**
   * Delete node
   * @param args Delete node arguments
   * @returns Delete result
   */
  private async deleteNode(args: DeleteNodeArgs): Promise<any> {
    try {
      this.logger.debug(`Deleting node: ${args.nodeId}`);
      
      // Check if in write mode
      this.ensurePluginConnected();
      
      // Get the design creator from the mode manager
      const designCreator = this.modeManager.getWriteModeBridge();
      
      // Delete node
      await designCreator.deleteNode(args);
      
      return {
        content: [
          {
            type: 'text',
            text: `Deleted node with ID ${args.nodeId}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error deleting node: ${args.nodeId}`, error);
      throw error;
    }
  }
  
  /**
   * Set fill
   * @param args Set fill arguments
   * @returns Set fill result
   */
  private async setFill(args: SetFillArgs): Promise<any> {
    try {
      this.logger.debug(`Setting fill for node: ${args.nodeId}`);
      
      // Check if in write mode
      this.ensurePluginConnected();
      
      // Get the design creator from the mode manager
      const designCreator = this.modeManager.getWriteModeBridge();
      
      // Set fill
      await designCreator.setFill(args);
      
      return {
        content: [
          {
            type: 'text',
            text: `Set fill on node with ID ${args.nodeId}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error setting fill for node: ${args.nodeId}`, error);
      throw error;
    }
  }
  
  /**
   * Set stroke
   * @param args Set stroke arguments
   * @returns Set stroke result
   */
  private async setStroke(args: SetStrokeArgs): Promise<any> {
    try {
      this.logger.debug(`Setting stroke for node: ${args.nodeId}`);
      
      // Check if in write mode
      this.ensurePluginConnected();
      
      // Get the design creator from the mode manager
      const designCreator = this.modeManager.getWriteModeBridge();
      
      // Set stroke
      await designCreator.setStroke(args);
      
      return {
        content: [
          {
            type: 'text',
            text: `Set stroke on node with ID ${args.nodeId}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error setting stroke for node: ${args.nodeId}`, error);
      throw error;
    }
  }
  
  /**
   * Set effects
   * @param args Set effects arguments
   * @returns Set effects result
   */
  private async setEffects(args: SetEffectsArgs): Promise<any> {
    try {
      this.logger.debug(`Setting effects for node: ${args.nodeId}`);
      
      // Check if in write mode
      this.ensurePluginConnected();
      
      // Get the design creator from the mode manager
      const designCreator = this.modeManager.getWriteModeBridge();
      
      // Set effects
      await designCreator.setEffects(args);
      
      return {
        content: [
          {
            type: 'text',
            text: `Set effects on node with ID ${args.nodeId}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error setting effects for node: ${args.nodeId}`, error);
      throw error;
    }
  }
  
  /**
   * Smart create element
   * @param args Smart create element arguments
   * @returns Smart create element result
   */
  private async smartCreateElement(args: SmartCreateElementArgs): Promise<any> {
    try {
      this.logger.debug(`Smart creating element: ${args.name} (${args.type})`);
      
      // Check if in write mode
      this.ensurePluginConnected();
      
      // Get the design creator from the mode manager
      const designCreator = this.modeManager.getWriteModeBridge();
      
      // Smart create element
      const elementId = await designCreator.smartCreateElement(args);
      
      return {
        content: [
          {
            type: 'text',
            text: `Created ${args.type} element "${args.name}" with ID ${elementId}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error smart creating element: ${args.name}`, error);
      throw error;
    }
  }
  
  /**
   * List available components
   * @returns Available components
   */
  private async listAvailableComponents(): Promise<any> {
    try {
      this.logger.debug('Listing available components');
      
      // Check if in write mode
      this.ensurePluginConnected();
      
      // Get the design creator from the mode manager
      const designCreator = this.modeManager.getWriteModeBridge();
      
      // List available components
      const components = await designCreator.listAvailableComponents();
      
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(components, null, 2),
          },
        ],
      };
    } catch (error) {
      this.logger.error('Error listing available components', error);
      throw error;
    }
  }

  /**
   * Update table cell
   * @param args Update table cell arguments
   * @returns Update result
   */
  private async updateTableCell(args: UpdateTableCellArgs): Promise<any> {
    try {
      this.logger.debug(`Updating table cell at [${args.rowIndex}, ${args.columnIndex}]`);

      // Check if in write mode
      this.ensurePluginConnected();

      // Get the design creator from the mode manager
      const designCreator = this.modeManager.getWriteModeBridge();

      // Update table cell
      await designCreator.updateTableCell(args);

      return {
        content: [
          {
            type: 'text',
            text: `Updated table cell at row ${args.rowIndex}, column ${args.columnIndex}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error updating table cell at [${args.rowIndex}, ${args.columnIndex}]`, error);
      throw error;
    }
  }

  private async convertToComponent(args: { nodeId: string; name?: string }): Promise<any> {
    try {
      this.logger.debug(`Converting node ${args.nodeId} to component`);

      // Check if plugin is connected
      this.ensurePluginConnected();

      // Get the design creator from the mode manager
      const designCreator = this.modeManager.getWriteModeBridge();

      // Convert to component via plugin
      const result = await designCreator.pluginBridge.sendCommand('convert-to-component', {
        nodeId: args.nodeId,
        name: args.name
      });

      return {
        content: [
          {
            type: 'text',
            text: `Converted node to component "${result.name}" with ID ${result.id} and key ${result.key}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error converting node ${args.nodeId} to component`, error);
      throw error;
    }
  }

  /**
   * Ensure plugin is connected for write operations
   * @throws Error if plugin is not connected
   */
  private ensurePluginConnected(): void {
    if (!this.modeManager.isPluginConnected()) {
      throw new McpError(
        ErrorCode.InvalidRequest,
        'Plugin not connected. Please use switch_to_write_mode first, then start the "Figma MCP Bridge" plugin in Figma.'
      );
    }
  }

  // ============================================
  // SEMANTIC ABSTRACTION LAYER HANDLERS
  // ============================================

  /**
   * Create a semantic container with auto-layout
   */
  private async semanticCreateContainer(args: Record<string, unknown>): Promise<any> {
    try {
      this.logger.debug(`Creating semantic container: ${args.name}`);
      this.ensurePluginConnected();

      const designCreator = this.modeManager.getWriteModeBridge();
      const result = await designCreator.pluginBridge.sendCommand('semantic-create-container', args);

      return {
        content: [
          {
            type: 'text',
            text: `Created container "${result.name}" with ID ${result.id}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error creating semantic container: ${args.name}`, error);
      throw error;
    }
  }

  /**
   * Create a semantic card component
   */
  private async semanticCreateCard(args: Record<string, unknown>): Promise<any> {
    try {
      this.logger.debug(`Creating semantic card: ${args.name}`);
      this.ensurePluginConnected();

      const designCreator = this.modeManager.getWriteModeBridge();
      const result = await designCreator.pluginBridge.sendCommand('semantic-create-card', args);

      return {
        content: [
          {
            type: 'text',
            text: `Created card "${result.name}" with ID ${result.id}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error creating semantic card: ${args.name}`, error);
      throw error;
    }
  }

  /**
   * Create a semantic heading
   */
  private async semanticCreateHeading(args: Record<string, unknown>): Promise<any> {
    try {
      this.logger.debug(`Creating semantic heading: ${args.text}`);
      this.ensurePluginConnected();

      const designCreator = this.modeManager.getWriteModeBridge();
      const result = await designCreator.pluginBridge.sendCommand('semantic-create-heading', args);

      return {
        content: [
          {
            type: 'text',
            text: `Created heading with ID ${result.id}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error creating semantic heading`, error);
      throw error;
    }
  }

  /**
   * Create semantic body text
   */
  private async semanticCreateText(args: Record<string, unknown>): Promise<any> {
    try {
      this.logger.debug(`Creating semantic text: ${args.text}`);
      this.ensurePluginConnected();

      const designCreator = this.modeManager.getWriteModeBridge();
      const result = await designCreator.pluginBridge.sendCommand('semantic-create-text', args);

      return {
        content: [
          {
            type: 'text',
            text: `Created text with ID ${result.id}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error creating semantic text`, error);
      throw error;
    }
  }

  /**
   * Create a semantic button
   */
  private async semanticCreateButton(args: Record<string, unknown>): Promise<any> {
    try {
      this.logger.debug(`Creating semantic button: ${args.label}`);
      this.ensurePluginConnected();

      const designCreator = this.modeManager.getWriteModeBridge();
      const result = await designCreator.pluginBridge.sendCommand('semantic-create-button', args);

      return {
        content: [
          {
            type: 'text',
            text: `Created button "${result.name}" with ID ${result.id}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error creating semantic button: ${args.label}`, error);
      throw error;
    }
  }

  /**
   * Add a child to a container
   */
  private async semanticAddChild(args: Record<string, unknown>): Promise<any> {
    try {
      this.logger.debug(`Adding child ${args.childId} to parent ${args.parentId}`);
      this.ensurePluginConnected();

      const designCreator = this.modeManager.getWriteModeBridge();
      const result = await designCreator.pluginBridge.sendCommand('semantic-add-child', args);

      return {
        content: [
          {
            type: 'text',
            text: `Added child ${result.childId} to parent ${result.parentId}`,
          },
        ],
      };
    } catch (error) {
      this.logger.error(`Error adding child to parent`, error);
      throw error;
    }
  }
}