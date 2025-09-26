export function installDeletePageModule () {

  // Register a command in the command palette
  logseq.Editor.registerSlashCommand(
    "delete-page",
    async () => {
      const currentPage = await logseq.Editor.getCurrentPage();
      if (currentPage) {
        const confirm = await logseq.UI.showMsg(
          `Delete page "${currentPage.originalName || currentPage.name}"?`,
          "warning",
          {timeout: 0}
        );

        if (confirm) {
          await logseq.Editor.deletePage(currentPage.name);
          logseq.UI.showMsg("Page deleted", "success");
        }
      }
    }
  );

  // Also register as keyboard shortcut
  logseq.App.registerCommandPalette(
    {
      key: "delete-current-page",
      label: "Delete current page",
      keybinding: {
        binding: "mod+shift+d",
        mode: "global"
      }
    },
    async () => {
      const currentPage = await logseq.Editor.getCurrentPage();
      if (currentPage) {
        await logseq.Editor.deletePage(currentPage.name);
      }
    }
  );
  console.log("✅ Delete page module installed")
}
