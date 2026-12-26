import type { BuildModelMain, BuildModelMainResult } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Language } from '../../../../constants/Language';
import type { ModeGame } from '../../../../constants/ModeGame';
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { LocType } from './LocType';

// 858 obf: bootstrap.bef
export class LocTypeList {
    #field_4: boolean;

    readonly #field_5;

    readonly #field_6;

    readonly #field_7;

    readonly #field_8;

    readonly #field_10;

    readonly #field_11;

    readonly #field_12;

    readonly #field_13;

    // 858 obf: bootstrap.bef.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._qj
        modeGame: ModeGame | null | undefined;
        // 858 obf: bootstrap._qk
        field_1079: Language | null | undefined;
        // 858 obf: bootstrap._qm
        field_1860: boolean;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
        // 858 obf: bootstrap._qo
        field_1861: PlayerVarDomain | null;
    }) {
        if (arg0.modeGame === undefined || arg0.field_1079 === undefined || arg0.field_1860 === undefined || arg0.js5ResourceProvider === null || arg0.configProvider === undefined || arg0.field_1861 === undefined) {
            throw new Error('868 ');
        }

        this.#field_10 = new LRUCache<LocType>({ cacheSize: 2048 });

        this.#field_11 = new LRUCache<BuildModelMainResult>({
            cacheSize: 1e3,

            // 858 obf: bootstrap.bef._qg
            cacheAddListener(arg0: BuildModelMainResult): void {
                arg0.renderModel.incRefCount();
            },

            // 858 obf: bootstrap.bef._qh
            cacheRemoveListener(arg0: BuildModelMainResult): void {
                arg0.renderModel.decRefCount();
            }
        });

        this.#field_12 = new LRUCache<BuildModelMain>({ cacheSize: 100 });

        const var3 = arg0.field_1079;
        this.#field_4 = arg0.field_1860;
        this.#field_5 = arg0.js5ResourceProvider;
        this.#field_7 = arg0.configProvider;
        this.#field_8 = arg0.field_1861;
        const var14 = this.#field_5.getIndex(Js5Archive.JS5_CONFIG_LOC)!.getHighestGroupId();
        this.#field_6 =
            var14 * Js5ConfigGroup_.getGroupSize(Js5ConfigGroup_.LOCTYPE.fileBits) +
            this.#field_5.getIndex(Js5Archive.JS5_CONFIG_LOC)!.getGroupFileArrayLength(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.EXAMINE[var3!.id]];
    }

    // 858 obf: bootstrap.bef._qb
    method_642(): number {
        return this.#field_6;
    }

    // 858 obf: bootstrap.bef._qe
    getVarValueProvider() {
        return this.#field_8;
    }

    // 858 obf: bootstrap.bef.list
    list(arg0: number): LocType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_5.getFile(
                Js5Archive.JS5_CONFIG_LOC,
                Js5ConfigGroup_.getClientGroupID(arg0, Js5ConfigGroup_.LOCTYPE.fileBits),
                Js5ConfigGroup_.getClientFileID(arg0, Js5ConfigGroup_.LOCTYPE.fileBits),
                Js5FetchPriority.SHARED,
                Js5ConfigGroup_.LOCTYPE.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new LocType(arg0, this, this.#field_13.slice(0));
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            var1.postDecode();
            if (var1.breakroutefinding) {
                var1.blockwalk = 0;
                var1.blockrange = false;
            }
            if (!this.#field_4 && var1.members) {
                var1.op.length = 0;
                var1.quest = null;
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 858 obf: bootstrap.bef._qt
    method_2152(arg0: boolean): void {
        this.#field_4 = arg0;
        this.resetCache();
    }

    // 858 obf: bootstrap.bef._qa
    getAllowMembers() {
        return this.#field_4;
    }

    // 858 obf: bootstrap.bef._qv
    getJs5ResourceProvider(): typeof Js5ResourceProvider | null {
        return this.#field_5;
    }

    // 858 obf: bootstrap.bef._qd
    getVarTypeProvider() {
        return this.#field_7;
    }

    // 858 obf: bootstrap.bef._ra
    method_2822() {
        return this.#field_11;
    }

    // 858 obf: bootstrap.bef._rc
    method_2823() {
        return this.#field_12;
    }

    // 858 obf: bootstrap.bef._re
    method_2828(arg0: number): void {
        const globals: typeof globalThis & { buildingCount?: number } = globalThis;
        globals.buildingCount = arg0;
    }

    // 858 obf: bootstrap.bef._rf
    resetCache(): void {
        this.#field_10.reset();
        this.#field_11.reset();
        this.#field_12.reset();
    }

    // 858 obf: bootstrap.bef._rg
    cleanCache(arg0: number): void {
        this.#field_10.clean(arg0);
        this.#field_11.clean(arg0);
        this.#field_12.clean(arg0);
    }
}
