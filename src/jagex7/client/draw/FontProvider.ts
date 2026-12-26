import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
import { FontMetricsLoader } from '../../graphics/runetek7/fonts/FontMetricsLoader';
import { RAWDecoder } from '../../image/RAWDecoder';

// 831 obf: bootstrap.ma.e
let field_5879: typeof Js5ResourceProvider | null = null;
// 831 obf: bootstrap.ma.g
const field_5880 = null;
// 831 obf: bootstrap.ma.b
const field_5881 = new LRUCache<BitmapFont>({
    // 831 obf: bootstrap.ma._qn
    cacheSize: 25
});

// 831 obf: bootstrap.ma.d
// 831 obf: bootstrap.ma
export class FontProvider {
    // 831 obf: bootstrap.ma.c
    static #field_5882 = false;

    private constructor() {}

    // 831 obf: bootstrap.ma._bg
    static method_21(arg0: typeof Js5ResourceProvider, arg1: boolean): void {
        field_5879 = arg0;
        FontProvider.#field_5882 = arg1;
    }

    // 831 obf: bootstrap.ma._baa
    static method_1406(arg0: number): unknown {
        let var1: unknown;

        var1 = field_5881.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_5879!.method_834(Js5Archive.JS5_SPRITES, arg0, 0, Priority.HIGH);
        const var3 = field_5879!.method_834(Js5Archive.field_1067, arg0, 0, Priority.HIGH);
        if (var2 === undefined || var3 === undefined) {
            return undefined;
        }
        if (!var2 || !var3) {
            return null;
        }
        const var4 = field_5879!.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY, Priority.HIGH);
        const var5 = RAWDecoder.method_477(var4 as Packet);
        const var6 = field_5879!.getFile(Js5Archive.field_1067, arg0, 0, Js5FetchPriority.COPY, Priority.field_1057);
        const var7 = FontMetricsLoader.load(var6 as { g1: () => number; method_225: () => number });
        var1 = (BitmapFont as ((arg0: unknown) => BitmapFont) & typeof BitmapFont)({
            field_2883: 16,
            field_2879: 16,
            field_2880: var5,
            field_2881: var7,
            field_2882: FontProvider.#field_5882
        });
        (field_5881.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_5881.put)(var1, 1, arg0);
        return var1;
    }
}
