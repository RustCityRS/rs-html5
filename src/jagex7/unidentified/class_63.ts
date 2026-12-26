import type { Client } from '../../Client';
import type { Packet } from '../bytepacking/Packet';
import type { GameStateManager } from '../client/GameStateManager';
import type { MainLogicManager } from '../client/logic/MainLogicManager';
import { GameShell } from '../framework/baseapp/GameShell';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';
import { DynamicPointLightManager } from '../game/runetek5/scene/DynamicPointLightManager';
import { class_14 } from './class_14';

// 831 obf: bootstrap.bwl.a
let field_5850: typeof Client;

// 831 obf: bootstrap.bwl.b
// 831 obf: bootstrap.bwl
export class class_63 {
    private constructor() {}

    // 831 obf: bootstrap.bwl._bg
    static method_21(arg0: typeof Client): void {
        field_5850 = arg0;
    }
}

// 831 obf: bootstrap.cbl._ftb._bel
ServerProt.field_275.handler = (arg0, arg1): boolean => {
    const var1 = new class_14(arg0);
    return !field_5850.field_2255.method_2125(var1.method_2123() ? var1 : undefined, var1.method_2122());
};

// 831 obf: bootstrap.cbl._ftf._bel
ServerProt.field_277.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_284();
    const var2 = arg0.method_226();
    const var3 = arg0.method_226();
    const var4 = Math.ceil(var3 / GameShell.field_552);
    const var5 = DynamicPointLightManager.get(var2);
    if (var5 !== undefined) {
        const var6 = field_5850.field_2119.method_1607();
        for (let var7 = var5.getFirst(); var7 !== null; var7 = var5.getNext()) {
            (var7 as typeof var7 & { method_2126: (arg0: unknown, arg1: number, arg2: number) => void }).method_2126(
                var1,
                var6,
                var6 + var4
            );
        }
    }
};
