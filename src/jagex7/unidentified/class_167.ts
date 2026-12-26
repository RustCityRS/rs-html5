import type { Packet } from '../bytepacking/Packet';
import type { class_139 } from './class_139';
import type { ModelRT7 } from '../graphics/runetek7/model/ModelRT7';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { EffectAnimType } from '../game/runetek5/config/effectanimtype/EffectAnimType';

// 780 obf: bootstrap.ym
export class class_167 {
    // 780 obf: bootstrap.ym._qt
    readonly method_1983;

    // 780 obf: bootstrap.ym._pv
    method_1806: () => number;

    // 780 obf: bootstrap.ym._dxv
    readonly method_2043: () => LRUCache;

    // 780 obf: bootstrap.ym._dxw
    readonly method_2044: () => LRUCache;

    // 780 obf: bootstrap.ym.list
    readonly list;

    // 780 obf: bootstrap.ym._rd
    method_1807: () => void;

    // 780 obf: bootstrap.ym._re
    readonly method_1808: (arg0: unknown) => void;

    // 780 obf: bootstrap.ym.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bo
        js5ResourceProvider: unknown;
    }) {
        let var1: typeof Js5ResourceProvider | null = null;
        const var2: class_167 = this;
        this.method_1983 = () => {
            return var1;
        };
        let var4 = 0;
        this.method_1806 = (): number => {
            return var4;
        };
        if (arg0.js5ResourceProvider !== undefined) {
            var1 = arg0.js5ResourceProvider as typeof Js5ResourceProvider | null;
            const var5 = var1!.method_537(Js5Archive.field_887)!.method_490();
            var4 =
                var5 * Js5ConfigGroup_.method_165(Js5ConfigGroup_.field_340.field_333) +
                var1!.method_537(Js5Archive.field_887)!.method_492(var5);
        } else {
            throw new Error('734 ');
        }
        const var6 = new LRUCache<EffectAnimType>({ cacheSize: 64 });
        const var7 = new LRUCache<ModelRT7>({
            cacheSize: 50,

            // 780 obf: bootstrap.ym._qd
            method_527(arg0: ModelRT7): void {
                arg0.method_574();
            },

            // 780 obf: bootstrap.ym._qe
            method_526(arg0: ModelRT7): void {
                arg0.method_582();
            }
        });
        this.method_2043 = () => {
            return var7;
        };
        const var8 = new LRUCache({ cacheSize: 5 });
        // 780 obf: bootstrap.ym._dxw
        this.method_2044 = () => {
            return var8;
        };
        // 780 obf: bootstrap.ym.list
        this.list = (arg0: number) => {
            let var1_2 = var6.find(arg0);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.field_887,
                    Js5ConfigGroup_.method_166(arg0, Js5ConfigGroup_.field_340.field_333),
                    Js5ConfigGroup_.method_167(arg0, Js5ConfigGroup_.field_340.field_333),
                    Js5FetchPriority.field_574,
                    Js5ConfigGroup_.field_340.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (EffectAnimType as ((arg0: { myID: unknown; field_2127: class_167 }) => EffectAnimType) & typeof EffectAnimType)({
                    myID: arg0,
                    field_2127: var2
                });
                if (var2_2 !== undefined) {
                    var1_2.decode(var2_2);
                }
                var6.put(var1_2, 1, arg0);
            }
            return var1_2;
        };
        // 780 obf: bootstrap.ym._rd
        this.method_1807 = (): void => {
            var6.method_179();
        };
        this.method_1808 = (arg0: unknown): void => {
            var6.method_529(arg0 as number);
        };
    }
}
