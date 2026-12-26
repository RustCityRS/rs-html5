// 854 obf: f.efl.b
const field_8443 = [1, 0, -1, 0];
const field_8444 = [0, -1, 0, 1];
// 854 obf: f.efl.c
const field_8445 = [1, -1, -1, 1];
const field_8446 = [-1, -1, 1, 1];
// 854 obf: f.efl.d
// 854 obf: f.efl
export class LocShape {
    private constructor() {}

    // 854 obf: f.efl._qvz
    static readonly WALL_STRAIGHT: number = 0;

    // 854 obf: f.efl._qwa
    static readonly WALL_DIAGONALCORNER: number = 1;

    // 854 obf: f.efl._qwc
    static readonly WALL_L: number = 2;

    // 854 obf: f.efl._qwe
    static readonly WALL_SQUARECORNER: number = 3;

    // 854 obf: f.efl._qwg
    static readonly WALL_DIAGONAL: number = 9;

    // 854 obf: f.efl._qwi
    static readonly WALLDECOR_STRAIGHT_NOOFFSET: number = 4;

    // 854 obf: f.efl._qwj
    static readonly WALLDECOR_STRAIGHT_OFFSET: number = 5;

    // 854 obf: f.efl._qwl
    static readonly WALLDECOR_DIAGONAL_OFFSET: number = 6;

    // 854 obf: f.efl._qwm
    static readonly WALLDECOR_DIAGONAL_NOOFFSET: number = 7;

    // 854 obf: f.efl._qwo
    static readonly WALLDECOR_DIAGONAL_BOTH: number = 8;

    // 854 obf: f.efl._qwq
    static readonly ROOF_STRAIGHT: number = 12;

    // 854 obf: f.efl._qwr
    static readonly ROOF_DIAGONAL_WITH_ROOFEDGE: number = 13;

    // 854 obf: f.efl._qws
    static readonly ROOF_DIAGONAL: number = 14;

    // 854 obf: f.efl._qwt
    static readonly ROOF_L_CONCAVE: number = 15;

    // 854 obf: f.efl._qwu
    static readonly ROOF_L_CONVEX: number = 16;

    // 854 obf: f.efl._qww
    static readonly ROOF_FLAT: number = 17;

    // 854 obf: f.efl._qwx
    static readonly ROOFEDGE_STRAIGHT: number = 18;

    // 854 obf: f.efl._qwz
    static readonly ROOFEDGE_DIAGONALCORNER: number = 19;

    // 854 obf: f.efl._qxb
    static readonly ROOFEDGE_L: number = 20;

    // 854 obf: f.efl._qxc
    static readonly ROOFEDGE_SQUARECORNER: number = 21;

    // 854 obf: f.efl._qxe
    static readonly CENTREPIECE_STRAIGHT: number = 10;

    // 854 obf: f.efl._qxg
    static readonly CENTREPIECE_DIAGONAL: number = 11;

    // 854 obf: f.efl._qxi
    static readonly GROUNDDECOR: number = 22;

    // 854 obf: f.efl._qxk
    static isWall(arg0: number): boolean {
        return (arg0 >= LocShape.WALL_STRAIGHT && arg0 <= LocShape.WALL_SQUARECORNER) || arg0 === LocShape.WALL_DIAGONAL;
    }

    // 854 obf: f.efl._qxm
    static isWallDecor(arg0: number): boolean {
        return arg0 >= LocShape.WALLDECOR_STRAIGHT_NOOFFSET && arg0 <= LocShape.WALLDECOR_DIAGONAL_BOTH;
    }

    // 854 obf: f.efl._qxn
    static isRoof(arg0: number): boolean {
        return arg0 >= LocShape.ROOF_STRAIGHT && arg0 <= LocShape.ROOFEDGE_SQUARECORNER;
    }

    // 854 obf: f.efl._qxp
    static isRoofEdge(arg0: number): boolean {
        return arg0 >= LocShape.ROOFEDGE_STRAIGHT && arg0 <= LocShape.ROOFEDGE_SQUARECORNER;
    }

    // 854 obf: f.efl._qxq
    static isWallDecorOffset(arg0: number): boolean {
        return arg0 === LocShape.WALLDECOR_STRAIGHT_OFFSET || arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET;
    }

    // 854 obf: f.efl._qxr
    static method_6077(arg0: number): boolean {
        return (
            arg0 === LocShape.WALLDECOR_DIAGONAL_BOTH ||
            arg0 === LocShape.WALLDECOR_DIAGONAL_NOOFFSET ||
            arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET
        );
    }

    // 854 obf: f.efl._qxs
    static isCentrepiece(arg0: number): boolean {
        return arg0 === LocShape.CENTREPIECE_STRAIGHT || arg0 === LocShape.CENTREPIECE_DIAGONAL;
    }

    // 854 obf: f.efl._qxt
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

    // 854 obf: f.efl._qxv
    static method_6078(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: boolean,
        arg4?: {
            // 854 obf: f._qxx
            field_7802: number;
            // 854 obf: f._qxz
            field_7803: number;
            // 854 obf: f._qyb
            field_7804: number;
        }
    ):
        | {
              // 854 obf: f._qxx
              field_7802: number;
              // 854 obf: f._qxz
              field_7803: number;
              // 854 obf: f._qyb
              field_7804: number;
          }
        | undefined {
        if (arg4 === undefined) {
            arg4 = {} as
                | {
                      // 854 obf: f._qxx
                      field_7802: number;
                      // 854 obf: f._qxz
                      field_7803: number;
                      // 854 obf: f._qyb
                      field_7804: number;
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
                var1 = var5 * field_8443[arg1];
                var2 = var5 * field_8444[arg1];
            } else if (arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET || arg3) {
                if (arg2 !== -1) {
                    var5 = arg2 / 2 + 1;
                } else {
                    var5 = 33;
                }
                var1 = var5 * field_8445[arg1];
                var2 = var5 * field_8446[arg1];
            }

            if (LocShape.method_6077(arg0)) {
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
        arg4!.field_7802 = var6;
        arg4!.field_7803 = var1 + var3;
        arg4!.field_7804 = var2 + var4;
        return arg4;
    }
}
