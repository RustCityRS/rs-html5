// Classic scripts share window/self and install their own helpers before
// starting the client. Discover registrations separately for every script.
import { applyEdits, identifier, K, ts, walk } from './compiler.mjs';
import { lexical } from './locals.mjs';
import { prototypeHelpers } from './prototype.mjs';
import { preloadQueues } from './preloader.mjs';

const parse = (file, source) => ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
const compact = (node) => node.getText().replace(/\s+/g, '');
const assign = (node) => node && ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken;
const binding = (stmt) =>
    stmt && ts.isVariableStatement(stmt) && stmt.declarationList.declarations.length === 1
        ? stmt.declarationList.declarations[0]
        : undefined;
const label = (file) =>
    file
        .split('/')
        .pop()
        .replace(/\.[jt]s$/, '');

function symbols(unit) {
    const bound = new Set();
    const refs = new Map();
    walk(unit, (node) => {
        if (!ts.isIdentifier(node)) return;
        const parent = node.parent;
        if (
            parent.name === node &&
            (ts.isVariableDeclaration(parent) ||
                ts.isFunctionLike(parent) ||
                ts.isBindingElement(parent) ||
                ts.isParameter(parent) ||
                ts.isImportSpecifier(parent) ||
                ts.isClassDeclaration(parent))
        ) {
            bound.add(node.text);
        }
        if (!identifier(node) || ts.isTypeNode(parent)) return;
        if (!refs.has(node.text)) refs.set(node.text, []);
        refs.get(node.text).push(node);
    });
    // Prefer refusing a repair to accidentally rewriting a shadowed binding.
    for (const key of bound) refs.delete(key);
    return refs;
}

function packetReads(unit, refs, replace) {
    // A packed model reads each label's index and byte count from the same
    // packet. The stale name at the copy site varies in every revision.
    walk(unit, (node) => {
        if (!ts.isBlock(node) || node.statements.length !== 4) return;
        const [index, size, allocate, copy] = node.statements;
        const a = binding(index),
            b = binding(size);
        if (!a?.initializer || !b?.initializer || !assign(allocate.expression)) return;
        const read = compact(a.initializer).match(/^(\w+)\.\w+\(\)$/);
        const dst = compact(allocate.expression.left);
        const call = copy.expression;
        if (
            !read ||
            !compact(b.initializer).startsWith(read[1] + '.') ||
            !dst.startsWith('this.') ||
            !dst.endsWith('[' + a.name.text + ']') ||
            compact(allocate.expression.right) !== 'newInt32Array(' + b.name.text + '/4)' ||
            !call ||
            !ts.isCallExpression(call) ||
            !ts.isPropertyAccessExpression(call.expression) ||
            call.arguments.length !== 3 ||
            compact(call.arguments[0]) !== dst ||
            compact(call.arguments[1]) !== '0' ||
            compact(call.arguments[2]) !== b.name.text
        )
            return;
        const stale = call.expression.expression;
        if (!refs.get(stale.text)?.includes(stale)) return;
        // The other packet copies pass ArrayBuffers. Passing an Int32Array
        // constructs a copy in new Uint8Array(view, offset, length).
        const before = unit.text.slice(0, node.pos);
        if (!before.includes(read[1] + '.' + call.expression.name.text + '(this.') || !before.includes('.buffer.byteLength')) return;
        replace(stale, read[1]);
        replace(call.arguments[0], dst + '.buffer');
    });
}

function inventory(unit, refs, names, replace) {
    // Use the working object-config queries in the same factory. Its other
    // array holds counts, so a loop over an arbitrary array is insufficient.
    const arrays = new Set();
    const lookups = new Map();
    walk(unit, (node) => {
        if (ts.isVariableDeclaration(node) && node.initializer && compact(node.initializer) === 'newArray(0)') {
            arrays.add(node.name.text);
        }
        if (!ts.isCallExpression(node) || node.arguments.length !== 2 || !ts.isElementAccessExpression(node.arguments[1])) return;
        const [group, subscript] = node.arguments;
        const array = subscript.expression.text;
        if (!array || !arrays.has(array) || !ts.isPropertyAccessExpression(group)) return;
        const key = compact(node.expression) + ':' + compact(group.expression);
        const other = lookups.get(key);
        lookups.set(
            key,
            other && other.array !== array ? { ambiguous: true } : { array, field: group.name.text, ambiguous: other?.ambiguous }
        );
    });
    const ids = refs.get('objTypeIDs') ?? [];
    const queries = ids.map((id) => id.parent.parent).filter(ts.isCallExpression);
    if (ids.length !== 8 || queries.length !== 2) return;
    const matches = queries.map((call) => {
        const group = call.arguments[0];
        return group && ts.isPropertyAccessExpression(group) && lookups.get(compact(call.expression) + ':' + compact(group.expression));
    });
    const match = matches[0];
    if (!match || match.ambiguous || match !== matches[1]) return;
    for (const ref of ids) replace(ref, match.array);
    for (const call of queries) replace(call.arguments[0].name, match.field);
    if (!names.has('ModelRaw') && names.has('ModelRaw_')) {
        for (const ref of refs.get('ModelRaw') ?? []) {
            if (ts.isCallExpression(ref.parent) && ref.parent.expression === ref) replace(ref, 'ModelRaw_');
        }
    }
}

