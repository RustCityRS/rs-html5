import type { Packet } from '../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
import { FontMetricsLoader } from '../../graphics/runetek7/fonts/FontMetricsLoader';
import { RAWDecoder } from '../../image/RAWDecoder';

// 858 obf: bootstrap.bgp.d
let field_4442: typeof Js5ResourceProvider | null = null;
// 858 obf: bootstrap.bgp.e
const field_4443 = null;
// 858 obf: bootstrap.bgp.a
const field_4444 = new LRUCache<BitmapFont>({
    // 858 obf: bootstrap.bgp._qf
    cacheSize: 25
});

// 858 obf: bootstrap.bgp.b
// 858 obf: bootstrap.bgp
export class FontProvider {
    // 858 obf: bootstrap.bgp.h
    static #field_4445 = false;

    private constructor() {}

    // 858 obf: bootstrap.bgp._bf
    static method_7(arg0: typeof Js5ResourceProvider, arg1: boolean): void {
        field_4442 = arg0;
        FontProvider.#field_4445 = arg1;
    }

    // 858 obf: bootstrap.bgp._zm
    static method_904(arg0: number): unknown {
        let var1: unknown;

        var1 = field_4444.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_4442!.fileReady(Js5Archive.JS5_SPRITES, arg0, 0, Priority.HIGH);
        const var3 = field_4442!.fileReady(Js5Archive.JS5_FONTMETRICS, arg0, 0, Priority.HIGH);
        if (var2 === undefined || var3 === undefined) {
            return undefined;
        }
        if (!var2 || !var3) {
            return null;
        }
        const var4 = field_4442!.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY, Priority.HIGH);
        const var5 = RAWDecoder.loadSpriteGroup(var4 as Packet);
        const var6 = field_4442!.getFile(Js5Archive.JS5_FONTMETRICS, arg0, 0, Js5FetchPriority.COPY, Priority.HIGHEST);
        const var7 = FontMetricsLoader.load(var6 as { g1: () => number; g1s: () => number });
        var1 = (BitmapFont as ((arg0: unknown) => BitmapFont) & typeof BitmapFont)({
            field_2015: 16,
            field_1915: 16,
            field_1916: var5,
            field_1917: var7,
            field_1918: FontProvider.#field_4445
        });
        (field_4444.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_4444.put)(var1, 1, arg0);
        return var1;
    }
}
