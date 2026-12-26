import type { ConfigProvider } from '../../config/ConfigProvider';
import type { TransmissionManager } from '../TransmissionManager';
import type { class_110 } from '../../../unidentified/class_110';
import type { VarTypeList } from '../../../game/runetek5/config/vartype/VarTypeList';
import type { VarContainerSparse } from '../../../game/runetek5/config/vartype/VarContainerSparse';
import type { Packet } from '../../../bytepacking/Packet';
import { PlayerGroup } from '../../../game/runetek5/group/PlayerGroup';
import { PlayerGroupDelta } from '../../../game/runetek5/group/PlayerGroupDelta';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 855 obf: bootstrap.xq.d
let field_7037: PlayerGroup | undefined;

// 855 obf: bootstrap.xq.a
let field_7038: {
    // 855 obf: bootstrap._il
    field_1634: typeof ConfigProvider;
    // 855 obf: bootstrap._bwq
    field_1322: { method_3560: () => class_110 };
    // 855 obf: bootstrap._cmt
    field_2489: typeof TransmissionManager;
};
// 855 obf: bootstrap.xq.b
let field_7039: Parameters<typeof PlayerGroup.prototype.decode>[1];

// 855 obf: bootstrap.xq.c
// 855 obf: bootstrap.xq
export class PlayerGroupManager {
    private constructor() {}

    // 855 obf: bootstrap.xq._mnx
    static method_3615(): PlayerGroup | undefined {
        return field_7037;
    }

    // 855 obf: bootstrap.xq._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
        // 855 obf: bootstrap._bwq
        field_1322: { method_3560: () => class_110 };
        // 855 obf: bootstrap._cmt
        field_2489: typeof TransmissionManager;
    }): void {
        field_7038 = arg0;
        field_7039 = {
            // 855 obf: bootstrap.xq._mnz
            method_3921() {
                return field_7038.field_1634.method_3921();
            },

            // 855 obf: bootstrap.xq._moa
            method_3922() {
                return field_7038.field_1634.method_3922();
            },

            // 855 obf: bootstrap.xq._bzo
            method_3560() {
                return field_7038.field_1322.method_3560();
            }
        };
    }

    // 855 obf: bootstrap.xq._bel
    static method_380(): void {
        field_7037 = undefined;
    }

    // 855 obf: bootstrap.xq._moc
    static method_3848(): VarContainerSparse | undefined {
        return field_7037?.method_3995();
    }
}

// 855 obf: bootstrap.zs._fpq._bdo
ServerProt.field_2666.handler = (arg0: Packet, arg1: number) => {
    field_7038.field_2489.method_3293();
    if (arg1 === 0) {
        field_7037 = undefined;
    } else {
        const var1 = new PlayerGroup();
        if (!var1.decode(arg0, field_7039)) {
            return true;
        }
        field_7037 = var1;
    }
};

// 855 obf: bootstrap.zs._fpo._bdo
ServerProt.field_2665.handler = (arg0: Packet, arg1): void => {
    field_7038.field_2489.method_3293();
    const var1 = new PlayerGroupDelta(arg0, field_7039);
    if (field_7037 === undefined) throw new TypeError();
    var1.method_3998(field_7037);
};

// 855 obf: bootstrap.zs._fpw._bdo
ServerProt.field_2669.handler = (arg0, arg1: number) => {
    field_7038.field_2489.method_3295();
    const var1 = arg0.getPos();
    const var2 = arg0.method_142();
    const var3 = arg0.g1() === 1;
    if (field_7037 === undefined) throw new TypeError();
    const var4 = field_7037.method_3747(var2);
    if (var4 === undefined) throw new TypeError();
    let var5 = var4.method_3788();
    if (var5 === undefined || var3) {
        var4.method_3789();
        var5 = var4.method_3788();
    }
    while (arg1 - (arg0.getPos() - var1) > 0) {
        const var6 = field_7038.field_1634.method_3921().method_3639(arg0);
        if (var6 === null) {
            return true;
        }
        if (var5 === undefined) throw new TypeError();
        var5.method_2919(var6.id, var6.value);
    }
};
