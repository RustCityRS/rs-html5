import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { Language } from '../../../../constants/Language';
import type { ModeGame } from '../../../../constants/ModeGame';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5Index } from '../../../../js5/index/Js5Index';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { BASType } from './BASType';

// 858 obf: bootstrap.gi
export class BASTypeList {
    readonly #field_3: {
        // 858 obf: bootstrap._qia
        getIndex: (arg0: Js5ArchiveSettings) => { getGroupFileArrayLength: (arg0: number) => number };

        // 858 obf: bootstrap.getFile
        getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number, arg4: number) => Packet | null | undefined;
    } | null = null;
    readonly #field_4: number;
    readonly #field_7;

    // 858 obf: bootstrap.gi.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._qj
        modeGame: ModeGame | null | undefined;
        // 858 obf: bootstrap._qk
        field_1079: Language | null | undefined;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.modeGame === undefined || arg0.field_1079 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('1058 ');
        }

        let var6: BASType | null = null;
        this.#field_7 = new LRUCache<BASType>({ cacheSize: 64 });

        (this.#field_3 as
            | {
                  // 858 obf: bootstrap._qia
                  getIndex: (arg0: unknown) => Js5Index | null;

                  // 858 obf: bootstrap.getFile
                  getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => Packet | null | undefined;
              }
            | {}
            | null
            | undefined) = arg0.js5ResourceProvider;
        this.#field_4 = this.#field_3!.getIndex(Js5Archive.JS5_CONFIG).getGroupFileArrayLength(Js5ConfigGroup_.BASTYPE.groupId);
        var6 = new BASType(-1, this);
    }

    // 858 obf: bootstrap.gi._qb
    method_642(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.gi.list
    list(arg0: number): BASType | null {
        let var1 = this.#field_7.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup_.BASTYPE.groupId,
                arg0,
                Js5FetchPriority.SHARED,
                Js5ConfigGroup_.BASTYPE.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new BASType(arg0, this);
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            this.#field_7.put(var1, 1, arg0);
        }
        return var1;
    }

    // 858 obf: bootstrap.gi._rf
    resetCache(): void {
        this.#field_7.reset();
    }

    // 858 obf: bootstrap.gi._rg
    cleanCache(arg0: number): void {
        this.#field_7.clean(arg0);
    }
}
