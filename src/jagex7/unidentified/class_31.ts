import type { Packet } from '../bytepacking/Packet';
import type { class_86 } from './class_86';
import type { ModelRT7 } from '../graphics/runetek7/model/ModelRT7';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { EffectAnimType } from '../game/runetek5/config/effectanimtype/EffectAnimType';

// 822 obf: bootstrap.bkz
export class class_31 {
    // 822 obf: bootstrap.bkz._qv
    readonly method_1107;

    // 822 obf: bootstrap.bkz._pv
    method_2454: () => number;

    // 822 obf: bootstrap.bkz._ebv
    readonly method_3894: () => LRUCache;

    // 822 obf: bootstrap.bkz._ebw
    readonly method_3895: () => LRUCache;

    // 822 obf: bootstrap.bkz.list
    list;

    // 822 obf: bootstrap.bkz._rg
    method_2456: () => void;

    // 822 obf: bootstrap.bkz._rh
    readonly method_2457: (arg0: unknown) => void;

    // 822 obf: bootstrap.bkz.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bj
        js5ResourceProvider: unknown;
    }) {
        let var1: typeof Js5ResourceProvider | null = null;
        const var2: class_31 = this;
        this.method_1107 = () => {
            return var1;
        };
        let var4 = 0;
        this.method_2454 = (): number => {
            return var4;
        };
        if (arg0.js5ResourceProvider !== undefined) {
            var1 = arg0.js5ResourceProvider as typeof Js5ResourceProvider | null;
            const var5 = var1!.method_146(Js5Archive.field_579)!.method_1286();
            var4 =
                var5 * Js5ConfigGroup_.method_543(Js5ConfigGroup_.field_627.field_620) +
                var1!.method_146(Js5Archive.field_579)!.method_147(var5);
        } else {
            throw new Error('852 ');
        }
        const var6 = new LRUCache<EffectAnimType>({ cacheSize: 64 });
        const var7 = new LRUCache<ModelRT7>({
            cacheSize: 50,

            // 822 obf: bootstrap.bkz._qd
            method_484(arg0: ModelRT7): void {
                arg0.method_155();
            },

            // 822 obf: bootstrap.bkz._qe
            method_483(arg0: ModelRT7): void {
                arg0.method_156();
            }
        });
        this.method_3894 = () => {
            return var7;
        };
        const var8 = new LRUCache({ cacheSize: 5 });
        // 822 obf: bootstrap.bkz._ebw
        this.method_3895 = () => {
            return var8;
        };
        // 822 obf: bootstrap.bkz.list
        this.list = (arg0: number) => {
            let var1_2 = var6.find(arg0);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.field_579,
                    Js5ConfigGroup_.method_544(arg0, Js5ConfigGroup_.field_627.field_620),
                    Js5ConfigGroup_.method_545(arg0, Js5ConfigGroup_.field_627.field_620),
                    Js5FetchPriority.field_191,
                    Js5ConfigGroup_.field_627.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (EffectAnimType as ((arg0: { myID: unknown; myList: class_31 }) => EffectAnimType) & typeof EffectAnimType)({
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
        // 822 obf: bootstrap.bkz._rg
        this.method_2456 = (): void => {
            var6.method_33();
        };
        this.method_2457 = (arg0: unknown): void => {
            var6.method_486(arg0 as number);
        };
    }
}