function components(unit, refs, replace) {
    const refers = (node) => refs.get(node.text)?.includes(node);
    let manager;
    walk(unit, (node) => {
        if (!ts.isFunctionExpression(node) || !assign(node.parent)) return;
        const name = compact(node.parent.left);
        const body = node.body.statements;
        if (name.includes('._if_debug_getopenifcount.')) {
            manager = binding(body[0])
                ?.initializer?.getText()
                .match(/^(\w+)\.\w+\(\)\.length$/)?.[1];
        }
        const button = name.match(/\._if_debug_button([2-9]|10)\.\w+$/);
        if (!button || body.length !== 6 || node.parameters.length !== 1) return;
        const id = binding(body[1]),
            child = binding(body[2]),
            lookup = binding(body[3])?.initializer;
        const dispatch = body[5].expression;
        if (
            !id?.initializer ||
            !child?.initializer ||
            !lookup ||
            !dispatch ||
            !ts.isCallExpression(lookup) ||
            !ts.isCallExpression(dispatch) ||
            lookup.arguments.length !== 2 ||
            dispatch.arguments.length !== 5
        )
            return;
        const first = compact(id.initializer);
        const receiver = node.parameters[0].name.text;
        const [global, slot] = lookup.arguments;
        const arg = dispatch.arguments[1];
        if (
            !first.startsWith(receiver + '.') ||
            !first.endsWith(']') ||
            compact(child.initializer) !== first.slice(0, -1) + '+1]' ||
            global.text !== 'comID' ||
            !refers(global) ||
            slot.text !== child.name.text ||
            dispatch.arguments[2].text !== slot.text ||
            dispatch.arguments[3].text !== button[1]
        )
            return;
        const packed =
            ts.isBinaryExpression(arg) &&
            arg.operatorToken.kind === K.BarToken &&
            arg.right.text === id.name.text &&
            ts.isBinaryExpression(arg.left) &&
            refers(arg.left.left) &&
            compact(arg.left.right) === 'Math.pow(2,16)';
        if (!(arg.text === 'comID' && refers(arg)) && !packed) return;
        replace(global, id.name.text);
        replace(arg, id.name.text);
    });
    for (const ref of refs.get('interfaceManger') ?? []) {
        if (manager && ts.isPropertyAccessExpression(ref.parent)) replace(ref, manager);
    }
    for (const ref of refs.get('slotID') ?? []) {
        const guard = ts.findAncestor(ref, ts.isIfStatement);
        const index = guard && compact(guard.expression).match(/^(\w+)<0\|\|\1>=\w+\.[\w$]+\(\)\.length$/);
        if (index && ts.findAncestor(ref, ts.isThrowStatement)) replace(ref, index[1]);
    }
}

const contextual = new Set([
    'Animation',
    'ModelRT7',
    'IfModel',
    'NPCType',
    'TextureCube',
    'Framebuffer',
    'ModelRaw',
    'TextureAtlasesInfo',
    'EffectState',
    'LightScatteringEffect',
    'MiniMenuGroupRenderer',
    'RS2ClientConsole',
    'TimeFormatter',
    'ClientStateOps',
    'WorldMapOps',
    'MiniMenuOps',
    'WebPageOps',
    'Login',
    'Audio',
    'Telemetry',
    'vec3',
    'ClientText',
    'DelayedStateChange',
    'MapOverlayManager',
    'BSplineCubic',
    'ObjTypeList',
    'QuestType',
    'Huffman',
    'ParticleEffectorRaw',
    'ThreadedAssetWorker',
    'WebGLSupportQuery',
    'ClientTriggerType',
    'MiniMenu',
    'FontRenderer',
    'ObjStackEntity',
    'ColourCorrectionEffect',
    'SoundSystem',
    'ClanSettings',
    'BasicTerrainOverlayShape',
    'CornerTriTerrainOverlayShape',
    'HalfSquareTerrainOverlayShape',
    'Chat',
    'PointLight',
    'QuickChatCatType',
    'VarBitTypeEncodingKey',
    'Entities'
]);

