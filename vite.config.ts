/// <reference types="vitest/config" />
import {defineConfig} from 'vite';
import jahiaFederationPlugin from '@jahia/vite-federation-plugin';
import sbom from 'rollup-plugin-sbom';

// The federation plugin builds the remote for the app-shell (production React, emitted assets):
// Vitest runs the sources as they are, without it.
const isVitest = Boolean(process.env.VITEST);

export default defineConfig({
    build: {
        outDir: 'src/main/resources/javascript/apps'
    },
    plugins: isVitest ? [] : [
        jahiaFederationPlugin({
            exposes: {
                './init': './src/javascript/init.js'
            }
        }),
        sbom({specVersion: '1.4', rootComponentType: 'library', outDir: 'bom'})
    ],
    test: {
        environment: 'jsdom',
        globals: true,
        include: ['src/javascript/**/*.test.{js,jsx}'],
        setupFiles: ['./vitest.setup.js'],
        // Moonstone ships stylesheets that Node cannot import: let Vite process it
        server: {deps: {inline: ['@jahia/moonstone']}},
        coverage: {
            provider: 'v8',
            include: ['src/javascript/**/*.{js,jsx}'],
            // Exclude framework bootstrap / registration entrypoints and barrel
            // re-exports: these are @jahia/ui-extender + app-shell wiring with no
            // unit-testable logic (verified by the production build).
            exclude: [
                'src/javascript/index.js',
                'src/javascript/init.js',
                'src/javascript/JContentSlider.register.jsx',
                'src/javascript/**/index.js',
                'src/javascript/**/*.test.{js,jsx}'
            ],
            thresholds: {statements: 80, branches: 80, functions: 80, lines: 80},
            reporter: ['lcov', 'text-summary']
        }
    }
});
