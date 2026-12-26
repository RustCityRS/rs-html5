import type { ChatHistory } from '../../chat/ChatHistory';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { ClanManager } from './ClanManager';
import type { class_9 } from '../../../unidentified/class_9';
import type { class_55 } from '../../../unidentified/class_55';
import type { Packet } from '../../../bytepacking/Packet';
import { StringTools } from '../../../core/stringtools/StringTools';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { class_137 } from '../../../unidentified/class_137';
import { class_5 } from '../../../unidentified/class_5';

// 822 obf: bootstrap.dh.b
let field_6276: {
    // 822 obf: bootstrap._cph
    field_3506: typeof class_55;
    // 822 obf: bootstrap._cnc
    field_1592: {
        method_1608: (arg0: unknown) => {
            method_1741: () => unknown;
            method_1845: (arg0: string, arg1: number, arg2: number) => void;
            method_1745: (arg0: boolean) => string;
            getDisplayName: (arg0: boolean) => string;
        };
    };
    // 822 obf: bootstrap._ir
    field_1488: {
        method_1505: (arg0: number, arg1: unknown) => { method_790: (arg0: Packet) => string } | { method_790: (arg0: Packet) => unknown };
    };

    // 822 obf: bootstrap._cke
    method_1809: () => class_9;

    // 822 obf: bootstrap._cko
    method_2314: () => { method_2662: () => boolean };
    // 822 obf: bootstrap._cmp
    field_1819: { method_2653: (arg0: unknown) => unknown };
    // 822 obf: bootstrap._cly
    field_1820: typeof ChatHistory;
    // 822 obf: bootstrap._coi
    field_3352: typeof RS2ClientConsole;
    // 822 obf: bootstrap._cme
    field_3505: typeof ClanManager;
    // 822 obf: bootstrap._cmh
    field_3507: { method_3412: () => { getDisplayName: () => unknown } };
};
// 822 obf: bootstrap.dh.c
const field_6277 = 32768;
// 822 obf: bootstrap.dh.e
const field_6278 = 32767;

// 822 obf: bootstrap.dh.g
// 822 obf: bootstrap.dh
export class Chat {
    private constructor() {}

    // 822 obf: bootstrap.dh._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cph
        field_3506: typeof class_55;
        // 822 obf: bootstrap._cnc
        field_1592: {
            method_1608: (arg0: unknown) => {
                method_1741: () => unknown;
                method_1845: (arg0: string, arg1: number, arg2: number) => void;
                method_1745: (arg0: boolean) => string;
                getDisplayName: (arg0: boolean) => string;
            };
        };
        // 822 obf: bootstrap._ir
        field_1488: {
            method_1505: (
                arg0: number,
                arg1: unknown
            ) =>
                | { method_790: (arg0: { method_116: unknown; g1: unknown }) => string }
                | { method_790: (arg0: { method_841: unknown; method_116: unknown }) => unknown }
                | { method_790: (arg0: { g1: unknown; method_841: unknown; method_116: unknown; g3: unknown }) => unknown }
                | { method_790: (arg0: { method_841: unknown; method_116: unknown; g3: unknown; g1: unknown }) => unknown };
        };

        // 822 obf: bootstrap._cke
        method_1809: () => class_9;

        // 822 obf: bootstrap._cko
        method_2314: () => { method_2662: () => boolean };
        // 822 obf: bootstrap._cmp
        field_1819: { method_2653: (arg0: unknown) => unknown };
        // 822 obf: bootstrap._cly
        field_1820: typeof ChatHistory;
        // 822 obf: bootstrap._coi
        field_3352: typeof RS2ClientConsole;
        // 822 obf: bootstrap._cme
        field_3505: typeof ClanManager;
        // 822 obf: bootstrap._cmh
        field_3507: { method_3412: () => { getDisplayName: () => unknown } };
    }): void {
        field_6276 = arg0;
    }
}

