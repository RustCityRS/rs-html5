import type { Packet } from '../bytepacking/Packet';
import { GameShell } from '../framework/baseapp/GameShell';
import { vec3 } from '../glMatrix/vec3';

// 822 obf: bootstrap.bvd.e
const field_6028 = 1;
// 822 obf: bootstrap.bvd.g
const field_6029 = 2;
// 822 obf: bootstrap.bvd.q
const field_6030 = 4;
// 822 obf: bootstrap.bvd.j
const field_6031 = 8;
// 822 obf: bootstrap.bvd.b
const field_6032 = 16;
// 822 obf: bootstrap.bvd.m
const field_6033 = 32;
// 822 obf: bootstrap.bvd.r
const field_6034 = 64;
// 822 obf: bootstrap.bvd.i
const field_6035 = 128;
// 822 obf: bootstrap.bvd.d
const field_6036 = 256;
// 822 obf: bootstrap.bvd.o
const field_6037 = 512;
// 822 obf: bootstrap.bvd.a
const field_6038 = 1024;
// 822 obf: bootstrap.bvd.c
const field_6039 = 2048;
// 822 obf: bootstrap.bvd.n
const field_6040 = 4096;
// 822 obf: bootstrap.bvd.k
const field_6041 = 8192;
// 822 obf: bootstrap.bvd.h
const field_6042 = 16384;

// 822 obf: bootstrap.bvd
export class class_71 {
    // 822 obf: bootstrap.bvd._dfr
    readonly method_85: () => number;

    // 822 obf: bootstrap.bvd._jrc
    readonly method_2218: () => number;

    // 822 obf: bootstrap.bvd._gcb
    readonly method_2219: () => number;

    // 822 obf: bootstrap.bvd._gcd
    readonly method_2220: () => number;

    // 822 obf: bootstrap.bvd._gbx
    readonly method_2221: () => Float32Array;

    // 822 obf: bootstrap.bvd._jre
    readonly method_2222: () => number;

    // 822 obf: bootstrap.bvd._gch
    readonly method_2223: () => number;

    // 822 obf: bootstrap.bvd._jrf
    readonly method_2224: () => number;

    // 822 obf: bootstrap.bvd._gck
    readonly method_2225: () => number;

    // 822 obf: bootstrap.bvd._gcm
    readonly method_2226: () => number;

    // 822 obf: bootstrap.bvd._jrh
    readonly method_2227: () => number;

    // 822 obf: bootstrap.bvd._jrj
    readonly method_2228: () => number;

    // 822 obf: bootstrap.bvd._jrl
    readonly method_2229: (arg0: number) => number;

    // 822 obf: bootstrap.bvd._jrm
    readonly method_2230: (arg0: number) => number;

    // 822 obf: bootstrap.bvd._jrn
    readonly method_3094: () => number;

    // 822 obf: bootstrap.bvd._jro
    readonly method_2217: () => boolean;

    // 822 obf: bootstrap.bvd.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1062 ');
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
        this.method_85 = (): number => {
            return var1;
        };
        this.method_2218 = (): number => {
            return var2;
        };
        this.method_2219 = (): number => {
            return var3;
        };
        this.method_2220 = (): number => {
            return var4;
        };
        this.method_2221 = () => {
            return var5;
        };
        this.method_2222 = (): number => {
            return var6;
        };
        this.method_2223 = (): number => {
            return var7;
        };
        this.method_2224 = (): number => {
            return var8;
        };
        this.method_2225 = (): number => {
            return var9;
        };
        this.method_2226 = (): number => {
            return var10;
        };
        this.method_2227 = (): number => {
            return var11;
        };
        this.method_2228 = (): number => {
            return var12;
        };
        this.method_2229 = (arg0: number): number => {
            return var13[arg0];
        };
        this.method_2230 = (arg0: number): number => {
            return var14[arg0];
        };
        this.method_3094 = (): number => {
            return var15;
        };
        this.method_2217 = (): boolean => {
            return var16;
        };

        const var18 = arg0.method_116();
        if (var18 === 0) {
            var15 = arg0.method_116() / GameShell.field_1005;
            var16 = false;
        } else {
            if ((var18 & field_6028) !== 0) {
                var1 = arg0.g4();
            }
            if ((var18 & field_6029) !== 0) {
                var2 = arg0.method_130();
            }
            if ((var18 & field_6030) !== 0) {
                var3 = arg0.method_130();
            }
            if ((var18 & field_6031) !== 0) {
                var4 = arg0.method_130();
            }
            if ((var18 & field_6032) !== 0) {
                var5 = vec3.method_224(arg0);
            }
            if ((var18 & field_6033) !== 0) {
                var6 = arg0.g4();
            }
            if ((var18 & field_6034) !== 0) {
                var7 = arg0.method_116();
            }
            if ((var18 & field_6035) !== 0) {
                var8 = arg0.method_116();
            }
            if ((var18 & field_6036) !== 0) {
                var9 = arg0.method_130();
            }
            if ((var18 & field_6037) !== 0) {
                var10 = arg0.method_130();
            }
            if ((var18 & field_6038) !== 0) {
                var11 = arg0.method_130();
            }
            if ((var18 & field_6039) !== 0) {
                var12 = arg0.method_116();
                arg0.method_572();
                arg0.method_572();
                arg0.method_572();
                arg0.method_116();
            }
            if ((var18 & field_6040) !== 0) {
                var13[0] = arg0.method_116();
                var14[0] = arg0.method_130();
            }
            if ((var18 & field_6041) !== 0) {
                var13[1] = arg0.method_116();
                var14[1] = arg0.method_130();
            }
            if ((var18 & field_6042) !== 0) {
                var13[2] = arg0.method_116();
                var14[2] = arg0.method_130();
            }
            var15 = arg0.method_116() / GameShell.field_1005;
        }
    }
}
