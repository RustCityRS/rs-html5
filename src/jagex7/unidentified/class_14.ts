import type { Packet } from '../bytepacking/Packet';
import { GameShell } from '../framework/baseapp/GameShell';
import { vec3 } from '../glMatrix/vec3';

// 831 obf: bootstrap.bcm.d
const field_5833 = 1;
// 831 obf: bootstrap.bcm.g
const field_5834 = 2;
// 831 obf: bootstrap.bcm.q
const field_5835 = 4;
// 831 obf: bootstrap.bcm.j
const field_5836 = 8;
// 831 obf: bootstrap.bcm.b
const field_5837 = 16;
// 831 obf: bootstrap.bcm.m
const field_5838 = 32;
// 831 obf: bootstrap.bcm.e
const field_5839 = 64;
// 831 obf: bootstrap.bcm.i
const field_5840 = 128;
// 831 obf: bootstrap.bcm.c
const field_5841 = 256;
// 831 obf: bootstrap.bcm.o
const field_5842 = 512;
// 831 obf: bootstrap.bcm.a
const field_5843 = 1024;
// 831 obf: bootstrap.bcm.r
const field_5844 = 2048;
// 831 obf: bootstrap.bcm.n
const field_5845 = 4096;
// 831 obf: bootstrap.bcm.k
const field_5846 = 8192;
// 831 obf: bootstrap.bcm.h
const field_5847 = 16384;

// 831 obf: bootstrap.bcm
export class class_14 {
    // 831 obf: bootstrap.bcm._dfq
    readonly method_591: () => number;

    // 831 obf: bootstrap.bcm._jwx
    readonly method_2109: () => number;

    // 831 obf: bootstrap.bcm._gcy
    readonly method_2110: () => number;

    // 831 obf: bootstrap.bcm._gcz
    readonly method_2111: () => number;

    // 831 obf: bootstrap.bcm._gcv
    readonly method_2112: () => Float32Array;

    // 831 obf: bootstrap.bcm._jwy
    readonly method_2113: () => number;

    // 831 obf: bootstrap.bcm._gdc
    readonly method_2114: () => number;

    // 831 obf: bootstrap.bcm._jwz
    readonly method_2115: () => number;

    // 831 obf: bootstrap.bcm._gdg
    readonly method_2116: () => number;

    // 831 obf: bootstrap.bcm._gdi
    readonly method_2117: () => number;

    // 831 obf: bootstrap.bcm._jxa
    readonly method_2118: () => number;

    // 831 obf: bootstrap.bcm._jxb
    readonly method_2119: () => number;

    // 831 obf: bootstrap.bcm._jxd
    readonly method_2120: (arg0: number) => number;

    // 831 obf: bootstrap.bcm._jxf
    readonly method_2121: (arg0: number) => number;

    // 831 obf: bootstrap.bcm._jxg
    readonly method_2122: () => number;

    // 831 obf: bootstrap.bcm._jxi
    readonly method_2123: () => boolean;

    // 831 obf: bootstrap.bcm.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('325 ');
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
        this.method_591 = (): number => {
            return var1;
        };
        this.method_2109 = (): number => {
            return var2;
        };
        this.method_2110 = (): number => {
            return var3;
        };
        this.method_2111 = (): number => {
            return var4;
        };
        this.method_2112 = () => {
            return var5;
        };
        this.method_2113 = (): number => {
            return var6;
        };
        this.method_2114 = (): number => {
            return var7;
        };
        this.method_2115 = (): number => {
            return var8;
        };
        this.method_2116 = (): number => {
            return var9;
        };
        this.method_2117 = (): number => {
            return var10;
        };
        this.method_2118 = (): number => {
            return var11;
        };
        this.method_2119 = (): number => {
            return var12;
        };
        this.method_2120 = (arg0: number): number => {
            return var13[arg0];
        };
        this.method_2121 = (arg0: number): number => {
            return var14[arg0];
        };
        this.method_2122 = (): number => {
            return var15;
        };
        this.method_2123 = (): boolean => {
            return var16;
        };

        const var18 = arg0.method_226();
        if (var18 === 0) {
            var15 = arg0.method_226() / GameShell.field_552;
            var16 = false;
        } else {
            if ((var18 & field_5833) !== 0) {
                var1 = arg0.g4();
            }
            if ((var18 & field_5834) !== 0) {
                var2 = arg0.method_182();
            }
            if ((var18 & field_5835) !== 0) {
                var3 = arg0.method_182();
            }
            if ((var18 & field_5836) !== 0) {
                var4 = arg0.method_182();
            }
            if ((var18 & field_5837) !== 0) {
                var5 = vec3.method_183(arg0);
            }
            if ((var18 & field_5838) !== 0) {
                var6 = arg0.g4();
            }
            if ((var18 & field_5839) !== 0) {
                var7 = arg0.method_226();
            }
            if ((var18 & field_5840) !== 0) {
                var8 = arg0.method_226();
            }
            if ((var18 & field_5841) !== 0) {
                var9 = arg0.method_182();
            }
            if ((var18 & field_5842) !== 0) {
                var10 = arg0.method_182();
            }
            if ((var18 & field_5843) !== 0) {
                var11 = arg0.method_182();
            }
            if ((var18 & field_5844) !== 0) {
                var12 = arg0.method_226();
                arg0.method_227();
                arg0.method_227();
                arg0.method_227();
                arg0.method_226();
            }
            if ((var18 & field_5845) !== 0) {
                var13[0] = arg0.method_226();
                var14[0] = arg0.method_182();
            }
            if ((var18 & field_5846) !== 0) {
                var13[1] = arg0.method_226();
                var14[1] = arg0.method_182();
            }
            if ((var18 & field_5847) !== 0) {
                var13[2] = arg0.method_226();
                var14[2] = arg0.method_182();
            }
            var15 = arg0.method_226() / GameShell.field_552;
        }
    }
}
