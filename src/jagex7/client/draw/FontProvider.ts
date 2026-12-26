import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
import { RAWDecoder } from '../../image/RAWDecoder';
import { class_64 } from '../../unidentified/class_64';

// 789 obf: bootstrap.bxb.c
let field_5305: typeof Js5ResourceProvider | null = null;
// 789 obf: bootstrap.bxb.g
const field_5306 = null;
// 789 obf: bootstrap.bxb.b
const field_5307 = new LRUCache<BitmapFont>({
    // 789 obf: bootstrap.bxb._pz
    cacheSize: 25
});

// 789 obf: bootstrap.bxb.e
// 789 obf: bootstrap.bxb
export class FontProvider {
    // 789 obf: bootstrap.bxb.a
    static #field_5308 = false;

    private constructor() {}

    // 789 obf: bootstrap.bxb._bi
    static method_27(arg0: typeof Js5ResourceProvider, arg1: boolean): void {
        field_5305 = arg0;
        FontProvider.#field_5308 = arg1;
    }

    // 789 obf: bootstrap.bxb._yw
    static method_924(arg0: number): unknown {
        let var1: unknown;

        var1 = field_5307.find(arg0);
        if (var1 !== null) {
            return var1;
        }
        const var2 = field_5305!.method_858(Js5Archive.JS5_SPRITES, arg0, 0, Priority.HIGH);
        const var3 = field_5305!.method_858(Js5Archive.field_281, arg0, 0, Priority.HIGH);
        if (var2 === undefined || var3 === undefined) {
            return undefined;
        }
        if (!var2 || !var3) {
            return null;
        }
        const var4 = field_5305!.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY, Priority.HIGH);
        const var5 = RAWDecoder.method_231(var4 as Packet);
        const var6 = field_5305!.getFile(Js5Archive.field_281, arg0, 0, Js5FetchPriority.COPY, Priority.field_265);
        const var7 = class_64.load(var6 as { g1: () => number; method_48: () => number });
        var1 = (BitmapFont as ((arg0: unknown) => BitmapFont) & typeof BitmapFont)({
            field_1877: 16,
            field_1820: 16,
            field_1821: var5,
            field_1822: var7,
            field_1823: FontProvider.#field_5308
        });
        (field_5307.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_5307.put)(var1, 1, arg0);
        return var1;
    }
}
