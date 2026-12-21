require('esbuild').buildSync({entryPoints:['src/main.jsx'],bundle:true,minify:true,outfile:'public/app.js',legalComments:'inline'})
