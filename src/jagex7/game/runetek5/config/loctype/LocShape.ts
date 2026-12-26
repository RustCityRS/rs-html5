// 858 obf: bootstrap.bml.b
const field_3677 = [1, 0, -1, 0];
const field_3678 = [0, -1, 0, 1];
// 858 obf: bootstrap.bml.c
const field_3679 = [1, -1, -1, 1];
const field_3680 = [-1, -1, 1, 1];
// 858 obf: bootstrap.bml.d
// 858 obf: bootstrap.bml
export class LocShape {
    private constructor() {}

    // 858 obf: bootstrap.bml._wto
    static readonly WALL_STRAIGHT: number = 0;

    // 858 obf: bootstrap.bml._wtq
    static readonly WALL_DIAGONALCORNER: number = 1;

    // 858 obf: bootstrap.bml._wtr
    static readonly WALL_L: number = 2;

    // 858 obf: bootstrap.bml._wtt
    static readonly WALL_SQUARECORNER: number = 3;

    // 858 obf: bootstrap.bml._wtv
    static readonly WALL_DIAGONAL: number = 9;

    // 858 obf: bootstrap.bml._wtx
    static readonly WALLDECOR_STRAIGHT_NOOFFSET: number = 4;

    // 858 obf: bootstrap.bml._wtz
    static readonly WALLDECOR_STRAIGHT_OFFSET: number = 5;

    // 858 obf: bootstrap.bml._wua
    static readonly WALLDECOR_DIAGONAL_OFFSET: number = 6;

    // 858 obf: bootstrap.bml._wub
    static readonly WALLDECOR_DIAGONAL_NOOFFSET: number = 7;

    // 858 obf: bootstrap.bml._wuc
    static readonly WALLDECOR_DIAGONAL_BOTH: number = 8;

    // 858 obf: bootstrap.bml._wud
    static readonly ROOF_STRAIGHT: number = 12;

    // 858 obf: bootstrap.bml._wuf
    static readonly ROOF_DIAGONAL_WITH_ROOFEDGE: number = 13;

    // 858 obf: bootstrap.bml._wug
    static readonly ROOF_DIAGONAL: number = 14;

    // 858 obf: bootstrap.bml._wuh
    static readonly ROOF_L_CONCAVE: number = 15;

    // 858 obf: bootstrap.bml._wuj
    static readonly ROOF_L_CONVEX: number = 16;

    // 858 obf: bootstrap.bml._wul
    static readonly ROOF_FLAT: number = 17;

    // 858 obf: bootstrap.bml._wum
    static readonly ROOFEDGE_STRAIGHT: number = 18;

    // 858 obf: bootstrap.bml._wuo
    static readonly ROOFEDGE_DIAGONALCORNER: number = 19;

    // 858 obf: bootstrap.bml._wuq
    static readonly ROOFEDGE_L: number = 20;

    // 858 obf: bootstrap.bml._wur
    static readonly ROOFEDGE_SQUARECORNER: number = 21;

    // 858 obf: bootstrap.bml._hxm
    static readonly CENTREPIECE_STRAIGHT: number = 10;

    // 858 obf: bootstrap.bml._wus
    static readonly CENTREPIECE_DIAGONAL: number = 11;

    // 858 obf: bootstrap.bml._wuu
    static readonly GROUNDDECOR: number = 22;

    // 858 obf: bootstrap.bml._wuv
    static isWall(arg0: number): boolean {
        return (arg0 >= LocShape.WALL_STRAIGHT && arg0 <= LocShape.WALL_SQUARECORNER) || arg0 === LocShape.WALL_DIAGONAL;
    }

    // 858 obf: bootstrap.bml._wux
    static isWallDecor(arg0: number): boolean {
        return arg0 >= LocShape.WALLDECOR_STRAIGHT_NOOFFSET && arg0 <= LocShape.WALLDECOR_DIAGONAL_BOTH;
    }

