import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { descriptorValues } = await import('./descriptor-values.mjs');

const producer = `const table = { a: { code: 1, title:'first' }, b: { code: 2,title:'second' } };
type Row = (typeof table)[keyof typeof table];
const rows: Record<string, Row> = table;
export const Category = table as typeof table & { select(key:number): Row | null };
Category.select = (key:number): Row | null => {
    for(const i in rows){
        const r=rows[i];
        if (r.code === key) {return r;}
    }
    return null;
};`;
const consumer = `import { Category } from './producer';
export class Options {
    static readonly slot: {contents?:unknown; id:number} = {id:1};
    static init(){
        Options.slot.contents=Category.select(Options.slot.contents as number);
    }
}
export function read(){return Options.slot.contents;}`;

function compile(files) {
    const options = {
        strict: true,
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        skipLibCheck: true,
        types: []
    };
    const host = ts.createCompilerHost(options, true);
    const { fileExists, readFile } = host;
    const key = (p) => p.replaceAll('\\', '/').split('/').at(-1);
    host.fileExists = (p) => Object.hasOwn(files, key(p)) || fileExists(p);
    host.readFile = (p) => files[key(p)] ?? readFile(p);
    const program = ts.createProgram(Object.keys(files), options, host);
    assert.deepEqual(
        ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
        []
    );
    return program;
}

function refine(source = producer, target = consumer) {
    const files = { 'producer.ts': source, 'consumer.ts': target };
    const program = compile(files);
    const changes = descriptorValues(
        program,
        Object.keys(files).map((f) => program.getSourceFile(f)),
        ({ node, candidate }) => ({ file: node.getSourceFile(), edits: [[node.getStart(), node.end, candidate.name]] })
    );
    for (const name of Object.keys(files)) {
        const edits = changes.filter((g) => g.file === program.getSourceFile(name)).flatMap((g) => g.edits);
        files[name] = applyEdits(files[name], edits);
    }
    return files;
}

test('publish the real table row and recover optional descriptor results across modules', () => {
    const files = refine();
    assert.match(files['producer.ts'], /export type Category = /);
    assert.doesNotMatch(files['producer.ts'], /\bRow\b/);
    assert.match(files['consumer.ts'], /contents\?:Category \| null/);
    assert.doesNotMatch(files['consumer.ts'], / as number/);
    assert.match(files['consumer.ts'], /typeof Options.slot.contents === 'number'/);
    files['consumer.ts'] += '\nconst result: Category | null | undefined = read();';
    compile(files);
});

test('skip competing writes, coercive equality or a lookup with side effects', () => {
    for (const [source, target] of [
        [producer, consumer.replace('static init(){', 'static init(){ Options.slot.contents=8;')],
        [producer.replace('===', '=='), consumer],
        [producer.replace('for(const', 'throw Error(); for(const'), consumer]
    ])
        assert.deepEqual(refine(source, target), { 'producer.ts': source, 'consumer.ts': target });
});
