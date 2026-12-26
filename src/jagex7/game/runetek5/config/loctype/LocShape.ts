// 822 obf: bootstrap.qf.b
const field_5464 = [1, 0, -1, 0];
const field_5465 = [0, -1, 0, 1];
// 822 obf: bootstrap.qf.c
const field_5466 = [1, -1, -1, 1];
const field_5467 = [-1, -1, 1, 1];
// 822 obf: bootstrap.qf.d
// 822 obf: bootstrap.qf
export class LocShape {
    private constructor() {}

    // 822 obf: bootstrap.qf._wgu
    static readonly field_1878: number = 0;

    // 822 obf: bootstrap.qf._wgv
    static readonly field_1879: number = 1;

    // 822 obf: bootstrap.qf._wgx
    static readonly field_1880: number = 2;

    // 822 obf: bootstrap.qf._wgy
    static readonly field_1881: number = 3;

    // 822 obf: bootstrap.qf._wgz
    static readonly field_1882: number = 9;

    // 822 obf: bootstrap.qf._whb
    static readonly field_1883: number = 4;

    // 822 obf: bootstrap.qf._whd
    static readonly field_1884: number = 5;

    // 822 obf: bootstrap.qf._whf
    static readonly field_1885: number = 6;

    // 822 obf: bootstrap.qf._whg
    static readonly field_1886: number = 7;

    // 822 obf: bootstrap.qf._whi
    static readonly field_1887: number = 8;

    // 822 obf: bootstrap.qf._whk
    static readonly field_1888: number = 12;

    // 822 obf: bootstrap.qf._whl
    static readonly field_1889: number = 13;

    // 822 obf: bootstrap.qf._whn
    static readonly field_1890: number = 14;

    // 822 obf: bootstrap.qf._whp
    static readonly field_1891: number = 15;

    // 822 obf: bootstrap.qf._whq
    static readonly field_1892: number = 16;

    // 822 obf: bootstrap.qf._whr
    static readonly field_1893: number = 17;

    // 822 obf: bootstrap.qf._wht
    static readonly field_1894: number = 18;

    // 822 obf: bootstrap.qf._whu
    static readonly field_1895: number = 19;

    // 822 obf: bootstrap.qf._whw
    static readonly field_1896: number = 20;

    // 822 obf: bootstrap.qf._why
    static readonly field_1897: number = 21;

    // 822 obf: bootstrap.qf._htm
    static readonly field_1898: number = 10;

    // 822 obf: bootstrap.qf._wia
    static readonly field_1899: number = 11;

    // 822 obf: bootstrap.qf._wib
    static readonly field_1900: number = 22;

    // 822 obf: bootstrap.qf._wic
    static isWall(arg0: number): boolean {
        return (arg0 >= LocShape.field_1878 && arg0 <= LocShape.field_1881) || arg0 === LocShape.field_1882;
    }

    // 822 obf: bootstrap.qf._wie
    static isWallDecor(arg0: number): boolean {
        return arg0 >= LocShape.field_1883 && arg0 <= LocShape.field_1887;
    }

    // 822 obf: bootstrap.qf._wif
    static isRoof(arg0: number): boolean {
        return arg0 >= LocShape.field_1888 && arg0 <= LocShape.field_1897;
    }

    // 822 obf: bootstrap.qf._wig
    static isRoofEdge(arg0: number): boolean {
        return arg0 >= LocShape.field_1894 && arg0 <= LocShape.field_1897;
    }

    // 822 obf: bootstrap.qf._wih
    static isWallDecorOffset(arg0: number): boolean {
        return arg0 === LocShape.field_1884 || arg0 === LocShape.field_1885;
    }

    // 822 obf: bootstrap.qf._wii
    static method_1974(arg0: number): boolean {
        return arg0 === LocShape.field_1887 || arg0 === LocShape.field_1886 || arg0 === LocShape.field_1885;
    }

    // 822 obf: bootstrap.qf._wik
    static method_1975(arg0: number): boolean {
        return arg0 === LocShape.field_1898 || arg0 === LocShape.field_1899;
    }

    // 822 obf: bootstrap.qf._nut
    static getLayer(arg0: number): number {
        if (arg0 <= LocShape.field_1881) {
            return 0;
        }
        if (arg0 <= LocShape.field_1887) {
            return 1;
        }
        if (arg0 <= LocShape.field_1897) {
            return 2;
        }
        return 3;
    }

    // 822 obf: bootstrap.qf._wim
    static method_1976(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: boolean,
        arg4?: {
            // 822 obf: bootstrap._win
            field_1875: number;
            // 822 obf: bootstrap._wio
            field_1876: number;
            // 822 obf: bootstrap._wir
            field_1877: number;
        }
    ):
        | {
              // 822 obf: bootstrap._win
              field_1875: number;
              // 822 obf: bootstrap._wio
              field_1876: number;
              // 822 obf: bootstrap._wir
              field_1877: number;
          }
        | undefined {
        if (arg4 === undefined) {
            arg4 = {} as
                | {
                      // 822 obf: bootstrap._win
                      field_1875: number;
                      // 822 obf: bootstrap._wio
                      field_1876: number;
                      // 822 obf: bootstrap._wir
                      field_1877: number;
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
            if (arg0 === LocShape.field_1884) {
                if (arg2 !== -1) {
                    var5 = arg2 + 1;
                } else {
                    var5 = 65;
                }
                var1 = var5 * field_5464[arg1];
                var2 = var5 * field_5465[arg1];
            } else if (arg0 === LocShape.field_1885 || arg3) {
                if (arg2 !== -1) {
                    var5 = arg2 / 2 + 1;
                } else {
                    var5 = 33;
                }
                var1 = var5 * field_5466[arg1];
                var2 = var5 * field_5467[arg1];
            }

            if (LocShape.method_1974(arg0)) {
                if (arg0 === LocShape.field_1886) {
                    var6 += Math.PI;
                }
                const var7 = 180;
                const var8 = -180;
                var3 = var7 * Math.cos(-var6) - var8 * Math.sin(-var6);
                var4 = var7 * Math.sin(-var6) + var8 * Math.cos(-var6);
                var6 += Math.PI / 4;
            }
        }
        if (arg0 === LocShape.field_1899) {
            var6 += Math.PI / 4;
        }
        arg4!.field_1875 = var6;
        arg4!.field_1876 = var1 + var3;
        arg4!.field_1877 = var2 + var4;
        return arg4;
    }
}
