import { applyEdits, ts, walk } from './compiler.mjs';

// The JS5 fix in fixes/js5/cache.rs queues an archive before its group IDs
// arrive. Inferring from groups alone loses bytes and the pending references.
export function preloadQueues(file, entry, names) {
    const { source } = entry;
    if (!source.includes('plan.push(') || !source.includes('pending.push(')) return;
    const deps = ['Js5ArchiveSettings', 'Js5ResourceProvider'];
    if (!deps.every((key) => names.get(key) === file.replace(/Js5Preloader\.js$/, key + '.js'))) return;
    const unit = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    const declarations = new Map();
    const calls = new Set();
    walk(unit, (node) => {
        if (ts.isVariableDeclaration(node)) declarations.set(node.name.text, node);
        if (ts.isCallExpression(node)) calls.add(node.getText().replace(/\s/g, ''));
    });
    if (
        !calls.has('plan.push({archive,bytes,completed:0})') ||
        !calls.has('pending.push({entry,group})') ||
        !calls.has('archive._njr()') ||
        !calls.has('q.getIndex(entry.archive)?._nhy()') ||
        !calls.has('q._ubl(entry.archive,group)') ||
        !calls.has('q._ubi()')
    )
        return;
    const types = new Map([
        ['plan', 'PreloadEntry[]'],
        ['pending', '{ entry: PreloadEntry; group: number }[]'],
        ['r', 'PreloadArchive[]']
    ]);
    const edits = [];
    for (const [name, text] of types) {
        const type = declarations.get(name)?.type;
        if (!type || !ts.isArrayTypeNode(type)) return;
        edits.push([type.getStart(), type.end, text]);
    }
    const interfaces = unit.statements.filter(ts.isInterfaceDeclaration);
    const provider = interfaces.find((d) => d.name.text === declarations.get('q')?.type?.typeName?.text);
    if (!provider) return;
    edits.push([
        provider.getStart(),
        provider.end,
        'type ' + provider.name.text + " = Pick<typeof Js5ResourceProvider, '_ubi' | '_ubl' | 'getIndex'>;"
    ]);
    for (const decl of interfaces) {
        for (const member of decl.members) {
            if (!['getFirst', 'getNext', 'getArchivePriority'].includes(member.name?.text)) continue;
            const type = member.type?.type;
            if (type)
                edits.push([
                    type.getStart(),
                    type.end,
                    member.name.text === 'getArchivePriority' ? 'number | undefined' : 'PreloadArchive | undefined'
                ]);
        }
    }
    const header = [
        ...deps.map((key) => 'import type { ' + key + " } from './" + key + "';"),
        '',
        'type PreloadArchive = ReturnType<typeof Js5ArchiveSettings>;',
        'interface PreloadEntry {',
        '    archive: PreloadArchive;',
        '    bytes: number;',
        '    completed: number;',
        '    groups?: Uint32Array | null;',
        '}',
        '',
        ''
    ];
    entry.source = header.join('\n') + applyEdits(source, edits);
}
