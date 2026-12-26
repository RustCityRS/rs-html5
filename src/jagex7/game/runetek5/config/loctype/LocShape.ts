// 855 obf: bootstrap.bch.b
const field_5612 = [1, 0, -1, 0];
const field_5613 = [0, -1, 0, 1];
// 855 obf: bootstrap.bch.c
const field_5614 = [1, -1, -1, 1];
const field_5615 = [-1, -1, 1, 1];
// 855 obf: bootstrap.bch.d
// 855 obf: bootstrap.bch
export class LocShape {
    private constructor() {}

    // 855 obf: bootstrap.bch._wuc
    static readonly field_2039: number = 0;

    // 855 obf: bootstrap.bch._wue
    static readonly field_2040: number = 1;

    // 855 obf: bootstrap.bch._wuf
    static readonly field_2041: number = 2;

    // 855 obf: bootstrap.bch._wug
    static readonly field_2042: number = 3;

    // 855 obf: bootstrap.bch._wuh
    static readonly field_2043: number = 9;

    // 855 obf: bootstrap.bch._wuj
    static readonly field_2044: number = 4;

    // 855 obf: bootstrap.bch._wul
    static readonly field_2045: number = 5;

    // 855 obf: bootstrap.bch._wum
    static readonly field_2046: number = 6;

    // 855 obf: bootstrap.bch._wuo
    static readonly field_2047: number = 7;

    // 855 obf: bootstrap.bch._wup
    static readonly field_2048: number = 8;

    // 855 obf: bootstrap.bch._wur
    static readonly field_2049: number = 12;

    // 855 obf: bootstrap.bch._wut
    static readonly field_2050: number = 13;

    // 855 obf: bootstrap.bch._wuv
    static readonly field_2051: number = 14;

    // 855 obf: bootstrap.bch._wuw
    static readonly field_2052: number = 15;

    // 855 obf: bootstrap.bch._wuy
    static readonly field_2053: number = 16;

    // 855 obf: bootstrap.bch._wva
    static readonly field_2054: number = 17;

    // 855 obf: bootstrap.bch._wvb
    static readonly field_2055: number = 18;

    // 855 obf: bootstrap.bch._wvc
    static readonly field_2056: number = 19;

    // 855 obf: bootstrap.bch._wve
    static readonly field_2057: number = 20;

    // 855 obf: bootstrap.bch._wvf
    static readonly field_2058: number = 21;

    // 855 obf: bootstrap.bch._hxt
    static readonly field_2059: number = 10;

    // 855 obf: bootstrap.bch._wvg
    static readonly field_2060: number = 11;

    // 855 obf: bootstrap.bch._wvi
    static readonly field_2061: number = 22;

    // 855 obf: bootstrap.bch._wvk
    static isWall(arg0: number): boolean {
        return (arg0 >= LocShape.field_2039 && arg0 <= LocShape.field_2042) || arg0 === LocShape.field_2043;
    }

    // 855 obf: bootstrap.bch._wvl
    static isWallDecor(arg0: number): boolean {
        return arg0 >= LocShape.field_2044 && arg0 <= LocShape.field_2048;
    }

    // 855 obf: bootstrap.bch._wvm
    static isRoof(arg0: number): boolean {
        return arg0 >= LocShape.field_2049 && arg0 <= LocShape.field_2058;
    }

    // 855 obf: bootstrap.bch._wvo
    static isRoofEdge(arg0: number): boolean {
        return arg0 >= LocShape.field_2055 && arg0 <= LocShape.field_2058;
    }

    // 855 obf: bootstrap.bch._wvp
    static isWallDecorOffset(arg0: number): boolean {
        return arg0 === LocShape.field_2045 || arg0 === LocShape.field_2046;
    }

    // 855 obf: bootstrap.bch._wvr
    static method_1777(arg0: number): boolean {
        return arg0 === LocShape.field_2048 || arg0 === LocShape.field_2047 || arg0 === LocShape.field_2046;
    }

    // 855 obf: bootstrap.bch._wvt
    static method_1778(arg0: number): boolean {
        return arg0 === LocShape.field_2059 || arg0 === LocShape.field_2060;
    }

    // 855 obf: bootstrap.bch._nzr
    static getLayer(arg0: number): number {
        if (arg0 <= LocShape.field_2042) {
            return 0;
        }
        if (arg0 <= LocShape.field_2048) {
            return 1;
        }
        if (arg0 <= LocShape.field_2058) {
            return 2;
        }
        return 3;
    }

    // 855 obf: bootstrap.bch._wvu
    static method_1779(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: boolean,
        arg4?: {
            // 855 obf: bootstrap._wvw
            field_2036: number;
            // 855 obf: bootstrap._wvy
            field_2037: number;
            // 855 obf: bootstrap._wwc
            field_2038: number;
        }
    ):
        | {
              // 855 obf: bootstrap._wvw
              field_2036: number;
              // 855 obf: bootstrap._wvy
              field_2037: number;
              // 855 obf: bootstrap._wwc
              field_2038: number;
          }
        | undefined {
        if (arg4 === undefined) {
            arg4 = {} as
                | {
                      // 855 obf: bootstrap._wvw
                      field_2036: number;
                      // 855 obf: bootstrap._wvy
                      field_2037: number;
                      // 855 obf: bootstrap._wwc
                      field_2038: number;
                  }
                | undefined;
        }
        let var1 = 0;
        let var2 = 0;
        let var3 = 0;
        let var4 = 0;
        let var5 = 0;
        let var6 = (arg1 * Math.PI) / 2;
        if (LocShape.isWallDecor(arg0)) {
            if (arg0 === LocShape.field_2045) {
                if (arg2 !== -1) {
                    var5 = arg2 + 1;
                } else {
                    var5 = 65;
                }
                var1 = var5 * field_5612[arg1];
                var2 = var5 * field_5613[arg1];
            } else if (arg0 === LocShape.field_2046 || arg3) {
                if (arg2 !== -1) {
                    var5 = arg2 / 2 + 1;
                } else {
                    var5 = 33;
                }
                var1 = var5 * field_5614[arg1];
                var2 = var5 * field_5615[arg1];
            }

            if (LocShape.method_1777(arg0)) {
                if (arg0 === LocShape.field_2047) {
                    var6 += Math.PI;
                }
                const var7 = 180;
                const var8 = -180;
                var3 = var7 * Math.cos(-var6) - var8 * Math.sin(-var6);
                var4 = var7 * Math.sin(-var6) + var8 * Math.cos(-var6);
                var6 += Math.PI / 4;
            }
        }
        if (arg0 === LocShape.field_2060) {
            var6 += Math.PI / 4;
        }
        arg4!.field_2036 = var6;
        arg4!.field_2037 = var1 + var3;
        arg4!.field_2038 = var2 + var4;
        return arg4;
    }
}
