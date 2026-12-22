// 858 bootstrap.zk (module 453)
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { ClientScript } from '../../game/runetek5/script/ClientScript';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
export const ClientScriptHelpers = {} as {
    init: typeof c;
    service: typeof b;
    member7313: typeof h;
    getByID: typeof d;
    getByTrigger: typeof g;
};
let client;
const lruCache = new LRUCache({
    cacheSize: 1024
});
const i = new LRUCache({
    cacheSize: 128
});
const j = {} as Record<string, any>;
const c = function (n) {
    client = n;
};
ClientScriptHelpers.init = c;
const b = function () {
    for (let n in j) {
        if (j[n] !== undefined) {
            h(j[n].scriptID, true);
        }
    }
    lruCache.clean(500);
    i.clean(500);
};
ClientScriptHelpers.service = b;
var h = function (scriptID, q) {
    let clientscript = lruCache.find(scriptID);
    if (clientscript !== null) {
        return;
    }
    if (!q) {
        if (j[scriptID] === undefined) {
            j[scriptID] = {
                scriptID
            };
        } else {
            return;
        }
    }
    const data = client.js5ResourceProvider.getFile(
        Js5Archive.JS5_CLIENTSCRIPTS,
        scriptID,
        0,
        Js5FetchPriority.member840,
        Priority.HIGHEST
    );
    if (data === undefined) {
        return;
    }
    if (data === null) {
        return;
    }
    if (data.getSize() <= 1) {
        return;
    }
    clientscript = ClientScript({
        scriptID,
        data,
        configProvider: client.configProvider
    });
    if (clientscript === null) {
        return;
    }
    delete j[scriptID];
    lruCache.put(clientscript, 1, scriptID);
};
ClientScriptHelpers.member7313 = h;
const d = function (q) {
    let o = lruCache.find(q);
    if (o !== null) {
        return o;
    }
    const file = client.js5ResourceProvider.getFile(Js5Archive.JS5_CLIENTSCRIPTS, q, 0, Js5FetchPriority.member840, Priority.HIGHEST);
    if (file === undefined) {
        return undefined;
    }
    if (file === null) {
        return null;
    }
    if (file.getSize() <= 1) {
        return null;
    }
    o = ClientScript({
        scriptID: q,
        data: file,
        configProvider: client.configProvider
    });
    if (o === null) {
        return null;
    }
    delete j[q];
    lruCache.put(o, 1, q);
    return o;
};
ClientScriptHelpers.getByID = d;
const g = function (q, n, s) {
    let r = q.id | (n << ClientTriggerType.member7290);
    let o = k(r);
    if (o !== undefined) {
        return o;
    }
    r = q.id | ((s + 65536) << ClientTriggerType.member7290);
    o = k(r);
    if (o !== undefined) {
        return o;
    }
    r = q.id | (65535 << ClientTriggerType.member7290);
    o = k(r);
    if (o !== undefined) {
        return o;
    }
    return undefined;
};
ClientScriptHelpers.getByTrigger = g;
var k = function (r) {
    let o = i.find(r);
    if (o !== null) {
        return o;
    }
    const index = client.js5ResourceProvider.getIndex(Js5Archive.JS5_CLIENTSCRIPTS);
    if (index === null) {
        return null;
    }
    const file = client.js5ResourceProvider.getFile(
        Js5Archive.JS5_CLIENTSCRIPTS,
        index.getGroupNamesLookup(r),
        0,
        Js5FetchPriority.member840,
        Priority.HIGHEST
    );
    if (file !== undefined) {
        if (file === null) {
            return null;
        }
        if (file.getSize() <= 1) {
            return null;
        }
        o = ClientScript({
            scriptID: r,
            data: file,
            configProvider: client.configProvider
        });
        if (o === null) {
            return null;
        }
        i.put(o, 1, r);
        return o;
    } else {
        return undefined;
    }
};
