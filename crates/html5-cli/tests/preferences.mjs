// Run on each client's readable registration script.
// Use a fresh client scope for each test, with no cache or external server.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';
import { findMethod, registrationSource, runFixture } from './classic.mjs';

const source = readFileSync(new URL('../../../out/rs3/858/node_modules/.cache/html5/client.js', import.meta.url), 'utf8');
const modules = registrationSource(source);

function browser() {
    const game = createContext({
        location: { href: 'http://localhost/html5/client/', protocol: 'http:' },
        navigator: { userAgent: '', platform: '' },
        document: { getElementById: () => null, createElement: () => ({ style: {}, getContext: () => null }) },
        localStorage: new Proxy({}, { set: (obj, name, value) => Reflect.set(obj, name, String(value)) }),
        performance: { now: () => 0 },
        setTimeout: () => 1,
        setInterval: () => 1,
        CustomEvent
    });
    game.self = game.window = game;
    return game;
}

function load(overrides) {
    const game = browser();
    const bindings = runFixture(
        modules,
        game,
        'ClientOptions, ClientWatch, ReflectionManager, DetailOptions, ClientScriptOpCode, Client, RT7Core, ' +
            'GameActivityOverlay, ClientState, GraphicsAutoSetup, ShaderManager, document, localStorage, performance',
        overrides,
        5000
    );
    runInContext('LocalStoragePath._bf({ id: 0 }, 858); _kkw._bf(0xa00000);', game);
    return bindings;
}

for (const revision of readdirSync('clients/rs3')) {
    test(revision + ' restores graphics settings and reports browser state', () => {
        const script = registrationSource(readFileSync('out/rs3/' + revision + '/node_modules/.cache/html5/client.js', 'utf8'));
        // The resolver's name varies by revision. Stub just that method in this fixture.
        const [, resolve] = /LocalStoragePath\.(\w+)\('co'\)/.exec(script);
        const { ClientOptions, DrawDistanceOption, VolumeOption, ShaderManager, ClientWatch, LocalStoragePath, document, localStorage } = runFixture(
            script,
            browser(),
            'ClientOptions, DrawDistanceOption, VolumeOption, ShaderManager, ClientWatch, LocalStoragePath, document, localStorage'
        );
        LocalStoragePath[resolve] = () => 'co.';
        const fullscreen = findMethod(ClientWatch, 'document.fullscreenElement');
        assert.equal(fullscreen(), false);
        document.fullscreenElement = {};
        assert.equal(fullscreen(), true);
        assert.equal(findMethod(ShaderManager, '?.getSize')(), 100);

        const initial = ClientOptions();
        assert.deepEqual(Object.values(DrawDistanceOption), [0, 1, 2, 3, 4]);
        assert.deepEqual(Object.values(VolumeOption), [0, 255]);
        assert.equal(new DrawDistanceOption(initial, 3).getValue(), 3);
        assert.equal(new VolumeOption(initial, 75).getValue(), 75);
        assert.equal(Object.values(initial).filter((entry) => entry instanceof DrawDistanceOption).length, 1);
        assert.equal(Object.values(initial).filter((entry) => entry instanceof VolumeOption).length, 5);
        const presets = Object.keys(initial).filter(
            (key) => typeof initial[key] === 'function' && initial[key].toString().includes('applyPreset(')
        );
        assert.equal(presets.length, 4);
        for (const [i, key] of presets.entries()) {
            const options = ClientOptions();
            // Skip GPU side effects. The actual option values, preset choices
            // and persistence code are all supplied by this revision.
            for (const option of Object.values(options)) {
                if (typeof option?.setValue === 'function') {
                    option.setValue = function (_renderer, _effects, value) {
                        this.value = value;
                    };
                }
            }
            options[key]({ gl: {} }, {});
            assert.equal(localStorage['co.17'], String(5 - i));
            assert.equal(localStorage['co.3'], String([4, 2, 1, 0][i]));
            assert.equal(localStorage['co.9'], String(i < 2 ? 1 : 0));
            const saved = { ...localStorage };
            findMethod(ClientOptions(), 'localStorage[')();
            assert.deepEqual({ ...localStorage }, saved);
        }
        localStorage['co.3'] = '4';
        findMethod(ClientOptions(), 'localStorage[')();
        assert.equal(localStorage['co.17'], '0');
        assert.equal(localStorage['co.3'], '4');
    });
}

test('858 preferences retain the original 42-byte version 34 layout', () => {
    const game = load();
    const packet = game.ClientOptions().encode$0();
    assert.equal(packet.getPos(), 42);
    assert.deepEqual(
        [...new Uint8Array(packet.getData(), 0, packet.getPos())],
        [
            34, 1, 0, 1, 0, 3, 3, 0, 1, 1, 1, 1, 2, 1, 0, 1, 1, 0, 2, 2, 0, 1, 0, 1, 1, 0, 0, 2, 1, 2, 4, 0, 0, 0, 254, 1, 128, 128, 128,
            128, 128, 1
        ]
    );
});

