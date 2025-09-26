# Custom Logseq Plugin

A personalised Logseq plugin for custom functionality.

## Features

- Custom slash command: `/🚀 Custom Command` - Shows current block information
- Block context menu item: `⚡ Process Block` - Processes the selected block

## Installation

1. Open Logseq
2. Go to Settings → Plugins → Load unpacked plugin
3. Select this plugin directory: `/plugins/logseq-custom-plugin`
4. The plugin will be loaded and available in your graph

## Development

The plugin consists of:
- `package.json` - Plugin metadata and configuration
- `index.html` - Entry point HTML file
- `index.js` - Main plugin logic
- `README.md` - This documentation

## Customisation

Edit `index.js` to add your own custom slash commands and functionality. The Logseq API documentation provides details on available methods:
- `logseq.Editor.registerSlashCommand()` - Register custom slash commands
- `logseq.Editor.registerBlockContextMenuItem()` - Add context menu items
- `logseq.App.showMsg()` - Display messages to the user

## API Resources

- [Logseq Plugin API Documentation](https://plugins-doc.logseq.com/)
- [Plugin Sample Repository](https://github.com/logseq/logseq-plugin-samples)