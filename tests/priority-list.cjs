const assert = require('node:assert/strict');
const { before, describe, test } = require('node:test');
const { loadClient } = require('./load-client.cjs');

describe('priority list', () => {
    let PriorityList;
    before(async () => {
        ({
            api: { PriorityList }
        } = await loadClient('src', 'jagex7/datastructure/PriorityList.ts', { worker: true }));
    });

    test('JS5 requests keep FIFO order at equal priority and can unlink during dispatch', () => {
        const queue = new PriorityList();
        const requests = Array.from({ length: 105 }, (_, id) => ({ id }));
        for (const request of requests) {
            assert.equal(queue.add(request, 1), true);
        }
        const urgent = requests[80];
        urgent.unlink();
        assert.equal(queue.add(urgent, 3), true);
        assert.equal(queue.getLength(), 105);
        assert.equal(queue.getPrevious(), requests[104]);

        const dispatched = [];
        for (let request = queue.getFirst(); request !== null; request = queue.getNext()) {
            dispatched.push(request);
            request.unlink();
            assert.equal(request.next, undefined);
            assert.equal(request.prev, undefined);
            assert.equal(request.unlink, undefined);
        }
        assert.deepEqual(dispatched, [urgent, ...requests.filter((request) => request !== urgent)]);
        assert.equal(queue.getLength(), 0);
        assert.equal(queue.getFirst(), null);
    });

    test('asset jobs evict only lower priorities and retain independent links', async () => {
        const { api } = await loadClient('src', 'jagex7/game/runetek5/assetbuilder/AssetJob2.ts', { worker: true });
        const waiting = new PriorityList({ link: 2, capacity: 2 });
        const active = new PriorityList();
        const first = new api.AssetJob2(0, 0, 1);
        const second = new api.AssetJob2(0, 0, 1);
        const urgent = new api.AssetJob2(0, 0, 5);
        active.add(second, 1);
        waiting.add(first, 1);
        waiting.add(second, 1);
        assert.equal(waiting.isFull(), true);
        assert.equal(waiting.canAdd(1), false);
        assert.equal(waiting.add({}, 1), false);
        assert.equal(waiting.canAdd(5), true);
        assert.equal(waiting.add(urgent, 5), true);
        assert.equal(second.getStatus(), api.AssetJobStatus2.FINISHED);
        assert.equal(second.member2868(), api.AssetJobResult.CANCELLED);
        assert.equal(second.unlink2, undefined);
        assert.equal(waiting.getFirst(), urgent);
        assert.equal(waiting.getNext(), first);
        assert.equal(waiting.getNext(), null);
        waiting.reset();
        assert.equal(waiting.getLength(), 0);
        assert.equal(first.unlink2, undefined);
        assert.equal(urgent.unlink2, undefined);
        assert.equal(active.getFirst(), second);
        second.unlink();
        assert.equal(active.getLength(), 0);
    });
});
