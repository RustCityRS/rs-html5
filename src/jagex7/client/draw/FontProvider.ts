import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
import { RAWDecoder } from '../../image/RAWDecoder';
import { class_54 } from '../../unidentified/class_54';

// 780 obf: bootstrap.ben.b
let field_5710: typeof Js5ResourceProvider | null = null;
// 780 obf: bootstrap.ben.f
const field_5711 = null;
// 780 obf: bootstrap.ben.g
const field_5712 = new LRUCache<BitmapFont>({
    // 780 obf: bootstrap.ben._qb
    cacheSize: 25
});

// 780 obf: bootstrap.ben.c
// 780 obf: bootstrap.ben
export class FontProvider {
    // 780 obf: bootstrap.ben.e
    static #field_5713 = false;

    private constructor() {}

    // 780 obf: bootstrap.ben._bi
    static method_7(arg0: typeof Js5ResourceProvider, arg1: boolean): void {
        field_5710 = arg0;
        FontProvider.#field_5713 = arg1;
    }

    // 780 obf: bootstrap.ben._zi
    static method_765(arg0: number): unknown {
        let var1: unknown;

        var1 = field_5712.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_5710!.method_539(Js5Archive.JS5_SPRITES, arg0, 0, Priority.HIGH);
        const var3 = field_5710!.method_539(Js5Archive.field_880, arg0, 0, Priority.HIGH);
        if (var2 === undefined || var3 === undefined) {
            return undefined;
        }
        if (!var2 || !var3) {
            return null;
        }
        const var4 = field_5710!.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY, Priority.HIGH);
        const var5 = RAWDecoder.method_699(var4 as Packet);
        const var6 = field_5710!.getFile(Js5Archive.field_880, arg0, 0, Js5FetchPriority.COPY, Priority.field_325);
        const var7 = class_54.load(var6 as { g1: () => number; method_70: () => number });
        var1 = (BitmapFont as ((arg0: unknown) => BitmapFont) & typeof BitmapFont)({
            field_3164: 16,
            field_3160: 16,
            field_3161: var5,
            field_3162: var7,
            field_3163: FontProvider.#field_5713
        });
        (field_5712.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_5712.put)(var1, 1, arg0);
        return var1;
    }
}
