import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { test } from 'node:test';
import { load } from './classic.mjs';

for (const revision of readdirSync('clients/rs3')) {
    test(revision + ' straight and curved projectiles land after pooled buffers are reused', () => {
        const { GraphNode, ProjectileAnimation } = load('client', 'GraphNode, ProjectileAnimation', revision);
        // Read the revision's original constructor fields in their validation order.
        const source = ProjectileAnimation.toString();
        const keys = [...source.slice(0, source.indexOf('new Entity(')).matchAll(/\.(\w+) !== undefined/g)].map((m) => m[1]);
        assert.deepEqual(keys.slice(0, 4), ['node', 'parent', 'world', 'level']);
        assert.equal(keys.length, 20);
        const [, tick, read] =
            /\.(\w+) = (?:function\s*)?\(\w+\) (?:=> )?\{\s+if \(\w+ >= \w+\) \{\s+\w+\(\);\s+\w+\.\w+\(\)\.(\w+)\(/.exec(source);
        const [, destroy] = /\.(\w+) = (?:function\s*)?\(\) (?:=> )?\{[^{}]*if \(\w+ !== null\) \{\s+\w+\.\w+\(\);\s+\w+ = null;/.exec(
            source
        );
        // The map returns a flat surface for height queries and no bridge flags.
        const map = new Proxy(
            {},
            {
                get:
                    () =>
                    (...args) =>
                        args.length === 4 ? 80 : false
            }
        );
        const world = new Proxy({}, { get: () => () => map });
        let cycle = 0;
        const clock = new Proxy({}, { get: () => () => cycle });
        const client = new Proxy({}, { get: () => clock });
        for (const angle of [255, 16, 255]) {
            cycle = 0;
            const node = new GraphNode();
            const values = [node, new GraphNode(), world, 0, client, 1, 0, 1, 0, 0, false, 5, 0, 0, 20, 4, 120, 6, 0, angle];
            const shot = ProjectileAnimation(Object.fromEntries(keys.map((key, i) => [key, values[i]])));
            const position = new Float32Array(3);
            node[read](position);
            assert.deepEqual(Array.from(position), [20, 85, 4]);
            shot[tick](cycle);
            node[read](position);
            if (angle === 255) assert.equal(position[1], 82.5);
            else assert.ok(position[1] > 85);
            shot[tick](++cycle);
            node[read](position);
            assert.deepEqual(Array.from(position), [120, 80, 6]);
            shot[destroy]();
        }
    });
}
