import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
import { RAWDecoder } from '../../image/RAWDecoder';
import { class_51 } from '../../unidentified/class_51';

// 783 obf: bootstrap.qc.e
let field_5540: typeof Js5ResourceProvider | null = null;
// 783 obf: bootstrap.qc.f
const field_5541 = null;
// 783 obf: bootstrap.qc.a
const field_5542 = new LRUCache<BitmapFont>({
    // 783 obf: bootstrap.qc._qb
    cacheSize: 25
});

// 783 obf: bootstrap.qc.b
// 783 obf: bootstrap.qc
export class FontProvider {
    // 783 obf: bootstrap.qc.d
    static #field_5543 = false;

    private constructor() {}

    // 783 obf: bootstrap.qc._bg
    static method_1(arg0: typeof Js5ResourceProvider, arg1: boolean): void {
        field_5540 = arg0;
        FontProvider.#field_5543 = arg1;
    }

    // 783 obf: bootstrap.qc._zb
    static method_1144(arg0: number): unknown {
        let var1: unknown;

        var1 = field_5542.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_5540!.method_582(Js5Archive.JS5_SPRITES, arg0, 0, Priority.HIGH);
        const var3 = field_5540!.method_582(Js5Archive.field_1000, arg0, 0, Priority.HIGH);
        if (var2 === undefined || var3 === undefined) {
            return undefined;
        }
        if (!var2 || !var3) {
            return null;
        }
        const var4 = field_5540!.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY, Priority.HIGH);
        const var5 = RAWDecoder.method_172(var4 as Packet);
        const var6 = field_5540!.getFile(Js5Archive.field_1000, arg0, 0, Js5FetchPriority.COPY, Priority.field_588);
        const var7 = class_51.load(var6 as { g1: () => number; method_189: () => number });
        var1 = (BitmapFont as ((arg0: unknown) => BitmapFont) & typeof BitmapFont)({
            field_2695: 16,
            field_2691: 16,
            field_2692: var5,
            field_2693: var7,
            field_2694: FontProvider.#field_5543
        });
        (field_5542.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_5542.put)(var1, 1, arg0);
        return var1;
    }
}
