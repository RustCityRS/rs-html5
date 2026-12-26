import type { ConfigProvider } from '../../config/ConfigProvider';
import type { TransmissionManager } from '../TransmissionManager';
import type { class_125 } from '../../../unidentified/class_125';
import type { VarTypeList } from '../../../game/runetek5/config/vartype/VarTypeList';
import type { VarContainerSparse } from '../../../game/runetek5/config/vartype/VarContainerSparse';
import type { Packet } from '../../../bytepacking/Packet';
import { PlayerGroup } from '../../../game/runetek5/group/PlayerGroup';
import { PlayerGroupDelta } from '../../../game/runetek5/group/PlayerGroupDelta';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 854 obf: bootstrap.zl.d
let field_6032: PlayerGroup | undefined;

// 854 obf: bootstrap.zl.a
let field_6033: {
    // 854 obf: bootstrap._iv
    field_1662: typeof ConfigProvider;
    // 854 obf: bootstrap._bwz
    field_2329: { method_2809: () => class_125 };
    // 854 obf: bootstrap._cno
    field_3351: typeof TransmissionManager;
};
// 854 obf: bootstrap.zl.b
let field_6034: Parameters<typeof PlayerGroup.prototype.decode>[1];

// 854 obf: bootstrap.zl.c
// 854 obf: bootstrap.zl
export class PlayerGroupManager {
    private constructor() {}

    // 854 obf: bootstrap.zl._mnn
    static method_2343(): PlayerGroup | undefined {
        return field_6032;
    }

    // 854 obf: bootstrap.zl._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
        // 854 obf: bootstrap._bwz
        field_2329: { method_2809: () => class_125 };
        // 854 obf: bootstrap._cno
        field_3351: typeof TransmissionManager;
    }): void {
        field_6033 = arg0;
        field_6034 = {
            // 854 obf: bootstrap.zl._mno
            method_2812() {
                return field_6033.field_1662.method_2812();
            },

            // 854 obf: bootstrap.zl._mnq
            method_2835() {
                return field_6033.field_1662.method_2835();
            },

            // 854 obf: bootstrap.zl._cab
            method_2809() {
                return field_6033.field_2329.method_2809();
            }
        };
    }

    // 854 obf: bootstrap.zl._beq
    static method_64(): void {
        field_6032 = undefined;
    }

    // 854 obf: bootstrap.zl._mnr
    static method_2854(): VarContainerSparse | undefined {
        return field_6032?.method_2836();
    }
}

// 854 obf: bootstrap.vu._fqc._bds
ServerProt.field_2560.handler = (arg0: Packet, arg1: number) => {
    field_6033.field_3351.method_2852();
    if (arg1 === 0) {
        field_6032 = undefined;
    } else {
        const var1 = new PlayerGroup();
        if (!var1.decode(arg0, field_6034)) {
            return true;
        }
        field_6032 = var1;
    }
};

// 854 obf: bootstrap.vu._fqb._bds
ServerProt.field_2559.handler = (arg0: Packet, arg1): void => {
    field_6033.field_3351.method_2852();
    const var1 = new PlayerGroupDelta(arg0, field_6034);
    if (field_6032 === undefined) throw new TypeError();
    var1.method_2839(field_6032);
};

// 854 obf: bootstrap.vu._fqh._bds
ServerProt.field_2563.handler = (arg0, arg1: number) => {
    field_6033.field_3351.method_2853();
    const var1 = arg0.getPos();
    const var2 = arg0.method_112();
    const var3 = arg0.g1() === 1;
    if (field_6032 === undefined) throw new TypeError();
    const var4 = field_6032.method_2787(var2);
    if (var4 === undefined) throw new TypeError();
    let var5 = var4.method_2824();
    if (var5 === undefined || var3) {
        var4.method_2826();
        var5 = var4.method_2824();
    }
    while (arg1 - (arg0.getPos() - var1) > 0) {
        const var6 = field_6033.field_1662.method_2812().method_2813(arg0);
        if (var6 === null) {
            return true;
        }
        if (var5 === undefined) throw new TypeError();
        var5.method_2795(var6.id, var6.value);
    }
};
