import type { Packet } from '../bytepacking/Packet';
import { GameShell } from '../framework/baseapp/GameShell';
import { vec3 } from '../glMatrix/vec3';

// 789 obf: bootstrap.xb.f
const field_6705 = 1;
// 789 obf: bootstrap.xb.g
const field_6706 = 2;
// 789 obf: bootstrap.xb.q
const field_6707 = 4;
// 789 obf: bootstrap.xb.j
const field_6708 = 8;
// 789 obf: bootstrap.xb.b
const field_6709 = 16;
// 789 obf: bootstrap.xb.m
const field_6710 = 32;
// 789 obf: bootstrap.xb.c
const field_6711 = 64;
// 789 obf: bootstrap.xb.i
const field_6712 = 128;
// 789 obf: bootstrap.xb.e
const field_6713 = 256;
// 789 obf: bootstrap.xb.o
const field_6714 = 512;
// 789 obf: bootstrap.xb.a
const field_6715 = 1024;
// 789 obf: bootstrap.xb.d
const field_6716 = 2048;
// 789 obf: bootstrap.xb.n
const field_6717 = 4096;
// 789 obf: bootstrap.xb.k
const field_6718 = 8192;
// 789 obf: bootstrap.xb.h
const field_6719 = 16384;

// 789 obf: bootstrap.xb
export class class_173 {
    // 789 obf: bootstrap.xb._deu
    readonly method_86: () => number;

    // 789 obf: bootstrap.xb._jmf
    readonly method_3226: () => number;

    // 789 obf: bootstrap.xb._fzl
    readonly method_3227: () => number;

    // 789 obf: bootstrap.xb._fzn
    readonly method_3228: () => number;

    // 789 obf: bootstrap.xb._fzi
    readonly method_3229: () => Float32Array;

    // 789 obf: bootstrap.xb._jmh
    readonly method_3230: () => number;

    // 789 obf: bootstrap.xb._fzq
    readonly method_3231: () => number;

    // 789 obf: bootstrap.xb._jmj
    readonly method_3232: () => number;

    // 789 obf: bootstrap.xb._fzt
    readonly method_3233: () => number;

    // 789 obf: bootstrap.xb._fzu
    readonly method_3234: () => number;

    // 789 obf: bootstrap.xb._jml
    readonly method_3235: () => number;

    // 789 obf: bootstrap.xb._jmn
    readonly method_3236: () => number;

    // 789 obf: bootstrap.xb._jmo
    readonly method_3237: (arg0: number) => number;

    // 789 obf: bootstrap.xb._jmq
    readonly method_3933: (arg0: number) => number;

    // 789 obf: bootstrap.xb._jms
    readonly method_3934: () => number;

    // 789 obf: bootstrap.xb._jmu
    readonly method_3225: () => boolean;

    // 789 obf: bootstrap.xb.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('754 ');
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
        this.method_86 = (): number => {
            return var1;
        };
        this.method_3226 = (): number => {
            return var2;
        };
        this.method_3227 = (): number => {
            return var3;
        };
        this.method_3228 = (): number => {
            return var4;
        };
        this.method_3229 = () => {
            return var5;
        };
        this.method_3230 = (): number => {
            return var6;
        };
        this.method_3231 = (): number => {
            return var7;
        };
        this.method_3232 = (): number => {
            return var8;
        };
        this.method_3233 = (): number => {
            return var9;
        };
        this.method_3234 = (): number => {
            return var10;
        };
        this.method_3235 = (): number => {
            return var11;
        };
        this.method_3236 = (): number => {
            return var12;
        };
        this.method_3237 = (arg0: number): number => {
            return var13[arg0];
        };
        this.method_3933 = (arg0: number): number => {
            return var14[arg0];
        };
        this.method_3934 = (): number => {
            return var15;
        };
        this.method_3225 = (): boolean => {
            return var16;
        };

        const var18 = arg0.method_46();
        if (var18 === 0) {
            var15 = arg0.method_46() / GameShell.field_1029;
            var16 = false;
        } else {
            if ((var18 & field_6705) !== 0) {
                var1 = arg0.g4();
            }
            if ((var18 & field_6706) !== 0) {
                var2 = arg0.method_47();
            }
            if ((var18 & field_6707) !== 0) {
                var3 = arg0.method_47();
            }
            if ((var18 & field_6708) !== 0) {
                var4 = arg0.method_47();
            }
            if ((var18 & field_6709) !== 0) {
                var5 = vec3.method_368(arg0);
            }
            if ((var18 & field_6710) !== 0) {
                var6 = arg0.g4();
            }
            if ((var18 & field_6711) !== 0) {
                var7 = arg0.method_46();
            }
            if ((var18 & field_6712) !== 0) {
                var8 = arg0.method_46();
            }
            if ((var18 & field_6713) !== 0) {
                var9 = arg0.method_47();
            }
            if ((var18 & field_6714) !== 0) {
                var10 = arg0.method_47();
            }
            if ((var18 & field_6715) !== 0) {
                var11 = arg0.method_47();
            }
            if ((var18 & field_6716) !== 0) {
                var12 = arg0.method_46();
                arg0.method_292();
                arg0.method_292();
                arg0.method_292();
                arg0.method_46();
            }
            if ((var18 & field_6717) !== 0) {
                var13[0] = arg0.method_46();
                var14[0] = arg0.method_47();
            }
            if ((var18 & field_6718) !== 0) {
                var13[1] = arg0.method_46();
                var14[1] = arg0.method_47();
            }
            if ((var18 & field_6719) !== 0) {
                var13[2] = arg0.method_46();
                var14[2] = arg0.method_47();
            }
            var15 = arg0.method_46() / GameShell.field_1029;
        }
    }
}