// 822 obf: bootstrap.tk._fqj._bdy
class_137.field_1990.method_2159 = (arg0, arg1) => {
    if (!field_6276.field_3506.ready()) {
        return true;
    }
    const var1 = arg0.method_116();
    const var2 = field_6276.field_1592.method_1608(var1);
    if (var2 === undefined) {
        return;
    }
    let var3 = arg0.method_116();
    const var4 = (var3 & field_6277) !== 0;
    const var5 = class_5.getByID(arg0.g1());
    let var6: string;
    let var7: unknown;
    if (var4) {
        var3 &= field_6278;
        var7 = arg0.method_116();
        const var8 = field_6276.field_1488.method_1505(Js5ConfigGroup_.field_631.field_614, var7);
        if (var8 === null) {
            return true;
        }
        var6 = var8.method_790(arg0) as string;
    } else {
        var6 = FontRenderer.method_780(field_6276.field_3506.method_3411(arg0));
    }
    if (var5!.field_3469) {
        const var9 = field_6276.method_1809();
        if (var9 !== undefined && ((var9.method_1885() && !var9.method_1891()) || field_6276.method_2314().method_2662())) {
            return;
        }
        if (field_6276.field_1819.method_2653(var2.method_1741())) {
            return;
        }
    }
    var2.method_1845(var6.trim(), var3 >> 8, var3 & 255);
    let var10: number;
    if (var5!.field_3468) {
        var10 = var4 ? ChatType.field_1768 : ChatType.field_1759;
    } else {
        var10 = var4 ? ChatType.field_1768 : ChatType.field_1760;
    }
    if (var5!.field_3467 !== -1) {
        field_6276.field_1820.method_1861(
            var10,
            0,
            StringTools.method_1435(var5!.field_3467).concat(var2.method_1745(true)),
            StringTools.method_1435(var5!.field_3467).concat(var2.getDisplayName(false)),
            var2.getDisplayName(false),
            var6,
            undefined,
            var7
        );
    } else {
        field_6276.field_1820.method_1861(
            var10,
            0,
            var2.method_1745(true),
            var2.getDisplayName(false),
            var2.getDisplayName(false),
            var6,
            undefined,
            var7
        );
    }
};

// 822 obf: bootstrap.tk._fiu._bdy
class_137.field_2184.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_833();
    const var2 = arg0.g4();
    const var3 = arg0.g1();
    let var4 = '';
    let var5 = var4;
    if ((var3 & 1) != 0) {
        var4 = arg0.method_841();
        if ((var3 & 2) != 0) {
            var5 = arg0.method_841();
        } else {
            var5 = var4;
        }
    }
    const var6 = arg0.method_841();
    if (var1 === ChatType.field_1789) {
        field_6276.field_3352.method_2179(var6);
    } else if (var1 === ChatType.field_1788) {
        field_6276.field_3352.method_2178(var6);
    } else {
        if ((!var5 as boolean | string) === '') {
            if (field_6276.field_1819.method_2653(var5)) {
                return;
            }
        }
        field_6276.field_1820.method_1861(var1, var2, var4, var5, var4, var6);
    }
};

// 822 obf: bootstrap.tk._fjv._bdy
class_137.field_2200.method_2159 = (arg0: Packet, arg1): void => {
    field_6276.field_1820.method_2253(arg0.method_856());
    field_6276.field_1820.method_2251(arg0.method_857());
};
// 822 obf: bootstrap.dh.h
const field_6280 = 100;
// 822 obf: bootstrap.dh.d
let field_6281 = 0;
// 822 obf: bootstrap.dh.a
const field_6282: number[] = [];

// 822 obf: bootstrap.tk._fju._bdy
class_137.field_1986.method_2159 = (arg0: Packet, arg1) => {
    if (!field_6276.field_3506.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_841();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_841();
    }
    const var4 = arg0.method_116();
    const var5 = arg0.g3();
    const var6 = class_5.getByID(arg0.g1());
    const var7 = var4 * Math.pow(2, 24) + var5;
    for (let var8 = 0; var8 < field_6282.length; var8++) {
        if (field_6282[var8] === var7) {
            return;
        }
    }
    if (var6!.field_3469) {
        const var9 = field_6276.method_1809();
        if (var9 !== undefined && ((var9.method_1885() && !var9.method_1891()) || field_6276.method_2314().method_2662())) {
            return;
        }
        if (field_6276.field_1819.method_2653(var3)) {
            return;
        }
    }
    field_6282[field_6281] = var7;
    field_6281 = (field_6281 + 1) % field_6280;
    const var10 = FontRenderer.method_780(field_6276.field_3506.method_3411(arg0));
    const var11 = var6!.field_3468 ? ChatType.field_1765 : ChatType.field_1761;
    if (var6!.field_3467 !== -1) {
        field_6276.field_1820.method_1861(
            var11,
            0,
            StringTools.method_1435(var6!.field_3467).concat(var2),
            StringTools.method_1435(var6!.field_3467).concat(var3),
            var2,
            var10
        );
    } else {
        field_6276.field_1820.method_1861(var11, 0, var2, var3, var2, var10);
    }
};

