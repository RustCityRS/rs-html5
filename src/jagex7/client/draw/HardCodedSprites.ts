import type { Client } from '../../../Client';
import type { Packet } from '../../bytepacking/Packet';
import type { GraphicsDefaults } from '../../game/runetek5/config/defaults/GraphicsDefaults';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { RAWDecoder } from '../../image/RAWDecoder';
import { RGBAImage } from '../../image/RGBAImage';

// 858 obf: bootstrap.eq.j
let method_3477: (arg0: number, arg1?: boolean) => { field_923: unknown; width: unknown; height: unknown }[] | null;

// 858 obf: bootstrap.eq.b
let field_3805: typeof Client;
// 858 obf: bootstrap.eq.d
const field_3806: Record<number, { field_923: unknown; width: unknown; height: unknown }[]> = {};
// 858 obf: bootstrap.eq.a
const field_3807 = {
    // 858 obf: bootstrap.eq._wyx
    field_1436: { groupId: -1 },
    // 858 obf: bootstrap.eq._wyy
    field_1437: { groupId: -1 },
    // 858 obf: bootstrap.eq._wza
    field_1438: { groupId: -1 },
    // 858 obf: bootstrap.eq._wzb
    field_1439: { groupId: -1 },
    // 858 obf: bootstrap.eq._wzc
    field_1440: {
        groupId: -1,
        field_409: null
    },
    // 858 obf: bootstrap.eq._wzd
    field_1441: {
        groupId: -1,
        field_409: null
    },
    // 858 obf: bootstrap.eq.otherLevel
    otherLevel: {
        groupId: -1,
        field_409: null
    },
    // 858 obf: bootstrap.eq._oep
    cross: {
        groupId: -1,
        field_409: null
    },
    // 858 obf: bootstrap.eq._wze
    field_1442: {
        groupId: -1,
        field_409: null
    },
    // 858 obf: bootstrap.eq._wzf
    field_1443: {
        groupId: -1,
        field_409: null
    },
    // 858 obf: bootstrap.eq._wzg
    field_1444: {
        groupId: -1,
        field_409: null
    },
    // 858 obf: bootstrap.eq._wzh
    field_1445: {
        groupId: -1,
        field_409: null
    }
};
// 858 obf: bootstrap.eq.g
// 858 obf: bootstrap.eq
export class HardCodedSprites {
    // 858 obf: bootstrap.eq.i
    static #field_3808 = false;

    // 858 obf: bootstrap.eq.e
    static #method_3478(): void {
        for (const var1 in field_3807) {
            const var2 = (field_3807 as typeof field_3807 & Record<string, unknown>)[var1];
            if (var2 !== undefined && (var2 as typeof var2 & { field_409: unknown }).field_409 !== undefined && (var2 as typeof var2 & { field_409: unknown }).field_409 !== null) {
                for (let var3 = 0; var3 < (var2 as typeof var2 & { field_409: { length: number } }).field_409.length; var3++) {
                    (var2 as typeof var2 & { field_409: { field_923: { destroy: () => void } }[] }).field_409[var3].field_923.destroy();
                }
                (var2 as typeof var2 & { field_409: unknown }).field_409 = null;
            }
        }
    }

    private constructor() {}

    // 858 obf: bootstrap.eq._wzj
    static readonly field_1435: {
        field_1436: { groupId: number };
        field_1437: { groupId: number };
        field_1438: { groupId: number };
        field_1439: { groupId: number };
        field_1440: { groupId: number };
        field_1441: { groupId: number };
        otherLevel: { groupId: number };
        cross: { groupId: number };
        field_1442: { groupId: number };
        field_1443: { groupId: number };
        field_1444: { groupId: number };
        field_1445: { groupId: number };
    } = field_3807;

    // 858 obf: bootstrap.eq._bf
    static method_7(arg0: typeof Client): void {
        field_3805 = arg0;
        RGBAImage.method_406(HardCodedSprites.#method_3478);
    }

    // 858 obf: bootstrap.eq._il
    static mainDraw(): void {
        if (HardCodedSprites.#field_3808) {
            return;
        }
        const var1 = field_3805.field_1434.getGraphicsDefaults();
        if (var1 === null) {
            return;
        }
        field_3807.field_1436.groupId = var1.getP11FullGroup();
        field_3807.field_1437.groupId = var1.getP12FullGroup();
        field_3807.field_1438.groupId = var1.getB12FullGroup();
        field_3807.field_1439.groupId = var1.getCompassGroup();
        field_3807.field_1440.groupId = var1.getMapFlagGroup();
        field_3807.field_1441.groupId = var1.getMapDotsGroup();
        field_3807.otherLevel.groupId = var1.getOtherLevelGroup();
        field_3807.cross.groupId = var1.getCrossGroup();
        field_3807.field_1442.groupId = var1.getModIconsGroup();
        field_3807.field_1443.groupId = var1.getHintHeadIconsGroup();
        field_3807.field_1444.groupId = var1.getHintMapMarkersGroup();
        field_3807.field_1445.groupId = var1.getHintMapEdgeGroup();
        HardCodedSprites.#field_3808 = true;
    }

    // 858 obf: bootstrap.eq._wzk
    static method_1434(arg0: {
        // 858 obf: bootstrap._pwi
        field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
        // 858 obf: bootstrap._ca
        groupId: number;
    }): { field_923: unknown; width: unknown; height: unknown }[] | null {
        if (arg0.field_409 !== null) {
            return arg0.field_409;
        }
        if (!HardCodedSprites.#field_3808) {
            return null;
        }
        arg0.field_409 = method_3477(arg0.groupId);
        return arg0.field_409;
    }

    // 858 obf: bootstrap.eq._wzm
    static getSpriteFromGroupID(arg0: number, arg1?: boolean): { field_923: unknown; width: unknown; height: unknown }[] | null {
        if (arg1 === true && field_3806[arg0] !== undefined) {
            return field_3806[arg0];
        }
        const var1 = field_3805.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            throw new Error('1781 ' + arg0);
        }
        if (var1 === null) {
            return null;
        }
        const var2 = RAWDecoder.loadSpriteGroup(var1);
        const var3 = new Array<{ field_923: unknown; width: unknown; height: unknown }>(var2.length);
        for (let var4 = 0; var4 < var2.length; var4++) {
            var3[var4] = {
                field_923: RGBAImage.method_403(var2[var4].getRGBA() as ArrayBuffer, var2[var4].getWidth(), var2[var4].getHeight(), 0),
                width: var2[var4].getWidth(),
                height: var2[var4].getHeight()
            };
        }
        if (arg1 === true) {
            field_3806[arg0] = var3;
        }
        return var3;
    }
}
// 858 obf: bootstrap.eq.j
method_3477 = HardCodedSprites.getSpriteFromGroupID;
