// 831 obf: d.efl.b
const field_8507 = [1, 0, -1, 0];
const field_8508 = [0, -1, 0, 1];
// 831 obf: d.efl.c
const field_8509 = [1, -1, -1, 1];
const field_8510 = [-1, -1, 1, 1];
// 831 obf: d.efl.d
// 831 obf: d.efl
export class LocShape {
    private constructor() {}

    // 831 obf: d.efl._qvz
    static readonly WALL_STRAIGHT: number = 0;

    // 831 obf: d.efl._qwa
    static readonly WALL_DIAGONALCORNER: number = 1;

    // 831 obf: d.efl._qwc
    static readonly WALL_L: number = 2;

    // 831 obf: d.efl._qwe
    static readonly WALL_SQUARECORNER: number = 3;

    // 831 obf: d.efl._qwg
    static readonly WALL_DIAGONAL: number = 9;

    // 831 obf: d.efl._qwi
    static readonly WALLDECOR_STRAIGHT_NOOFFSET: number = 4;

    // 831 obf: d.efl._qwj
    static readonly WALLDECOR_STRAIGHT_OFFSET: number = 5;

    // 831 obf: d.efl._qwl
    static readonly WALLDECOR_DIAGONAL_OFFSET: number = 6;

    // 831 obf: d.efl._qwm
    static readonly WALLDECOR_DIAGONAL_NOOFFSET: number = 7;

    // 831 obf: d.efl._qwo
    static readonly WALLDECOR_DIAGONAL_BOTH: number = 8;

    // 831 obf: d.efl._qwq
    static readonly ROOF_STRAIGHT: number = 12;

    // 831 obf: d.efl._qwr
    static readonly ROOF_DIAGONAL_WITH_ROOFEDGE: number = 13;

    // 831 obf: d.efl._qws
    static readonly ROOF_DIAGONAL: number = 14;

    // 831 obf: d.efl._qwt
    static readonly ROOF_L_CONCAVE: number = 15;

    // 831 obf: d.efl._qwu
    static readonly ROOF_L_CONVEX: number = 16;

    // 831 obf: d.efl._qww
    static readonly ROOF_FLAT: number = 17;

    // 831 obf: d.efl._qwx
    static readonly ROOFEDGE_STRAIGHT: number = 18;

    // 831 obf: d.efl._qwz
    static readonly ROOFEDGE_DIAGONALCORNER: number = 19;

    // 831 obf: d.efl._qxb
    static readonly ROOFEDGE_L: number = 20;

    // 831 obf: d.efl._qxc
    static readonly ROOFEDGE_SQUARECORNER: number = 21;

    // 831 obf: d.efl._qxe
    static readonly CENTREPIECE_STRAIGHT: number = 10;

    // 831 obf: d.efl._qxg
    static readonly CENTREPIECE_DIAGONAL: number = 11;

    // 831 obf: d.efl._qxi
    static readonly GROUNDDECOR: number = 22;

    // 831 obf: d.efl._qxk
    static isWall(arg0: number): boolean {
        return (arg0 >= LocShape.WALL_STRAIGHT && arg0 <= LocShape.WALL_SQUARECORNER) || arg0 === LocShape.WALL_DIAGONAL;
    }

    // 831 obf: d.efl._qxm
    static isWallDecor(arg0: number): boolean {
        return arg0 >= LocShape.WALLDECOR_STRAIGHT_NOOFFSET && arg0 <= LocShape.WALLDECOR_DIAGONAL_BOTH;
    }

    // 831 obf: d.efl._qxn
    static isRoof(arg0: number): boolean {
        return arg0 >= LocShape.ROOF_STRAIGHT && arg0 <= LocShape.ROOFEDGE_SQUARECORNER;
    }

    // 831 obf: d.efl._qxp
    static isRoofEdge(arg0: number): boolean {
        return arg0 >= LocShape.ROOFEDGE_STRAIGHT && arg0 <= LocShape.ROOFEDGE_SQUARECORNER;
    }

    // 831 obf: d.efl._qxq
    static isWallDecorOffset(arg0: number): boolean {
        return arg0 === LocShape.WALLDECOR_STRAIGHT_OFFSET || arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET;
    }

    // 831 obf: d.efl._qxr
    static method_6070(arg0: number): boolean {
        return (
            arg0 === LocShape.WALLDECOR_DIAGONAL_BOTH ||
            arg0 === LocShape.WALLDECOR_DIAGONAL_NOOFFSET ||
            arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET
        );
    }

    // 831 obf: d.efl._qxs
    static isCentrepiece(arg0: number): boolean {
        return arg0 === LocShape.CENTREPIECE_STRAIGHT || arg0 === LocShape.CENTREPIECE_DIAGONAL;
    }

    // 831 obf: d.efl._qxt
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

    // 831 obf: d.efl._qxv
    static method_6071(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: boolean,
        arg4?: {
            // 831 obf: d._qxx
            field_7866: number;
            // 831 obf: d._qxz
            field_7867: number;
            // 831 obf: d._qyb
            field_7868: number;
        }
    ):
        | {
              // 831 obf: d._qxx
              field_7866: number;
              // 831 obf: d._qxz
              field_7867: number;
              // 831 obf: d._qyb
              field_7868: number;
          }
        | undefined {
        if (arg4 === undefined) {
            arg4 = {} as
                | {
                      // 831 obf: d._qxx
                      field_7866: number;
                      // 831 obf: d._qxz
                      field_7867: number;
                      // 831 obf: d._qyb
                      field_7868: number;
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
                var1 = var5 * field_8507[arg1];
                var2 = var5 * field_8508[arg1];
            } else if (arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET || arg3) {
                if (arg2 !== -1) {
                    var5 = arg2 / 2 + 1;
                } else {
                    var5 = 33;
                }
                var1 = var5 * field_8509[arg1];
                var2 = var5 * field_8510[arg1];
            }

            if (LocShape.method_6070(arg0)) {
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
        arg4!.field_7866 = var6;
        arg4!.field_7867 = var1 + var3;
        arg4!.field_7868 = var2 + var4;
        return arg4;
    }
}
