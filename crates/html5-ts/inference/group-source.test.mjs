import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { groupSource } = await import('./group-source.mjs');

function transform(sources) {
    const options = {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        strict: true,
        noLib: true,
        types: []
    };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (path) => sources[path];
    host.fileExists = (path) => Object.hasOwn(sources, path);
    host.directoryExists = () => true;
    const program = ts.createProgram(Object.keys(sources), options, host);
    const output = { ...sources };
    for (const { file, edits } of groupSource(program, program.getSourceFiles())) output[file.fileName] = applyEdits(file.text, edits);
    return output;
}

for (const member of ['PlayerGroupMember', 'class_114']) {
    test(member + ' uses the same source in full and delta decoders', () => {
        const file = '/' + member + '.ts';
        const bits = member === 'PlayerGroupMember';
        const sources = {
            '/SkillDefaults.ts': 'export interface SkillDefaults {}',
            '/VarTypeList.ts': 'export interface VarTypeList {}',
            '/VarBitTypeList.ts': 'export interface VarBitTypeList {}',
            [file]: `import type { SkillDefaults } from './SkillDefaults';
interface MemberSource { skills: () => SkillDefaults; playerVars: () => { read: (p: Packet) => { id: number } }; }
export const ${member} = (pkt?: Packet, provider?: MemberSource) => {
    const decode = (packet: Packet, config: MemberSource) => {
        const value = config.playerVars().read(packet);
        store(value.id, value.id);
    };
    if (pkt && provider) decode(pkt, provider);
};`,
            '/PlayerGroup.ts': `import { ${member} } from './${member}';
export interface PlayerGroup { decode: (pkt: Packet, provider: { groupVars: () => unknown }) => void; }
export const PlayerGroup = () => ({
    decode(pkt: Packet, provider) {
        (entries[0] as unknown) = (${member} as any)(pkt, provider);
    }
});`,
            '/PlayerGroupDelta.ts': `import type { PlayerGroup } from './PlayerGroup';
import { ${member} } from './${member}';
export const PlayerGroupDelta = (pkt?: Packet, provider?: ${bits ? '{ groupVars: () => unknown; bits: () => unknown }' : 'unknown'}) => {
    class Change {
        decode(pkt: Packet, provider: unknown) { return (${member} as any)(pkt, provider); }
    }
    const decode = (p: Packet, s: unknown) => { (new Change().decode as any)(p, s as unknown); };
    if (pkt !== undefined && provider !== undefined) {
        (decode as any)(pkt, provider);
    } else { throw new Error('missing inputs'); }
    return {};
};`,
            '/PlayerGroupManager.ts': `import { PlayerGroup } from './PlayerGroup';
interface Options { config: { groupVars: () => unknown; playerVars: () => unknown }; defaults: { skills: () => unknown }; }
interface Local {
    // 822 obf: bootstrap._mja
    playerVars: () => unknown;
    groupVars: () => unknown;
    skills: () => unknown;
}
let config: Local;`
        };
        const result = transform(sources);
        assert.match(result['/PlayerGroup.ts'], /export interface PlayerGroupDecodeSource/);
        assert.match(result['/PlayerGroup.ts'], /bootstrap\._mja/);
        assert.match(result['/PlayerGroup.ts'], /skills: \(\) => SkillDefaults/);
        assert.equal(result['/PlayerGroup.ts'].includes('bits?: () => VarBitTypeList'), bits);
        assert.ok(result['/PlayerGroup.ts'].includes('(entries[0] as unknown) = ' + member + '(pkt, provider)'));
        assert.match(result['/PlayerGroupManager.ts'], /config: PlayerGroupDecodeSource/);
        assert.match(result['/PlayerGroupManager.ts'], /playerVars: \(\) => VarTypeList/);
        assert.match(result['/PlayerGroupDelta.ts'], /decode\(pkt: Packet, provider: PlayerGroupDecodeSource\)/);
        assert.match(result['/PlayerGroupDelta.ts'], /PlayerGroupDelta = \(pkt: Packet, provider: PlayerGroupDecodeSource\)/);
        assert.doesNotMatch(result['/PlayerGroupDelta.ts'], / as any/);
        assert.doesNotMatch(result[file], /MemberSource|SkillDefaults/);
        assert.deepEqual(transform(result), result);
        for (const text of [sources[file], result[file]]) {
            const emitted = ts.transpileModule(text, {
                compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
            });
            const exports = {};
            const calls = [];
            runInNewContext(emitted.outputText, { exports, store: (...args) => calls.push(args) });
            const read = (value) => exports[member]({}, { playerVars: () => ({ read: () => value }) });
            read({ id: 4 });
            assert.throws(() => read(null), { name: 'TypeError' });
            assert.deepEqual(calls, [[4, 4]]);
        }
    });
}
