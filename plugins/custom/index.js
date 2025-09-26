import { installDeletePageModule } from './modules/delete-page.js'

function main() {
  console.log('🚀 Custom plugin starting...')

  installDeletePageModule()
}

// Bootstrap the plugin
logseq.ready(main).catch(console.error)
