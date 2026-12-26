import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
import { FontMetricsLoader } from '../../graphics/runetek7/fonts/FontMetricsLoader';
import { RAWDecoder } from '../../image/RAWDecoder';

// 855 obf: bootstrap.bbk.a
let field_6416: typeof Js5ResourceProvider | null = null;
// 855 obf: bootstrap.bbk.c
const field_6417 = null;
// 855 obf: bootstrap.bbk.g
const field_6418 = new LRUCache<BitmapFont>({
    // 855 obf: bootstrap.bbk._qh
    cacheSize: 25
});

// 855 obf: bootstrap.bbk.b
// 855 obf: bootstrap.bbk
export class FontProvider {
    // 855 obf: bootstrap.bbk.h
    static #field_6419 = false;

    private constructor() {}

    // 855 obf: bootstrap.bbk._bg
    static method_1(arg0: typeof Js5ResourceProvider, arg1: boolean): void {
        field_6416 = arg0;
        FontProvider.#field_6419 = arg1;
    }

    // 855 obf: bootstrap.bbk._zk
    static method_1200(arg0: number): unknown {
        let var1: unknown;

        var1 = field_6418.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_6416!.method_778(Js5Archive.JS5_SPRITES, arg0, 0, Priority.HIGH);
        const var3 = field_6416!.method_778(Js5Archive.field_397, arg0, 0, Priority.HIGH);
        if (var2 === undefined || var3 === undefined) {
            return undefined;
        }
        if (!var2 || !var3) {
            return null;
        }
        const var4 = field_6416!.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY, Priority.HIGH);
        const var5 = RAWDecoder.method_143(var4 as Packet);
        const var6 = field_6416!.getFile(Js5Archive.field_397, arg0, 0, Js5FetchPriority.COPY, Priority.field_328);
        const var7 = FontMetricsLoader.load(var6 as { g1: () => number; method_145: () => number });
        var1 = (BitmapFont as ((arg0: unknown) => BitmapFont) & typeof BitmapFont)({
            field_3760: 16,
            field_3709: 16,
            field_3710: var5,
            field_3711: var7,
            field_3712: FontProvider.#field_6419
        });
        (field_6418.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_6418.put)(var1, 1, arg0);
        return var1;
    }
}
