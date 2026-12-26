import type { Packet } from '../bytepacking/Packet';
import type { class_45 } from './class_45';
import type { ModelRT7 } from '../graphics/runetek7/model/ModelRT7';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { EffectAnimType } from '../game/runetek5/config/effectanimtype/EffectAnimType';

// 854 obf: bootstrap.ul
export class class_112 {
    // 854 obf: bootstrap.ul._rg
    readonly method_2026;

    // 854 obf: bootstrap.ul._qj
    method_2069: () => number;

    // 854 obf: bootstrap.ul._dze
    readonly method_2431: () => LRUCache;

    // 854 obf: bootstrap.ul._dzg
    readonly method_2432: () => LRUCache;

    // 854 obf: bootstrap.ul.list
    list;

    // 854 obf: bootstrap.ul._rm
    method_2071: () => void;

    // 854 obf: bootstrap.ul._ro
    readonly method_2072: (arg0: unknown) => void;

    // 854 obf: bootstrap.ul.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bj
        js5ResourceProvider: unknown;
    }) {
        let var1: typeof Js5ResourceProvider | null = null;
        const var2: class_112 = this;
        this.method_2026 = () => {
            return var1;
        };
        let var4 = 0;
        this.method_2069 = (): number => {
            return var4;
        };
        if (arg0.js5ResourceProvider !== undefined) {
            var1 = arg0.js5ResourceProvider as typeof Js5ResourceProvider | null;
            const var5 = var1!.method_403(Js5Archive.field_665)!.method_1007();
            var4 =
                var5 * Js5ConfigGroup_.method_525(Js5ConfigGroup_.field_600.field_593) +
                var1!.method_403(Js5Archive.field_665)!.method_404(var5);
        } else {
            throw new Error('1115 ');
        }
        const var6 = new LRUCache<EffectAnimType>({ cacheSize: 64 });
        const var7 = new LRUCache<ModelRT7>({
            cacheSize: 50,

            // 854 obf: bootstrap.ul._qq
            method_521(arg0: ModelRT7): void {
                arg0.method_129();
            },

            // 854 obf: bootstrap.ul._qr
            method_520(arg0: ModelRT7): void {
                arg0.method_128();
            }
        });
        this.method_2431 = () => {
            return var7;
        };
        const var8 = new LRUCache({ cacheSize: 5 });
        // 854 obf: bootstrap.ul._dzg
        this.method_2432 = () => {
            return var8;
        };
        // 854 obf: bootstrap.ul.list
        this.list = (arg0: number) => {
            let var1_2 = var6.find(arg0);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.field_665,
                    Js5ConfigGroup_.method_526(arg0, Js5ConfigGroup_.field_600.field_593),
                    Js5ConfigGroup_.method_527(arg0, Js5ConfigGroup_.field_600.field_593),
                    Js5FetchPriority.field_463,
                    Js5ConfigGroup_.field_600.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (EffectAnimType as ((arg0: { myID: unknown; myList: class_112 }) => EffectAnimType) & typeof EffectAnimType)({
                    myID: arg0,
                    myList: var2
                });
                if (var2_2 !== undefined) {
                    var1_2.decode(var2_2);
                }
                var6.put(var1_2, 1, arg0);
            }
            return var1_2;
        };
        // 854 obf: bootstrap.ul._rm
        this.method_2071 = (): void => {
            var6.method_64();
        };
        this.method_2072 = (arg0: unknown): void => {
            var6.method_523(arg0 as number);
        };
    }
}
