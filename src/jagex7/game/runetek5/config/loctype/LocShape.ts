// Candidate method: _nfv = getLayer

// 780 obf: bootstrap.bie.b
const field_5090 = [1, 0, -1, 0];
const field_5091 = [0, -1, 0, 1];
// 780 obf: bootstrap.bie.c
const field_5092 = [1, -1, -1, 1];
const field_5093 = [-1, -1, 1, 1];
// 780 obf: bootstrap.bie.d
// 780 obf: bootstrap.bie
export class LocShape {
    private constructor() {}

    // 780 obf: bootstrap.bie._vbm
    static readonly field_1511: number = 0;

    // 780 obf: bootstrap.bie._vbn
    static readonly field_1512: number = 1;

    // 780 obf: bootstrap.bie._vbo
    static readonly field_1513: number = 2;

    // 780 obf: bootstrap.bie._vbp
    static readonly field_1514: number = 3;

    // 780 obf: bootstrap.bie._vbr
    static readonly field_1515: number = 9;

    // 780 obf: bootstrap.bie._vbt
    static readonly field_1516: number = 4;

    // 780 obf: bootstrap.bie._vbu
    static readonly field_1517: number = 5;

    // 780 obf: bootstrap.bie._vbw
    static readonly field_1518: number = 6;

    // 780 obf: bootstrap.bie._vby
    static readonly field_1519: number = 7;

    // 780 obf: bootstrap.bie._vbz
    static readonly field_1520: number = 8;

    // 780 obf: bootstrap.bie._vcb
    static readonly field_1521: number = 12;

    // 780 obf: bootstrap.bie._vcc
    static readonly field_1522: number = 13;

    // 780 obf: bootstrap.bie._vce
    static readonly field_1523: number = 14;

    // 780 obf: bootstrap.bie._vcf
    static readonly field_1524: number = 15;

    // 780 obf: bootstrap.bie._vcg
    static readonly field_1525: number = 16;

    // 780 obf: bootstrap.bie._vch
    static readonly field_1526: number = 17;

    // 780 obf: bootstrap.bie._vcj
    static readonly field_1527: number = 18;

    // 780 obf: bootstrap.bie._vck
    static readonly field_1528: number = 19;

    // 780 obf: bootstrap.bie._vcm
    static readonly field_1529: number = 20;

    // 780 obf: bootstrap.bie._vco
    static readonly field_1530: number = 21;

    // 780 obf: bootstrap.bie._hnk
    static readonly field_1531: number = 10;

    // 780 obf: bootstrap.bie._vcq
    static readonly field_1532: number = 11;

    // 780 obf: bootstrap.bie._vcs
    static readonly field_1533: number = 22;

    // 780 obf: bootstrap.bie._vct
    static isWall(arg0: number): boolean {
        return (arg0 >= LocShape.field_1511 && arg0 <= LocShape.field_1514) || arg0 === LocShape.field_1515;
    }

    // 780 obf: bootstrap.bie._vcv
    static isWallDecor(arg0: number): boolean {
        return arg0 >= LocShape.field_1516 && arg0 <= LocShape.field_1520;
    }

    // 780 obf: bootstrap.bie._vcx
    static isRoof(arg0: number): boolean {
        return arg0 >= LocShape.field_1521 && arg0 <= LocShape.field_1530;
    }

    // 780 obf: bootstrap.bie._vcz
    static isRoofEdge(arg0: number): boolean {
        return arg0 >= LocShape.field_1527 && arg0 <= LocShape.field_1530;
    }

    // 780 obf: bootstrap.bie._vda
    static isWallDecorOffset(arg0: number): boolean {
        return arg0 === LocShape.field_1517 || arg0 === LocShape.field_1518;
    }

    // 780 obf: bootstrap.bie._vdc
    static method_1506(arg0: number): boolean {
        return arg0 === LocShape.field_1520 || arg0 === LocShape.field_1519 || arg0 === LocShape.field_1518;
    }

    // 780 obf: bootstrap.bie._vdd
    static method_1507(arg0: number): boolean {
        return arg0 === LocShape.field_1531 || arg0 === LocShape.field_1532;
    }

    // 780 obf: bootstrap.bie._nfv
    static method_1508(arg0: number): number {
        if (arg0 <= LocShape.field_1514) {
            return 0;
        }
        if (arg0 <= LocShape.field_1520) {
            return 1;
        }
        if (arg0 <= LocShape.field_1530) {
            return 2;
        }
        return 3;
    }

    // 780 obf: bootstrap.bie._vdf
    static method_1509(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: boolean,
        arg4?: {
            // 780 obf: bootstrap._vdh
            field_1508: number;
            // 780 obf: bootstrap._vdi
            field_1509: number;
            // 780 obf: bootstrap._vdl
            field_1510: number;
        }
    ):
        | {
              // 780 obf: bootstrap._vdh
              field_1508: number;
              // 780 obf: bootstrap._vdi
              field_1509: number;
              // 780 obf: bootstrap._vdl
              field_1510: number;
          }
        | undefined {
        if (arg4 === undefined) {
            arg4 = {} as
                | {
                      // 780 obf: bootstrap._vdh
                      field_1508: number;
                      // 780 obf: bootstrap._vdi
                      field_1509: number;
                      // 780 obf: bootstrap._vdl
                      field_1510: number;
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
            if (arg0 === LocShape.field_1517) {
                if (arg2 !== -1) {
                    var5 = arg2 + 1;
                } else {
                    var5 = 65;
                }
                var1 = var5 * field_5090[arg1];
                var2 = var5 * field_5091[arg1];
            } else if (arg0 === LocShape.field_1518 || arg3) {
                if (arg2 !== -1) {
                    var5 = arg2 / 2 + 1;
                } else {
                    var5 = 33;
                }
                var1 = var5 * field_5092[arg1];
                var2 = var5 * field_5093[arg1];
            }

            if (LocShape.method_1506(arg0)) {
                if (arg0 === LocShape.field_1519) {
                    var6 += Math.PI;
                }
                const var7 = 180;
                const var8 = -180;
                var3 = var7 * Math.cos(-var6) - var8 * Math.sin(-var6);
                var4 = var7 * Math.sin(-var6) + var8 * Math.cos(-var6);
                var6 += Math.PI / 4;
            }
        }
        if (arg0 === LocShape.field_1532) {
            var6 += Math.PI / 4;
        }
        arg4!.field_1508 = var6;
        arg4!.field_1509 = var1 + var3;
        arg4!.field_1510 = var2 + var4;
        return arg4;
    }
}
