import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import type { GameStateManager } from '../../GameStateManager';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { DynamicPointLightManager } from '../../../game/runetek5/scene/DynamicPointLightManager';
import { EnvironmentOverride } from '../../../game/runetek5/scene/EnvironmentOverride';

// 858 obf: bootstrap.bhe.a
let field_4964: typeof Client;

// 858 obf: bootstrap.bhe.b
// 858 obf: bootstrap.bhe
export class Environment {
    private constructor() {}

    // 858 obf: bootstrap.bhe._bf
    static method_7(arg0: typeof Client): void {
        field_4964 = arg0;
    }
}

// 858 obf: bootstrap.bih._fpg._bec
ServerProt.ENVIRONMENT_OVERRIDE.handler = (arg0, arg1): boolean => {
    const var1 = new EnvironmentOverride(arg0);
    return !field_4964.mainLogicManager.method_2353(var1.method_667() ? var1 : undefined, var1.method_2702());
};

// 858 obf: bootstrap.bih._fpj._bec
ServerProt.POINTLIGHT_COLOUR.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4_alt2();
    const var2 = arg0.g2_alt2();
    const var3 = arg0.g2_alt2();
    const var4 = Math.ceil(var2 / GameShell.field_915);
    const var5 = DynamicPointLightManager.get(var3);
    if (var5 !== undefined) {
        const var6 = field_4964.field_1434.method_1634();
        for (let var7 = var5.getFirst(); var7 !== null; var7 = var5.getNext()) {
            (var7 as typeof var7 & { method_1355: (arg0: number, arg1: number, arg2: number) => void }).method_1355(
                var1,
                var6,
                var6 + var4
            );
        }
    }
};
