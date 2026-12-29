// Rebuild the stand-alone preview from web/ with node atelier/table/build-press.mjs.
// The renderer now supports props and grading directly, in the game and the preview.
import {build} from 'esbuild'
import {fileURLToPath} from 'node:url'
await build({
 absWorkingDir:fileURLToPath(new URL('../../',import.meta.url)),
 entryPoints:['atelier/table/press.js'],outfile:'public/reliquary/desk.js',
 bundle:true,format:'esm',target:'es2022',minify:true,legalComments:'inline',
 define:{'import.meta.env.BASE_URL':'"./"'}
})
