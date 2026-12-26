import type { Packet } from '../../../bytepacking/Packet';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { vec3 } from '../../../glMatrix/vec3';

// 858 obf: bootstrap.mq.e
const field_4823 = 1;
// 858 obf: bootstrap.mq.g
const field_4824 = 2;
// 858 obf: bootstrap.mq.r
const field_4825 = 4;
// 858 obf: bootstrap.mq.j
const field_4826 = 8;
// 858 obf: bootstrap.mq.b
const field_4827 = 16;
// 858 obf: bootstrap.mq.m
const field_4828 = 32;
// 858 obf: bootstrap.mq.q
const field_4829 = 64;
// 858 obf: bootstrap.mq.i
const field_4830 = 128;
// 858 obf: bootstrap.mq.d
const field_4831 = 256;
// 858 obf: bootstrap.mq.o
const field_4832 = 512;
// 858 obf: bootstrap.mq.a
const field_4833 = 1024;
// 858 obf: bootstrap.mq.c
const field_4834 = 2048;
// 858 obf: bootstrap.mq.n
const field_4835 = 4096;
// 858 obf: bootstrap.mq.k
const field_4836 = 8192;
// 858 obf: bootstrap.mq.h
const field_4837 = 16384;

// 858 obf: bootstrap.mq
export class EnvironmentOverride {
    // 858 obf: bootstrap.mq._ddm
    readonly method_114: () => number;

    // 858 obf: bootstrap.mq._jvd
    readonly method_668: () => number;

    // 858 obf: bootstrap.mq._fzx
    readonly method_669: () => number;

    // 858 obf: bootstrap.mq._fzy
    readonly method_670: () => number;

    // 858 obf: bootstrap.mq._fzu
    readonly getSunDir: () => Float32Array;

    // 858 obf: bootstrap.mq._jvf
    readonly method_671: () => number;

    // 858 obf: bootstrap.mq._gab
    readonly method_672: () => number;

    // 858 obf: bootstrap.mq._jvh
    readonly method_673: () => number;

    // 858 obf: bootstrap.mq._gae
    readonly method_674: () => number;

    // 858 obf: bootstrap.mq._gaf
    readonly method_675: () => number;

    // 858 obf: bootstrap.mq._jvi
    readonly method_676: () => number;

    // 858 obf: bootstrap.mq._jvk
    readonly method_677: () => number;

    // 858 obf: bootstrap.mq._jvl
    readonly method_678: (arg0: number) => number;

    // 858 obf: bootstrap.mq._jvm
    readonly method_679: (arg0: number) => number;

    // 858 obf: bootstrap.mq._jvn
    readonly method_2702: () => number;

    // 858 obf: bootstrap.mq._jvp
    readonly method_667: () => boolean;

    // 858 obf: bootstrap.mq.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1190 ');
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
        this.method_114 = (): number => {
            return var1;
        };
        this.method_668 = (): number => {
            return var2;
        };
        this.method_669 = (): number => {
            return var3;
        };
        this.method_670 = (): number => {
            return var4;
        };
        this.getSunDir = () => {
            return var5;
        };
        this.method_671 = (): number => {
            return var6;
        };
        this.method_672 = (): number => {
            return var7;
        };
        this.method_673 = (): number => {
            return var8;
        };
        this.method_674 = (): number => {
            return var9;
        };
        this.method_675 = (): number => {
            return var10;
        };
        this.method_676 = (): number => {
            return var11;
        };
        this.method_677 = (): number => {
            return var12;
        };
        this.method_678 = (arg0: number): number => {
            return var13[arg0];
        };
        this.method_679 = (arg0: number): number => {
            return var14[arg0];
        };
        this.method_2702 = (): number => {
            return var15;
        };
        this.method_667 = (): boolean => {
            return var16;
        };

        const var18 = arg0.g2();
        if (var18 === 0) {
            var15 = arg0.g2() / GameShell.field_915;
            var16 = false;
        } else {
            if ((var18 & field_4823) !== 0) {
                var1 = arg0.g4();
            }
            if ((var18 & field_4824) !== 0) {
                var2 = arg0.gFloat();
            }
            if ((var18 & field_4825) !== 0) {
                var3 = arg0.gFloat();
            }
            if ((var18 & field_4826) !== 0) {
                var4 = arg0.gFloat();
            }
            if ((var18 & field_4827) !== 0) {
                var5 = vec3.method_139(arg0);
            }
            if ((var18 & field_4828) !== 0) {
                var6 = arg0.g4();
            }
            if ((var18 & field_4829) !== 0) {
                var7 = arg0.g2();
            }
            if ((var18 & field_4830) !== 0) {
                var8 = arg0.g2();
            }
            if ((var18 & field_4831) !== 0) {
                var9 = arg0.gFloat();
            }
            if ((var18 & field_4832) !== 0) {
                var10 = arg0.gFloat();
            }
            if ((var18 & field_4833) !== 0) {
                var11 = arg0.gFloat();
            }
            if ((var18 & field_4834) !== 0) {
                var12 = arg0.g2();
                arg0.g2s();
                arg0.g2s();
                arg0.g2s();
                arg0.g2();
            }
            if ((var18 & field_4835) !== 0) {
                var13[0] = arg0.g2();
                var14[0] = arg0.gFloat();
            }
            if ((var18 & field_4836) !== 0) {
                var13[1] = arg0.g2();
                var14[1] = arg0.gFloat();
            }
            if ((var18 & field_4837) !== 0) {
                var13[2] = arg0.g2();
                var14[2] = arg0.gFloat();
            }
            var15 = arg0.g2() / GameShell.field_915;
        }
    }
}
