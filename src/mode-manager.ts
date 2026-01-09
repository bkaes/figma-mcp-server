/**
 * Mode Manager for the Figma MCP server
 *
 * Manages access to both the REST API client (for reading) and the Plugin Bridge (for writing).
 * Both can be used simultaneously - there's no exclusive "mode" anymore.
 *
 * - REST API: Always available for reading file info, styles, components, etc.
 * - Plugin Bridge: Available when the Figma plugin is connected (for creating/modifying designs)
 */
import { EventEmitter } from 'events';
import { ConfigManager } from './core/config.js';
import { Logger, createLogger } from './core/logger.js';

/**
 * Plugin connection event
 */
export interface PluginConnectionEvent {
  connected: boolean;
  timestamp: Date;
}

/**
 * Mode Manager events
 */
export enum ModeManagerEvent {
  PLUGIN_CONNECTED = 'plugin-connected',
  PLUGIN_DISCONNECTED = 'plugin-disconnected',
  PLUGIN_CONNECTION_FAILED = 'plugin-connection-failed'
}

/**
 * Mode Manager class
 *
 * Provides access to both readonly (REST API) and write (Plugin) capabilities.
 * These are not mutually exclusive - you can read from the API while also
 * having the plugin connected for writes.
 */
export class ModeManager extends EventEmitter {
  private logger: Logger;
  private configManager: ConfigManager;
  private writeModeBridge: any | null = null;
  private readonlyModeClient: any | null = null;
  private pluginConnected: boolean = false;

  /**
   * Create a new Mode Manager
   * @param configManager Configuration manager
   */
  constructor(configManager: ConfigManager) {
    super();
    this.configManager = configManager;
    this.logger = createLogger('ModeManager', configManager);

    this.logger.info('ModeManager initialized - ready for both read and write operations');
  }

  /**
   * Check if the plugin is connected
   * @returns True if the plugin bridge is connected
   */
  public isPluginConnected(): boolean {
    if (!this.writeModeBridge || !this.writeModeBridge.pluginBridge) {
      return false;
    }
    return this.writeModeBridge.pluginBridge.isConnected();
  }

  /**
   * Connect to the Figma plugin
   * Starts the WebSocket server and waits for the plugin to connect
   * @returns Promise that resolves to true if connected successfully
   */
  public async connectPlugin(): Promise<boolean> {
    if (this.isPluginConnected()) {
      this.logger.debug('Plugin already connected');
      return true;
    }

    if (!this.writeModeBridge) {
      throw new Error('Write mode bridge not initialized');
    }

    this.logger.info('Starting plugin bridge...');

    try {
      // Start the plugin bridge (WebSocket server)
      if (typeof this.writeModeBridge.start === 'function') {
        const success = await this.writeModeBridge.start();
        if (!success) {
          throw new Error('Failed to start plugin bridge');
        }
        this.logger.info('Plugin bridge started - waiting for plugin connection');
        return true;
      } else {
        throw new Error('Write mode bridge does not have a start method');
      }
    } catch (error) {
      this.logger.error('Failed to start plugin bridge', error);
      this.emit(ModeManagerEvent.PLUGIN_CONNECTION_FAILED, { error, timestamp: new Date() });
      return false;
    }
  }

  /**
   * Disconnect from the Figma plugin
   * @returns Promise that resolves when disconnected
   */
  public async disconnectPlugin(): Promise<void> {
    if (!this.writeModeBridge) {
      return;
    }

    this.logger.info('Disconnecting plugin bridge...');

    try {
      if (typeof this.writeModeBridge.stop === 'function') {
        await this.writeModeBridge.stop();
      }
      this.pluginConnected = false;
      this.emit(ModeManagerEvent.PLUGIN_DISCONNECTED, { timestamp: new Date() });
      this.logger.info('Plugin bridge disconnected');
    } catch (error) {
      this.logger.warn('Error disconnecting plugin bridge', error);
    }
  }

  /**
   * Set the write mode bridge
   * @param bridge Write mode bridge
   */
  public setWriteModeBridge(bridge: any): void {
    this.writeModeBridge = bridge;
  }

  /**
   * Set the readonly mode client
   * @param client Readonly mode client (REST API)
   */
  public setReadonlyModeClient(client: any): void {
    this.readonlyModeClient = client;
  }

  /**
   * Get the readonly mode client (REST API)
   * Always available - does not depend on plugin connection
   * @returns Readonly mode client
   * @throws Error if client not initialized
   */
  public getReadonlyModeClient(): any {
    if (!this.readonlyModeClient) {
      throw new Error('Readonly mode client not initialized');
    }
    return this.readonlyModeClient;
  }

  /**
   * Get the write mode bridge (Plugin connection)
   * @returns Write mode bridge
   * @throws Error if bridge not initialized or plugin not connected
   */
  public getWriteModeBridge(): any {
    if (!this.writeModeBridge) {
      throw new Error('Write mode bridge not initialized');
    }
    return this.writeModeBridge;
  }

  /**
   * Ensure the plugin is connected before performing write operations
   * @throws Error if plugin is not connected
   */
  public ensurePluginConnected(): void {
    if (!this.isPluginConnected()) {
      throw new Error(
        'Plugin not connected. Please use switch_to_write_mode to start the connection, ' +
        'then open Figma and run the "Figma MCP Bridge" plugin.'
      );
    }
  }

  // ============================================
  // DEPRECATED: Legacy mode methods for compatibility
  // These are kept for backwards compatibility but the mode concept is deprecated
  // ============================================

  /**
   * @deprecated Use isPluginConnected() instead
   */
  public getCurrentMode(): string {
    return this.isPluginConnected() ? 'write' : 'readonly';
  }

  /**
   * @deprecated The concept of exclusive modes is deprecated
   */
  public isReadonlyMode(): boolean {
    return true; // Readonly is always available
  }

  /**
   * @deprecated Use isPluginConnected() instead
   */
  public isWriteMode(): boolean {
    return this.isPluginConnected();
  }

  /**
   * @deprecated Use connectPlugin() instead
   */
  public async switchToMode(mode: string): Promise<boolean> {
    if (mode === 'write') {
      return await this.connectPlugin();
    }
    return true;
  }
}
