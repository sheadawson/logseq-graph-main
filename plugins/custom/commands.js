// Custom slash commands
export function registerCustomCommands() {
  // Register the custom slash command
  logseq.Editor.registerSlashCommand(
    '🚀 Custom Command',
    async () => {
      const { content, uuid } = await logseq.Editor.getCurrentBlock()

      logseq.App.showMsg(`
        [:div.p-2
          [:h2 "Custom Plugin Active"]
          [:p "Block UUID: ${uuid}"]
          [:p "Content: ${content}"]]
      `)
    }
  )

  // Register a block context menu item
  logseq.Editor.registerBlockContextMenuItem(
    '⚡ Process Block',
    ({ blockId }) => {
      logseq.App.showMsg(`Processing block: ${blockId}`)
    }
  )

  console.log('✅ Custom commands registered')
}