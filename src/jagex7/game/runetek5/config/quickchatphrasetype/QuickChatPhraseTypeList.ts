// 858 bootstrap.bg (module 671)
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { QuickChatPhraseType } from './QuickChatPhraseType';
export function QuickChatPhraseTypeList(client) {
    const r = {} as {
        getCapacity: () => number;
        member9764: () => number;
        member8612: () => number;
        member9765: (z?: any) => any;
        member9628: typeof b;
        member9766: typeof y;
        list: typeof u;
        member8613: typeof v;
        resetCache: typeof e;
        cleanCache: typeof d;
    };
    let t;
    let s;
    let js5ResourceProvider;
    let g;
    let groupFileArrayLength = 0;
    r.getCapacity = function () {
        return groupFileArrayLength;
    };
    let j = 0;
    r.member9764 = function () {
        return j;
    };
    const lruCache = new LRUCache({
        cacheSize: 512
    });
    const m = 1;
    const a = 32768;
    r.member8612 = function () {
        return a;
    };
    const n = a - 1;
    let k = undefined;
    r.member9765 = function (z) {
        return k[z];
    };
    let c = 0;
    const b = function () {
        return c >= groupFileArrayLength + j && groupFileArrayLength !== 0 && j !== 0;
    };
    r.member9628 = b;
    const y = function () {
        if (k === undefined) {
            k = new Array(groupFileArrayLength + j);
        }
        if (c === groupFileArrayLength + j) {
            return;
        }
        for (let z = 0; z < 100 && c <= groupFileArrayLength + j; z++) {
            let B = c;
            if (B >= groupFileArrayLength) {
                B = c - groupFileArrayLength + a;
            }
            const A = u(B);
            if (A === null) {
                return;
            }
            if (A !== undefined) {
                k[c] = {
                    id: A.getID(),
                    text: A.member8614(),
                    member8605: A.member8606()
                };
            }
            c++;
        }
    };
    r.member9766 = y;
    let x;
    if (
        client.modeGame !== undefined &&
        client.language !== undefined &&
        client.js5ResourceProvider !== undefined &&
        client.quickChatManager !== undefined
    ) {
        t = client.modeGame;
        s = client.language;
        js5ResourceProvider = client.js5ResourceProvider;
        x = client.quickChatManager;
        groupFileArrayLength = js5ResourceProvider.getIndex(Js5Archive.JS5_QUICKCHAT).getGroupFileArrayLength(m);
        j = js5ResourceProvider.getIndex(Js5Archive.JS5_QUICKCHAT_GLOBAL).getGroupFileArrayLength(m);
    } else {
        throw new Error('897 ');
    }
    var u = function (C) {
        let quickChatPhraseType = lruCache.find(C);
        if (quickChatPhraseType === null) {
            const A = C >= a;
            var file;
            if (A) {
                file = js5ResourceProvider.getFile(Js5Archive.JS5_QUICKCHAT_GLOBAL, m, C & n, Js5FetchPriority.member840);
            } else {
                file = js5ResourceProvider.getFile(Js5Archive.JS5_QUICKCHAT, m, C, Js5FetchPriority.member840);
            }
            if (file === null) {
                return null;
            }
            quickChatPhraseType = new QuickChatPhraseType(C, r);
            if (file !== undefined) {
                quickChatPhraseType.decode(file);
                quickChatPhraseType.postDecode();
            }
            lruCache.put(quickChatPhraseType, 1, C);
        }
        return quickChatPhraseType;
    };
    r.list = u;
    const v = function (C, A, B) {
        const z = x.member8613(C, A, B);
        if (z !== undefined) {
            return z;
        }
        return B.toString();
    };
    r.member8613 = v;
    const e = function () {
        lruCache.reset();
    };
    r.resetCache = e;
    const d = function (z) {
        lruCache.clean(z * 10);
    };
    r.cleanCache = d;
    client = undefined;
    return r;
}
