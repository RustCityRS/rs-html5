import type { Packet } from '../bytepacking/Packet';
import type { class_108 } from './class_108';
import type { ModelRT7 } from '../graphics/runetek7/model/ModelRT7';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { EffectAnimType } from '../game/runetek5/config/effectanimtype/EffectAnimType';

// 831 obf: bootstrap.lu
export class class_98 {
    // 831 obf: bootstrap.lu._rj
    readonly method_1583;

    // 831 obf: bootstrap.lu._qk
    method_1985: () => number;

    // 831 obf: bootstrap.lu._eca
    readonly method_3278: () => LRUCache;

    // 831 obf: bootstrap.lu._ecb
    readonly method_3279: () => LRUCache;

    // 831 obf: bootstrap.lu.list
    list;

    // 831 obf: bootstrap.lu._ru
    method_1987: () => void;

    // 831 obf: bootstrap.lu._rv
    readonly method_1988: (arg0: unknown) => void;

    // 831 obf: bootstrap.lu.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bi
        js5ResourceProvider: unknown;
    }) {
        let var1: typeof Js5ResourceProvider | null = null;
        const var2: class_98 = this;
        this.method_1583 = () => {
            return var1;
        };
        let var4 = 0;
        this.method_1985 = (): number => {
            return var4;
        };
        if (arg0.js5ResourceProvider !== undefined) {
            var1 = arg0.js5ResourceProvider as typeof Js5ResourceProvider | null;
            const var5 = var1!.method_669(Js5Archive.field_1074)!.method_1151();
            var4 =
                var5 * Js5ConfigGroup_.method_795(Js5ConfigGroup_.field_1280.field_1273) +
                var1!.method_669(Js5Archive.field_1074)!.method_670(var5);
        } else {
            throw new Error('115 ');
        }
        const var6 = new LRUCache<EffectAnimType>({ cacheSize: 64 });
        const var7 = new LRUCache<ModelRT7>({
            cacheSize: 50,

            // 831 obf: bootstrap.lu._qr
            method_158(arg0: ModelRT7): void {
                arg0.method_417();
            },

            // 831 obf: bootstrap.lu._qs
            method_157(arg0: ModelRT7): void {
                arg0.method_418();
            }
        });
        this.method_3278 = () => {
            return var7;
        };
        const var8 = new LRUCache({ cacheSize: 5 });
        // 831 obf: bootstrap.lu._ecb
        this.method_3279 = () => {
            return var8;
        };
        // 831 obf: bootstrap.lu.list
        this.list = (arg0: number) => {
            let var1_2 = var6.find(arg0);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.field_1074,
                    Js5ConfigGroup_.method_796(arg0, Js5ConfigGroup_.field_1280.field_1273),
                    Js5ConfigGroup_.method_797(arg0, Js5ConfigGroup_.field_1280.field_1273),
                    Js5FetchPriority.field_1050,
                    Js5ConfigGroup_.field_1280.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (EffectAnimType as ((arg0: { myID: unknown; myList: class_98 }) => EffectAnimType) & typeof EffectAnimType)({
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
        // 831 obf: bootstrap.lu._ru
        this.method_1987 = (): void => {
            var6.method_154();
        };
        this.method_1988 = (arg0: unknown): void => {
            var6.method_160(arg0 as number);
        };
    }
}
