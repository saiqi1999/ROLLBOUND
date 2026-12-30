// Retain the old command, but build the same Vite entries as Pages.
// A separately bundled version would fork the workshop navigation and draft.
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
execFileSync(process.platform==='win32'?'npm.cmd':'npm',['run','build'],{
 cwd:fileURLToPath(new URL('../../',import.meta.url)),stdio:'inherit'
})
