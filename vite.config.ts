import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Runes mode for the library and the showcase; dependencies decide for themselves.
				runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
			},
			adapter: adapter({ pages: 'build', assets: 'build', precompress: true, strict: false }),
			alias: {
				// The live examples import the published package name; resolve it to the local source.
				'@atom-forge/ui/theme.css': 'src/lib/core/theme.css',
				'@atom-forge/ui': 'src/lib/index.ts'
			}
		})
	]
});
