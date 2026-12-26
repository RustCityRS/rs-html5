import type { ConfigProvider } from '../../config/ConfigProvider';
import type { class_120 } from '../../../unidentified/class_120';
import type { class_2 } from '../../../unidentified/class_2';
import type { VarTypeList } from '../../../game/runetek5/config/vartype/VarTypeList';
import type { class_74 } from '../../../unidentified/class_74';
import type { Packet } from '../../../bytepacking/Packet';
import { PlayerGroup } from '../../../game/runetek5/group/PlayerGroup';
import { PlayerGroupDelta } from '../../../game/runetek5/group/PlayerGroupDelta';
import { class_137 } from '../../../unidentified/class_137';

// 822 obf: bootstrap.yj.d
let field_6796: PlayerGroup | undefined;

// 822 obf: bootstrap.yj.a
let field_6797: {
    // 822 obf: bootstrap._ir
    field_1488: typeof ConfigProvider;
    // 822 obf: bootstrap._bwx
    field_1612: { method_2936: () => class_2 };
    // 822 obf: bootstrap._cmy
    field_3103: typeof class_120;
};
// 822 obf: bootstrap.yj.b
let field_6798: Parameters<typeof PlayerGroup.prototype.decode>[1];

// 822 obf: bootstrap.yj.c
// 822 obf: bootstrap.yj
export class PlayerGroupManager {
    private constructor() {}

    // 822 obf: bootstrap.yj._miz
    static method_3412(): PlayerGroup | undefined {
        return field_6796;
    }

    // 822 obf: bootstrap.yj._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;
        // 822 obf: bootstrap._bwx
        field_1612: { method_2936: () => class_2 };
        // 822 obf: bootstrap._cmy
        field_3103: typeof class_120;
    }): void {
        field_6797 = arg0;
        field_6798 = {
            // 822 obf: bootstrap.yj._mja
            method_3964() {
                return field_6797.field_1488.method_3964();
            },

            // 822 obf: bootstrap.yj._mjc
            method_3963() {
                return field_6797.field_1488.method_3963();
            },

            // 822 obf: bootstrap.yj._cae
            method_2936() {
                return field_6797.field_1612.method_2936();
            }
        };
    }

    // 822 obf: bootstrap.yj._bkr
    static method_33(): void {
        field_6796 = undefined;
    }

    // 822 obf: bootstrap.yj._mje
    static method_3949(): class_74 | undefined {
        return field_6796?.method_3962();
    }
}

// 822 obf: bootstrap.tk._fsu._bdy
class_137.field_2348.method_2159 = (arg0: Packet, arg1: number) => {
    field_6797.field_3103.method_3124();
    if (arg1 === 0) {
        field_6796 = undefined;
    } else {
        const var1 = new PlayerGroup();
        if (!var1.decode(arg0, field_6798)) {
            return true;
        }
        field_6796 = var1;
    }
};

// 822 obf: bootstrap.tk._fst._bdy
class_137.field_2347.method_2159 = (arg0: Packet, arg1): void => {
    field_6797.field_3103.method_3124();
    const var1 = new PlayerGroupDelta(arg0, field_6798);
    if (field_6796 === undefined) throw new TypeError();
    var1.method_2959(field_6796);
};

// 822 obf: bootstrap.tk._fsx._bdy
class_137.field_2351.method_2159 = (arg0, arg1: number) => {
    field_6797.field_3103.method_3126();
    const var1 = arg0.getPos();
    const var2 = arg0.method_116();
    const var3 = arg0.g1() === 1;
    if (field_6796 === undefined) throw new TypeError();
    const var4 = field_6796.method_3939(var2);
    if (var4 === undefined) throw new TypeError();
    let var5 = var4.method_2947();
    if (var5 === undefined || var3) {
        var4.method_2949();
        var5 = var4.method_2947();
    }
    while (arg1 - (arg0.getPos() - var1) > 0) {
        const var6 = field_6797.field_1488.method_3964().method_3244(arg0);
        if (var6 === null) {
            return true;
        }
        if (var5 === undefined) throw new TypeError();
        var5.method_1701(var6.id, var6.value);
    }
};
