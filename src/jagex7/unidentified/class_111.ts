import type { Client } from '../../Client';
import type { Packet } from '../bytepacking/Packet';
import type { GameStateManager } from '../client/GameStateManager';
import type { MainLogicManager } from '../client/logic/MainLogicManager';
import { GameShell } from '../framework/baseapp/GameShell';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';
import { DynamicPointLightManager } from '../game/runetek5/scene/DynamicPointLightManager';
import { class_21 } from './class_21';

// 855 obf: bootstrap.td.a
let field_6271: typeof Client;

// 855 obf: bootstrap.td.b
// 855 obf: bootstrap.td
export class class_111 {
    private constructor() {}

    // 855 obf: bootstrap.td._bg
    static method_1(arg0: typeof Client): void {
        field_6271 = arg0;
    }
}

// 855 obf: bootstrap.zs._fpj._bdo
ServerProt.field_2662.handler = (arg0, arg1): boolean => {
    const var1 = new class_21(arg0);
    return !field_6271.field_2774.method_2412(var1.method_2697() ? var1 : undefined, var1.method_3579());
};

// 855 obf: bootstrap.zs._fpn._bdo
ServerProt.field_2664.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_142();
    const var2 = arg0.method_704();
    const var3 = arg0.method_688();
    const var4 = Math.ceil(var3 / GameShell.field_582);
    const var5 = DynamicPointLightManager.get(var1);
    if (var5 !== undefined) {
        const var6 = field_6271.field_1322.method_2287();
        for (let var7 = var5.getFirst(); var7 !== null; var7 = var5.getNext()) {
            (var7 as typeof var7 & { method_2533: (arg0: unknown, arg1: number, arg2: number) => void }).method_2533(
                var2,
                var6,
                var6 + var4
            );
        }
    }
};