// 822 obf: bootstrap.tk._fkv._bdy
class_137.field_2215.method_2159 = (arg0, arg1) => {
    if (!field_6276.field_3506.ready()) {
        return true;
    }
    const var1 = arg0.method_841();
    const var2 = FontRenderer.method_780(field_6276.field_3506.method_3411(arg0));
    field_6276.field_1820.method_1861(ChatType.field_1764, 0, var1, var1, var1, var2);
};

// 822 obf: bootstrap.tk._fkx._bdy
class_137.field_2217.method_2159 = (arg0: Packet, arg1) => {
    if (!field_6276.field_3506.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_841();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_841();
    }
    const var4 = arg0.method_841();
    const var5 = arg0.method_116();
    const var6 = arg0.g3();
    const var7 = class_5.getByID(arg0.g1());
    const var8 = var5 * Math.pow(2, 24) + var6;
    for (let var9 = 0; var9 < field_6282.length; var9++) {
        if (field_6282[var9] === var8) {
            return;
        }
    }
    if (var7!.field_3469) {
        const var10 = field_6276.method_1809();
        if (var10 !== undefined && ((var10.method_1885() && !var10.method_1891()) || field_6276.method_2314().method_2662())) {
            return;
        }
        if (field_6276.field_1819.method_2653(var3)) {
            return;
        }
    }
    field_6282[field_6281] = var8;
    field_6281 = (field_6281 + 1) % field_6280;
    const var11 = FontRenderer.method_780(field_6276.field_3506.method_3411(arg0));
    if (var7!.field_3467 !== -1) {
        field_6276.field_1820.method_1861(
            ChatType.field_1766,
            0,
            StringTools.method_1435(var7!.field_3467).concat(var2),
            StringTools.method_1435(var7!.field_3467).concat(var3),
            var2,
            var11,
            var4
        );
    } else {
        field_6276.field_1820.method_1861(ChatType.field_1766, 0, var2, var3, var2, var11, var4);
    }
};

