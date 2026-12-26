import type { class_1 } from '../../../unidentified/class_1';
import type { GameStateManager } from '../../GameStateManager';
import type { PlayerList } from '../../scene/PlayerList';
import type { UID } from '../../logic/player/UID';
import type { Packet } from '../../../bytepacking/Packet';
import { CRC32 } from '../../../core/utils/CRC32';
import { class_110 } from '../../../unidentified/class_110';

// 783 obf: bootstrap.wk.a
let field_5856: {
    // 783 obf: bootstrap._cjd
    method_1744: () =>
        | { method_2789: (arg0: number) => void }
        | { method_2799: (arg0: unknown) => void }
        | { method_2800: (arg0: boolean) => void }
        | class_1;
    // 783 obf: bootstrap._clx
    field_2702: typeof PlayerList;
    // 783 obf: bootstrap._ckf
    field_2703: { field_3280: number; method_2949: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
    // 783 obf: bootstrap._bwm
    field_1693: typeof GameStateManager;
    // 783 obf: bootstrap._ckj
    field_1694: { method_2706: () => void };

    // 783 obf: bootstrap._ciz
    method_2849: () => UID;
};

// 783 obf: bootstrap.wk.b
// 783 obf: bootstrap.wk
export class PlayerInfo {
    private constructor() {}

    // 783 obf: bootstrap.wk._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cjd
        method_1744: () =>
            | { method_2789: (arg0: number) => void }
            | { method_2799: (arg0: unknown) => void }
            | { method_2800: (arg0: boolean) => void }
            | class_1;
        // 783 obf: bootstrap._clx
        field_2702: typeof PlayerList;
        // 783 obf: bootstrap._ckf
        field_2703: { field_3280: number; method_2949: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
        // 783 obf: bootstrap._ckj
        field_1694: { method_2706: () => void };

        // 783 obf: bootstrap._ciz
        method_2849: () => UID;
    }): void {
        field_5856 = arg0;
    }
}

// 783 obf: bootstrap.gn._fkj._bdr
class_110.field_2192.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = field_5856.method_1744();
    if (var2 !== undefined) {
        (var2 as typeof var2 & { method_2789: (arg0: number) => void }).method_2789(var1);
    }
};

// 783 obf: bootstrap.gn._fdo._bdr
class_110.field_2069.method_1925 = (arg0, arg1): void => {
    field_5856.field_2702.method_2506(arg0, arg1);
};

// 783 obf: bootstrap.gn._ffh._bdr
class_110.field_2098.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_499();
    const var2 = arg0.method_500();
    let var3: string | null = arg0.method_190();
    let var4 = arg0.method_508();
    if (var4 == 65535) {
        var4 = -1;
    }
    if (var2 >= 1 && var2 <= field_5856.field_2703.field_3280) {
        if (var3 === 'null') {
            var3 = null;
        }
        field_5856.field_2703.method_2949(var2, var3, var4, var1 === 0);
    }
};

// 783 obf: bootstrap.gn._fev._bdr
class_110.field_2090.method_1925 = (arg0, arg1): void => {
    field_5856.field_1693.method_1921()!.method_2652(arg0.g1());
    field_5856.field_1694.method_2706();
};

// 783 obf: bootstrap.gn._few._bdr
class_110.field_2091.method_1925 = (arg0, arg1): void => {
    field_5856.field_1693.method_1921()!.method_2654(arg0.method_188());
    field_5856.field_1694.method_2706();
};

// 783 obf: bootstrap.gn._fgw._bdr
class_110.field_2125.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = CRC32.crc32(arg0, 0, 24);
    const var2 = arg0.g4s();
    if (var2 === var1) {
        arg0.pos -= 28;
        field_5856.method_2849().method_2950(arg0);
        arg0.pos += 4;
    }
};

// 783 obf: bootstrap.gn._flm._bdr
class_110.field_2212.method_1925 = (arg0, arg1): void => {
    const var1 = field_5856.method_1744();
    const var2 = arg0.method_188();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_2799: (arg0: unknown) => void }).method_2799(var2);
    }
};

// 783 obf: bootstrap.gn._fli._bdr
class_110.field_2210.method_1925 = (arg0, arg1): void => {
    const var1 = field_5856.method_1744();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_2800: (arg0: boolean) => void }).method_2800(arg0.g1() === 1);
    }
};

// 783 obf: bootstrap.gn._fkr._bdr
class_110.field_2198.method_1925 = (arg0, arg1): void => {
    const var1 = field_5856.method_1744();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_2757: (arg0: unknown) => void }).method_2757(arg0.method_470());
        (var1 as typeof var1 & { method_2756: (arg0: boolean) => void }).method_2756(arg0.g1() === 1);
    }
};
