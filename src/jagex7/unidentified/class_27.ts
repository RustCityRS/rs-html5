import type { Client } from '../../Client';
import type { Packet } from '../bytepacking/Packet';
import type { GameStateManager } from '../client/GameStateManager';
import type { MainLogicManager } from '../client/logic/MainLogicManager';
import { GameShell } from '../framework/baseapp/GameShell';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';
import { DynamicPointLightManager } from '../game/runetek5/scene/DynamicPointLightManager';
import { class_90 } from './class_90';

// 854 obf: bootstrap.bkd.a
let field_5785: typeof Client;

// 854 obf: bootstrap.bkd.b
// 854 obf: bootstrap.bkd
export class class_27 {
    private constructor() {}

    // 854 obf: bootstrap.bkd._bg
    static method_1(arg0: typeof Client): void {
        field_5785 = arg0;
    }
}

// 854 obf: bootstrap.vu._fpx._bds
ServerProt.field_2556.handler = (arg0, arg1): boolean => {
    const var1 = new class_90(arg0);
    return !field_5785.field_2582.method_2153(var1.method_1909() ? var1 : undefined, var1.method_2151());
};

// 854 obf: bootstrap.vu._fqa._bds
ServerProt.field_2558.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_201();
    const var2 = arg0.method_200();
    const var3 = arg0.method_218();
    const var4 = Math.ceil(var2 / GameShell.field_1328);
    const var5 = DynamicPointLightManager.get(var1);
    if (var5 !== undefined) {
        const var6 = field_5785.field_2329.method_2107();
        for (let var7 = var5.method_517(); var7 !== null; var7 = var5.method_518()) {
            (var7 as typeof var7 & { method_1510: (arg0: unknown, arg1: number, arg2: number) => void }).method_1510(
                var3,
                var6,
                var6 + var4
            );
        }
    }
};
