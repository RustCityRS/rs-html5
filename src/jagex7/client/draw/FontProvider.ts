import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
import { FontMetricsLoader } from '../../graphics/runetek7/fonts/FontMetricsLoader';
import { RAWDecoder } from '../../image/RAWDecoder';

// 822 obf: bootstrap.blb.c
let field_5902: typeof Js5ResourceProvider | null = null;
// 822 obf: bootstrap.blb.e
const field_5903 = null;
// 822 obf: bootstrap.blb.b
const field_5904 = new LRUCache<BitmapFont>({
    // 822 obf: bootstrap.blb._qc
    cacheSize: 25
});

// 822 obf: bootstrap.blb.d
// 822 obf: bootstrap.blb
export class FontProvider {
    // 822 obf: bootstrap.blb.h
    static #field_5905 = false;

    private constructor() {}

    // 822 obf: bootstrap.blb._bg
    static method_1(arg0: typeof Js5ResourceProvider, arg1: boolean): void {
        field_5902 = arg0;
        FontProvider.#field_5905 = arg1;
    }

    // 822 obf: bootstrap.blb._zi
    static method_783(arg0: number): unknown {
        let var1: unknown;

        var1 = field_5904.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_5902!.method_581(Js5Archive.JS5_SPRITES, arg0, 0, Priority.HIGH);
        const var3 = field_5902!.method_581(Js5Archive.field_572, arg0, 0, Priority.HIGH);
        if (var2 === undefined || var3 === undefined) {
            return undefined;
        }
        if (!var2 || !var3) {
            return null;
        }
        const var4 = field_5902!.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY, Priority.HIGH);
        const var5 = RAWDecoder.method_494(var4 as Packet);
        const var6 = field_5902!.getFile(Js5Archive.field_572, arg0, 0, Js5FetchPriority.COPY, Priority.field_559);
        const var7 = FontMetricsLoader.load(var6 as { g1: () => number; method_131: () => number });
        var1 = (BitmapFont as ((arg0: unknown) => BitmapFont) & typeof BitmapFont)({
            field_3080: 16,
            field_2914: 16,
            field_2915: var5,
            field_2916: var7,
            field_2917: FontProvider.#field_5905
        });
        (field_5904.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_5904.put)(var1, 1, arg0);
        return var1;
    }
}
