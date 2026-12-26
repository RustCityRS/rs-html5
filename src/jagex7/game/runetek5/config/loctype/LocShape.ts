// 789 obf: bootstrap.jk.b
const field_5313 = [1, 0, -1, 0];
const field_5314 = [0, -1, 0, 1];
// 789 obf: bootstrap.jk.c
const field_5315 = [1, -1, -1, 1];
const field_5316 = [-1, -1, 1, 1];
// 789 obf: bootstrap.jk.d
// 789 obf: bootstrap.jk
export class LocShape {
    private constructor() {}

    // 789 obf: bootstrap.jk._vqk
    static readonly field_1941: number = 0;

    // 789 obf: bootstrap.jk._vql
    static readonly field_1942: number = 1;

    // 789 obf: bootstrap.jk._vqm
    static readonly field_1943: number = 2;

    // 789 obf: bootstrap.jk._vqo
    static readonly field_1944: number = 3;

    // 789 obf: bootstrap.jk._vqq
    static readonly field_1945: number = 9;

    // 789 obf: bootstrap.jk._vqr
    static readonly field_1946: number = 4;

    // 789 obf: bootstrap.jk._vqt
    static readonly field_1947: number = 5;

    // 789 obf: bootstrap.jk._vqv
    static readonly field_1948: number = 6;

    // 789 obf: bootstrap.jk._vqw
    static readonly field_1949: number = 7;

    // 789 obf: bootstrap.jk._vqy
    static readonly field_1950: number = 8;

    // 789 obf: bootstrap.jk._vqz
    static readonly field_1951: number = 12;

    // 789 obf: bootstrap.jk._vrb
    static readonly field_1952: number = 13;

    // 789 obf: bootstrap.jk._vrd
    static readonly field_1953: number = 14;

    // 789 obf: bootstrap.jk._vre
    static readonly field_1954: number = 15;

    // 789 obf: bootstrap.jk._vrf
    static readonly field_1955: number = 16;

    // 789 obf: bootstrap.jk._vrg
    static readonly field_1956: number = 17;

    // 789 obf: bootstrap.jk._vrh
    static readonly field_1957: number = 18;

    // 789 obf: bootstrap.jk._vrj
    static readonly field_1958: number = 19;

    // 789 obf: bootstrap.jk._vrl
    static readonly field_1959: number = 20;

    // 789 obf: bootstrap.jk._vrm
    static readonly field_1960: number = 21;

    // 789 obf: bootstrap.jk._hpk
    static readonly field_1961: number = 10;

    // 789 obf: bootstrap.jk._vrn
    static readonly field_1962: number = 11;

    // 789 obf: bootstrap.jk._vro
    static readonly field_1963: number = 22;

    // 789 obf: bootstrap.jk._vrq
    static isWall(arg0: number): boolean {
        return (arg0 >= LocShape.field_1941 && arg0 <= LocShape.field_1944) || arg0 === LocShape.field_1945;
    }

    // 789 obf: bootstrap.jk._vrr
    static isWallDecor(arg0: number): boolean {
        return arg0 >= LocShape.field_1946 && arg0 <= LocShape.field_1950;
    }

    // 789 obf: bootstrap.jk._vrs
    static isRoof(arg0: number): boolean {
        return arg0 >= LocShape.field_1951 && arg0 <= LocShape.field_1960;
    }

    // 789 obf: bootstrap.jk._vrt
    static isRoofEdge(arg0: number): boolean {
        return arg0 >= LocShape.field_1957 && arg0 <= LocShape.field_1960;
    }

    // 789 obf: bootstrap.jk._vru
    static isWallDecorOffset(arg0: number): boolean {
        return arg0 === LocShape.field_1947 || arg0 === LocShape.field_1948;
    }

    // 789 obf: bootstrap.jk._vrv
    static method_1892(arg0: number): boolean {
        return arg0 === LocShape.field_1950 || arg0 === LocShape.field_1949 || arg0 === LocShape.field_1948;
    }

    // 789 obf: bootstrap.jk._vrx
    static method_1893(arg0: number): boolean {
        return arg0 === LocShape.field_1961 || arg0 === LocShape.field_1962;
    }

    // 789 obf: bootstrap.jk._nmx
    static getLayer(arg0: number): number {
        if (arg0 <= LocShape.field_1944) {
            return 0;
        }
        if (arg0 <= LocShape.field_1950) {
            return 1;
        }
        if (arg0 <= LocShape.field_1960) {
            return 2;
        }
        return 3;
    }

    // 789 obf: bootstrap.jk._vry
    static method_1894(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: boolean,
        arg4?: {
            // 789 obf: bootstrap._vrz
            field_1938: number;
            // 789 obf: bootstrap._vsb
            field_1939: number;
            // 789 obf: bootstrap._vsf
            field_1940: number;
        }
    ):
        | {
              // 789 obf: bootstrap._vrz
              field_1938: number;
              // 789 obf: bootstrap._vsb
              field_1939: number;
              // 789 obf: bootstrap._vsf
              field_1940: number;
          }
        | undefined {
        if (arg4 === undefined) {
            arg4 = {} as
                | {
                      // 789 obf: bootstrap._vrz
                      field_1938: number;
                      // 789 obf: bootstrap._vsb
                      field_1939: number;
                      // 789 obf: bootstrap._vsf
                      field_1940: number;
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
            if (arg0 === LocShape.field_1947) {
                if (arg2 !== -1) {
                    var5 = arg2 + 1;
                } else {
                    var5 = 65;
                }
                var1 = var5 * field_5313[arg1];
                var2 = var5 * field_5314[arg1];
            } else if (arg0 === LocShape.field_1948 || arg3) {
                if (arg2 !== -1) {
                    var5 = arg2 / 2 + 1;
                } else {
                    var5 = 33;
                }
                var1 = var5 * field_5315[arg1];
                var2 = var5 * field_5316[arg1];
            }

            if (LocShape.method_1892(arg0)) {
                if (arg0 === LocShape.field_1949) {
                    var6 += Math.PI;
                }
                const var7 = 180;
                const var8 = -180;
                var3 = var7 * Math.cos(-var6) - var8 * Math.sin(-var6);
                var4 = var7 * Math.sin(-var6) + var8 * Math.cos(-var6);
                var6 += Math.PI / 4;
            }
        }
        if (arg0 === LocShape.field_1962) {
            var6 += Math.PI / 4;
        }
        arg4!.field_1938 = var6;
        arg4!.field_1939 = var1 + var3;
        arg4!.field_1940 = var2 + var4;
        return arg4;
    }
}
