// Exercise the generated headbar calculation without a scene or WebGL context.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { Script } from 'node:vm';

for (const revision of readdirSync('clients/rs3')) {
    test(revision + ' skips empty hitmarks and interpolates health in discrete steps', () => {
        const client = readFileSync('out/rs3/' + revision + '/node_modules/.cache/html5/client.js', 'utf8');
        const start = client.indexOf(' EntityOverlay = ');
        const end = client.indexOf('\n})();', start);
        assert.ok(start > 0 && end > start);
        const overlay = client.slice(start, end);
        const [, definition] = /\w+\.duration = (\w+\.\w+)\.[\w$]+\(\);/.exec(overlay);
        const [, guard] = /if \((\w+\.\w+) === null \|\|\s+\w+\.\w+\(\) - \w+\.duration > \w+\) \{\s+continue;/.exec(overlay);
        assert.equal(guard, definition);

        // Capture the private draw routine between the width calculation
        // and the sprite blit. Bind the getters from this revision's code.
        const [body, sprite, bar, target, width] =
            /(?:var|const) \w+ = \((\w+)\.getWidth\(\) \* (\w+)\.(\w+)\(\)\) \/ 255;.*?&& (\w+) < 2\) \{\s+\w+ = 2;\s+\}/s.exec(overlay);
        const [, duration, elapsed] = /if \(\w+\.([\w$]+)\(\) > (\w+)\)/.exec(body);
        const [, type, step] = /(\w+)\.(\w+)\(\) === 0/.exec(body);
        const [, initial] = /Math\.floor[^;]+;\s+(?:var|const) \w+ = \(\w+\.getWidth\(\) \* \w+\.(\w+)\(\)\)/.exec(body);
        const calculate = new Script('let ' + width + ';\n' + body + '\n' + width);
        const draw = (ticks, from, to, interval) =>
            calculate.runInNewContext({
                [sprite]: { getWidth: () => 255 },
                [bar]: { [duration]: () => 8, [initial]: () => from, [target]: () => to },
                [elapsed]: ticks,
                [type]: { [step]: () => interval }
            });
        assert.equal(draw(5, 200, 40, 2), 120);
        assert.equal(draw(5, 200, 40, 0), 200);
        assert.equal(draw(0, 0, 1, 2), 2);
        assert.equal(draw(0, 0, 0, 2), 0);
    });
}
