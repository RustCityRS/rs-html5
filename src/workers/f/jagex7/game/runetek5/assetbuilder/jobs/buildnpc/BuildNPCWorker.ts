import { Packet } from '../../../../../bytepacking/Packet';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { ModelRaw } from '../../../../../graphics/runetek7/model/ModelRaw';
import { BillboardManager } from '../../../../../graphics/runetek7/model/billboards/BillboardManager';

// 854 obf: f.dnl
export interface BuildNPCWorker {
    // 854 obf: f.dnl.name
    name: string;

    // 854 obf: f.dnl._cwq
    receiveConfigList: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;

    // 854 obf: f.dnl._cws
    method_5819: (arg0: TextureAtlasesInfo | null, arg1?: unknown) => void;

    // 854 obf: f.dnl._qf
    service: (
        arg0: {
            // 854 obf: f._btp
            method_5820: (arg0: { length: number }, arg1: unknown) => void;
        },
        arg1: unknown
    ) => { field_7612: { serializedModel: unknown; sourceModel: unknown }; field_7613: unknown[] } | null;
}

// 854 obf: f.dnl.a
// 854 obf: f.dnl
export const BuildNPCWorker = (arg0: {
    // 854 obf: f.request
    request: {
        modelData: ArrayBuffer[];
        modelScales: number[];
        modelRotations: unknown[];
        modelTranslations: unknown[];
        recol_s: unknown;
        recol_d: unknown;
        retextureFrom: unknown;
        retextureTo: unknown;
        resize: number[];
        faceAmbient: unknown;
    };
}) => {
    const var1 = {} as BuildNPCWorker;
    let var2: ArrayBuffer[];
    let var3: number[];
    let var4: unknown[];
    let var5: unknown[];
    let var6: unknown;
    let var7: unknown;
    let var8: unknown;
    let var9: unknown;
    let var10: number[];
    let var11: unknown;
    let var12: ModelRaw | null = null;
    let var13 = false;
    let var14: TextureAtlasesInfo | null = null;
    if (arg0.request.modelData !== undefined) {
        var2 = arg0.request.modelData;
        var3 = arg0.request.modelScales;
        var4 = arg0.request.modelRotations;
        var5 = arg0.request.modelTranslations;
        var6 = arg0.request.recol_s;
        var7 = arg0.request.recol_d;
        var8 = arg0.request.retextureFrom;
        var9 = arg0.request.retextureTo;
        var10 = arg0.request.resize;
        var11 = arg0.request.faceAmbient;
        {
            var1.name = '';
        }
    } else {
        throw new Error('1842 ');
    }
    var1.receiveConfigList = (arg0?: unknown, arg1?: unknown, arg2?: unknown): void => {};
    const var15 = var1.receiveConfigList;
    var1.method_5819 = (arg0: TextureAtlasesInfo | null, arg1?: unknown): void => {
        var14 = arg0;
        var13 = false;
    };
    const var16 = var1.method_5819;
    var1.service = (arg0, arg1: unknown) => {
        let var1: ModelRaw | Model;

        let var2_2: ModelRT7;

        if (var12 === null) {
            const var3_2 = new Array<Model>(0);
            let var4_2 = 0;
            for (let var5_2 = 0; var5_2 < var2.length; var5_2++) {
                const var6_2 = new Packet(undefined, var2[var5_2]);
                const var7_2 = var6_2.g1();
                var6_2.setPos(0);

                if (var7_2 === HillChange.field_7665) {
                    var1 = new Model(var6_2);
                    if (var1.method_6051() < 13) {
                        var1.method_6055(2);
                    }
                    if (var3 !== undefined && var3[var5_2] !== undefined && var3[var5_2] !== 0) {
                        var1.scale(var3[var5_2], var3[var5_2], var3[var5_2]);
                    }
                    if (var4 !== undefined && var4[var5_2] !== undefined) {
                        var1.rotate(var4[var5_2] as number[]);
                    }
                    if (var5 !== undefined && var5[var5_2] !== undefined) {
                        var1.translate(var5[var5_2] as number[]);
                    }
                } else if (var7_2 === HillChange.field_7666) {
                    var1 = ModelRaw({
                        data: var6_2
                    });
                } else {
                    throw new Error('1843 ' + var7_2);
                }

                (var3_2.push as ((arg0: typeof var1) => number) & typeof var3_2.push)(var1);
                var4_2++;
            }
            if (var3_2.length === 1) {
                (var12 as typeof var12 | Model) = var3_2[0];
            } else if (var3_2[0].method_5896() === HillChange.field_7665) {
                (var12 as typeof var12 | Model) = new Model(undefined, var3_2);
            } else {
                var12 = (ModelRaw as ((arg0: { _internal_bco: Model[] }) => ModelRaw) & typeof ModelRaw)({
                    _internal_bco: var3_2
                });
            }

            if (var6 !== undefined && var6 !== null) {
                (var12 as typeof var12 & { method_6057: (arg0: number[], arg1: unknown) => void }).method_6057(var6 as number[], var7);
            }
            if (var8 !== undefined && var8 !== null) {
                (var12 as typeof var12 & { method_6059: (arg0: number[], arg1: unknown) => void }).method_6059(var8 as number[], var9);
            }
            if (var10 !== undefined && var10 !== null) {
                (var12 as typeof var12 & { scale: (arg0: number, arg1: number, arg2: number) => void }).scale(
                    var10[0] / 128,
                    var10[1] / 128,
                    var10[2] / 128
                );
            }
            if (var11 !== undefined) {
                (var12 as typeof var12 & { method_6061: (arg0: number) => void }).method_6061(var11 as number);
            }
        }
        if (var14 === null) {
            const var8_2 = var12!.method_5895(BillboardManager);
            if (var8_2.length > 0) {
                if (!var13) {
                    arg0.method_5820(var8_2, arg1);
                    var13 = true;
                }
                return null;
            } else {
                var14 = (TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)({
                    empty: true
                });
            }
        }
        if (var12!.method_5896() === HillChange.field_7665) {
            var2_2 = new (
                ModelRT7 as (new (arg0: typeof var12, arg1: undefined, arg2: undefined, arg3: typeof var14) => ModelRT7) & typeof ModelRT7
            )(var12, undefined, undefined, var14);
        } else {
            var2_2 = new (
                ModelRT7 as (new (arg0: undefined, arg1: typeof var12, arg2: undefined, arg3: typeof var14) => ModelRT7) & typeof ModelRT7
            )(undefined, var12, undefined, var14);
        }
        const var9_2 = new Array<unknown>(0);

        const var10_2: {
            // 854 obf: f._jyf
            serializedModel: unknown;
            // 854 obf: f._oa
            sourceModel: unknown;
        } = {
            serializedModel: var2_2.serialize(false, var9_2),
            sourceModel: (var12 as typeof var12 & { serialize: (arg0: boolean, arg1: unknown[]) => unknown }).serialize(false, var9_2)
        };

        return {
            field_7612: var10_2,
            field_7613: var9_2
        };
    };
    const var17 = var1.service;
    return var1;
};
