// Candidate method: _nfa = getLayer

// 783 obf: bootstrap.bcn.b
const field_5429 = [1, 0, -1, 0];
const field_5430 = [0, -1, 0, 1];
// 783 obf: bootstrap.bcn.c
const field_5431 = [1, -1, -1, 1];
const field_5432 = [-1, -1, 1, 1];
// 783 obf: bootstrap.bcn.d
// 783 obf: bootstrap.bcn
export class LocShape {
    private constructor() {}

    // 783 obf: bootstrap.bcn._vcq
    static readonly field_2536: number = 0;

    // 783 obf: bootstrap.bcn._vcs
    static readonly field_2537: number = 1;

    // 783 obf: bootstrap.bcn._vct
    static readonly field_2538: number = 2;

    // 783 obf: bootstrap.bcn._vcu
    static readonly field_2539: number = 3;

    // 783 obf: bootstrap.bcn._vcw
    static readonly field_2540: number = 9;

    // 783 obf: bootstrap.bcn._vcy
    static readonly field_2541: number = 4;

    // 783 obf: bootstrap.bcn._vcz
    static readonly field_2542: number = 5;

    // 783 obf: bootstrap.bcn._vda
    static readonly field_2543: number = 6;

    // 783 obf: bootstrap.bcn._vdc
    static readonly field_2544: number = 7;

    // 783 obf: bootstrap.bcn._vdd
    static readonly field_2545: number = 8;

    // 783 obf: bootstrap.bcn._vdf
    static readonly field_2546: number = 12;

    // 783 obf: bootstrap.bcn._vdg
    static readonly field_2547: number = 13;

    // 783 obf: bootstrap.bcn._vdh
    static readonly field_2548: number = 14;

    // 783 obf: bootstrap.bcn._vdj
    static readonly field_2549: number = 15;

    // 783 obf: bootstrap.bcn._vdl
    static readonly field_2550: number = 16;

    // 783 obf: bootstrap.bcn._vdn
    static readonly field_2551: number = 17;

    // 783 obf: bootstrap.bcn._vdp
    static readonly field_2552: number = 18;

    // 783 obf: bootstrap.bcn._vdr
    static readonly field_2553: number = 19;

    // 783 obf: bootstrap.bcn._vdt
    static readonly field_2554: number = 20;

    // 783 obf: bootstrap.bcn._vdv
    static readonly field_2555: number = 21;

    // 783 obf: bootstrap.bcn._hms
    static readonly field_2556: number = 10;

    // 783 obf: bootstrap.bcn._vdx
    static readonly field_2557: number = 11;

    // 783 obf: bootstrap.bcn._vdy
    static readonly field_2558: number = 22;

    // 783 obf: bootstrap.bcn._vea
    static isWall(arg0: number): boolean {
        return (arg0 >= LocShape.field_2536 && arg0 <= LocShape.field_2539) || arg0 === LocShape.field_2540;
    }

    // 783 obf: bootstrap.bcn._vee
    static isWallDecor(arg0: number): boolean {
        return arg0 >= LocShape.field_2541 && arg0 <= LocShape.field_2545;
    }

    // 783 obf: bootstrap.bcn._vef
    static isRoof(arg0: number): boolean {
        return arg0 >= LocShape.field_2546 && arg0 <= LocShape.field_2555;
    }

    // 783 obf: bootstrap.bcn._veh
    static isRoofEdge(arg0: number): boolean {
        return arg0 >= LocShape.field_2552 && arg0 <= LocShape.field_2555;
    }

    // 783 obf: bootstrap.bcn._vei
    static isWallDecorOffset(arg0: number): boolean {
        return arg0 === LocShape.field_2542 || arg0 === LocShape.field_2543;
    }

    // 783 obf: bootstrap.bcn._vek
    static method_2080(arg0: number): boolean {
        return arg0 === LocShape.field_2545 || arg0 === LocShape.field_2544 || arg0 === LocShape.field_2543;
    }

    // 783 obf: bootstrap.bcn._vem
    static method_2081(arg0: number): boolean {
        return arg0 === LocShape.field_2556 || arg0 === LocShape.field_2557;
    }

    // 783 obf: bootstrap.bcn._nfa
    static method_2082(arg0: number): number {
        if (arg0 <= LocShape.field_2539) {
            return 0;
        }
        if (arg0 <= LocShape.field_2545) {
            return 1;
        }
        if (arg0 <= LocShape.field_2555) {
            return 2;
        }
        return 3;
    }

    // 783 obf: bootstrap.bcn._veo
    static method_2083(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: boolean,
        arg4?: {
            // 783 obf: bootstrap._veq
            field_2533: number;
            // 783 obf: bootstrap._ver
            field_2534: number;
            // 783 obf: bootstrap._vet
            field_2535: number;
        }
    ):
        | {
              // 783 obf: bootstrap._veq
              field_2533: number;
              // 783 obf: bootstrap._ver
              field_2534: number;
              // 783 obf: bootstrap._vet
              field_2535: number;
          }
        | undefined {
        if (arg4 === undefined) {
            arg4 = {} as
                | {
                      // 783 obf: bootstrap._veq
                      field_2533: number;
                      // 783 obf: bootstrap._ver
                      field_2534: number;
                      // 783 obf: bootstrap._vet
                      field_2535: number;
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
            if (arg0 === LocShape.field_2542) {
                if (arg2 !== -1) {
                    var5 = arg2 + 1;
                } else {
                    var5 = 65;
                }
                var1 = var5 * field_5429[arg1];
                var2 = var5 * field_5430[arg1];
            } else if (arg0 === LocShape.field_2543 || arg3) {
                if (arg2 !== -1) {
                    var5 = arg2 / 2 + 1;
                } else {
                    var5 = 33;
                }
                var1 = var5 * field_5431[arg1];
                var2 = var5 * field_5432[arg1];
            }

            if (LocShape.method_2080(arg0)) {
                if (arg0 === LocShape.field_2544) {
                    var6 += Math.PI;
                }
                const var7 = 180;
                const var8 = -180;
                var3 = var7 * Math.cos(-var6) - var8 * Math.sin(-var6);
                var4 = var7 * Math.sin(-var6) + var8 * Math.cos(-var6);
                var6 += Math.PI / 4;
            }
        }
        if (arg0 === LocShape.field_2557) {
            var6 += Math.PI / 4;
        }
        arg4!.field_2533 = var6;
        arg4!.field_2534 = var1 + var3;
        arg4!.field_2535 = var2 + var4;
        return arg4;
    }
}
