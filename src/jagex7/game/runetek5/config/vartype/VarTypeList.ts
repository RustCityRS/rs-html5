// 858 bootstrap.bae (module 779)
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { VarType } from './VarType';
import { BaseVarType } from './BaseVarType';
export function VarTypeList(client) {
    const e = {} as {
        getCapacity: () => number;
        list: typeof i;
        resetCache: typeof h;
        cleanCache: typeof g;
        member3000: typeof c;
        member10306: typeof a;
    };
    let n = null;
    let m = null;
    let d = null;
    let js5ResourceProvider = null;
    let j;
    let groupFileArrayLength = 0;
    e.getCapacity = function () {
        return groupFileArrayLength;
    };
    const lruCache = new LRUCache({
        cacheSize: 1024
    });
    if (
        client.modeGame !== undefined &&
        client.language !== undefined &&
        client.js5ResourceProvider !== null &&
        client.group !== undefined &&
        client.domain$2 !== undefined
    ) {
        n = client.modeGame;
        m = client.language;
        js5ResourceProvider = client.js5ResourceProvider;
        j = client.group;
        d = client.domain$2;
        groupFileArrayLength = js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG).getGroupFileArrayLength(j.groupId);
    } else {
        throw new Error('1702 ');
    }
    const i = function (t) {
        let varType = lruCache.find(t);
        if (varType === null) {
            const file = js5ResourceProvider.getFile(Js5Archive.JS5_CONFIG, j.groupId, t, Js5FetchPriority.member840, j.priority);
            if (file === null) {
                return null;
            }
            varType = new VarType(t, d);
            if (file !== undefined) {
                varType.decode(file);
            }
            lruCache.put(varType, 1, t);
        }
        return varType;
    };
    e.list = i;
    const h = function () {
        lruCache.reset();
    };
    e.resetCache = h;
    const g = function (r) {
        lruCache.clean(r);
    };
    e.cleanCache = g;
    const c = function (packet) {
        const v = packet.g2();
        const s = i(v);
        if (s === null) {
            return null;
        }
        let u;
        const r = s.scriptVarType.baseVarType;
        if (r === BaseVarType.INTEGER) {
            u = packet.g4();
        } else if (r === BaseVarType.LONG) {
            u = packet.g8();
        } else if (r === BaseVarType.STRING) {
            u = packet.gjstr();
        } else if (r === BaseVarType.COORDFINE) {
            throw new Error();
        } else {
            throw new Error();
        }
        return {
            id: v,
            value: u
        };
    };
    e.member3000 = c;
    const a = function (t, packet) {
        packet.p2(t.id);
        const s = i(t.id);
        const r = s.scriptVarType.baseVarType;
        if (r === BaseVarType.INTEGER) {
            packet.p4(t.value);
        } else if (r === BaseVarType.LONG) {
            packet.p8(t.value);
        } else if (r === BaseVarType.STRING) {
            packet.pjstr(t.value, true);
        } else {
            throw new Error();
        }
    };
    e.member10306 = a;
    client = undefined;
    return e;
}
