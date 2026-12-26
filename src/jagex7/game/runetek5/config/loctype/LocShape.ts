// 831 obf: bootstrap.bje.b
const field_5574 = [1, 0, -1, 0];
const field_5575 = [0, -1, 0, 1];
// 831 obf: bootstrap.bje.c
const field_5576 = [1, -1, -1, 1];
const field_5577 = [-1, -1, 1, 1];
// 831 obf: bootstrap.bje.d
// 831 obf: bootstrap.bje
export class LocShape {
    private constructor() {}

    // 831 obf: bootstrap.bje._wqm
    static readonly field_2388: number = 0;

    // 831 obf: bootstrap.bje._wqn
    static readonly field_2389: number = 1;

    // 831 obf: bootstrap.bje._wqp
    static readonly field_2390: number = 2;

    // 831 obf: bootstrap.bje._wqq
    static readonly field_2391: number = 3;

    // 831 obf: bootstrap.bje._wqs
    static readonly field_2392: number = 9;

    // 831 obf: bootstrap.bje._wqu
    static readonly field_2393: number = 4;

    // 831 obf: bootstrap.bje._wqw
    static readonly field_2394: number = 5;

    // 831 obf: bootstrap.bje._wqx
    static readonly field_2395: number = 6;

    // 831 obf: bootstrap.bje._wqy
    static readonly field_2396: number = 7;

    // 831 obf: bootstrap.bje._wra
    static readonly field_2397: number = 8;

    // 831 obf: bootstrap.bje._wrc
    static readonly field_2398: number = 12;

    // 831 obf: bootstrap.bje._wre
    static readonly field_2399: number = 13;

    // 831 obf: bootstrap.bje._wrg
    static readonly field_2400: number = 14;

    // 831 obf: bootstrap.bje._wri
    static readonly field_2401: number = 15;

    // 831 obf: bootstrap.bje._wrk
    static readonly field_2402: number = 16;

    // 831 obf: bootstrap.bje._wrm
    static readonly field_2403: number = 17;

    // 831 obf: bootstrap.bje._wrn
    static readonly field_2404: number = 18;

    // 831 obf: bootstrap.bje._wro
    static readonly field_2405: number = 19;

    // 831 obf: bootstrap.bje._wrp
    static readonly field_2406: number = 20;

    // 831 obf: bootstrap.bje._wrq
    static readonly field_2407: number = 21;

    // 831 obf: bootstrap.bje._hze
    static readonly field_2408: number = 10;

    // 831 obf: bootstrap.bje._wrr
    static readonly field_2409: number = 11;

    // 831 obf: bootstrap.bje._wrs
    static readonly field_2410: number = 22;

    // 831 obf: bootstrap.bje._wrt
    static isWall(arg0: number): boolean {
        return (arg0 >= LocShape.field_2388 && arg0 <= LocShape.field_2391) || arg0 === LocShape.field_2392;
    }

    // 831 obf: bootstrap.bje._wrv
    static isWallDecor(arg0: number): boolean {
        return arg0 >= LocShape.field_2393 && arg0 <= LocShape.field_2397;
    }

    // 831 obf: bootstrap.bje._wrw
    static isRoof(arg0: number): boolean {
        return arg0 >= LocShape.field_2398 && arg0 <= LocShape.field_2407;
    }

    // 831 obf: bootstrap.bje._wrx
    static isRoofEdge(arg0: number): boolean {
        return arg0 >= LocShape.field_2404 && arg0 <= LocShape.field_2407;
    }

    // 831 obf: bootstrap.bje._wrz
    static isWallDecorOffset(arg0: number): boolean {
        return arg0 === LocShape.field_2394 || arg0 === LocShape.field_2395;
    }

    // 831 obf: bootstrap.bje._wsa
    static method_1956(arg0: number): boolean {
        return arg0 === LocShape.field_2397 || arg0 === LocShape.field_2396 || arg0 === LocShape.field_2395;
    }

    // 831 obf: bootstrap.bje._wsc
    static method_1957(arg0: number): boolean {
        return arg0 === LocShape.field_2408 || arg0 === LocShape.field_2409;
    }

    // 831 obf: bootstrap.bje._oag
    static getLayer(arg0: number): number {
        if (arg0 <= LocShape.field_2391) {
            return 0;
        }
        if (arg0 <= LocShape.field_2397) {
            return 1;
        }
        if (arg0 <= LocShape.field_2407) {
            return 2;
        }
        return 3;
    }

    // 831 obf: bootstrap.bje._wse
    static method_1958(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: boolean,
        arg4?: {
            // 831 obf: bootstrap._wsg
            field_2385: number;
            // 831 obf: bootstrap._wsi
            field_2386: number;
            // 831 obf: bootstrap._wsk
            field_2387: number;
        }
    ):
        | {
              // 831 obf: bootstrap._wsg
              field_2385: number;
              // 831 obf: bootstrap._wsi
              field_2386: number;
              // 831 obf: bootstrap._wsk
              field_2387: number;
          }
        | undefined {
        if (arg4 === undefined) {
            arg4 = {} as
                | {
                      // 831 obf: bootstrap._wsg
                      field_2385: number;
                      // 831 obf: bootstrap._wsi
                      field_2386: number;
                      // 831 obf: bootstrap._wsk
                      field_2387: number;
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
            if (arg0 === LocShape.field_2394) {
                if (arg2 !== -1) {
                    var5 = arg2 + 1;
                } else {
                    var5 = 65;
                }
                var1 = var5 * field_5574[arg1];
                var2 = var5 * field_5575[arg1];
            } else if (arg0 === LocShape.field_2395 || arg3) {
                if (arg2 !== -1) {
                    var5 = arg2 / 2 + 1;
                } else {
                    var5 = 33;
                }
                var1 = var5 * field_5576[arg1];
                var2 = var5 * field_5577[arg1];
            }

            if (LocShape.method_1956(arg0)) {
                if (arg0 === LocShape.field_2396) {
                    var6 += Math.PI;
                }
                const var7 = 180;
                const var8 = -180;
                var3 = var7 * Math.cos(-var6) - var8 * Math.sin(-var6);
                var4 = var7 * Math.sin(-var6) + var8 * Math.cos(-var6);
                var6 += Math.PI / 4;
            }
        }
        if (arg0 === LocShape.field_2409) {
            var6 += Math.PI / 4;
        }
        arg4!.field_2385 = var6;
        arg4!.field_2386 = var1 + var3;
        arg4!.field_2387 = var2 + var4;
        return arg4;
    }
}
