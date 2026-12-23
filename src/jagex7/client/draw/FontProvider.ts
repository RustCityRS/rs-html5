// 858 bootstrap.bgp (module 608)
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Priority } from '../../constants/Priority';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { RAWDecoder } from '../../image/RAWDecoder';
import { FontMetricsLoader } from '../../graphics/runetek7/fonts/FontMetricsLoader';
import { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';

let resourceProvider: typeof Js5ResourceProvider | null = null;
let tintGlyphs = false;
const fonts = new LRUCache<BitmapFont>({ cacheSize: 25 });

export class FontProvider {
    static init(provider: typeof Js5ResourceProvider, enableTinting: boolean) {
        resourceProvider = provider;
        tintGlyphs = enableTinting;
    }

    static member3610(fontId: number) {
        const cached = fonts.find(fontId);
        if (cached !== null) {
            return cached;
        }
        const spritesReady = resourceProvider.fileReady(Js5Archive.JS5_SPRITES, fontId, 0, Priority.HIGH);
        const metricsReady = resourceProvider.fileReady(Js5Archive.JS5_FONTMETRICS, fontId, 0, Priority.HIGH);
        if (spritesReady === undefined || metricsReady === undefined) {
            return undefined;
        }
        if (!spritesReady || !metricsReady) {
            return null;
        }

        const spriteFile = resourceProvider.getFile(Js5Archive.JS5_SPRITES, fontId, 0, Js5FetchPriority.COPY, Priority.HIGH);
        const glyphs = RAWDecoder.loadSpriteGroup(spriteFile);
        const metricsFile = resourceProvider.getFile(Js5Archive.JS5_FONTMETRICS, fontId, 0, Js5FetchPriority.COPY, Priority.HIGHEST);
        const metrics = FontMetricsLoader.load(metricsFile);
        const font = new BitmapFont({
            member9185: 16,
            member8735: 16,
            member8736: glyphs,
            member8737: metrics,
            member8738: tintGlyphs
        });
        fonts.put(font, 1, fontId);
        return font;
    }
}
