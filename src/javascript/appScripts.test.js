import {existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {jahia} from '../../package.json';

// The app-shell logs an error for each script that a module declares and does not contain. The
// remote entry is left out: it is a build output.
describe('scripts declared to the app-shell', () => {
    it('declares only app scripts that the module contains', () => {
        const declared = Object.values(jahia.apps ?? {}).flat();
        const missing = declared.filter(script => !existsSync(resolve('src/main/resources', script)));

        expect(missing).toEqual([]);
    });

    it('still declares its remote entry', () => {
        expect(jahia.remotes.jahia).toBe('javascript/apps/remoteEntry.js');
    });
});
