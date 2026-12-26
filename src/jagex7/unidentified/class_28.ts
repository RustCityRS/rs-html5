import type { Packet } from '../bytepacking/Packet';
import { GameShell } from '../framework/baseapp/GameShell';
import { vec3 } from '../glMatrix/vec3';

// 783 obf: bootstrap.bht.e
const field_6034 = 1;
// 783 obf: bootstrap.bht.f
const field_6035 = 2;
// 783 obf: bootstrap.bht.q
const field_6036 = 4;
// 783 obf: bootstrap.bht.i
const field_6037 = 8;
// 783 obf: bootstrap.bht.b
const field_6038 = 16;
// 783 obf: bootstrap.bht.k
const field_6039 = 32;
// 783 obf: bootstrap.bht.o
const field_6040 = 64;
// 783 obf: bootstrap.bht.h
const field_6041 = 128;
// 783 obf: bootstrap.bht.d
const field_6042 = 256;
// 783 obf: bootstrap.bht.n
const field_6043 = 512;
// 783 obf: bootstrap.bht.a
const field_6044 = 1024;
// 783 obf: bootstrap.bht.c
const field_6045 = 2048;
// 783 obf: bootstrap.bht.m
const field_6046 = 4096;
// 783 obf: bootstrap.bht.j
const field_6047 = 8192;
// 783 obf: bootstrap.bht.g
const field_6048 = 16384;

// 783 obf: bootstrap.bht
export class class_28 {
    // 783 obf: bootstrap.bht._ddf
    readonly method_859: () => number;

    // 783 obf: bootstrap.bht._jkb
    readonly method_3035: () => number;

    // 783 obf: bootstrap.bht._fwi
    readonly method_3036: () => number;

    // 783 obf: bootstrap.bht._fwj
    readonly method_3037: () => number;

    // 783 obf: bootstrap.bht._fwe
    readonly method_3038: () => Float32Array;

    // 783 obf: bootstrap.bht._jkc
    readonly method_3039: () => number;

    // 783 obf: bootstrap.bht._fwm
    readonly method_3040: () => number;

    // 783 obf: bootstrap.bht._jke
    readonly method_3041: () => number;

    // 783 obf: bootstrap.bht._fwp
    readonly method_3042: () => number;

    // 783 obf: bootstrap.bht._fwq
    readonly method_3043: () => number;

    // 783 obf: bootstrap.bht._jkg
    readonly method_3044: () => number;

    // 783 obf: bootstrap.bht._jki
    readonly method_3045: () => number;

    // 783 obf: bootstrap.bht._jkk
    readonly method_3046: (arg0: number) => number;

    // 783 obf: bootstrap.bht._jkm
    readonly method_3493: (arg0: number) => number;

    // 783 obf: bootstrap.bht._jkn
    readonly method_3494: () => number;

    // 783 obf: bootstrap.bht._jko
    readonly method_3034: () => boolean;

    // 783 obf: bootstrap.bht.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1216 ');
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
        this.method_859 = (): number => {
            return var1;
        };
        this.method_3035 = (): number => {
            return var2;
        };
        this.method_3036 = (): number => {
            return var3;
        };
        this.method_3037 = (): number => {
            return var4;
        };
        this.method_3038 = () => {
            return var5;
        };
        this.method_3039 = (): number => {
            return var6;
        };
        this.method_3040 = (): number => {
            return var7;
        };
        this.method_3041 = (): number => {
            return var8;
        };
        this.method_3042 = (): number => {
            return var9;
        };
        this.method_3043 = (): number => {
            return var10;
        };
        this.method_3044 = (): number => {
            return var11;
        };
        this.method_3045 = (): number => {
            return var12;
        };
        this.method_3046 = (arg0: number): number => {
            return var13[arg0];
        };
        this.method_3493 = (arg0: number): number => {
            return var14[arg0];
        };
        this.method_3494 = (): number => {
            return var15;
        };
        this.method_3034 = (): boolean => {
            return var16;
        };

        const var18 = arg0.method_171();
        if (var18 === 0) {
            var15 = arg0.method_171() / GameShell.field_541;
            var16 = false;
        } else {
            if ((var18 & field_6034) !== 0) {
                var1 = arg0.g4();
            }
            if ((var18 & field_6035) !== 0) {
                var2 = arg0.method_481();
            }
            if ((var18 & field_6036) !== 0) {
                var3 = arg0.method_481();
            }
            if ((var18 & field_6037) !== 0) {
                var4 = arg0.method_481();
            }
            if ((var18 & field_6038) !== 0) {
                var5 = vec3.method_596(arg0);
            }
            if ((var18 & field_6039) !== 0) {
                var6 = arg0.g4();
            }
            if ((var18 & field_6040) !== 0) {
                var7 = arg0.method_171();
            }
            if ((var18 & field_6041) !== 0) {
                var8 = arg0.method_171();
            }
            if ((var18 & field_6042) !== 0) {
                var9 = arg0.method_481();
            }
            if ((var18 & field_6043) !== 0) {
                var10 = arg0.method_481();
            }
            if ((var18 & field_6044) !== 0) {
                var11 = arg0.method_481();
            }
            if ((var18 & field_6045) !== 0) {
                var12 = arg0.method_171();
                arg0.method_188();
                arg0.method_188();
                arg0.method_188();
                arg0.method_171();
            }
            if ((var18 & field_6046) !== 0) {
                var13[0] = arg0.method_171();
                var14[0] = arg0.method_481();
            }
            if ((var18 & field_6047) !== 0) {
                var13[1] = arg0.method_171();
                var14[1] = arg0.method_481();
            }
            if ((var18 & field_6048) !== 0) {
                var13[2] = arg0.method_171();
                var14[2] = arg0.method_481();
            }
            var15 = arg0.method_171() / GameShell.field_541;
        }
    }
}