    // 858 obf: bootstrap.bml._wuy
    static isRoof(arg0: number): boolean {
        return arg0 >= LocShape.ROOF_STRAIGHT && arg0 <= LocShape.ROOFEDGE_SQUARECORNER;
    }

    // 858 obf: bootstrap.bml._wuz
    static isRoofEdge(arg0: number): boolean {
        return arg0 >= LocShape.ROOFEDGE_STRAIGHT && arg0 <= LocShape.ROOFEDGE_SQUARECORNER;
    }

    // 858 obf: bootstrap.bml._wvb
    static isWallDecorOffset(arg0: number): boolean {
        return arg0 === LocShape.WALLDECOR_STRAIGHT_OFFSET || arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET;
    }

    // 858 obf: bootstrap.bml._wvc
    static method_1257(arg0: number): boolean {
        return (
            arg0 === LocShape.WALLDECOR_DIAGONAL_BOTH ||
            arg0 === LocShape.WALLDECOR_DIAGONAL_NOOFFSET ||
            arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET
        );
    }

    // 858 obf: bootstrap.bml._wve
    static isCentrepiece(arg0: number): boolean {
        return arg0 === LocShape.CENTREPIECE_STRAIGHT || arg0 === LocShape.CENTREPIECE_DIAGONAL;
    }

    // 858 obf: bootstrap.bml._nzj
    static getLayer(arg0: number): number {
        if (arg0 <= LocShape.WALL_SQUARECORNER) {
            return 0;
        }
        if (arg0 <= LocShape.WALLDECOR_DIAGONAL_BOTH) {
            return 1;
        }
        if (arg0 <= LocShape.ROOFEDGE_SQUARECORNER) {
            return 2;
        }
        return 3;
    }

    // 858 obf: bootstrap.bml._wvf
    static method_1258(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: boolean,
        arg4?: {
            // 858 obf: bootstrap._wvh
            field_1210: number;
            // 858 obf: bootstrap._wvi
            field_1211: number;
            // 858 obf: bootstrap._wvm
            field_1212: number;
        }
    ):
        | {
              // 858 obf: bootstrap._wvh
              field_1210: number;
              // 858 obf: bootstrap._wvi
              field_1211: number;
              // 858 obf: bootstrap._wvm
              field_1212: number;
          }
        | undefined {
        if (arg4 === undefined) {
            arg4 = {} as
                | {
                      // 858 obf: bootstrap._wvh
                      field_1210: number;
                      // 858 obf: bootstrap._wvi
                      field_1211: number;
                      // 858 obf: bootstrap._wvm
                      field_1212: number;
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
            if (arg0 === LocShape.WALLDECOR_STRAIGHT_OFFSET) {
                if (arg2 !== -1) {
                    var5 = arg2 + 1;
                } else {
                    var5 = 65;
                }
                var1 = var5 * field_3677[arg1];
                var2 = var5 * field_3678[arg1];
            } else if (arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET || arg3) {
                if (arg2 !== -1) {
                    var5 = arg2 / 2 + 1;
                } else {
                    var5 = 33;
                }
                var1 = var5 * field_3679[arg1];
                var2 = var5 * field_3680[arg1];
            }

            if (LocShape.method_1257(arg0)) {
                if (arg0 === LocShape.WALLDECOR_DIAGONAL_NOOFFSET) {
                    var6 += Math.PI;
                }
                const var7 = 180;
                const var8 = -180;
                var3 = var7 * Math.cos(-var6) - var8 * Math.sin(-var6);
                var4 = var7 * Math.sin(-var6) + var8 * Math.cos(-var6);
                var6 += Math.PI / 4;
            }
        }
        if (arg0 === LocShape.CENTREPIECE_DIAGONAL) {
            var6 += Math.PI / 4;
        }
        arg4!.field_1210 = var6;
        arg4!.field_1211 = var1 + var3;
        arg4!.field_1212 = var2 + var4;
        return arg4;
    }
}
