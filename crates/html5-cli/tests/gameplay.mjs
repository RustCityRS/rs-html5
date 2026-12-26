// Exercise the classic scripts after TypeScript erasure, before Bootstrap starts.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { load } from './classic.mjs';

const api = load(
    'client',
    'AABB, GraphNode, ProjectileAnimation, HitmarksAndHeadbars, InterfaceHooks, ClientScriptOpCode, ClientScriptHelpers',
    858
);

for (const revision of readdirSync('clients/rs3')) {
    const order = JSON.parse(readFileSync('out/rs3/' + revision + '/tools/order.json', 'utf8'));
    for (const [file, paths] of Object.entries(order)) {
        if (!paths.some((path) => path.endsWith('/AABB.ts'))) continue;
        test(revision + ' ' + file + ' recycled boxes use their new extents', () => {
            const { AABB } = load(file.slice(0, -3), 'AABB', revision);
            const box = AABB({ minPoint: [0, 0, 0], maxPoint: [3, 4, 0] });
            const methods = Object.values(Object.getPrototypeOf(box)).filter((fn) => typeof fn === 'function');
            const size = methods.find((fn) => fn.toString().includes('return this.computedSize;'));
            const recycle = methods.find((fn) => /\{\s*\w+\.\w+\(this\);\s*\}$/.test(fn.toString()));
            assert.equal(size.call(box), 5);
            recycle.call(box);
            const next = AABB({ minPoint: [0, 0, 0], maxPoint: [0, 5, 12] });
            assert.equal(next, box);
            assert.equal(size.call(next), 13);
        });
    }
}

test('straight projectiles reach the destination after recycling their buffers', () => {
    const world = {
        _vei: () => ({ isLinkBelow: () => false }),
        getHeightMap: () => ({ _hee: () => 80 })
    };
    for (const start of [20, 80, 55]) {
        const node = new api.GraphNode();
        const parent = new api.GraphNode();
        parent.addChild(node);
        const shot = api.ProjectileAnimation({
            node,
            parent,
            world,
            level: 0,
            _hf: { _bxu: { _cas: () => 0 } },
            _hg: 1,
            _emi: 0,
            _eml: 0,
            _hxq: 0,
            _hxr: 0,
            _hxs: false,
            _hxt: 5,
            _hxu: 0,
            _hxw: 0,
            _hh: start,
            _hk: 3,
            _hxx: 120,
            _hxz: 6,
            _hyb: 0,
            _hl: 255
        });
        assert.deepEqual(Array.from(node.getWorldTranslation()), [start, 85, 3]);
        shot._cix(0);
        assert.deepEqual(Array.from(node.getWorldTranslation()), [120, 80, 6]);
        shot.destroy();
        assert.equal(node.hasParent(), false);
    }
});

function overlays(types) {
    const state = {
        cycle: 0,
        _cas() {
            return this.cycle;
        },
        getGraphicsDefaults: () => ({ _prc: () => 2, _prk: () => 2, _prl: () => 2 })
    };
    const bars = new api.HitmarksAndHeadbars({
        _bxu: state,
        configProvider: { getConfigType: (_group, id) => types.get(id) ?? null }
    });
    return { bars, state };
}

// The queue and update records retain each archive's own property names.
const headbars = {
    780: '_bwp _bzr _ib _elu _kmh _klo _klp _dpr _dxj _dxn _blo _bfv _blj _jzp _jzq _jzr _jzn',
    783: '_bwm _bzl _ie _elb _klp _kky _kkz _dow _dwq _dwu _blf _bfk _bkz _joj _jzy _jzz _jzx',
    789: '_bxb _cab _ih _enp _kpo _koy _koz _dpz _dyx _dzb _blg _bfh _blb _jrc _kde _kdg _kdd',
    822: '_bwx _caa _ir _eqe _ktr _kta _ktc _dro _ebe _ebi _bls _xr _bln _jvq _khg _khh _khf',
    831: '_bxs _car _il _equ _kzs _kzb _kzd _drr _ebk _ebo getFirst _yn _bmi _kbj _knp _knq _kno',
    854: '_bwz _bzx _iv _eog _kyf _kxl _kxn _dpn _dyo _dys _blp _ye _blk _jyv _kla _klc _kky',
    855: '_bwq _bzj _il _enb _kyr _kya _kyb _dos _dxy _dyc getFirst _xs _blg _jzh _klu _klw _kls',
    858: '_bxu _cas configProvider getConfigType _kyc _kxo _kxp getPriority getShowPriority getStickTime$1 getFirst _xu getLength _jzl _kln _klo _kll'
};
for (const revision of readdirSync('clients/rs3')) {
    test(revision + ' headbar display order, priority eviction, queued updates and exact expiry', () => {
        const { HitmarksAndHeadbars } = load('client', 'HitmarksAndHeadbars', revision);
        const [state, now, provider, lookup, insert, list, hasBars, rank, order, duration, first, type, size, tick, from, to, value] =
            headbars[revision].split(' ');
        const types = new Map();
        let cycle = 0;
        const defaults = new Proxy({}, { get: () => () => 2 });
        const bars = new HitmarksAndHeadbars({
            [state]: { [now]: () => cycle, getGraphicsDefaults: () => defaults },
            [provider]: { [lookup]: (_group, id) => types.get(id) ?? null }
        });
        const add = (id, display, priority, start = 0, end = 40) => {
            types.set(id, { getID: () => id, [order]: () => display, [rank]: () => priority, [duration]: () => 10 });
            bars[insert]({ id, [tick]: start, [from]: 255, [to]: end, duration: 4 });
        };
        const queues = () => Array.from(bars[list]()).filter(Boolean);
        const ids = () => queues().map((queue) => queue[first]()[type]().getID());
        add(1, 5, 9);
        add(2, 2, 4);
        assert.deepEqual(ids(), [2, 1]);
        add(3, 1, 10);
        assert.deepEqual(ids(), [2, 1]);
        add(4, 3, 5);
        assert.deepEqual(ids(), [2, 4]);
        add(2, 2, 4, 0, 90);
        assert.equal(queues()[0][first]()[value](), 90);
        add(2, 2, 4, 22, 12);
        cycle = 13;
        assert.equal(queues()[0][size](), 2);
        cycle = 14;
        assert.deepEqual(ids(), [2]);
        assert.equal(queues()[0][first]()[value](), 12);
        cycle = 36;
        assert.deepEqual(ids(), []);
        assert.equal(bars[hasBars](), false);
    });
}

