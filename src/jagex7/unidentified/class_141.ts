import type { Client } from '../../Client';
import type { Packet } from '../bytepacking/Packet';
import type { GameStateManager } from '../client/GameStateManager';
import type { MainLogicManager } from '../client/logic/MainLogicManager';
import { GameShell } from '../framework/baseapp/GameShell';
import { DynamicPointLightManager } from '../game/runetek5/scene/DynamicPointLightManager';
import { class_137 } from './class_137';
import { class_71 } from './class_71';

// 822 obf: bootstrap.tw.a
let field_6263: typeof Client;

// 822 obf: bootstrap.tw.b
// 822 obf: bootstrap.tw
export class class_141 {
    private constructor() {}

    // 822 obf: bootstrap.tw._bg
    static method_1(arg0: typeof Client): void {
        field_6263 = arg0;
    }
}

// 822 obf: bootstrap.tk._fso._bdy
class_137.field_2344.method_2159 = (arg0, arg1): boolean => {
    const var1 = new class_71(arg0);
    return !field_6263.field_1653.method_3298(var1.method_2217() ? var1 : undefined, var1.method_3094());
};

// 822 obf: bootstrap.tk._fsr._bdy
class_137.field_2346.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_883();
    const var2 = arg0.method_867();
    const var3 = arg0.method_866();
    const var4 = Math.ceil(var2 / GameShell.field_1005);
    const var5 = DynamicPointLightManager.get(var3);
    if (var5 !== undefined) {
        const var6 = field_6263.field_1612.method_1681();
        for (let var7 = var5.method_474(); var7 !== null; var7 = var5.method_475()) {
            (var7 as typeof var7 & { method_3385: (arg0: unknown, arg1: number, arg2: number) => void }).method_3385(
                var1,
                var6,
                var6 + var4
            );
        }
    }
};
