import type { ConfigProvider } from '../../config/ConfigProvider';
import type { TransmissionManager } from '../TransmissionManager';
import type { class_45 } from '../../../unidentified/class_45';
import type { VarTypeList } from '../../../game/runetek5/config/vartype/VarTypeList';
import type { VarContainerSparse } from '../../../game/runetek5/config/vartype/VarContainerSparse';
import type { Packet } from '../../../bytepacking/Packet';
import { PlayerGroup } from '../../../game/runetek5/group/PlayerGroup';
import { PlayerGroupDelta } from '../../../game/runetek5/group/PlayerGroupDelta';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 831 obf: bootstrap.boe.d
let field_6648: PlayerGroup | undefined;

// 831 obf: bootstrap.boe.a
let field_6649: {
    // 831 obf: bootstrap._il
    field_1946: typeof ConfigProvider;
    // 831 obf: bootstrap._bxs
    field_2119: { method_3292: () => class_45 };
    // 831 obf: bootstrap._cnt
    field_2485: typeof TransmissionManager;
};
// 831 obf: bootstrap.boe.c
let field_6650: Parameters<typeof PlayerGroup.prototype.decode>[1];

// 831 obf: bootstrap.boe.b
// 831 obf: bootstrap.boe
export class PlayerGroupManager {
    private constructor() {}

    // 831 obf: bootstrap.boe._moz
    static method_2364(): PlayerGroup | undefined {
        return field_6648;
    }

    // 831 obf: bootstrap.boe._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;
        // 831 obf: bootstrap._bxs
        field_2119: { method_3292: () => class_45 };
        // 831 obf: bootstrap._cnt
        field_2485: typeof TransmissionManager;
    }): void {
        field_6649 = arg0;
        field_6650 = {
            // 831 obf: bootstrap.boe._mpa
            method_3295() {
                return field_6649.field_1946.method_3295();
            },

            // 831 obf: bootstrap.boe._mpb
            method_3783() {
                return field_6649.field_1946.method_3783();
            },

            // 831 obf: bootstrap.boe._caw
            method_3292() {
                return field_6649.field_2119.method_3292();
            }
        };
    }

    // 831 obf: bootstrap.boe._bfn
    static method_154(): void {
        field_6648 = undefined;
    }

    // 831 obf: bootstrap.boe._mpc
    static method_3789(): VarContainerSparse | undefined {
        return field_6648?.method_3765();
    }
}

// 831 obf: bootstrap.cbl._fth._bel
ServerProt.field_279.handler = (arg0: Packet, arg1: number) => {
    field_6649.field_2485.method_3787();
    if (arg1 === 0) {
        field_6648 = undefined;
    } else {
        const var1 = new PlayerGroup();
        if (!var1.decode(arg0, field_6650)) {
            return true;
        }
        field_6648 = var1;
    }
};

// 831 obf: bootstrap.cbl._ftg._bel
ServerProt.field_278.handler = (arg0: Packet, arg1): void => {
    field_6649.field_2485.method_3787();
    const var1 = new PlayerGroupDelta(arg0, field_6650);
    if (field_6648 === undefined) throw new TypeError();
    var1.method_3784(field_6648);
};

// 831 obf: bootstrap.cbl._ftm._bel
ServerProt.field_282.handler = (arg0, arg1: number) => {
    field_6649.field_2485.method_3788();
    const var1 = arg0.getPos();
    const var2 = arg0.method_226();
    const var3 = arg0.g1() === 1;
    if (field_6648 === undefined) throw new TypeError();
    const var4 = field_6648.method_2366(var2);
    if (var4 === undefined) throw new TypeError();
    let var5 = var4.method_3305();
    if (var5 === undefined || var3) {
        var4.method_3307();
        var5 = var4.method_3305();
    }
    while (arg1 - (arg0.getPos() - var1) > 0) {
        const var6 = field_6649.field_1946.method_3295().method_3296(arg0);
        if (var6 === null) {
            return true;
        }
        if (var5 === undefined) throw new TypeError();
        var5.method_1597(var6.id, var6.value);
    }
};