// 822 obf: bootstrap.tk._fkz._bdy
class_137.field_2218.method_2159 = (arg0: Packet, arg1) => {
    if (!field_6276.field_3506.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_841();
    const var3 = arg0.method_116();
    const var4 = arg0.g3();
    const var5 = class_5.getByID(arg0.g1());
    const var6 = var3 * Math.pow(2, 24) + var4;
    const var7 = var1 ? field_6276.field_3505.method_2187() : field_6276.field_3505.method_2188();
    if (var7 === undefined) {
        return;
    }
    for (let var8 = 0; var8 < field_6282.length; var8++) {
        if (field_6282[var8] === var6) {
            return;
        }
    }
    if (var5!.field_3469) {
        const var9 = field_6276.method_1809();
        if (var9 !== undefined && ((var9.method_1885() && !var9.method_1891()) || field_6276.method_2314().method_2662())) {
            return;
        }
        if (field_6276.field_1819.method_2653(var2)) {
            return;
        }
    }
    field_6282[field_6281] = var6;
    field_6281 = (field_6281 + 1) % field_6280;
    const var10 = FontRenderer.method_780(field_6276.field_3506.method_3411(arg0));
    const var11 = var1 ? ChatType.field_1782 : ChatType.field_1785;
    if (var5!.field_3467 !== -1) {
        field_6276.field_1820.method_1861(
            var11,
            0,
            StringTools.method_1435(var5!.field_3467).concat(var2),
            StringTools.method_1435(var5!.field_3467).concat(var2),
            var2,
            var10,
            var7.method_28()
        );
    } else {
        field_6276.field_1820.method_1861(var11, 0, var2, var2, var2, var10, var7.method_28());
    }
};

// 822 obf: bootstrap.tk._flb._bdy
class_137.field_2219.method_2159 = (arg0, arg1) => {
    if (!field_6276.field_3506.ready()) {
        return true;
    }
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_116();
    const var3 = arg0.g3();
    const var4 = var2 * Math.pow(2, 24) + var3;
    const var5 = var1 ? field_6276.field_3505.method_2187() : field_6276.field_3505.method_2188();
    if (var5 === undefined) {
        return;
    }
    for (let var6 = 0; var6 < field_6282.length; var6++) {
        if (field_6282[var6] === var4) {
            return;
        }
    }
    field_6282[field_6281] = var4;
    field_6281 = (field_6281 + 1) % field_6280;
    const var7 = field_6276.field_3506.method_3411(arg0);
    const var8 = var1 ? ChatType.field_1784 : ChatType.field_1787;
    field_6276.field_1820.method_1861(var8, 0, '', '', '', var7, var5.method_28());
};

// 822 obf: bootstrap.tk._fsv._bdy
class_137.field_2349.method_2159 = (arg0: Packet, arg1) => {
    if (!field_6276.field_3506.ready()) {
        return true;
    }
    const var1 = arg0.method_841();
    const var2 = arg0.method_116();
    const var3 = arg0.g3();
    const var4 = class_5.getByID(arg0.g1());
    const var5 = var2 * Math.pow(2, 24) + var3;
    const var6 = arg0.g1() === 1;
    const var7 = field_6276.field_3507.method_3412();
    if (var7 === undefined) {
        return;
    }
    for (let var8 = 0; var8 < field_6282.length; var8++) {
        if (field_6282[var8] === var5) {
            return;
        }
    }
    if (var4!.field_3469) {
        const var9 = field_6276.method_1809();
        if (var9 !== undefined && ((var9.method_1885() && !var9.method_1891()) || field_6276.method_2314().method_2662())) {
            return;
        }
        if (field_6276.field_1819.method_2653(var1)) {
            return;
        }
    }
    field_6282[field_6281] = var5;
    field_6281 = (field_6281 + 1) % field_6280;
    const var10 = FontRenderer.method_780(field_6276.field_3506.method_3411(arg0));
    const var11 = var6 ? ChatType.field_1772 : ChatType.field_1774;
    if (var4!.field_3467 !== -1) {
        field_6276.field_1820.method_1861(
            var11,
            0,
            StringTools.method_1435(var4!.field_3467).concat(var1),
            StringTools.method_1435(var4!.field_3467).concat(var1),
            var1,
            var10,
            var7.getDisplayName()
        );
    } else {
        field_6276.field_1820.method_1861(var11, 0, var1, var1, var1, var10, var7.getDisplayName());
    }
};

// 822 obf: bootstrap.tk._flu._bdy
class_137.field_2233.method_2159 = (arg0, arg1) => {
    const var1 = arg0.method_841();
    const var2 = arg0.method_116();
    const var3 = field_6276.field_1488.method_1505(Js5ConfigGroup_.field_631.field_614, var2);
    if (var3 === null) {
        return true;
    }
    const var4 = var3.method_790(arg0);
    field_6276.field_1820.method_1861(ChatType.field_1770, 0, var1, var1, var1, var4, undefined, var2);
};

// 822 obf: bootstrap.tk._flv._bdy
class_137.field_1970.method_2159 = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_841();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_841();
    }
    const var4 = arg0.method_116();
    const var5 = arg0.g3();
    const var6 = class_5.getByID(arg0.g1());
    const var7 = arg0.method_116();
    const var8 = var4 * Math.pow(2, 24) + var5;
    for (let var9 = 0; var9 < field_6282.length; var9++) {
        if (field_6282[var9] === var8) {
            return;
        }
    }
    if (var6!.field_3469 && field_6276.field_1819.method_2653(var3)) {
        return;
    }
    const var10 = field_6276.field_1488.method_1505(Js5ConfigGroup_.field_631.field_614, var7);
    if (var10 === null) {
        return true;
    }
    field_6282[field_6281] = var8;
    field_6281 = (field_6281 + 1) % field_6280;
    const var11 = var10.method_790(arg0);
    if (var6!.field_3467 !== -1) {
        field_6276.field_1820.method_1861(
            ChatType.field_1769,
            0,
            StringTools.method_1435(var6!.field_3467).concat(var2),
            StringTools.method_1435(var6!.field_3467).concat(var3),
            var2,
            var11,
            undefined,
            var7
        );
    } else {
        field_6276.field_1820.method_1861(ChatType.field_1769, 0, var2, var3, var2, var11, undefined, var7);
    }
};