test('hitmarks preserve delay, secondary damage and replacement priority', () => {
    const { bars } = overlays(new Map([[1, { getReplaceMode: () => 1, getStickTime$0: () => 30 }]]));
    for (const [cycle, damage] of [5, 10, 4, 8].entries()) {
        bars._kxq(1, damage, 2, 17, cycle, 1);
    }
    const [mark] = bars._kxn();
    assert.deepEqual([mark.getParam(), mark._upd(), mark._upe(), mark._upc()], [8, 2, 17, 34]);
    bars._kxq(1, 1, 2, 17, 32, 1);
    assert.deepEqual(
        Array.from(bars._kxn(), (slot) => slot.getParam()),
        [8, 1]
    );
});

test('component transmit hooks keep argument and trigger order and consume empty lists', (t) => {
    let hooks;
    const calls = [];
    api.InterfaceHooks._bf();
    t.mock.method(api.ClientScriptHelpers, '_nsk', (id) => calls.push(id));
    const component = {
        getHooks: () => hooks,
        _hnm: (value) => {
            hooks = value;
        }
    };
    function assign(ints, strings) {
        const state = {
            intStack: ints,
            intStackPointer: ints.length,
            objectStack: strings,
            objectStackPointer: strings.length,
            activeComponent: { _dfe: () => component, _nzf: () => null }
        };
        api.ClientScriptOpCode._cc_setonvartransmit.execute(state);
        assert.deepEqual([state.intStackPointer, state.objectStackPointer], [0, 0]);
    }
    assign([77, 23, 100, 150, 2], ['message', 'isY']);
    assert.deepEqual(
        Array.from(hooks.getOnVarTransmit()._hnw, (arg) => arg.value),
        [23, 'message']
    );
    assert.deepEqual(Array.from(hooks.getOnVarTransmitList()), [100, 150]);
    assign([78, 0], ['Y']);
    assert.equal(hooks.getOnVarTransmitList(), null);
    assign([-1], ['']);
    assert.equal(hooks.getOnVarTransmit(), null);
    assert.deepEqual(calls, [77, 78]);
});

for (const revision of readdirSync('clients/rs3')) {
    test(revision + ' keyboard shortcuts match held keys, buffered presses and exact modifiers', () => {
        const api = load('client', 'Keyboard, ServerKeyProperties, InputEventFactory, Packet, document', revision);
        const settings = new api.ServerKeyProperties();
        settings.setOpKeyEnabled(true);
        settings.setOpCharEnabled(false);
        assert.equal(settings.opKeyEnabled(), true);
        assert.equal(settings.opCharEnabled(), false);
        const decode = (...bytes) => api.InputEventFactory.decodeInputEvent(new api.Packet(undefined, Uint8Array.from(bytes).buffer));
        const press = decode(1, 65, 5);
        const held = decode(2, 2, 16, 65);
        const init = Object.values(api.Keyboard).find((fn) => typeof fn === 'function' && fn.toString().includes('.onkeydown ='));
        init(undefined, false, false);
        const { onkeydown, onkeypress, onkeyup } = api.document;
        for (const keyCode of [16, 17, 65]) {
            onkeydown({ keyCode });
        }
        onkeypress({ charCode: 65 });
        const keys = [null, api.Keyboard.peekKeyPress()];
        assert.equal(press.eventOccurred(undefined, keys, 1), false);
        assert.equal(press.eventOccurred(undefined, keys, 2), true);
        assert.equal(decode(1, 65, 1).eventOccurred(undefined, keys, 2), false);
        assert.equal(held.eventOccurred(), true);
        onkeyup({ keyCode: 16 });
        assert.equal(held.eventOccurred(), false);
    });
}
