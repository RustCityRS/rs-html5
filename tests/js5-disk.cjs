const assert = require('node:assert/strict');
const { test } = require('node:test');
const { setImmediate: drain } = require('node:timers/promises');
const { loadClient } = require('./load-client.cjs');

// Run the real disk queue, record encoder and index format against asynchronous
// storage. Reopening creates a new cache with access to only the committed bytes.
async function fixture() {
    const { api, context } = await loadClient('src', 'jagex7/js5/caching/Js5DiskCache.ts', { worker: true });
    const { api: sets } = await loadClient('src', 'jagex7/js5/Js5ArchiveSet.ts', { worker: true });
    const { api: settings } = await loadClient('src', 'jagex7/js5/Js5ArchiveSettings.ts', { worker: true });
    const archives = new sets.Js5ArchiveSet();
    const archive = archives.add(new settings.Js5ArchiveSettings(1, 1));
    archive.setGroupCount(3);
    const metadata = { getCRC: () => 1234, getVersion: () => 1 };
    let now = 100000;
    context.Date = { now: () => now };
    let indexWrites = 0;
    let failNextIndex = false;
    const files = new Map();
    const storage = {
        ready: () => true,
        getStatus: () => 'memory',
        member3558() {},
        reset(success) {
            files.clear();
            queueMicrotask(success);
        },
        readFile(key, success, failure) {
            queueMicrotask(() => (files.has(key) ? success(key, files.get(key).slice(0)) : failure(key)));
        },
        writeFile(key, bytes, append, success, failure) {
            assert.equal(append, false);
            if (key === '1-index') {
                indexWrites++;
                if (failNextIndex) {
                    failNextIndex = false;
                    queueMicrotask(() => failure(key));
                    return;
                }
            }
            const snapshot = bytes.slice(0);
            queueMicrotask(() => {
                files.set(key, snapshot);
                success(key);
            });
        }
    };
    let cache;
    async function tick(ms = 0) {
        now += ms;
        cache.service();
        await drain();
    }
    async function open() {
        cache = new api.Js5DiskCache({ member3962: storage, member3963: { code: 'en' }, member3964: archives });
        for (let step = 0; step < 10 && !cache.ready(); step++) {
            await tick();
        }
        assert.equal(cache.ready(), true);
        await tick();
    }
    await open();
    return {
        open,
        tick,
        get indexWrites() {
            return indexWrites;
        },
        failNextWrite() {
            failNextIndex = true;
        },
        async write(group) {
            cache.member3228(archive, group, Uint8Array.of(group, 20, 30).buffer, metadata.getCRC(), metadata.getVersion());
            await drain();
        },
        async checkHit(group) {
            assert.equal(cache.member3965(archive, group, metadata), api.Js5CacheStatus.member3959);
            const records = await new Promise((resolve, reject) =>
                cache.member3966(
                    archive,
                    group,
                    metadata,
                    (_, id, records) => resolve(records),
                    () => reject(new Error('Disk read failed'))
                )
            );
            assert.deepEqual(Array.from(new Uint8Array(records[group].data)), [group, 20, 30]);
        },
        async pageHide() {
            cache.resetPool();
            await drain();
        }
    };
}

test('JS5 saves a single new group promptly and does not repeat index writes after idle periods', async () => {
    const disk = await fixture();
    await disk.write(0);
    await disk.tick(2000);
    assert.equal(disk.indexWrites, 1);
    await disk.tick(29000);
    assert.equal(disk.indexWrites, 1);
    await disk.tick(31000);
    assert.equal(disk.indexWrites, 1);
    await disk.open();
    await disk.checkHit(0);
});

test('JS5 saves a burst of groups before a quick reload and leaves clean indexes idle', async () => {
    const disk = await fixture();
    await disk.write(0);
    await disk.tick(1000);
    await disk.write(1);
    assert.equal(disk.indexWrites, 0);
    await disk.tick(1000);
    assert.equal(disk.indexWrites, 1);
    await disk.tick(31000);
    assert.equal(disk.indexWrites, 1);
    await disk.open();
    await disk.checkHit(0);
    await disk.checkHit(1);
});

test('JS5 retries a failed index write without another group download', async () => {
    const disk = await fixture();
    disk.failNextWrite();
    await disk.write(2);
    await disk.tick(2000);
    assert.equal(disk.indexWrites, 1);
    await disk.tick(2000);
    assert.equal(disk.indexWrites, 2);
    await disk.open();
    await disk.checkHit(2);
});

test('JS5 pagehide flushes pending metadata without rewriting a clean index', async () => {
    const disk = await fixture();
    await disk.write(1);
    await disk.pageHide();
    await disk.pageHide();
    assert.equal(disk.indexWrites, 1);
    await disk.open();
    await disk.checkHit(1);
});