function nearbyReferences(module, source, refs, names, replace, input) {
    const fallback = (key, text) => {
        if (text) for (const ref of refs.get(key) ?? []) replace(ref, text);
    };
    const find = (pattern) => source.match(pattern)?.[1];
    for (const [key, uses] of refs) {
        if (names.has(key + '_') && label(names.get(key + '_')) === key && key !== 'ModelRaw') {
            fallback(key, key + '_');
            continue;
        }
        if (!key.startsWith('_') && !['color', 'depth', 'value', 'type', 'p', 'css'].includes(key)) continue;
        for (const ref of uses) {
            const fn = ts.findAncestor(ref, ts.isFunctionExpression);
            if (!fn) continue;
            const body = fn.body.getText();
            const op = assign(fn.parent) ? compact(fn.parent.left) : '';
            if (
                (op.includes('.prototype.') || module === 'Animation') &&
                new RegExp('\\bthis\\.' + key + '\\b').test(source) &&
                ['Animation', 'ModelRT7', 'IfModel', 'NPCType', 'TextureCube', 'QuickChatCatType', 'PointLight'].includes(module)
            ) {
                replace(ref, 'this.' + key);
            } else if (module === 'Framebuffer' && (key === 'color' || key === 'depth') && source.includes('this.' + key + ' = ')) {
                const guard = ts.findAncestor(ref, ts.isIfStatement);
                const condition = guard?.expression.getText();
                if (
                    condition?.startsWith(key + '.getWidth()') &&
                    condition.includes(key + '.getHeight()') &&
                    guard.expression.getStart() === ref.getStart()
                ) {
                    replace(
                        guard.expression,
                        'this.' + key + ' !== undefined && (' + condition.replaceAll(key + '.', 'this.' + key + '.') + ')'
                    );
                }
            } else if (
                module === 'IfModel' &&
                ts.isBinaryExpression(ref.parent) &&
                ref.parent.operatorToken.kind === K.EqualsEqualsEqualsToken
            ) {
                const type = find(new RegExp('case (\\w+)\\.' + key + ':'));
                if (type && names.has(type)) replace(ref, type + '.' + key);
            } else if (
                module === 'Chat' &&
                ts.isConditionalExpression(ref.parent) &&
                ref.parent.whenFalse === ref &&
                ts.isPropertyAccessExpression(ref.parent.whenTrue)
            ) {
                const owner = ref.parent.whenTrue.expression.text;
                if (owner && input?.get(names.get(owner))?.includes(key + ':')) replace(ref, owner + '.' + key);
            } else if (module === 'NPCType' && key === 'p' && ts.isPropertyAccessExpression(ref.parent)) {
                const readers = new Set(Array.from(body.matchAll(/\b(\w+)\.g[12]\(\)/g), (m) => m[1]).filter((r) => r !== key));
                if (readers.size === 1) replace(ref, [...readers][0]);
            } else if (
                module === 'MapOverlayManager' &&
                op.endsWith('.flashElement') &&
                fn.parameters.length === 1 &&
                ts.isElementAccessExpression(ref.parent) &&
                ref.parent.argumentExpression === ref
            ) {
                replace(ref, fn.parameters[0].name.text);
            } else if (
                module === 'MapOverlayManager' &&
                op.endsWith('.findNearestElement') &&
                ts.isElementAccessExpression(ref.parent) &&
                ref.parent.argumentExpression === ref
            ) {
                const area = body.match(/(?:var|const) (\w+) = \w+\.getCategory\(\);/);
                if (area) replace(ref, area[1]);
            } else if (
                module === 'WorldMapOps' &&
                ts.isCallExpression(ref.parent) &&
                ref.parent.arguments[0] === ref &&
                ref.parent.expression.getText().includes('.sceneManager.') &&
                fn.parameters.length === 2
            ) {
                const coord = fn.parameters[1].name.text;
                if (body.includes(coord + ' !== undefined') && body.includes('(' + coord + ');') && ref.parent.arguments.length === 4)
                    replace(ref, coord);
            } else if (module === 'FontRenderer' && ts.isPropertyAccessExpression(ref.parent) && ref.parent.name.text === 'width') {
                const before = source.slice(Math.max(fn.pos, ref.pos - 450), ref.pos);
                const sprite = before.match(
                    /if \((\w+) === undefined \|\| \1\.\w+ === undefined \|\| \1\.\w+ === null\) \{\s*continue;\s*\}\s*\w+ \+=\s*$/
                );
                if (sprite) replace(ref, sprite[1]);
            } else if (module === 'TextureAtlasesInfo' && ts.findAncestor(ref, ts.isThrowStatement)) {
                const guard = ts.findAncestor(ref, ts.isIfStatement);
                const field = guard?.expression.getText().match(/!== (this\.\w+)$/)?.[1];
                if (field) replace(ref, field);
            } else if (module === 'Login' && ts.isPropertyAccessExpression(ref.parent)) {
                const login = find(/\b(\w+) = \w+\.loginManager(?:\$\d+)?;/);
                if (login && source.includes(login + '.cancelLogin(')) replace(ref, login);
            } else if (key === 'css' && op.startsWith('ClientScriptOpCode.') && fn.parameters.length === 1) {
                replace(ref, fn.parameters[0].name.text);
            } else if (module === 'DelayedStateChange' && ts.isVariableDeclaration(ref.parent)) {
                const type = ts.findAncestor(ref, (n) => ts.isIfStatement(n) && /^\w+\.type === \w+$/.test(n.expression.getText()));
                const change = type?.expression.left.expression.text;
                if (change && body.includes(change + '.' + key + ';')) replace(ref, change + '.' + key);
            } else if (module === 'ParticleEffectorRaw' && ts.findAncestor(ref, ts.isThrowStatement)) {
                const tag = body.match(/(?:var|const) (\w+) = \w+\.\w+\(\);\s*if \(\1 === 0\)/)?.[1];
                if (tag) replace(ref, tag);
            } else if (module === 'ThreadedAssetWorker' && ts.findAncestor(ref, ts.isThrowStatement)) {
                const test = ts.findAncestor(ref, (n) => ts.isIfStatement(n) && /^this\.\w+ === \w+\.\w+$/.test(n.expression.getText()));
                if (test) replace(ref, test.expression.left.getText());
            } else if (module === 'QuestType' && ts.findAncestor(ref, ts.isThrowStatement) && source.includes('this.myID = ')) {
                replace(ref, 'this.myID');
            } else if (module.endsWith('TerrainOverlayShape') && ts.findAncestor(ref, ts.isThrowStatement)) {
                const branch = ts.findAncestor(ref, ts.isSwitchStatement);
                if (branch && ts.isIdentifier(branch.expression)) replace(ref, branch.expression.text);
            } else if (
                module === 'ObjStackEntity' &&
                source.includes('EffectManager.getEffectState()') &&
                source.includes('EffectId.POINTLIGHT')
            ) {
                replace(ref, 'EffectManager.getEffectState().getEffect(EffectId.POINTLIGHT)');
            } else if (ts.isCallExpression(ref.parent) && ref.parent.expression === ref) {
                const receiver = op.split('.')[0];
                if (module === 'TimeFormatter' || module === 'RS2ClientConsole') {
                    const declaration = source.match(new RegExp('(?:^|\\n) +([\\w$]+)\\.' + key + ' = function\\('));
                    if (declaration) replace(ref, declaration[1] + '.' + key);
                } else if (
                    ['EffectState', 'LightScatteringEffect', 'MiniMenuGroupRenderer'].includes(module) &&
                    receiver &&
                    (source.includes(receiver + '.' + key + ' = function(') ||
                        (module === 'MiniMenuGroupRenderer' &&
                            source.includes(receiver + ' = MiniMenuRenderer(') &&
                            input?.get(names.get('MiniMenuRenderer'))?.includes('.' + key + ' = function(')))
                ) {
                    replace(ref, receiver + '.' + key);
                }
            }
        }
    }
    if (module === 'Audio' && names.has('MapConstants') && source.includes('WorldScale.TILE_BITS')) fallback('WorldScale', 'MapConstants');
    if (module === 'Audio') {
        for (const [key, uses] of refs) {
            if (!key.startsWith('_') || uses.length !== 2) continue;
            const guard = ts.findAncestor(uses[0], ts.isIfStatement);
            if (!guard || !ts.isBlock(guard.parent) || !compact(guard.expression).endsWith(key + '!==null&&' + key + '!==undefined'))
                continue;
            const previous = binding(guard.parent.statements[guard.parent.statements.indexOf(guard) - 1]);
            if (
                previous?.initializer?.getText().startsWith('SoundSystem.') &&
                compact(guard.thenStatement).includes(',' + previous.name.text + ',')
            ) {
                fallback(key, previous.name.text);
            }
        }
    }
    if (module === 'Entities' && refs.has('componentPool') && input) {
        // Both opcode families receive the same client. Follow the third
        // InterfaceCore initialization argument to its component pool getter.
        const runner = input.get(names.get('ScriptRunner'));
        const core = input.get(names.get('InterfaceCore'));
        const host = runner?.match(/Entities\.(\w+)\((\w+)\);[\s\S]*?InterfaceCore\.\1\(\2\.\w+, \w+, \2\.(\w+)\);/);
        const access = core?.match(/(\w+) = (\w+)\.(\w+)\(\);\s*\};/);
        if (host && access) {
            const client = find(new RegExp('\\.' + host[1] + ' = function\\(\\w+\\) \\{\\s*(\\w+) = \\w+;'));
            const call = refs.get('componentPool')[0].parent;
            if (
                client &&
                ts.isCallExpression(call) &&
                ts.isPropertyAccessExpression(call.expression) &&
                core.includes('.' + call.expression.name.text + '(' + access[1] + ')')
            ) {
                fallback('componentPool', client + '.' + host[3] + '.' + access[3] + '()');
            }
        }
    }
    if (module === 'TimeFormatter')
        fallback('formatRealDay', find(/(?:var|const) (\w+) = function\(\w+, \w+\) \{\s*return \w+\(\w+ \* 6e4 \* 60 \* 24,/));
    if (module === 'MiniMenuOps') fallback('minimenu', find(/\b(\w+) = \w+\.miniMenu;/));
    if (module === 'ClanSettings') {
        // A clan-name update carries the same trailing word as the full
        // settings decoder. Use that decoder's actual storage variable.
        const pair = source.match(/(\w+) = (\w+)\.\w+\(\);\s*if \(\w+ >= 4\) \{\s*(\w+) = \2\.\w+\(\);/);
        if (pair)
            for (const [key, uses] of refs) {
                const store = uses[0].parent;
                if (uses.length !== 1 || !assign(store) || store.left !== uses[0]) continue;
                const fn = ts.findAncestor(store, ts.isFunctionExpression);
                if (
                    fn?.parameters.length === 2 &&
                    compact(fn.body) ===
                        '{' + pair[1] + '=' + fn.parameters[0].name.text + ';' + key + '=' + fn.parameters[1].name.text + ';}'
                )
                    replace(uses[0], pair[3]);
            }
    }
    if (module === 'MiniMenu') {
        const width = find(/Math\.floor\(\w+\.x - (\w+) \/ 2\);/);
        const start = source.match(/(?:var|const) (\w+) = function\((\w+)\) \{[^{}]*?if \(!\w+\.\w+\.\w+\(\)/g);
        const open = start?.find((text) => {
            const [func, pos] = text.match(/(\w+) = function\((\w+)\)/).slice(1);
            const from = source.indexOf(text);
            const to = source.indexOf('\n    };', from);
            return func && source.slice(from, to).includes('Math.floor(' + pos + '.x - ' + width + ' / 2)');
        });
        const dims = width && source.match(new RegExp('\\b(\\w+) = ' + width + ';\\s*\\w+ = true;\\s*\\};'));
        if (open && dims) {
            const fn = open.match(/(\w+) = function\(/)[1];
            fallback('width', dims[1]);
            for (const ref of refs.get('openMiniMenu') ?? []) {
                const call = ref.parent;
                if (ts.isCallExpression(call) && call.arguments.length === 2 && call.arguments.every(ts.isIdentifier)) {
                    replace(call, fn + '({ x: ' + call.arguments[0].text + ', y: ' + call.arguments[1].text + ' })');
                }
            }
        }
    }
    if (module === 'Telemetry' && refs.has('rowIndex') && input) {
        for (const ref of refs.get('rowIndex')) {
            const table = ref.parent.getText().match(/^(\w+)\.\w+\(\w+\)\.\w+\(rowIndex\)$/)?.[1];
            const grid = table && input.get(names.get(table));
            const remove = grid?.match(/\b\w+\.(\w+) = function\((\w+)\) \{[^{}]*\{[^{}]*\}\s*\w+\.splice\(\2, 1\);\s*\};/);
            const fn = ts.findAncestor(ref, ts.isFunctionExpression);
            const index = fn && binding(fn.body.statements[0]);
            if (remove && index && assign(fn.parent) && fn.body.statements.length === 2 && ts.isCallExpression(ref.parent)) {
                replace(ref.parent, table + '.' + remove[1] + '(' + index.name.text + ')');
            }
        }
    }
    if (module === 'ModelRaw' && refs.has('definition')) {
        // In the merge branch these seven arrays are allocated together, in
        // vertex and face groups. The writer still uses old qualified names.
        const assignments = [...source.matchAll(/(?:(?:\b\w+ = new Array\(\w+\);\s*){7})(?=(?:var|let) \w+ = 0;)/g)];
        const arrays = assignments.length === 1 ? [...assignments[0][0].matchAll(/(\w+) = new Array\((\w+)\)/g)] : [];
        if (arrays.length === 7 && arrays.every((a, i) => a[2] === arrays[i < 4 ? 0 : 4][2]) && arrays[0][2] !== arrays[4][2]) {
            const fields = ['vertexPositions', 'vertexRGBAs', 'vertexUVs', 'vertexBoneIDs', 'faceVertices', 'faceUVs', 'faceMaterials'];
            const indexes = refs.get('definition').map((ref) => fields.indexOf(ref.parent.name?.text));
            if (new Set(indexes).size === fields.length && !indexes.includes(-1)) {
                refs.get('definition').forEach((ref, i) => replace(ref.parent, arrays[indexes[i]][1]));
            }
        }
    }
    if (module === 'SoundSystem') {
        const position = find(/(\w+)\[0\] = \w+;\s*\1\[2\] = \w+;\s*\w+\.setPosition\(\);/);
        if (position && source.includes(position + ' = vec3.create()')) {
            fallback('inPosition', position);
            fallback('inSoundShapeParameters', 'undefined');
        }
    }
    if (module === 'BSplineCubic') {
        for (const [name, index] of [
            ['point1', 3],
            ['point2', 2]
        ]) {
            const local = find(new RegExp('\\.getControlPoint\\(' + index + ', (\\w+)\\);'));
            if (local && source.includes(local + ' = vec3.create()')) fallback(name, local);
        }
    }
    if (module === 'MapOverlayManager') {
        for (const ref of [...(refs.get('l') ?? []), ...(refs.get('id') ?? [])]) {
            const loop = ref.parent;
            if (
                (ts.isForInStatement(loop) && loop.initializer === ref) ||
                (assign(loop) && loop.left === ref && ts.isForStatement(loop.parent) && loop.parent.initializer === loop)
            ) {
                replace(ref, 'let ' + ref.text);
            }
        }
    }
    if (module === 'WebGLSupportQuery') {
        for (const ref of refs.get('blob') ?? []) {
            if (assign(ref.parent) && ref.parent.left === ref && compact(ref.parent.right).includes('.getBlob('))
                replace(ref, 'const blob');
        }
    }
    if (module === 'Huffman') {
        const lengths = find(/(\w+)\.push\(\w+\.\w+\(\)\);\s*\}\s*(?:var|const) \w+ = \1.length;/);
        if (lengths) fallback('codeWordLength', lengths);
    }
    if (module === 'ObjTypeList') {
        const access = find(/if \(!(\w+) && \w+\.\w+\) \{/);
        if (access)
            for (const [key, uses] of refs) {
                if (key.startsWith('_') && uses.every((r) => ts.isReturnStatement(r.parent))) fallback(key, access);
            }
    }
    if (module === 'ClientTriggerType' || module === 'VarBitTypeEncodingKey') {
        const table = find(/(?:const|var) (\w+) = \{\s*\w+: (?:10,|\{)/);
        const field = module === 'ClientTriggerType' ? 'id' : 'serialID';
        if (table)
            for (const ref of [...refs.values()].flat()) {
                const loop = ts.findAncestor(ref, ts.isForInStatement);
                if (!loop || !ts.isVariableDeclarationList(loop.initializer)) continue;
                const value = loop.initializer.declarations[0].name.text;
                if (compact(loop.statement).includes('if(' + value + '.' + field + '===')) {
                    const test = loop.statement
                        .getText()
                        .replace('if (' + value + '.' + field, 'if (typeof ' + value + " === 'object' && " + value + '.' + field)
                        .replace('return type;', 'return ' + value + ';');
                    replace(loop, 'for (const ' + value + ' of Object.values(' + table + ')) ' + test);
                }
            }
    }
    if (module === 'LightScatteringEffect' && refs.has('setG') && refs.has('G_DEFAULT')) {
        // Derive the third setter and its initial value from the matching
        // mutable field, just as the adjacent reset calls do.
        const props = Array.from(
            source.matchAll(/\b(\w+)\.(\w+) = function\((\w+)\) \{\s*if \((\w+) !==? \3\) \{\s*\4 = (?:\3|Math.max\(0, \3\));/g)
        );
        if (props.length === 5) {
            const [, obj, key, , local] = props[2];
            const initial = find(new RegExp('(?:const|var) ' + local + ' = (\\w+);'));
            if (initial && props.every((m, i) => i === 2 || refs.has(m[2]))) {
                fallback('setG', obj + '.' + key);
                fallback('G_DEFAULT', initial);
            }
        }
    }
}

// Repair only documented stale references with unambiguous local evidence.
// Run this before collecting constraints so imports and parameter types follow
// the repaired expressions, including when the identifiers differ by revision.
export function repairGlobals(file, source, names, input) {
    const module = label(file);
    if (
        !contextual.has(module) &&
        module !== 'Model' &&
        !/\b(?:objTypeIDs|character|comID|interfaceManger|chamge|Arrray|intput)\b/.test(source)
    )
        return source;
    const unit = parse(file, source);
    if (unit.parseDiagnostics.length) return source;
    const refs = symbols(unit);
    for (const key of names.keys()) refs.delete(key);
    const edits = [];
    const replace = (node, value) => edits.push([node.getStart(), node.end, value]);
    if (contextual.has(module)) nearbyReferences(module, source, refs, names, replace, input);
    if (module === 'Model') packetReads(unit, refs, replace);
    if (module === 'Inventory') inventory(unit, refs, names, replace);
    if (module === 'InterfaceComponents') components(unit, refs, replace);
    if (module === 'Packet') {
        const chars = refs.get('character') ?? [];
        const loop = chars.length === 3 && ts.findAncestor(chars[0], ts.isForStatement);
        if (
            loop &&
            ts.isBlock(loop.parent) &&
            chars.every((id) => ts.findAncestor(id, ts.isForStatement) === loop) &&
            assign(chars[0].parent) &&
            /^\w+\.charCodeAt\(\w+\)$/.test(compact(chars[0].parent.right))
        ) {
            const temp = binding(loop.parent.statements[loop.parent.statements.indexOf(loop) - 1]);
            if (temp && !temp.initializer && ts.isIdentifier(temp.name)) {
                for (const ref of chars) replace(ref, temp.name.text);
            }
        }
    }
    for (const ref of refs.get('Arrray') ?? []) {
        if (ts.isNewExpression(ref.parent) && compact(ref.parent) === 'newArrray(256)') replace(ref, 'Array');
    }
    for (const ref of refs.get('intput') ?? []) {
        const parent = ts.findAncestor(ref, assign);
        if (
            module === 'StringTools' &&
            parent &&
            ts.isIdentifier(parent.left) &&
            /^Math\.floor\(intput\/\w+\)$/.test(compact(parent.right))
        ) {
            replace(ref, parent.left.text);
        }
    }
    for (const ref of refs.get('chamge') ?? []) {
        const stmt = ts.findAncestor(ref, ts.isExpressionStatement);
        if (module !== 'DelayedStateChange' || !stmt || !ts.isBlock(stmt.parent)) continue;
        const previous = stmt.parent.statements[stmt.parent.statements.indexOf(stmt) - 1]?.expression;
        if (assign(previous) && ts.isPropertyAccessExpression(previous.left) && ts.isIdentifier(previous.left.expression)) {
            replace(ref, previous.left.expression.text);
        }
    }
    return applyEdits(source, edits);
}

// Recognise the vendor-prefix search, including the fallback order. Only
// claim an API when the archived helper really implements this search.
function vendorLookup(fn) {
    if (!ts.isFunctionExpression(fn) || fn.parameters.length !== 2) return false;
    const [object, key] = fn.parameters.map((p) => p.name.text);
    const [first, check, prefix, ...rest] = fn.body.statements;
    const found = binding(first),
        suffix = binding(prefix);
    if (
        !found?.initializer ||
        !suffix?.initializer ||
        rest.length !== 7 ||
        compact(found.initializer) !== object + '[' + key + ']' ||
        compact(suffix.initializer) !== key + '.charAt(0).toUpperCase()+' + key + '.slice(1)' ||
        compact(check) !== 'if(' + found.name.text + '){return' + found.name.text + ';}'
    )
        return false;
    return (
        ['webkit', 'moz', 'ms'].every(
            (name, i) =>
                compact(rest[i * 2]).replaceAll('"', "'") ===
                    found.name.text + '=' + object + "['" + name + "'+" + suffix.name.text + '];' &&
                compact(rest[i * 2 + 1]) === compact(check)
        ) && compact(rest[6]) === 'returnundefined;'
    );
}

function runtime(file, source, names, entry) {
    source = lexical(parse(file, source));
    const unit = parse(file, source);
    const decl = binding(unit.statements[0]);
    if (
        unit.statements.length !== 1 ||
        decl?.name.text !== 'BrowserRuntime' ||
        !decl.initializer ||
        !ts.isCallExpression(decl.initializer) ||
        !ts.isFunctionExpression(decl.initializer.expression)
    )
        return;
    const body = decl.initializer.expression.body;
    const target = binding(body.statements[0]);
    const host = target?.name.text;
    if (
        !host ||
        !body.statements[1] ||
        compact(body.statements[1]) !== 'if(self!==undefined){' + host + '=self;}else{' + host + '=window;}'
    )
        return;
    const helpers = prototypeHelpers(unit);
    if (!helpers) return;
    const edits = [];
    const fields = new Map(),
        globals = new Map(),
        strings = new Set();
    const insert = (pos, text) => edits.push([pos, pos, text]);
    const proto = '{ prototype: object }';
    const ctor = '{ prototype: object & { ' + helpers.constructorKey + '?: object } }';
    walk(body, (node) => {
        if (!assign(node) || !ts.isPropertyAccessExpression(node.left)) return;
        const key = node.left.name.text;
        const receiver = node.left.expression;
        const value = node.right;
        if (
            compact(receiver) === 'String.prototype' &&
            ts.isFunctionExpression(value) &&
            value.parameters.length === 1 &&
            compact(value.body).startsWith('{returnthis.indexOf(')
        ) {
            const signature = '(this: string, value: string) => boolean';
            strings.add(key);
            edits.push([receiver.getStart(), receiver.end, '(String.prototype as String & { ' + key + ': ' + signature + ' })']);
        }
        if (!ts.isIdentifier(receiver) || receiver.text !== host) return;
        if (value.kind === K.TrueKeyword || value.kind === K.FalseKeyword || value.kind === K.NullKeyword) {
            const type = value.kind === K.NullKeyword ? 'null' : 'boolean';
            fields.set(key, type);
            globals.set(key, type);
        } else if (ts.isIdentifier(value) && names.has(value.text)) {
            fields.set(key, 'typeof ' + value.text);
        } else if (ts.isFunctionExpression(value) && key === helpers.inherit) {
            fields.set(key, '(parent: ' + proto + ', child: ' + ctor + ') => void');
            const temp = binding(value.body.statements[0]);
            const construct = value.body.statements[2].expression.right.expression;
            edits.push([
                construct.getStart(),
                construct.end,
                '(' + temp.name.text + ' as typeof ' + temp.name.text + ' & (new () => object))'
            ]);
        } else if (ts.isFunctionExpression(value) && key === helpers.initialize) {
            const generic = '<T, Args extends unknown[]>';
            const base = '(this: T, ...args: Args) => void';
            fields.set(key, generic + '(owner: T, base: ' + base + ') => void');
            insert(value.parameters.pos - 1, generic);
            insert(value.parameters[0].name.end, ': T');
            insert(value.parameters[1].name.end, ': ' + base);
            insert(value.body.statements[0].expression.arguments[1].end, ' as Args');
        } else if (vendorLookup(value)) {
            fields.set(key, '<T>(target: Record<string, T>, key: string) => T | undefined');
            globals.set(key, 'lookup');
        }
    });
    if (!fields.has(helpers.inherit) || !fields.has(helpers.initialize) || ![...globals.values()].includes('lookup')) return;
    if (entry) {
        const imports = entry.source.match(/^import .*;$/gm) ?? [];
        const members = Array.from(fields, ([key, type]) => '    ' + key + '?: ' + type + ';');
        const header = [...imports, '', 'interface RuntimeBindings {', ...members, '}', '', ''].join('\n');
        insert(target.name.end, ': typeof self & RuntimeBindings');
        const list = unit.statements[0].declarationList;
        edits.push([list.getStart(), list.getFirstToken().end, 'export const']);
        entry.source = header + applyEdits(source, edits);
    }
    return { globals, strings };
}

// Historical quota and filesystem APIs absent from the current DOM library.
// Emit only the signatures requested by literal feature lookups in the file.
const requestFileSystem = '(storage: number, bytes: number, ready: (fs: FileSystem) => void, fail: (error: DOMException) => void) => void';
function quota(legacy) {
    const scope = legacy ? 'storage: number, ' : '';
    return (
        '{ ' +
        (legacy ? 'PERSISTENT: number; TEMPORARY: number; ' : '') +
        'queryUsageAndQuota(' +
        scope +
        'ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void): void; ' +
        'requestQuota(' +
        scope +
        'bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void): void }'
    );
}

const legacyFeatures = new Map([
    ['BlobBuilder', '() => { append(value: ArrayBuffer | Blob | string): void; getBlob(type: string): Blob }'],
    ['temporaryStorage', quota(false)],
    ['persistentStorage', quota(false)],
    ['storageInfo', quota(true)],
    ['requestFileSystem', requestFileSystem],
    ['openDatabase', '(name: string, version: string, description: string, quota: number) => object'],
    ['audioContext', 'typeof AudioContext'],
    ['cancelFullscreen', '() => void'],
    ['cancelFullScreen', '() => void']
]);

const browser = new Map([
    ['document.fullScreen', 'boolean | undefined'],
    ['document.webkitIsFullScreen', 'boolean | undefined'],
    ['document.mozFullScreen', 'boolean | undefined'],
    ['navigator.webkitGetGamepads', 'typeof navigator.getGamepads'],
    ['self.gc', '() => void'],
    ['window.clientParametersLocal', 'object | undefined'],
    ['window.clientParametersObfuscated', 'Record<string, string> | undefined'],
    ['window.PERSISTENT', 'number'],
    ['window.requestFileSystem', '(' + requestFileSystem + ') | undefined'],
    ['window.webkitAudioContext', 'typeof AudioContext | undefined'],
    ['window.setLocalStorageCallbacks', '(ready: () => void, report: (status: number) => void) => void'],
    ['window.debugMonitorUsingHTML', 'boolean | undefined'],
    ['window.gamepadconnected', '(event: GamepadEvent) => void'],
    ['window.gamepaddisconnected', '(event: GamepadEvent) => void'],
    ['window.openjs', '(url: string) => void']
]);

// A string argument passed through get() is constrained by the native XHR
// setter. Follow the forwarded parameter, including the exported signature.
function responseType(unit, edits) {
    let setter;
    walk(unit, (node) => {
        if (
            !assign(node) ||
            !ts.isPropertyAccessExpression(node.left) ||
            node.left.name.text !== 'responseType' ||
            !ts.isIdentifier(node.right)
        )
            return;
        const fn = ts.findAncestor(node, ts.isFunctionExpression);
        if (
            !fn ||
            !ts.isVariableDeclaration(fn.parent) ||
            !fn.body.statements.some((stmt) => {
                const xhr = binding(stmt);
                return (
                    xhr?.name.text === node.left.expression.text && xhr?.initializer && compact(xhr.initializer) === 'newXMLHttpRequest()'
                );
            })
        )
            return;
        const index = fn.parameters.findIndex((p) => p.name.text === node.right.text);
        if (index >= 0) setter = { local: fn.parent.name.text, index, param: fn.parameters[index] };
    });
    if (!setter) return;
    const params = new Set([setter.param]);
    walk(unit, (call) => {
        if (!ts.isCallExpression(call) || call.expression.text !== setter.local) return;
        const fn = ts.findAncestor(call, ts.isFunctionExpression);
        if (!fn || !assign(fn.parent) || fn.parent.left.name?.text !== 'get') return;
        const arg = call.arguments[setter.index];
        if (!arg || !ts.isIdentifier(arg)) return;
        const index = fn.parameters.findIndex((p) => p.name.text === arg.text);
        if (index < 0) return;
        params.add(fn.parameters[index]);
        for (const decl of unit.statements.filter(ts.isInterfaceDeclaration)) {
            const get = decl.members.find((m) => m.name?.text === 'get');
            const param = get?.type?.parameters?.[index];
            if (param?.name.text === arg.text) params.add(param);
        }
    });
    for (const { type } of params) {
        if (type && [K.StringKeyword, K.UnknownKeyword].includes(type.kind)) {
            edits.push([type.getStart(), type.end, 'XMLHttpRequestResponseType']);
        }
    }
}

// A typed expression at the use site keeps the generated TS modules isolated.
// Only globals installed by this script or well-known browser APIs qualify.
function hostReads(file, entry, info) {
    const { globals, strings } = info;
    const text = entry.source;
    const keys = [
        ...globals.keys(),
        ...strings,
        'webkitNow',
        'experimental-webgl',
        'requireJS_logConstructionCounts',
        '.responseType',
        ...browser.keys()
    ];
    if (!keys.some((key) => text.includes(key))) return;
    const unit = parse(file, text);
    const refs = symbols(unit);
    const edits = [];
    const fields = new Map(),
        features = new Map();
    if (label(file) === 'HTTPRequest') responseType(unit, edits);
    const view = (node, type) => edits.push([node.getStart(), node.end, '(' + node.getText() + ' as ' + type + ')']);
    for (const [key, kind] of globals) {
        for (const node of refs.get(key) ?? []) {
            if (ts.isShorthandPropertyAssignment(node.parent)) continue;
            if (kind === 'lookup' && (!ts.isCallExpression(node.parent) || node.parent.expression !== node)) continue;
            if (kind === 'lookup') {
                const name = node.parent.arguments[1]?.text;
                if (legacyFeatures.has(name)) features.set(name, legacyFeatures.get(name));
                // The filesystem adapter is only entered after the support
                // probe. Keep other lookups (including the probe) optional.
                const lookup = node.parent;
                if (
                    name === 'requestFileSystem' &&
                    label(file) === 'FileSystemFileAPI' &&
                    ts.isCallExpression(lookup.parent) &&
                    lookup.parent.expression === lookup
                ) {
                    edits.push([lookup.end, lookup.end, '!']);
                }
            }
            fields.set(key, kind);
            edits.push([node.getStart(), node.end, '(globalThis as typeof globalThis & BrowserBindings).' + key]);
        }
    }
    for (const ref of refs.get('requireJS_logConstructionCounts') ?? []) {
        if (ts.isCallExpression(ref.parent) && ref.parent.expression === ref) {
            fields.set(ref.text, '() => string');
            edits.push([ref.getStart(), ref.end, '(globalThis as typeof globalThis & BrowserBindings).' + ref.text]);
        }
    }
    walk(unit, (node) => {
        if (
            ts.isCallExpression(node) &&
            ts.isPropertyAccessExpression(node.expression) &&
            node.expression.name.text === 'getContext' &&
            node.arguments[0]?.text === 'experimental-webgl'
        ) {
            view(node, 'WebGLRenderingContext | null');
        }
        if (
            ts.isTypeReferenceNode(node) &&
            node.typeName.text === 'Context' &&
            label(file) === 'WebAudioRenderer' &&
            text.includes('window.AudioContext ?? window.webkitAudioContext')
        ) {
            edits.push([node.getStart(), node.end, 'AudioContext']);
        }
        if (!ts.isPropertyAccessExpression(node)) return;
        const target = node.expression;
        const key = node.name.text;
        if (label(file) === 'WebAudioRenderer' && ['createGainNode', 'createJavaScriptNode'].includes(key)) {
            const standard = key === 'createGainNode' ? 'createGain' : 'createScriptProcessor';
            view(target, 'AudioContext & { ' + key + ": AudioContext['" + standard + "'] }");
        }
        if (ts.isIdentifier(target) && refs.get(target.text)?.includes(target)) {
            const type = browser.get(target.text + '.' + key);
            if (type) view(target, 'typeof ' + target.text + ' & { ' + key + ': ' + type + ' }');
        }
        if (key === 'webkitNow' && ts.isPropertyAccessExpression(target) && target.name.text === 'performance') {
            view(target, 'Performance & { webkitNow(): number }');
        }
        if (
            strings.has(key) &&
            ts.isCallExpression(node.parent) &&
            node.parent.expression === node &&
            node.parent.arguments.length === 1 &&
            !fields.has(target.text)
        ) {
            view(target, 'string & { ' + key + '(value: string): boolean }');
        }
    });
    if (fields.size) {
        const known = '<T extends object, K extends keyof T>(target: T, key: K): T[K]';
        const legacy = '<K extends keyof LegacyFeatures>(target: object, key: K): LegacyFeatures[K] | undefined';
        const properties = Array.from(fields, ([key, type]) => {
            if (type !== 'lookup') return '    ' + key + ': ' + type + ';';
            return (features.size ? '    ' + key + legacy + ';\n' : '') + '    ' + key + known + ';';
        });
        const extensions = features.size
            ? ['interface LegacyFeatures {', ...Array.from(features, ([name, type]) => '    ' + name + ': ' + type + ';'), '}', '']
            : [];
        const after = unit.statements.filter(ts.isImportDeclaration).at(-1)?.end ?? 0;
        edits.push([after, after, ['', ...extensions, 'interface BrowserBindings {', ...properties, '}', '', ''].join('\n')]);
    }
    entry.source = applyEdits(text, edits);
}

export function recoverGlobals(files, input, names, recovered) {
    const preloader = names.get('Js5Preloader');
    if (preloader && recovered.has(preloader)) preloadQueues(preloader, recovered.get(preloader), names);
    const file = names.get('BrowserRuntime');
    if (!file || !input.has(file)) return;
    const info = runtime(file, input.get(file), names, recovered.get(file));
    if (!info) return;
    for (const path of files) {
        const entry = recovered.get(path);
        if (entry && path !== file) hostReads(path, entry, info);
    }
}

// These names are external to the archive (host callbacks, obsolete DOM
// services, and the stream constructor expected by the old decoder).
const external = new Map([
    ['loggedout', '() => void'],
    ['zap', '() => void'],
    ['unzap', '() => void'],
    ['FileError', '{ INVALID_MODIFICATION_ERR: number }'],
    ['Stream', 'new (bytes: Uint8Array, start: number, length: number, dictionary: object) => object'],
    ['openDatabase', '(name: string, version: string, description: string, quota: number) => WebSqlDatabase'],
    ['webkitAudioContext', 'typeof AudioContext'],
    ['indexedDB', 'IDBFactory']
]);

const webSql = [
    'interface WebSqlTransaction {',
    '    executeSql(query: string, values?: (string | number)[], success?: (tx: WebSqlTransaction, result: { rows: { length: number; item(index: number): { filename: string; data: string; updateTime: number } } }) => void, failure?: (tx: WebSqlTransaction, error: Error) => void): void;',
    '}',
    'interface WebSqlDatabase {',
    '    version: string;',
    '    changeVersion(oldVersion: string, newVersion: string, update: (tx: WebSqlTransaction) => void, failure: (error: Error) => void, success: () => void): void;',
    '    transaction(run: (tx: WebSqlTransaction) => void): void;',
    '    readTransaction(run: (tx: WebSqlTransaction) => void): void;',
    '}',
    '',
    ''
].join('\n');

function sourceType(module, node) {
    const key = node.text;
    const parent = node.parent;
    if (module === 'BigInt' && ['recLimit', 'w', 'qp'].includes(key)) return 'number';
    if (module === 'MapEnvironmentSettings' && key === 'skyBoxTextures') return 'WebGLTexture[]';
    if (module === 'LocTypeList' && key === 'buildingCount') return 'number';
    if (key === 'filename' && ts.isCallExpression(parent)) return 'string';
    if (module === 'SoundSystem' && key === '_filterGain') return 'number';
    if (module === 'SoundSystem' && key === 'debugDrawSoundAnimations') return 'boolean';
    if (module === 'QuestTypeList' && ts.isReturnStatement(parent)) return 'boolean';
    if (module === 'IDKType' && (ts.isPropertyAssignment(parent) || ts.isShorthandPropertyAssignment(parent))) {
        // Same serialized material descriptor as FloorOverlayType.
        const position = parent.parent.properties.indexOf(parent);
        if (parent.parent.properties.length === 5 && position > 0) return position === 4 ? 'boolean' : 'number';
    }
    if (module === 'VoiceInstance' && key.startsWith('numPacketsDecoded')) return 'number';
    if (module === 'ProjectileAnimation' && key === 'targetHeight') return 'number';
    if (key === 'ok' && ts.isConditionalExpression(parent) && parent.condition === node) return 'boolean';
    if (module === 'SunLightShadows') {
        if (key === 'clippedQuadBuffer' || key === 'baseQuadBuffer') {
            return '{ bind(): void; set(x: number, y: number, width: number, height: number, u0?: number, v0?: number, u1?: number, v1?: number): void }';
        }
        if (key === 'clippedProjectionMatrix' || key === 'fullscreenQuadProjMat') return 'Float32Array';
        if (ts.isVariableDeclaration(parent) && key.startsWith('_')) return 'number';
    }
    if (module === 'ClientText' && ts.isPropertyAccessExpression(parent)) {
        let expr = parent;
        let type = 'number';
        while (ts.isPropertyAccessExpression(expr.parent)) expr = expr.parent;
        if (!ts.isElementAccessExpression(expr.parent) || expr.parent.argumentExpression !== expr) return;
        while (expr !== node) {
            type = '{ ' + expr.name.text + ': ' + type + ' }';
            expr = expr.expression;
        }
        return type;
    }
}

// Resolve only value-level diagnostics. A misspelled type, label, or named
// import must never be turned into a runtime read. A shorthand keeps its key.
export function unbound(d, n, ch, observed) {
    if (![2304, 2552, 18004].includes(d.code)) return false;
    const ref = ts.isShorthandPropertyAssignment(n) ? n.name : n;
    if (!ts.isIdentifier(ref) || !identifier(ref) || (!ts.isExpressionNode(ref) && !ts.isShorthandPropertyAssignment(ref.parent)))
        return false;
    const module = ch.sf.fileName.split(/[\\/]/).pop().replace(/\.ts$/, '');
    const key = ref.text;
    if (ch.checker.resolveName(key, ref, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, false)) return false;
    const type = external.get(key) ?? sourceType(module, ref) ?? observed?.(ref, ch.checker);
    if (!type || ['unknown', 'never', 'undefined', 'null', '{}', 'void'].includes(type) || /\b(?:any|never)\b/.test(type)) return false;
    if (key === 'openDatabase') ch.insert(0, webSql);
    const access = '(globalThis as typeof globalThis & { ' + key + ': ' + type + ' }).' + key;
    ch.replace(ref, ts.isShorthandPropertyAssignment(ref.parent) ? key + ': ' + access : access);
    return true;
}
