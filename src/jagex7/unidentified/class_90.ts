import type { Packet } from '../bytepacking/Packet';
import { GameShell } from '../framework/baseapp/GameShell';
import { vec3 } from '../glMatrix/vec3';

// 854 obf: bootstrap.gg.d
const field_5769 = 1;
// 854 obf: bootstrap.gg.e
const field_5770 = 2;
// 854 obf: bootstrap.gg.q
const field_5771 = 4;
// 854 obf: bootstrap.gg.i
const field_5772 = 8;
// 854 obf: bootstrap.gg.b
const field_5773 = 16;
// 854 obf: bootstrap.gg.k
const field_5774 = 32;
// 854 obf: bootstrap.gg.o
const field_5775 = 64;
// 854 obf: bootstrap.gg.h
const field_5776 = 128;
// 854 obf: bootstrap.gg.c
const field_5777 = 256;
// 854 obf: bootstrap.gg.n
const field_5778 = 512;
// 854 obf: bootstrap.gg.a
const field_5779 = 1024;
// 854 obf: bootstrap.gg.r
const field_5780 = 2048;
// 854 obf: bootstrap.gg.m
const field_5781 = 4096;
// 854 obf: bootstrap.gg.j
const field_5782 = 8192;
// 854 obf: bootstrap.gg.g
const field_5783 = 16384;

// 854 obf: bootstrap.gg
export class class_90 {
    // 854 obf: bootstrap.gg._ddh
    readonly method_373: () => number;

    // 854 obf: bootstrap.gg._juk
    readonly method_1910: () => number;

    // 854 obf: bootstrap.gg._gaq
    readonly method_1911: () => number;

    // 854 obf: bootstrap.gg._gar
    readonly method_1912: () => number;

    // 854 obf: bootstrap.gg._gan
    readonly method_1913: () => Float32Array;

    // 854 obf: bootstrap.gg._jum
    readonly method_1914: () => number;

    // 854 obf: bootstrap.gg._gau
    readonly method_1915: () => number;

    // 854 obf: bootstrap.gg._juo
    readonly method_1916: () => number;

    // 854 obf: bootstrap.gg._gay
    readonly method_1917: () => number;

    // 854 obf: bootstrap.gg._gaz
    readonly method_1918: () => number;

    // 854 obf: bootstrap.gg._juq
    readonly method_1919: () => number;

    // 854 obf: bootstrap.gg._jus
    readonly method_1920: () => number;

    // 854 obf: bootstrap.gg._juu
    readonly method_1921: (arg0: number) => number;

    // 854 obf: bootstrap.gg._juw
    readonly method_1922: (arg0: number) => number;

    // 854 obf: bootstrap.gg._jux
    readonly method_2151: () => number;

    // 854 obf: bootstrap.gg._juy
    readonly method_1909: () => boolean;

    // 854 obf: bootstrap.gg.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1326 ');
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
        this.method_373 = (): number => {
            return var1;
        };
        this.method_1910 = (): number => {
            return var2;
        };
        this.method_1911 = (): number => {
            return var3;
        };
        this.method_1912 = (): number => {
            return var4;
        };
        this.method_1913 = () => {
            return var5;
        };
        this.method_1914 = (): number => {
            return var6;
        };
        this.method_1915 = (): number => {
            return var7;
        };
        this.method_1916 = (): number => {
            return var8;
        };
        this.method_1917 = (): number => {
            return var9;
        };
        this.method_1918 = (): number => {
            return var10;
        };
        this.method_1919 = (): number => {
            return var11;
        };
        this.method_1920 = (): number => {
            return var12;
        };
        this.method_1921 = (arg0: number): number => {
            return var13[arg0];
        };
        this.method_1922 = (arg0: number): number => {
            return var14[arg0];
        };
        this.method_2151 = (): number => {
            return var15;
        };
        this.method_1909 = (): boolean => {
            return var16;
        };

        const var18 = arg0.method_112();
        if (var18 === 0) {
            var15 = arg0.method_112() / GameShell.field_1328;
            var16 = false;
        } else {
            if ((var18 & field_5769) !== 0) {
                var1 = arg0.g4();
            }
            if ((var18 & field_5770) !== 0) {
                var2 = arg0.method_20();
            }
            if ((var18 & field_5771) !== 0) {
                var3 = arg0.method_20();
            }
            if ((var18 & field_5772) !== 0) {
                var4 = arg0.method_20();
            }
            if ((var18 & field_5773) !== 0) {
                var5 = vec3.method_21(arg0);
            }
            if ((var18 & field_5774) !== 0) {
                var6 = arg0.g4();
            }
            if ((var18 & field_5775) !== 0) {
                var7 = arg0.method_112();
            }
            if ((var18 & field_5776) !== 0) {
                var8 = arg0.method_112();
            }
            if ((var18 & field_5777) !== 0) {
                var9 = arg0.method_20();
            }
            if ((var18 & field_5778) !== 0) {
                var10 = arg0.method_20();
            }
            if ((var18 & field_5779) !== 0) {
                var11 = arg0.method_20();
            }
            if ((var18 & field_5780) !== 0) {
                var12 = arg0.method_112();
                arg0.method_163();
                arg0.method_163();
                arg0.method_163();
                arg0.method_112();
            }
            if ((var18 & field_5781) !== 0) {
                var13[0] = arg0.method_112();
                var14[0] = arg0.method_20();
            }
            if ((var18 & field_5782) !== 0) {
                var13[1] = arg0.method_112();
                var14[1] = arg0.method_20();
            }
            if ((var18 & field_5783) !== 0) {
                var13[2] = arg0.method_112();
                var14[2] = arg0.method_20();
            }
            var15 = arg0.method_112() / GameShell.field_1328;
        }
    }
}
