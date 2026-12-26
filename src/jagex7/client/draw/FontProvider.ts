import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
import { FontMetricsLoader } from '../../graphics/runetek7/fonts/FontMetricsLoader';
import { RAWDecoder } from '../../image/RAWDecoder';

// 854 obf: bootstrap.bcf.c
let field_5734: typeof Js5ResourceProvider | null = null;
// 854 obf: bootstrap.bcf.g
const field_5735 = null;
// 854 obf: bootstrap.bcf.e
const field_5736 = new LRUCache<BitmapFont>({
    // 854 obf: bootstrap.bcf._qn
    cacheSize: 25
});

// 854 obf: bootstrap.bcf.d
// 854 obf: bootstrap.bcf
export class FontProvider {
    // 854 obf: bootstrap.bcf.b
    static #field_5737 = false;

    private constructor() {}

    // 854 obf: bootstrap.bcf._bg
    static method_1(arg0: typeof Js5ResourceProvider, arg1: boolean): void {
        field_5734 = arg0;
        FontProvider.#field_5737 = arg1;
    }

    // 854 obf: bootstrap.bcf._zs
    static method_1336(arg0: number): unknown {
        let var1: unknown;

        var1 = field_5736.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_5734!.method_589(Js5Archive.JS5_SPRITES, arg0, 0, Priority.HIGH);
        const var3 = field_5734!.method_589(Js5Archive.field_658, arg0, 0, Priority.HIGH);
        if (var2 === undefined || var3 === undefined) {
            return undefined;
        }
        if (!var2 || !var3) {
            return null;
        }
        const var4 = field_5734!.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY, Priority.HIGH);
        const var5 = RAWDecoder.method_569(var4 as Packet);
        const var6 = field_5734!.getFile(Js5Archive.field_658, arg0, 0, Js5FetchPriority.COPY, Priority.field_585);
        const var7 = FontMetricsLoader.load(var6 as { g1: () => number; method_113: () => number });
        var1 = (BitmapFont as ((arg0: unknown) => BitmapFont) & typeof BitmapFont)({
            field_2320: 16,
            field_2316: 16,
            field_2317: var5,
            field_2318: var7,
            field_2319: FontProvider.#field_5737
        });
        (field_5736.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_5736.put)(var1, 1, arg0);
        return var1;
    }
}
