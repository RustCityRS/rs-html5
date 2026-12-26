// 789 obf: e.efl.b
const field_8236 = [1, 0, -1, 0];
const field_8237 = [0, -1, 0, 1];
// 789 obf: e.efl.c
const field_8238 = [1, -1, -1, 1];
const field_8239 = [-1, -1, 1, 1];
// 789 obf: e.efl.d
// 789 obf: e.efl
export class LocShape {
    private constructor() {}

    // 789 obf: e.efl._qvz
    static readonly WALL_STRAIGHT: number = 0;

    // 789 obf: e.efl._qwa
    static readonly WALL_DIAGONALCORNER: number = 1;

    // 789 obf: e.efl._qwc
    static readonly WALL_L: number = 2;

    // 789 obf: e.efl._qwe
    static readonly WALL_SQUARECORNER: number = 3;

    // 789 obf: e.efl._qwg
    static readonly WALL_DIAGONAL: number = 9;

    // 789 obf: e.efl._qwi
    static readonly WALLDECOR_STRAIGHT_NOOFFSET: number = 4;

    // 789 obf: e.efl._qwj
    static readonly WALLDECOR_STRAIGHT_OFFSET: number = 5;

    // 789 obf: e.efl._qwl
    static readonly WALLDECOR_DIAGONAL_OFFSET: number = 6;

    // 789 obf: e.efl._qwm
    static readonly WALLDECOR_DIAGONAL_NOOFFSET: number = 7;

    // 789 obf: e.efl._qwo
    static readonly WALLDECOR_DIAGONAL_BOTH: number = 8;

    // 789 obf: e.efl._qwq
    static readonly ROOF_STRAIGHT: number = 12;

    // 789 obf: e.efl._qwr
    static readonly ROOF_DIAGONAL_WITH_ROOFEDGE: number = 13;

    // 789 obf: e.efl._qws
    static readonly ROOF_DIAGONAL: number = 14;

    // 789 obf: e.efl._qwt
    static readonly ROOF_L_CONCAVE: number = 15;

    // 789 obf: e.efl._qwu
    static readonly ROOF_L_CONVEX: number = 16;

    // 789 obf: e.efl._qww
    static readonly ROOF_FLAT: number = 17;

    // 789 obf: e.efl._qwx
    static readonly ROOFEDGE_STRAIGHT: number = 18;

    // 789 obf: e.efl._qwz
    static readonly ROOFEDGE_DIAGONALCORNER: number = 19;

    // 789 obf: e.efl._qxb
    static readonly ROOFEDGE_L: number = 20;

    // 789 obf: e.efl._qxc
    static readonly ROOFEDGE_SQUARECORNER: number = 21;

    // 789 obf: e.efl._qxe
    static readonly CENTREPIECE_STRAIGHT: number = 10;

    // 789 obf: e.efl._qxg
    static readonly CENTREPIECE_DIAGONAL: number = 11;

    // 789 obf: e.efl._qxi
    static readonly GROUNDDECOR: number = 22;

    // 789 obf: e.efl._qxk
    static isWall(arg0: number): boolean {
        return (arg0 >= LocShape.WALL_STRAIGHT && arg0 <= LocShape.WALL_SQUARECORNER) || arg0 === LocShape.WALL_DIAGONAL;
    }

    // 789 obf: e.efl._qxm
    static isWallDecor(arg0: number): boolean {
        return arg0 >= LocShape.WALLDECOR_STRAIGHT_NOOFFSET && arg0 <= LocShape.WALLDECOR_DIAGONAL_BOTH;
    }

    // 789 obf: e.efl._qxn
    static isRoof(arg0: number): boolean {
        return arg0 >= LocShape.ROOF_STRAIGHT && arg0 <= LocShape.ROOFEDGE_SQUARECORNER;
    }

    // 789 obf: e.efl._qxp
    static isRoofEdge(arg0: number): boolean {
        return arg0 >= LocShape.ROOFEDGE_STRAIGHT && arg0 <= LocShape.ROOFEDGE_SQUARECORNER;
    }

    // 789 obf: e.efl._qxq
    static isWallDecorOffset(arg0: number): boolean {
        return arg0 === LocShape.WALLDECOR_STRAIGHT_OFFSET || arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET;
    }

    // 789 obf: e.efl._qxr
    static method_5938(arg0: number): boolean {
        return (
            arg0 === LocShape.WALLDECOR_DIAGONAL_BOTH ||
            arg0 === LocShape.WALLDECOR_DIAGONAL_NOOFFSET ||
            arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET
        );
    }

    // 789 obf: e.efl._qxs
    static isCentrepiece(arg0: number): boolean {
        return arg0 === LocShape.CENTREPIECE_STRAIGHT || arg0 === LocShape.CENTREPIECE_DIAGONAL;
    }

    // 789 obf: e.efl._qxt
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

    // 789 obf: e.efl._qxv
    static method_5939(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: boolean,
        arg4?: {
            // 789 obf: e._qxx
            field_7595: number;
            // 789 obf: e._qxz
            field_7596: number;
            // 789 obf: e._qyb
            field_7597: number;
        }
    ):
        | {
              // 789 obf: e._qxx
              field_7595: number;
              // 789 obf: e._qxz
              field_7596: number;
              // 789 obf: e._qyb
              field_7597: number;
          }
        | undefined {
        if (arg4 === undefined) {
            arg4 = {} as
                | {
                      // 789 obf: e._qxx
                      field_7595: number;
                      // 789 obf: e._qxz
                      field_7596: number;
                      // 789 obf: e._qyb
                      field_7597: number;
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
                var1 = var5 * field_8236[arg1];
                var2 = var5 * field_8237[arg1];
            } else if (arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET || arg3) {
                if (arg2 !== -1) {
                    var5 = arg2 / 2 + 1;
                } else {
                    var5 = 33;
                }
                var1 = var5 * field_8238[arg1];
                var2 = var5 * field_8239[arg1];
            }

            if (LocShape.method_5938(arg0)) {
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
        arg4!.field_7595 = var6;
        arg4!.field_7596 = var1 + var3;
        arg4!.field_7597 = var2 + var4;
        return arg4;
    }
}
