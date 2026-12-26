import type { Packet } from '../bytepacking/Packet';
import { GameShell } from '../framework/baseapp/GameShell';
import { vec3 } from '../glMatrix/vec3';

// 855 obf: bootstrap.bix.e
const field_6256 = 1;
// 855 obf: bootstrap.bix.g
const field_6257 = 2;
// 855 obf: bootstrap.bix.q
const field_6258 = 4;
// 855 obf: bootstrap.bix.j
const field_6259 = 8;
// 855 obf: bootstrap.bix.c
const field_6260 = 16;
// 855 obf: bootstrap.bix.m
const field_6261 = 32;
// 855 obf: bootstrap.bix.b
const field_6262 = 64;
// 855 obf: bootstrap.bix.i
const field_6263 = 128;
// 855 obf: bootstrap.bix.d
const field_6264 = 256;
// 855 obf: bootstrap.bix.o
const field_6265 = 512;
// 855 obf: bootstrap.bix.a
const field_6266 = 1024;
// 855 obf: bootstrap.bix.r
const field_6267 = 2048;
// 855 obf: bootstrap.bix.n
const field_6268 = 4096;
// 855 obf: bootstrap.bix.k
const field_6269 = 8192;
// 855 obf: bootstrap.bix.h
const field_6270 = 16384;

// 855 obf: bootstrap.bix
export class class_21 {
    // 855 obf: bootstrap.bix._dcz
    readonly method_46: () => number;

    // 855 obf: bootstrap.bix._jut
    readonly method_2698: () => number;

    // 855 obf: bootstrap.bix._gaq
    readonly method_2699: () => number;

    // 855 obf: bootstrap.bix._gas
    readonly method_2700: () => number;

    // 855 obf: bootstrap.bix._gan
    readonly method_2701: () => Float32Array;

    // 855 obf: bootstrap.bix._juv
    readonly method_2702: () => number;

    // 855 obf: bootstrap.bix._gav
    readonly method_2703: () => number;

    // 855 obf: bootstrap.bix._juw
    readonly method_2704: () => number;

    // 855 obf: bootstrap.bix._gaz
    readonly method_2705: () => number;

    // 855 obf: bootstrap.bix._gbb
    readonly method_2706: () => number;

    // 855 obf: bootstrap.bix._juy
    readonly method_2707: () => number;

    // 855 obf: bootstrap.bix._jva
    readonly method_2708: () => number;

    // 855 obf: bootstrap.bix._jvc
    readonly method_2709: (arg0: number) => number;

    // 855 obf: bootstrap.bix._jvd
    readonly method_2710: (arg0: number) => number;

    // 855 obf: bootstrap.bix._jve
    readonly method_3579: () => number;

    // 855 obf: bootstrap.bix._jvf
    readonly method_2697: () => boolean;

    // 855 obf: bootstrap.bix.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1117 ');
        }
        let var1 = -1;
        let var2 = -1;
        let var3 = -1;
        let var4 = -1;
        let var5: Float32Array;
        let var6 = -1;
        let var7 = -1;
        let var8 = -1;
        let var9 = -1;
        let var10 = -1;
        let var11 = -1;
        let var12 = -1;
        const var13 = [-1, -1, -1];
        const var14 = [0, 0, 0];
        let var15 = -1;
        let var16 = true;
        this.method_46 = (): number => {
            return var1;
        };
        this.method_2698 = (): number => {
            return var2;
        };
        this.method_2699 = (): number => {
            return var3;
        };
        this.method_2700 = (): number => {
            return var4;
        };
        this.method_2701 = () => {
            return var5;
        };
        this.method_2702 = (): number => {
            return var6;
        };
        this.method_2703 = (): number => {
            return var7;
        };
        this.method_2704 = (): number => {
            return var8;
        };
        this.method_2705 = (): number => {
            return var9;
        };
        this.method_2706 = (): number => {
            return var10;
        };
        this.method_2707 = (): number => {
            return var11;
        };
        this.method_2708 = (): number => {
            return var12;
        };
        this.method_2709 = (arg0: number): number => {
            return var13[arg0];
        };
        this.method_2710 = (arg0: number): number => {
            return var14[arg0];
        };
        this.method_3579 = (): number => {
            return var15;
        };
        this.method_2697 = (): boolean => {
            return var16;
        };

        const var18 = arg0.method_142();
        if (var18 === 0) {
            var15 = arg0.method_142() / GameShell.field_582;
            var16 = false;
        } else {
            if ((var18 & field_6256) !== 0) {
                var1 = arg0.g4();
            }
            if ((var18 & field_6257) !== 0) {
                var2 = arg0.method_144();
            }
            if ((var18 & field_6258) !== 0) {
                var3 = arg0.method_144();
            }
            if ((var18 & field_6259) !== 0) {
                var4 = arg0.method_144();
            }
            if ((var18 & field_6260) !== 0) {
                var5 = vec3.method_324(arg0);
            }
            if ((var18 & field_6261) !== 0) {
                var6 = arg0.g4();
            }
            if ((var18 & field_6262) !== 0) {
                var7 = arg0.method_142();
            }
            if ((var18 & field_6263) !== 0) {
                var8 = arg0.method_142();
            }
            if ((var18 & field_6264) !== 0) {
                var9 = arg0.method_144();
            }
            if ((var18 & field_6265) !== 0) {
                var10 = arg0.method_144();
            }
            if ((var18 & field_6266) !== 0) {
                var11 = arg0.method_144();
            }
            if ((var18 & field_6267) !== 0) {
                var12 = arg0.method_142();
                arg0.method_647();
                arg0.method_647();
                arg0.method_647();
                arg0.method_142();
            }
            if ((var18 & field_6268) !== 0) {
                var13[0] = arg0.method_142();
                var14[0] = arg0.method_144();
            }
            if ((var18 & field_6269) !== 0) {
                var13[1] = arg0.method_142();
                var14[1] = arg0.method_144();
            }
            if ((var18 & field_6270) !== 0) {
                var13[2] = arg0.method_142();
                var14[2] = arg0.method_144();
            }
            var15 = arg0.method_142() / GameShell.field_582;
        }
    }
}
