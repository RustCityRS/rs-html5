import type { Packet } from '../bytepacking/Packet';
import type { class_25 } from './class_25';
import type { ModelRT7 } from '../graphics/runetek7/model/ModelRT7';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { EffectAnimType } from '../game/runetek5/config/effectanimtype/EffectAnimType';

// 789 obf: bootstrap.byk
export class class_112 {
    // 789 obf: bootstrap.byk._qr
    readonly method_1591;

    // 789 obf: bootstrap.byk._pu
    method_2435: () => number;

    // 789 obf: bootstrap.byk._dzk
    readonly method_2843: () => LRUCache;

    // 789 obf: bootstrap.byk._dzm
    readonly method_2844: () => LRUCache;

    // 789 obf: bootstrap.byk.list
    readonly list;

    // 789 obf: bootstrap.byk._rb
    method_2065: () => void;

    // 789 obf: bootstrap.byk._rc
    readonly method_2066: (arg0: unknown) => void;

    // 789 obf: bootstrap.byk.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bk
        js5ResourceProvider: unknown;
    }) {
        let var1: typeof Js5ResourceProvider | null = null;
        const var2: class_112 = this;
        this.method_1591 = () => {
            return var1;
        };
        let var4 = 0;
        this.method_2435 = (): number => {
            return var4;
        };
        if (arg0.js5ResourceProvider !== undefined) {
            var1 = arg0.js5ResourceProvider as typeof Js5ResourceProvider | null;
            const var5 = var1!.method_131(Js5Archive.field_288)!.method_1162();
            var4 =
                var5 * Js5ConfigGroup_.method_244(Js5ConfigGroup_.field_493.field_486) +
                var1!.method_131(Js5Archive.field_288)!.method_132(var5);
        } else {
            throw new Error('548 ');
        }
        const var6 = new LRUCache<EffectAnimType>({ cacheSize: 64 });
        const var7 = new LRUCache<ModelRT7>({
            cacheSize: 50,

            // 789 obf: bootstrap.byk._qb
            method_586(arg0: ModelRT7): void {
                arg0.method_166();
            },

            // 789 obf: bootstrap.byk._qc
            method_585(arg0: ModelRT7): void {
                arg0.method_167();
            }
        });
        this.method_2843 = () => {
            return var7;
        };
        const var8 = new LRUCache({ cacheSize: 5 });
        // 789 obf: bootstrap.byk._dzm
        this.method_2844 = () => {
            return var8;
        };
        // 789 obf: bootstrap.byk.list
        this.list = (arg0: number) => {
            let var1_2 = var6.find(arg0);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.field_288,
                    Js5ConfigGroup_.method_245(arg0, Js5ConfigGroup_.field_493.field_486),
                    Js5ConfigGroup_.method_246(arg0, Js5ConfigGroup_.field_493.field_486),
                    Js5FetchPriority.field_210,
                    Js5ConfigGroup_.field_493.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (EffectAnimType as ((arg0: { myID: unknown; field_1624: class_112 }) => EffectAnimType) & typeof EffectAnimType)({
                    myID: arg0,
                    field_1624: var2
                });
                if (var2_2 !== undefined) {
                    var1_2.decode(var2_2);
                }
                var6.put(var1_2, 1, arg0);
            }
            return var1_2;
        };
        // 789 obf: bootstrap.byk._rb
        this.method_2065 = (): void => {
            var6.method_444();
        };
        this.method_2066 = (arg0: unknown): void => {
            var6.method_588(arg0 as number);
        };
    }
}
