// 858 obf: g.ftb.b
const field_7939 = [1, 0, -1, 0];
const field_7940 = [0, -1, 0, 1];
// 858 obf: g.ftb.c
const field_7941 = [1, -1, -1, 1];
const field_7942 = [-1, -1, 1, 1];
// 858 obf: g.ftb.d
// 858 obf: g.ftb
export class LocShape {
    private constructor() {}

    // 858 obf: g.ftb._qvz
    static readonly WALL_STRAIGHT: number = 0;

    // 858 obf: g.ftb._qwa
    static readonly WALL_DIAGONALCORNER: number = 1;

    // 858 obf: g.ftb._qwc
    static readonly WALL_L: number = 2;

    // 858 obf: g.ftb._qwe
    static readonly WALL_SQUARECORNER: number = 3;

    // 858 obf: g.ftb._qwg
    static readonly WALL_DIAGONAL: number = 9;

    // 858 obf: g.ftb._qwi
    static readonly WALLDECOR_STRAIGHT_NOOFFSET: number = 4;

    // 858 obf: g.ftb._qwj
    static readonly WALLDECOR_STRAIGHT_OFFSET: number = 5;

    // 858 obf: g.ftb._qwl
    static readonly WALLDECOR_DIAGONAL_OFFSET: number = 6;

    // 858 obf: g.ftb._qwm
    static readonly WALLDECOR_DIAGONAL_NOOFFSET: number = 7;

    // 858 obf: g.ftb._qwo
    static readonly WALLDECOR_DIAGONAL_BOTH: number = 8;

    // 858 obf: g.ftb._qwq
    static readonly ROOF_STRAIGHT: number = 12;

    // 858 obf: g.ftb._qwr
    static readonly ROOF_DIAGONAL_WITH_ROOFEDGE: number = 13;

    // 858 obf: g.ftb._qws
    static readonly ROOF_DIAGONAL: number = 14;

    // 858 obf: g.ftb._qwt
    static readonly ROOF_L_CONCAVE: number = 15;

    // 858 obf: g.ftb._qwu
    static readonly ROOF_L_CONVEX: number = 16;

    // 858 obf: g.ftb._qww
    static readonly ROOF_FLAT: number = 17;

    // 858 obf: g.ftb._qwx
    static readonly ROOFEDGE_STRAIGHT: number = 18;

    // 858 obf: g.ftb._qwz
    static readonly ROOFEDGE_DIAGONALCORNER: number = 19;

    // 858 obf: g.ftb._qxb
    static readonly ROOFEDGE_L: number = 20;

    // 858 obf: g.ftb._qxc
    static readonly ROOFEDGE_SQUARECORNER: number = 21;

    // 858 obf: g.ftb._qxe
    static readonly CENTREPIECE_STRAIGHT: number = 10;

    // 858 obf: g.ftb._qxg
    static readonly CENTREPIECE_DIAGONAL: number = 11;

    // 858 obf: g.ftb._qxi
    static readonly GROUNDDECOR: number = 22;

    // 858 obf: g.ftb._qxk
    static isWall(arg0: number): boolean {
        return (arg0 >= LocShape.WALL_STRAIGHT && arg0 <= LocShape.WALL_SQUARECORNER) || arg0 === LocShape.WALL_DIAGONAL;
    }

    // 858 obf: g.ftb._qxm
    static isWallDecor(arg0: number): boolean {
        return arg0 >= LocShape.WALLDECOR_STRAIGHT_NOOFFSET && arg0 <= LocShape.WALLDECOR_DIAGONAL_BOTH;
    }

    // 858 obf: g.ftb._qxn
    static isRoof(arg0: number): boolean {
        return arg0 >= LocShape.ROOF_STRAIGHT && arg0 <= LocShape.ROOFEDGE_SQUARECORNER;
    }

    // 858 obf: g.ftb._qxp
    static isRoofEdge(arg0: number): boolean {
        return arg0 >= LocShape.ROOFEDGE_STRAIGHT && arg0 <= LocShape.ROOFEDGE_SQUARECORNER;
    }

    // 858 obf: g.ftb._qxq
    static isWallDecorOffset(arg0: number): boolean {
        return arg0 === LocShape.WALLDECOR_STRAIGHT_OFFSET || arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET;
    }

    // 858 obf: g.ftb._qxr
    static method_5727(arg0: number): boolean {
        return (
            arg0 === LocShape.WALLDECOR_DIAGONAL_BOTH ||
            arg0 === LocShape.WALLDECOR_DIAGONAL_NOOFFSET ||
            arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET
        );
    }

    // 858 obf: g.ftb._qxs
    static isCentrepiece(arg0: number): boolean {
        return arg0 === LocShape.CENTREPIECE_STRAIGHT || arg0 === LocShape.CENTREPIECE_DIAGONAL;
    }

    // 858 obf: g.ftb._qxt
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

    // 858 obf: g.ftb._qxv
    static method_5728(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: boolean,
        arg4?: {
            // 858 obf: g._qxx
            field_7348: number;
            // 858 obf: g._qxz
            field_7349: number;
            // 858 obf: g._qyb
            field_7350: number;
        }
    ):
        | {
              // 858 obf: g._qxx
              field_7348: number;
              // 858 obf: g._qxz
              field_7349: number;
              // 858 obf: g._qyb
              field_7350: number;
          }
        | undefined {
        if (arg4 === undefined) {
            arg4 = {} as
                | {
                      // 858 obf: g._qxx
                      field_7348: number;
                      // 858 obf: g._qxz
                      field_7349: number;
                      // 858 obf: g._qyb
                      field_7350: number;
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
                var1 = var5 * field_7939[arg1];
                var2 = var5 * field_7940[arg1];
            } else if (arg0 === LocShape.WALLDECOR_DIAGONAL_OFFSET || arg3) {
                if (arg2 !== -1) {
                    var5 = arg2 / 2 + 1;
                } else {
                    var5 = 33;
                }
                var1 = var5 * field_7941[arg1];
                var2 = var5 * field_7942[arg1];
            }

            if (LocShape.method_5727(arg0)) {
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
        arg4!.field_7348 = var6;
        arg4!.field_7349 = var1 + var3;
        arg4!.field_7350 = var2 + var4;
        return arg4;
    }
}
