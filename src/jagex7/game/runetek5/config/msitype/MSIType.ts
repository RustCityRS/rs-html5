import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';

// 855 obf: bootstrap.ccl
export interface MSIType {
    // 855 obf: bootstrap.ccl._kcq
    method_2224: () => number;

    // 855 obf: bootstrap.ccl._khr
    method_3206: () => number;

    // 855 obf: bootstrap.ccl._khs
    method_1972: () => boolean;

    // 855 obf: bootstrap.ccl.decode
    decode: (arg0: Packet) => void;

    // 855 obf: bootstrap.ccl._dym
    method_245: (arg0: unknown, arg1: number, arg2: unknown) => unknown;
}

// 855 obf: bootstrap.ccl
export const MSIType = (arg0: {
    // 855 obf: bootstrap._he
    myID: unknown;
    // 855 obf: bootstrap._hg
    myList: {
        method_246: (arg0: number) => unknown;
        method_247: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_248: (arg0: Texture2D, arg1: number) => void;
    };
}) => {
    let method_7951: (arg0: Packet, arg1: number) => void;

    let var2: {
        // 855 obf: bootstrap._drv
        method_246: (arg0: number) => unknown;

        // 855 obf: bootstrap._rc
        method_247: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };

        // 855 obf: bootstrap._drt
        method_248: (arg0: Texture2D, arg1: number) => void;
    };

    if (arg0.myID !== undefined && arg0.myList !== undefined) {
        const var3: unknown = arg0.myID;
        var2 = arg0.myList;
    } else {
        throw new Error('1135 ');
    }
    let var4: number;

    let var5: number;

    let var6 = false;

    const var7: MSIType = {
        // 855 obf: bootstrap.ccl._kcq
        method_2224(): number {
            return var4;
        },

        // 855 obf: bootstrap.ccl._khr
        method_3206(): number {
            return var5;
        },

        // 855 obf: bootstrap.ccl._khs
        method_1972(): boolean {
            return var6;
        },

        // 855 obf: bootstrap.ccl.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('1136 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7951(arg0, var1_2);
            }
        },

        method_245(arg0: unknown, arg1: number, arg2: unknown) {
            if (var4 === -1) {
                return undefined;
            }
            let var1 = var2.method_246(var4);
            if (var1 === null) {
                const var2_2 = var2.method_247();
                const var3 = var2_2.getFile(Js5Archive.JS5_SPRITES, var4, 0, Js5FetchPriority.field_324);
                if (var3 !== null) {
                    const var4_2 = RAWDecoder.method_143(var3 as Packet);
                    (var4_2[0] as { method_134: () => void }).method_134();
                    if (arg2) {
                        var4_2[0].method_137();
                    }
                    for (let var5 = 0; var5 < arg1; var5++) {
                        var4_2[0].method_138();
                    }
                    const var6 = var4_2[0].getRGBA();
                    var1 = new (
                        Texture2D as (new (
                            arg0_2: typeof arg0,
                            arg1: number,
                            arg2: number,
                            arg3: typeof var6,
                            arg4: boolean
                        ) => Texture2D) &
                            typeof Texture2D
                    )(arg0, var4_2[0].getWidth(), var4_2[0].getHeight(), var6, false);
                    (var1 as { method_105: () => void }).method_105();
                    var2.method_248(var1 as Texture2D, var4);
                }
            }
            return var1;
        }
    };

    const var8 = var7.decode;
    method_7951 = (arg0: Packet, arg1: number): void => {
        if (arg1 === 1) {
            var4 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            var5 = arg0.g3();
        } else if (arg1 === 3) {
            var6 = true;
        } else if (arg1 === 4) {
            var4 = -1;
        }
    };

    return var7;
};
