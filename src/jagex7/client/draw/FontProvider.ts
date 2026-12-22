// 858 bootstrap.bgp (module 608)
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Priority } from '../../constants/Priority';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { RAWDecoder } from '../../image/RAWDecoder';
import { FontMetricsLoader } from '../../graphics/runetek7/fonts/FontMetricsLoader';
import { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
export const FontProvider = {} as { init: typeof g; member3610: typeof c };
let resourceProvider = null;
const e = null;
const lruCache = new LRUCache({
    cacheSize: 25
});
let h = false;
const g = function (j, i) {
    resourceProvider = j;
    h = i;
};
FontProvider.init = g;
const c = function (m) {
    var i: any = lruCache.find(m);
    if (i !== null) {
        return i;
    }
    const k = resourceProvider.fileReady(Js5Archive.JS5_SPRITES, m, 0, Priority.HIGH);
    const r = resourceProvider.fileReady(Js5Archive.JS5_FONTMETRICS, m, 0, Priority.HIGH);
    if (k === undefined || r === undefined) {
        return undefined;
    }
    if (!k || !r) {
        return null;
    }
    const file = resourceProvider.getFile(Js5Archive.JS5_SPRITES, m, 0, Js5FetchPriority.member841, Priority.HIGH);
    const q = RAWDecoder.loadSpriteGroup(file);
    const o = resourceProvider.getFile(Js5Archive.JS5_FONTMETRICS, m, 0, Js5FetchPriority.member841, Priority.HIGHEST);
    const n = FontMetricsLoader.load(o);
    var i: any = BitmapFont({
        member9185: 16,
        member8735: 16,
        member8736: q,
        member8737: n,
        member8738: h
    });
    lruCache.put(i, 1, m);
    return i;
};
FontProvider.member3610 = c;
