import type { Model } from '../../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import type { BuildModelMainResult } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import type { BuildNPCMain } from '../../assetbuilder/jobs/buildnpc/BuildNPCMain';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Language } from '../../../../constants/Language';
import type { ModeGame } from '../../../../constants/ModeGame';
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import type { Js5Index } from '../../../../js5/index/Js5Index';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { NPCType } from './NPCType';

// 858 obf: bootstrap.bru
// 858 obf: bootstrap.bru.a
export class NPCTypeList {
    readonly #field_1;

    #field_3: boolean;

    readonly #field_4;

    readonly #field_5;

    readonly #field_6;

    readonly #field_7;

    readonly #field_8;

    readonly #field_9;

    readonly #field_10;

    readonly #field_11;

    readonly #field_12;

    readonly #field_13;

    // 858 obf: bootstrap.bru.<init>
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
            throw new Error('1783 ');
        }

        this.#field_8 = new LRUCache<NPCType>({ cacheSize: 64 });

        this.#field_9 = new LRUCache<BuildModelMainResult>({
            cacheSize: 50,

            // 858 obf: bootstrap.bru._qg
            cacheAddListener(arg0: BuildModelMainResult): void {
                arg0.renderModel.incRefCount();
            },

            // 858 obf: bootstrap.bru._qh
            cacheRemoveListener(arg0: BuildModelMainResult): void {
                arg0.renderModel.decRefCount();
            }
        });

        this.#field_10 = new LRUCache<BuildNPCMain>({ cacheSize: 100 });

        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 5,

            // 858 obf: bootstrap.bru._qg
            cacheAddListener(arg0: ModelRT7): void {
                arg0.incRefCount();
            },

            // 858 obf: bootstrap.bru._qh
            cacheRemoveListener(arg0: ModelRT7): void {
                arg0.decRefCount();
            }
        });

        this.#field_12 = new LRUCache<Model>({ cacheSize: 5 });

        this.#field_1 = arg0.modeGame;
        const var2 = arg0.field_1079;
        this.#field_3 = arg0.field_1860;
        this.#field_4 = arg0.js5ResourceProvider;
        this.#field_6 = arg0.configProvider;
        this.#field_7 = arg0.field_1861;
        const var14 = this.#field_4.getIndex(Js5Archive.JS5_CONFIG_NPC)!.getHighestGroupId();
        this.#field_5 =
            var14 * Js5ConfigGroup_.getGroupSize(Js5ConfigGroup_.NPCTYPE.fileBits) +
            this.#field_4.getIndex(Js5Archive.JS5_CONFIG_NPC)!.getGroupFileArrayLength(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.EXAMINE[var2!.id]];
    }

    // 858 obf: bootstrap.bru._qb
    method_642(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.bru.list
    list(arg0: number): NPCType | null {
        let var1 = this.#field_8.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_4.getFile(
                Js5Archive.JS5_CONFIG_NPC,
                Js5ConfigGroup_.getClientGroupID(arg0, Js5ConfigGroup_.NPCTYPE.fileBits),
                Js5ConfigGroup_.getClientFileID(arg0, Js5ConfigGroup_.NPCTYPE.fileBits),
                Js5FetchPriority.SHARED,
                Js5ConfigGroup_.NPCTYPE.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new NPCType(arg0, this, this.#field_13.slice(0));
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            var1.postDecode();
            this.#field_8.put(var1, 1, arg0);
        }
        return var1;
    }

    // 858 obf: bootstrap.bru._qa
    getAllowMembers() {
        return this.#field_3;
    }

    // 858 obf: bootstrap.bru._qt
    method_2152(arg0: boolean): void {
        this.#field_3 = arg0;
    }

    // 858 obf: bootstrap.bru._qv
    getJs5ResourceProvider(): typeof Js5ResourceProvider {
        return this.#field_4;
    }

    // 858 obf: bootstrap.bru._qd
    getVarTypeProvider() {
        return this.#field_6;
    }

    // 858 obf: bootstrap.bru._qe
    getVarValueProvider() {
        return this.#field_7;
    }

    // 858 obf: bootstrap.bru._xcu
    method_2144() {
        return this.#field_9;
    }

    // 858 obf: bootstrap.bru._xcv
    method_2145() {
        return this.#field_10;
    }

    // 858 obf: bootstrap.bru._xcx
    method_2147() {
        return this.#field_11;
    }

    // 858 obf: bootstrap.bru._xcy
    method_2146() {
        return this.#field_12;
    }

    // 858 obf: bootstrap.bru._xda
    method_2143() {
        return this.#field_1;
    }

    // 858 obf: bootstrap.bru._rf
    resetCache(): void {
        this.#field_8.reset();
        this.#field_9.reset();
        this.#field_10.reset();
        this.#field_11.reset();
        this.#field_12.reset();
    }

    // 858 obf: bootstrap.bru._rg
    cleanCache(arg0: number): void {
        this.#field_8.clean(arg0);
        this.#field_9.clean(arg0);
        this.#field_10.clean(arg0);
        this.#field_11.clean(arg0);
        this.#field_12.clean(arg0);
    }
}