// 822 obf: bootstrap.tk._flx._bdy
class_137.field_2234.method_2159 = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_841();
    let var3 = var2;
    if (var1) {
        var3 = arg0.method_841();
    }
    const var4 = arg0.method_841();
    const var5 = arg0.method_116();
    const var6 = arg0.g3();
    const var7 = class_5.getByID(arg0.g1());
    const var8 = arg0.method_116();
    const var9 = var5 * Math.pow(2, 24) + var6;
    for (let var10 = 0; var10 < field_6282.length; var10++) {
        if (field_6282[var10] === var9) {
            return;
        }
    }
    if (var7!.field_3469 && field_6276.field_1819.method_2653(var3)) {
        return;
    }
    const var11 = field_6276.field_1488.method_1505(Js5ConfigGroup_.field_631.field_614, var8);
    if (var11 === null) {
        return true;
    }
    field_6282[field_6281] = var9;
    field_6281 = (field_6281 + 1) % field_6280;
    const var12 = var11.method_790(arg0);
    if (var7!.field_3467 !== -1) {
        field_6276.field_1820.method_1861(
            ChatType.field_1771,
            0,
            StringTools.method_1435(var7!.field_3467).concat(var2),
            StringTools.method_1435(var7!.field_3467).concat(var3),
            var2,
            var12,
            var4,
            var8
        );
    } else {
        field_6276.field_1820.method_1861(ChatType.field_1771, 0, var2, var3, var2, var12, var4, var8);
    }
};

// 822 obf: bootstrap.tk._fly._bdy
class_137.field_2235.method_2159 = (arg0, arg1) => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_841();
    const var3 = arg0.method_116();
    const var4 = arg0.g3();
    const var5 = class_5.getByID(arg0.g1());
    const var6 = arg0.method_116();
    const var7 = var1 ? field_6276.field_3505.method_2187() : field_6276.field_3505.method_2188();
    if (var7 === undefined) {
        return;
    }
    const var8 = var3 * Math.pow(2, 24) + var4;
    for (let var9 = 0; var9 < field_6282.length; var9++) {
        if (field_6282[var9] === var8) {
            return;
        }
    }
    if (var5!.field_3469 && field_6276.field_1819.method_2653(var2)) {
        return;
    }
    const var10 = field_6276.field_1488.method_1505(Js5ConfigGroup_.field_631.field_614, var6);
    if (var10 === null) {
        return true;
    }
    field_6282[field_6281] = var8;
    field_6281 = (field_6281 + 1) % field_6280;
    const var11 = var10.method_790(arg0);
    const var12 = var1 ? ChatType.field_1783 : ChatType.field_1786;
    const var13 = var7.method_28();
    if (var5!.field_3467 !== -1) {
        field_6276.field_1820.method_1861(
            var12,
            0,
            StringTools.method_1435(var5!.field_3467).concat(var2),
            StringTools.method_1435(var5!.field_3467).concat(var2),
            var2,
            var11,
            var13,
            var6
        );
    } else {
        field_6276.field_1820.method_1861(var12, 0, var2, var2, var2, var11, var13, var6);
    }
};

// 822 obf: bootstrap.tk._fsw._bdy
class_137.field_2350.method_2159 = (arg0, arg1) => {
    const var1 = arg0.method_841();
    const var2 = arg0.method_116();
    const var3 = arg0.g3();
    const var4 = class_5.getByID(arg0.g1());
    const var5 = arg0.g1() === 1;
    const var6 = arg0.method_116();
    const var7 = field_6276.field_3507.method_3412();
    if (var7 === undefined) {
        return;
    }
    const var8 = var2 * Math.pow(2, 24) + var3;
    for (let var9 = 0; var9 < field_6282.length; var9++) {
        if (field_6282[var9] === var8) {
            return;
        }
    }
    if (var4!.field_3469 && field_6276.field_1819.method_2653(var1)) {
        return;
    }
    const var10 = field_6276.field_1488.method_1505(Js5ConfigGroup_.field_631.field_614, var6);
    if (var10 === null) {
        return true;
    }
    field_6282[field_6281] = var8;
    field_6281 = (field_6281 + 1) % field_6280;
    const var11 = var10.method_790(arg0);
    const var12 = var5 ? ChatType.field_1773 : ChatType.field_1775;
    if (var4!.field_3467 !== -1) {
        field_6276.field_1820.method_1861(
            var12,
            0,
            StringTools.method_1435(var4!.field_3467).concat(var1),
            StringTools.method_1435(var4!.field_3467).concat(var1),
            var1,
            var11,
            var7.getDisplayName(),
            var6
        );
    } else {
        field_6276.field_1820.method_1861(var12, 0, var1, var1, var1, var11, var7.getDisplayName(), var6);
    }
};