test('window status packets distinguish fullscreen from windowed mode', () => {
    const { ClientWatch, document } = load();
    const sent = [];
    const connection = {
        isConnected: () => true,
        createGameMessage() {
            const fields = [];
            return { packet: { p1: (value) => fields.push(value), p2: (value) => fields.push(value) }, fields };
        },
        sendClientMessage: (message) => sent.push(message.fields)
    };
    ClientWatch._bf({
        connectionManager: { getConnection: () => connection },
        _bg: { getCanvasWidth: () => 2560, getCanvasHeight: () => 1440 },
        getOptions: () => ({ antialiasing: { getValue: () => 1 } })
    });
    ClientWatch._nsq();
    document.fullscreenElement = {};
    ClientWatch._nsq();
    assert.deepEqual(sent, [
        [2, 2560, 1440, 1],
        [3, 2560, 1440, 1]
    ]);
});

test('all graphics presets survive reload, then manual edits persist as Custom', () => {
    const game = load();
    const renderer = { gl: {} };
    const effects = {
        enableEffect() {},
        disableEffect() {},
        getEffect: () => ({ _egb() {}, _pwz() {}, _egj() {} })
    };
    game.ReflectionManager._hyx = game.ReflectionManager._hyv = () => {};
    for (const [name, level, bloom, shadows] of [
        ['Low', 2, 0, 0],
        ['Medium', 3, 1, 0],
        ['High', 4, 2, 1],
        ['Ultra', 5, 4, 1]
    ]) {
        const options = game.ClientOptions();
        options['autoSetup' + name](renderer, effects);
        const saved = game.ClientOptions();
        assert.equal(saved._ebs.getValue(), level, name);
        assert.equal(saved.bloom.getValue(), bloom);
        assert.equal(saved.hardShadows$1.getValue(), shadows);
    }
    const options = game.ClientOptions();
    const client = {
        getOptions: () => options,
        _bg: renderer,
        mainLogicManager: { _lrd: () => effects },
        clientWatch: { setDetailsTransmitted() {} }
    };
    game.DetailOptions._bf(client);
    const ops = game.ClientScriptOpCode;
    ops._detail_bloom.execute({ intStack: [0], intStackPointer: 1 });
    const custom = game.ClientOptions();
    assert.equal(custom._ebs.getValue(), 0);
    assert.equal(custom.bloom.getValue(), 0);
    assert.equal(custom.antialiasingQuality.getValue(), 3);
    assert.equal(Object.keys(game.localStorage).length, 29);
    assert.ok(Object.values(game.localStorage).every((value) => Number.isInteger(Number(value))));
    ops._autosetup_setmin.execute({});
    assert.equal(game.ClientOptions()._ebs.getValue(), 2);
    ops._autosetup_setcustom.execute({});
    assert.equal(game.ClientOptions()._ebs.getValue(), 0);
});

for (const revision of readdirSync('clients/rs3')) {
    const script = registrationSource(readFileSync('out/rs3/' + revision + '/node_modules/.cache/html5/client.js', 'utf8'));
    test(revision + ' retries a fallback shader next frame and shows progress only for sustained work', () => {
        let clock = 0;
        const { ShaderManager: shaders, performance } = runFixture(script, browser(), 'ShaderManager, performance', {
            GLProgram: function (options) {
                clock += 3;
                const effects = Object.values(options).find((value) => typeof value?.getFlags === 'function');
                return { flags: Array.from(effects.getFlags()) };
            }
        });
        performance.now = () => clock;
        const [, lookup] = /const fallback = \w+\.(\w+)\(/.exec(script);
        const getShader = shaders[lookup];
        shaders.mainDraw();
        getShader(0);
        const temporary = getShader(1);
        assert.equal(shaders.isShaderDeferred(), true);
        assert.equal(shaders.showShaderProgress(), false);
        clock += 250;
        assert.equal(shaders.showShaderProgress(), true);
        shaders.mainDraw();
        const full = getShader(1);
        assert.notDeepEqual(temporary.flags, full.flags);
        assert.equal(getShader(1), full);
        assert.equal(shaders.isShaderDeferred(), false);
        assert.equal(shaders.showShaderProgress(), false);
    });

    test(revision + ' clientready fires once, after the first complete login frame', () => {
        const game = runFixture(script, browser(), 'Client, ClientState, RT7Core, GameActivityOverlay, GraphicsAutoSetup, ShaderManager');
        const client = game.Client;
        const events = [];
        const [, reset] = /RT7Core\.(\w+)\(\);\s+GameActivityOverlay\.mainDraw\(\)/.exec(client.mainDraw.toString());
        const [, canvas] = /\.(\w+)\(\)\?\.dispatchEvent/.exec(client.mainDraw.toString());
        game.RT7Core[reset] = () => {};
        game.GameActivityOverlay.mainDraw = () => events.push('draw');
        client[canvas] = () => ({ dispatchEvent: (event) => events.push([event.type, event.bubbles]) });
        client.mainDraw();
        client.getMainState = () => game.ClientState.LOGINSCREEN;
        game.GraphicsAutoSetup.isAutoSetupRunning = () => true;
        client.mainDraw();
        game.GraphicsAutoSetup.isAutoSetupRunning = () => false;
        game.ShaderManager.isPreloadingShaders = () => true;
        client.mainDraw();
        game.ShaderManager.isPreloadingShaders = () => false;
        game.ShaderManager.isShaderDeferred = () => true;
        client.mainDraw();
        game.ShaderManager.isShaderDeferred = () => false;
        client.mainDraw();
        client.mainDraw();
        assert.deepEqual(events, ['draw', 'draw', 'draw', 'draw', 'draw', ['clientready', true], 'draw']);
    });
}
