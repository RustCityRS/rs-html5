// 855 obf: h.ftb.b
const field_9655 = [1, 0, -1, 0];
const field_9656 = [0, -1, 0, 1];
// 855 obf: h.ftb.c
const field_9657 = [1, -1, -1, 1];
const field_9658 = [-1, -1, 1, 1];
// 855 obf: h.ftb.d
// 855 obf: h.ftb
export class LocShape {
    private constructor() {}

    // 855 obf: h.ftb._qvz
    static readonly WALL_STRAIGHT: number = 0;

    // 855 obf: h.ftb._qwa
    static readonly WALL_DIAGONALCORNER: number = 1;

    // 855 obf: h.ftb._qwc
    static readonly WALL_L: number = 2;

    // 855 obf: h.ftb._qwe
    static readonly WALL_SQUARECORNER: number = 3;

    // 855 obf: h.ftb._qwg
    static readonly WALL_DIAGONAL: number = 9;

    // 855 obf: h.ftb._qwi
    static readonly WALLDECOR_STRAIGHT_NOOFFSET: number = 4;

    // 855 obf: h.ftb._qwj
    static readonly WALLDECOR_STRAIGHT_OFFSET: number = 5;

    // 855 obf: h.ftb._qwl
    static readonly WALLDECOR_DIAGONAL_OFFSET: number = 6;

    // 855 obf: h.ftb._qwm
    static readonly WALLDECOR_DIAGONAL_NOOFFSET: number = 7;

    // 855 obf: h.ftb._qwo
    static readonly WALLDECOR_DIAGONAL_BOTH: number = 8;

    // 855 obf: h.ftb._qwq
    static readonly ROOF_STRAIGHT: number = 12;

    // 855 obf: h.ftb._qwr
    static readonly ROOF_DIAGONAL_WITH_ROOFEDGE: number = 13;

    // 855 obf: h.ftb._qws
    static readonly ROOF_DIAGONAL: number = 14;

    // 855 obf: h.ftb._qwt
    static readonly ROOF_L_CONCAVE: number = 15;

    // 855 obf: h.ftb._qwu
    static readonly ROOF_L_CONVEX: number = 16;

    // 855 obf: h.ftb._qww
    static readonly ROOF_FLAT: number = 17;

    // 855 obf: h.ftb._qwx
    static readonly ROOFEDGE_STRAIGHT: number = 18;

    // 855 obf: h.ftb._qwz
    static readonly ROOFEDGE_DIAGONALCORNER: number = 19;

    // 855 obf: h.ftb._qxb
    static readonly ROOFEDGE_L: number = 20;

    // 855 obf: h.ftb._qxc
    static readonly ROOFEDGE_SQUARECORNER: number = 21;

    // 855 obf: h.ftb._qxe
    static readonly CENTREPIECE_STRAIGHT: number = 10;

    // 855 obf: h.ftb._qxg
    static readonly CENTREPIECE_DIAGONAL: number = 11;

    // 855 obf: h.ftb._qxi
    static readonly GROUNDDECOR: number = 22;

    // 855 obf: h.ftb._qxk
    static isWall(arg0: number): boolean {
        return (arg0 >= LocShape.WALL_STRAIGHT && arg0 <= LocShape.WALL_SQUARECORNER) || arg0 === LocShape.WALL_DIAGONAL;
    }

    // 855 obf: h.ftb._qxm
    static isWallDecor(arg0: number): boolean {
        return arg0 >= LocShape.WALLDECOR_STRAIGHT_NOOFFSET && arg0 <= LocShape.WALLDECOR_DIAGONAL_BOTH;
    }

    // 855 obf: h.ftb._qxn
    static isRoof(arg0: number): boolean {
        return arg0 >= LocShape.ROOF_STRAIGHT && arg0 <= LocShape.ROOFEDGE_SQUARECORNER;
    }

    // 855 obf: h.ftb._qxp
    static isRoofEdge(arg0: number): boolean {
        return arg0 >= LocShape.ROOFEDGE_STRAIGHT && arg0 <= LocShape.ROOFEDGE_SQUARECORNER;
    }

    // 855 obf: h.ftb._qxq
    static isWallDecorOffset(arg0: number): boolean {
        return arg0 === LocShape.WALLDECOR_STRAIGHT_OFFSET || arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET;
    }

    // 855 obf: h.ftb._qxr
    static method_6915(arg0: number): boolean {
        return (
            arg0 === LocShape.WALLDECOR_DIAGONAL_BOTH ||
            arg0 === LocShape.WALLDECOR_DIAGONAL_NOOFFSET ||
            arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET
        );
    }

    // 855 obf: h.ftb._qxs
    static isCentrepiece(arg0: number): boolean {
        return arg0 === LocShape.CENTREPIECE_STRAIGHT || arg0 === LocShape.CENTREPIECE_DIAGONAL;
    }

    // 855 obf: h.ftb._qxt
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

    // 855 obf: h.ftb._qxv
    static method_6916(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: boolean,
        arg4?: {
            // 855 obf: h._qxx
            field_9064: number;
            // 855 obf: h._qxz
            field_9065: number;
            // 855 obf: h._qyb
            field_9066: number;
        }
    ):
        | {
              // 855 obf: h._qxx
              field_9064: number;
              // 855 obf: h._qxz
              field_9065: number;
              // 855 obf: h._qyb
              field_9066: number;
          }
        | undefined {
        if (arg4 === undefined) {
            arg4 = {} as
                | {
                      // 855 obf: h._qxx
                      field_9064: number;
                      // 855 obf: h._qxz
                      field_9065: number;
                      // 855 obf: h._qyb
                      field_9066: number;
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
                var1 = var5 * field_9655[arg1];
                var2 = var5 * field_9656[arg1];
            } else if (arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET || arg3) {
                if (arg2 !== -1) {
                    var5 = arg2 / 2 + 1;
                } else {
                    var5 = 33;
                }
                var1 = var5 * field_9657[arg1];
                var2 = var5 * field_9658[arg1];
            }

            if (LocShape.method_6915(arg0)) {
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
        arg4!.field_9064 = var6;
        arg4!.field_9065 = var1 + var3;
        arg4!.field_9066 = var2 + var4;
        return arg4;
    }
}
