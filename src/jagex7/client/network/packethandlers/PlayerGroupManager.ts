import type { ConfigProvider } from '../../config/ConfigProvider';
import type { TransmissionManager } from '../TransmissionManager';
import type { SkillDefaults } from '../../../game/runetek5/config/defaults/SkillDefaults';
import type { VarTypeList } from '../../../game/runetek5/config/vartype/VarTypeList';
import type { VarContainerSparse } from '../../../game/runetek5/config/vartype/VarContainerSparse';
import type { Packet } from '../../../bytepacking/Packet';
import { PlayerGroup } from '../../../game/runetek5/group/PlayerGroup';
import { PlayerGroupDelta } from '../../../game/runetek5/group/PlayerGroupDelta';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 858 obf: bootstrap.bqh.d
let field_4197: PlayerGroup | undefined;

// 858 obf: bootstrap.bqh.a
let field_4198: {
    // 858 obf: bootstrap._ib
    configProvider: typeof ConfigProvider;
    // 858 obf: bootstrap._bxu
    field_1434: { getSkillDefaults: () => SkillDefaults };
    // 858 obf: bootstrap._cob
    transmissionManager: typeof TransmissionManager;
};
// 858 obf: bootstrap.bqh.c
let field_4199: Parameters<typeof PlayerGroup.prototype.decode>[1];

// 858 obf: bootstrap.bqh.b
// 858 obf: bootstrap.bqh
export class PlayerGroupManager {
    private constructor() {}

    // 858 obf: bootstrap.bqh._mnm
    static method_2099(): PlayerGroup | undefined {
        return field_4197;
    }

    // 858 obf: bootstrap.bqh._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
        // 858 obf: bootstrap._bxu
        field_1434: { getSkillDefaults: () => SkillDefaults };
        // 858 obf: bootstrap._cob
        transmissionManager: typeof TransmissionManager;
    }): void {
        field_4198 = arg0;
        field_4199 = {
            // 858 obf: bootstrap.bqh._mno
            getVarPlayerTypeList() {
                return field_4198.configProvider.getVarPlayerTypeList();
            },

            // 858 obf: bootstrap.bqh._mnq
            getVarPlayerGroupTypeList() {
                return field_4198.configProvider.getVarPlayerGroupTypeList();
            },

            // 858 obf: bootstrap.bqh._cay
            getSkillDefaults() {
                return field_4198.field_1434.getSkillDefaults();
            }
        };
    }

    // 858 obf: bootstrap.bqh._bff
    static reset(): void {
        field_4197 = undefined;
    }

    // 858 obf: bootstrap.bqh._mns
    static method_2100(): VarContainerSparse | undefined {
        return field_4197?.method_2075();
    }
}

// 858 obf: bootstrap.bih._fpm._bec
ServerProt.PLAYER_GROUP_FULL.handler = (arg0: Packet, arg1: number) => {
    field_4198.transmissionManager.method_2097();
    if (arg1 === 0) {
        field_4197 = undefined;
    } else {
        const var1 = new PlayerGroup();
        if (!var1.decode(arg0, field_4199)) {
            return true;
        }
        field_4197 = var1;
    }
};

// 858 obf: bootstrap.bih._fpl._bec
ServerProt.PLAYER_GROUP_DELTA.handler = (arg0: Packet, arg1): void => {
    field_4198.transmissionManager.method_2097();
    const var1 = new PlayerGroupDelta(arg0, field_4199);
    if (field_4197 === undefined) throw new TypeError();
    var1.method_2095(field_4197);
};

// 858 obf: bootstrap.bih._fpq._bec
ServerProt.PLAYER_GROUP_VARPS.handler = (arg0, arg1: number) => {
    field_4198.transmissionManager.method_2098();
    const var1 = arg0.getPos();
    const var2 = arg0.g2();
    const var3 = arg0.g1() === 1;
    if (field_4197 === undefined) throw new TypeError();
    const var4 = field_4197.method_2081(var2);
    if (var4 === undefined) throw new TypeError();
    let var5 = var4.method_655();
    if (var5 === undefined || var3) {
        var4.method_657();
        var5 = var4.method_655();
    }
    while (arg1 - (arg0.getPos() - var1) > 0) {
        const var6 = field_4198.configProvider.getVarPlayerTypeList().method_645(arg0);
        if (var6 === null) {
            return true;
        }
        if (var5 === undefined) throw new TypeError();
        var5.method_641(var6.id, var6.value);
    }
};
