// 854 obf: bootstrap.bfp.b
const field_5348 = [1, 0, -1, 0];
const field_5349 = [0, -1, 0, 1];
// 854 obf: bootstrap.bfp.c
const field_5350 = [1, -1, -1, 1];
const field_5351 = [-1, -1, 1, 1];
// 854 obf: bootstrap.bfp.d
// 854 obf: bootstrap.bfp
export class LocShape {
    private constructor() {}

    // 854 obf: bootstrap.bfp._wug
    static readonly field_1587: number = 0;

    // 854 obf: bootstrap.bfp._wuh
    static readonly field_1588: number = 1;

    // 854 obf: bootstrap.bfp._wuj
    static readonly field_1589: number = 2;

    // 854 obf: bootstrap.bfp._wul
    static readonly field_1590: number = 3;

    // 854 obf: bootstrap.bfp._wum
    static readonly field_1591: number = 9;

    // 854 obf: bootstrap.bfp._wun
    static readonly field_1592: number = 4;

    // 854 obf: bootstrap.bfp._wuo
    static readonly field_1593: number = 5;

    // 854 obf: bootstrap.bfp._wup
    static readonly field_1594: number = 6;

    // 854 obf: bootstrap.bfp._wuq
    static readonly field_1595: number = 7;

    // 854 obf: bootstrap.bfp._wur
    static readonly field_1596: number = 8;

    // 854 obf: bootstrap.bfp._wut
    static readonly field_1597: number = 12;

    // 854 obf: bootstrap.bfp._wuv
    static readonly field_1598: number = 13;

    // 854 obf: bootstrap.bfp._wuw
    static readonly field_1599: number = 14;

    // 854 obf: bootstrap.bfp._wux
    static readonly field_1600: number = 15;

    // 854 obf: bootstrap.bfp._wuy
    static readonly field_1601: number = 16;

    // 854 obf: bootstrap.bfp._wva
    static readonly field_1602: number = 17;

    // 854 obf: bootstrap.bfp._wvc
    static readonly field_1603: number = 18;

    // 854 obf: bootstrap.bfp._wve
    static readonly field_1604: number = 19;

    // 854 obf: bootstrap.bfp._wvg
    static readonly field_1605: number = 20;

    // 854 obf: bootstrap.bfp._wvi
    static readonly field_1606: number = 21;

    // 854 obf: bootstrap.bfp._hxn
    static readonly field_1607: number = 10;

    // 854 obf: bootstrap.bfp._wvj
    static readonly field_1608: number = 11;

    // 854 obf: bootstrap.bfp._wvl
    static readonly field_1609: number = 22;

    // 854 obf: bootstrap.bfp._wvm
    static isWall(arg0: number): boolean {
        return (arg0 >= LocShape.field_1587 && arg0 <= LocShape.field_1590) || arg0 === LocShape.field_1591;
    }

    // 854 obf: bootstrap.bfp._wvn
    static isWallDecor(arg0: number): boolean {
        return arg0 >= LocShape.field_1592 && arg0 <= LocShape.field_1596;
    }

    // 854 obf: bootstrap.bfp._wvo
    static isRoof(arg0: number): boolean {
        return arg0 >= LocShape.field_1597 && arg0 <= LocShape.field_1606;
    }

    // 854 obf: bootstrap.bfp._wvq
    static isRoofEdge(arg0: number): boolean {
        return arg0 >= LocShape.field_1603 && arg0 <= LocShape.field_1606;
    }

    // 854 obf: bootstrap.bfp._wvs
    static isWallDecorOffset(arg0: number): boolean {
        return arg0 === LocShape.field_1593 || arg0 === LocShape.field_1594;
    }

    // 854 obf: bootstrap.bfp._wvt
    static method_1563(arg0: number): boolean {
        return arg0 === LocShape.field_1596 || arg0 === LocShape.field_1595 || arg0 === LocShape.field_1594;
    }

    // 854 obf: bootstrap.bfp._wvv
    static method_1564(arg0: number): boolean {
        return arg0 === LocShape.field_1607 || arg0 === LocShape.field_1608;
    }

    // 854 obf: bootstrap.bfp._nzi
    static getLayer(arg0: number): number {
        if (arg0 <= LocShape.field_1590) {
            return 0;
        }
        if (arg0 <= LocShape.field_1596) {
            return 1;
        }
        if (arg0 <= LocShape.field_1606) {
            return 2;
        }
        return 3;
    }

    // 854 obf: bootstrap.bfp._wvw
    static method_1565(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: boolean,
        arg4?: {
            // 854 obf: bootstrap._wvy
            field_1584: number;
            // 854 obf: bootstrap._wwa
            field_1585: number;
            // 854 obf: bootstrap._wwc
            field_1586: number;
        }
    ):
        | {
              // 854 obf: bootstrap._wvy
              field_1584: number;
              // 854 obf: bootstrap._wwa
              field_1585: number;
              // 854 obf: bootstrap._wwc
              field_1586: number;
          }
        | undefined {
        if (arg4 === undefined) {
            arg4 = {} as
                | {
                      // 854 obf: bootstrap._wvy
                      field_1584: number;
                      // 854 obf: bootstrap._wwa
                      field_1585: number;
                      // 854 obf: bootstrap._wwc
                      field_1586: number;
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
            if (arg0 === LocShape.field_1593) {
                if (arg2 !== -1) {
                    var5 = arg2 + 1;
                } else {
                    var5 = 65;
                }
                var1 = var5 * field_5348[arg1];
                var2 = var5 * field_5349[arg1];
            } else if (arg0 === LocShape.field_1594 || arg3) {
                if (arg2 !== -1) {
                    var5 = arg2 / 2 + 1;
                } else {
                    var5 = 33;
                }
                var1 = var5 * field_5350[arg1];
                var2 = var5 * field_5351[arg1];
            }

            if (LocShape.method_1563(arg0)) {
                if (arg0 === LocShape.field_1595) {
                    var6 += Math.PI;
                }
                const var7 = 180;
                const var8 = -180;
                var3 = var7 * Math.cos(-var6) - var8 * Math.sin(-var6);
                var4 = var7 * Math.sin(-var6) + var8 * Math.cos(-var6);
                var6 += Math.PI / 4;
            }
        }
        if (arg0 === LocShape.field_1608) {
            var6 += Math.PI / 4;
        }
        arg4!.field_1584 = var6;
        arg4!.field_1585 = var1 + var3;
        arg4!.field_1586 = var2 + var4;
        return arg4;
    }
}
