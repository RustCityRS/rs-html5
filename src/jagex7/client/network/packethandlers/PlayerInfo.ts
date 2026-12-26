import type { class_118 } from '../../../unidentified/class_118';
import type { class_108 } from '../../../unidentified/class_108';
import type { GameStateManager } from '../../GameStateManager';
import type { PlayerList } from '../../scene/PlayerList';
import type { UID } from '../../logic/player/UID';
import type { Packet } from '../../../bytepacking/Packet';
import { CRC32 } from '../../../core/utils/CRC32';
import { class_139 } from '../../../unidentified/class_139';

// 789 obf: bootstrap.zc.a
let field_6724: {
    // 789 obf: bootstrap._ckb
    method_1784: () =>
        | { method_2183: (arg0: number) => void }
        | { method_2194: (arg0: unknown) => void }
        | { method_2195: (arg0: boolean) => void }
        | class_118;
    // 789 obf: bootstrap._cms
    field_1663: typeof PlayerList;
    // 789 obf: bootstrap._cmv
    field_3076: { field_4171: number; method_3935: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
    // 789 obf: bootstrap._bxb
    field_1482: typeof GameStateManager;
    // 789 obf: bootstrap._cmp
    field_2371: typeof class_108;

    // 789 obf: bootstrap._cju
    method_2234: () => UID;
};

// 789 obf: bootstrap.zc.b
// 789 obf: bootstrap.zc
export class PlayerInfo {
    private constructor() {}

    // 789 obf: bootstrap.zc._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._ckb
        method_1784: () =>
            | { method_2183: (arg0: number) => void }
            | { method_2194: (arg0: unknown) => void }
            | { method_2195: (arg0: boolean) => void }
            | class_118;
        // 789 obf: bootstrap._cms
        field_1663: typeof PlayerList;
        // 789 obf: bootstrap._cmv
        field_3076: { field_4171: number; method_3935: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap._cmp
        field_2371: typeof class_108;

        // 789 obf: bootstrap._cju
        method_2234: () => UID;
    }): void {
        field_6724 = arg0;
    }
}

// 789 obf: bootstrap.ia._fmp._bdk
class_139.field_2646.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = field_6724.method_1784();
    if (var2 !== undefined) {
        (var2 as typeof var2 & { method_2183: (arg0: number) => void }).method_2183(var1);
    }
};

// 789 obf: bootstrap.ia._ffk._bdk
class_139.field_2539.method_2309 = (arg0, arg1): void => {
    field_6724.field_1663.method_3739(arg0, arg1);
};

// 789 obf: bootstrap.ia._fhd._bdk
class_139.field_2567.method_2309 = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_46();
    if (var1 == 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_321();
    let var3: string | null = arg0.method_305();
    const var4 = arg0.g1();
    if (var4 >= 1 && var4 <= field_6724.field_3076.field_4171) {
        if (var3 === 'null') {
            var3 = null;
        }
        field_6724.field_3076.method_3935(var4, var3, var1, var2 === 0);
    }
};

// 789 obf: bootstrap.ia._fgp._bdk
class_139.field_2559.method_2309 = (arg0, arg1): void => {
    field_6724.field_1482.method_2822()!.method_2763(arg0.g1());
    field_6724.field_2371.method_2197();
};

// 789 obf: bootstrap.ia._fgq._bdk
class_139.field_2560.method_2309 = (arg0, arg1): void => {
    field_6724.field_1482.method_2822()!.method_2765(arg0.method_292());
    field_6724.field_2371.method_2197();
};

// 789 obf: bootstrap.ia._fiu._bdk
class_139.field_2593.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = CRC32.crc32(arg0, 0, 24);
    const var2 = arg0.g4s();
    if (var2 === var1) {
        arg0.pos -= 28;
        field_6724.method_2234().method_3808(arg0);
        arg0.pos += 4;
    }
};

// 789 obf: bootstrap.ia._fny._bdk
class_139.field_2665.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = field_6724.method_1784();
    const var2 = arg0.method_333();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_2194: (arg0: unknown) => void }).method_2194(var2);
    }
};

// 789 obf: bootstrap.ia._fns._bdk
class_139.field_2663.method_2309 = (arg0, arg1): void => {
    const var1 = field_6724.method_1784();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_2195: (arg0: boolean) => void }).method_2195(arg0.g1() === 1);
    }
};

// 789 obf: bootstrap.ia._fmx._bdk
class_139.field_2652.method_2309 = (arg0, arg1): void => {
    const var1 = field_6724.method_1784();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_2151: (arg0: unknown) => void }).method_2151(arg0.method_293());
        (var1 as typeof var1 & { method_2149: (arg0: boolean) => void }).method_2149(arg0.g1() === 1);
    }
};
