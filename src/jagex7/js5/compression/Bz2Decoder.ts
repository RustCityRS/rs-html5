import { Bz2State } from './Bz2State';

// 854 obf: bootstrap.bgc.b
let method_4099: (arg0: {
    // 854 obf: bootstrap._gvz
    field_277: number;
    // 854 obf: bootstrap._gwp
    field_286: Uint32Array;
    // 854 obf: bootstrap._gwb
    field_278: number;
    // 854 obf: bootstrap._gvu
    field_274: boolean;
    // 854 obf: bootstrap._gwd
    field_279: number;
    // 854 obf: bootstrap._gwt
    field_288: boolean[];
    // 854 obf: bootstrap._gwr
    method_134: boolean[];
    // 854 obf: bootstrap._gwq
    field_287: number;
    // 854 obf: bootstrap._gwz
    field_293: number[];
    // 854 obf: bootstrap._gwy
    field_292: number[];
    // 854 obf: bootstrap._ely
    field_294: number[][];
    // 854 obf: bootstrap._gxb
    field_295: number[][];
    // 854 obf: bootstrap._cjl
    base: number[][];
    // 854 obf: bootstrap._gxd
    field_296: number[][];
    // 854 obf: bootstrap._gxf
    field_297: number[];
    // 854 obf: bootstrap._gwj
    field_282: number[];
    // 854 obf: bootstrap._gwv
    field_290: number[];
    // 854 obf: bootstrap._gww
    field_291: number[];
    // 854 obf: bootstrap._gwu
    field_289: number[];
    // 854 obf: bootstrap._gvt
    field_273: number;
    // 854 obf: bootstrap._gvs
    field_272: number;
    // 854 obf: bootstrap._gwm
    field_284: number[];
    // 854 obf: bootstrap._gwf
    field_280: number;
    // 854 obf: bootstrap._gwk
    field_283: number;
    // 854 obf: bootstrap._gwh
    field_281: number;
    // 854 obf: bootstrap._gxg
    field_298: number;
    // 854 obf: bootstrap._gvj
    field_267: Uint8Array | null;
    // 854 obf: bootstrap._gvl
    field_268: number;
    // 854 obf: bootstrap._gvn
    field_269: number;
    // 854 obf: bootstrap._gvp
    field_270: number;
    // 854 obf: bootstrap._gvq
    field_271: number;
    // 854 obf: bootstrap._gvx
    field_276: number;
    // 854 obf: bootstrap._gvw
    field_275: number;
    // 854 obf: bootstrap._gvd
    field_262: Uint8Array | null;
    // 854 obf: bootstrap._gve
    field_263: number;
    // 854 obf: bootstrap._gvf
    field_264: number;
    // 854 obf: bootstrap._gvg
    field_265: number;
    // 854 obf: bootstrap._gvi
    field_266: number;
}) => void;

// 854 obf: bootstrap.bgc.z
const field_4275 = 1;
// 854 obf: bootstrap.bgc.j
const field_4276 = 2;
// 854 obf: bootstrap.bgc.q
const field_4277 = 10;
// 854 obf: bootstrap.bgc.s
const field_4278 = 14;
// 854 obf: bootstrap.bgc.D
const field_4279 = 0;
// 854 obf: bootstrap.bgc.t
const field_4280 = 4;
// 854 obf: bootstrap.bgc.h
const field_4281 = 4096;
// 854 obf: bootstrap.bgc.o
const field_4282 = 16;
// 854 obf: bootstrap.bgc.A
const field_4283 = 258;
// 854 obf: bootstrap.bgc.n
const field_4284 = 23;
// 854 obf: bootstrap.bgc.g
const field_4285 = 0;
// 854 obf: bootstrap.bgc.d
const field_4286 = 1;
// 854 obf: bootstrap.bgc.y
const field_4287 = 6;
// 854 obf: bootstrap.bgc.r
const field_4288 = 50;
// 854 obf: bootstrap.bgc.c
const field_4289 = 4;
// 854 obf: bootstrap.bgc.B
const field_4290 = 2 + 9e5 / field_4288;
// 854 obf: bootstrap.bgc.a
const field_4291 = new Bz2State();
// 854 obf: bootstrap.bgc.u
// 854 obf: bootstrap.bgc
export class Bz2Decoder {
    private constructor() {}

    // 854 obf: bootstrap.bgc.m
    // 854 obf: bootstrap.bgc._dzz
    static decompress(arg0: ArrayBuffer, arg1: number, arg2: ArrayBuffer, arg3: number, arg4: number): number {
        (field_4291.field_262 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg2);
        field_4291.field_263 = arg4;
        (field_4291.field_267 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg0);
        field_4291.field_268 = 0;
        (field_4291.field_264 as number | null) = arg3;
        (field_4291.field_269 as number | null) = arg1;
        (field_4291.field_276 as number | null) = 0;
        (field_4291.field_275 as number | null) = 0;
        (field_4291.field_265 as number | null) = 0;
        (field_4291.field_266 as number | null) = 0;
        (field_4291.field_270 as number | null) = 0;
        (field_4291.field_271 as number | null) = 0;
        (field_4291.field_278 as number | null) = 0;
        (method_4099 as ((arg0: typeof field_4291) => void) & typeof method_4099)(field_4291);
        arg1 -= field_4291.field_269!;
        field_4291.field_262 = null;
        field_4291.field_267 = null;
        return arg1;
    }
}

// 854 obf: bootstrap.bgc.b
method_4099 = (arg0) => {
    let var3 = 0;
    let var4 = 0;
    let var5 = 0;
    let var6 = 0;
    let var7 = 0;
    let var8 = 0;
    let var9 = 0;
    let var10 = 0;
    let var11 = 0;
    let var12 = 0;
    let var13 = 0;
    let var14 = 0;
    let var15 = 0;
    let var16 = 0;
    let var17 = 0;
    let var18 = 0;
    let var19 = 0;
    let var20 = 0;
    let var21 = 0;
    let var22: number[] | null = null;
    let var23: number[] | null = null;
    let var24: number[] | null = null;
    arg0.field_277 = 1;
    if (arg0.field_286 === null) {
        arg0.field_286 = new Uint32Array(new ArrayBuffer(arg0.field_277 * 1e5 * 4));
    }
    let var25 = true;
    while (var25) {
        let var26 = method_4102(arg0);
        if (var26 == 23) {
            return;
        }
        var26 = method_4102(arg0);
        var26 = method_4102(arg0);
        var26 = method_4102(arg0);
        var26 = method_4102(arg0);
        var26 = method_4102(arg0);
        arg0.field_278++;
        var26 = method_4102(arg0);
        var26 = method_4102(arg0);
        var26 = method_4102(arg0);
        var26 = method_4102(arg0);
        var26 = method_4103(arg0);
        if (var26 != 0) {
            arg0.field_274 = true;
        } else {
            arg0.field_274 = false;
        }
        arg0.field_279 = 0;
        var26 = method_4102(arg0);
        arg0.field_279 = (arg0.field_279 << 8) | (var26 & 255);
        var26 = method_4102(arg0);
        arg0.field_279 = (arg0.field_279 << 8) | (var26 & 255);
        var26 = method_4102(arg0);
        arg0.field_279 = (arg0.field_279 << 8) | (var26 & 255);
        for (var3 = 0; var3 < 16; var3++) {
            var26 = method_4103(arg0);
            if (var26 == 1) {
                arg0.field_288[var3] = true;
            } else {
                arg0.field_288[var3] = false;
            }
        }
        for (var3 = 0; var3 < 256; var3++) {
            arg0.method_134[var3] = false;
        }
        for (var3 = 0; var3 < 16; var3++) {
            if (arg0.field_288[var3]) {
                for (var4 = 0; var4 < 16; var4++) {
                    var26 = method_4103(arg0);
                    if (var26 == 1) {
                        arg0.method_134[var3 * 16 + var4] = true;
                    }
                }
            }
        }
        method_4105(arg0);
        var6 = arg0.field_287 + 2;
        var7 = method_4104(3, arg0);
        var8 = method_4104(15, arg0);
        for (var3 = 0; var3 < var8; var3++) {
            var4 = 0;
            while (true) {
                var26 = method_4103(arg0);
                if (var26 == 0) {
                    break;
                }
                var4++;
            }
            arg0.field_293[var3] = var4 & 255;
        }
        const var27 = new Uint8Array(new ArrayBuffer(field_4287));

        for (let var28 = 0; var28 < var7; var28++) {
            var27[var28] = var28;
        }
        for (var3 = 0; var3 < var8; var3++) {
            let var29 = arg0.field_293[var3];
            const var30 = var27[var29];
            while (var29 > 0) {
                var27[var29] = var27[var29 - 1];
                var29--;
            }
            var27[0] = var30;
            arg0.field_292[var3] = var30;
        }
        for (var5 = 0; var5 < var7; var5++) {
            var16 = method_4104(5, arg0);
            for (var3 = 0; var3 < var6; var3++) {
                while (true) {
                    var26 = method_4103(arg0);
                    if (var26 == 0) {
                        break;
                    }
                    var26 = method_4103(arg0);
                    if (var26 == 0) {
                        var16++;
                    } else {
                        var16--;
                    }
                }
                arg0.field_294[var5][var3] = var16;
            }
        }
        for (var5 = 0; var5 < var7; var5++) {
            let var1 = 32;
            let var2 = 0;
            for (var3 = 0; var3 < var6; var3++) {
                if (arg0.field_294[var5][var3] > var2) {
                    var2 = arg0.field_294[var5][var3];
                }
                if (arg0.field_294[var5][var3] < var1) {
                    var1 = arg0.field_294[var5][var3];
                }
            }
            method_4106(arg0.field_295[var5], arg0.base[var5], arg0.field_296[var5], arg0.field_294[var5], var1, var2, var6);
            arg0.field_297[var5] = var1;
        }
        var9 = arg0.field_287 + 1;
        var10 = -1;
        var11 = 0;
        for (var3 = 0; var3 <= 255; var3++) {
            arg0.field_282[var3] = 0;
        }
        let var31 = field_4281 - 1;
        for (let var32 = 256 / field_4282 - 1; var32 >= 0; var32--) {
            for (let var33 = field_4282 - 1; var33 >= 0; var33--) {
                arg0.field_290[var31] = (var32 * field_4282 + var33) & 255;
                var31--;
            }
            arg0.field_291[var32] = var31 + 1;
        }
        var13 = 0;
        if (var11 == 0) {
            var10++;
            var11 = field_4288;
            var20 = arg0.field_292[var10];
            var21 = arg0.field_297[var20];
            var22 = arg0.field_295[var20];
            var24 = arg0.field_296[var20];
            var23 = arg0.base[var20];
        }
        var11--;
        var17 = var21;
        var18 = method_4104(var17, arg0);
        while (true) {
            if (var18 <= var22![var17]) {
                break;
            }
            var17++;
            var19 = method_4103(arg0);
            var18 = (var18 << 1) | var19;
        }
        var12 = var24![var18 - var23![var17]];
        while (true) {
            if (var12 == var9) {
                break;
            }
            if (var12 == field_4285 || var12 == field_4286) {
                var14 = -1;
                var15 = 1;
                do {
                    if (var12 == field_4285) {
                        var14 = var14 + 1 * var15;
                    } else if (var12 == field_4286) {
                        var14 = var14 + 2 * var15;
                    }

                    var15 = var15 * 2;
                    if (var11 == 0) {
                        var10++;
                        var11 = field_4288;
                        var20 = arg0.field_292[var10];
                        var21 = arg0.field_297[var20];
                        var22 = arg0.field_295[var20];
                        var24 = arg0.field_296[var20];
                        var23 = arg0.base[var20];
                    }
                    var11--;
                    var17 = var21;
                    var18 = method_4104(var17, arg0);
                    while (true) {
                        if (var18 <= var22![var17]) {
                            break;
                        }
                        var17++;
                        var19 = method_4103(arg0);
                        var18 = (var18 << 1) | var19;
                    }
                    var12 = var24![var18 - var23![var17]];
                } while (var12 == field_4285 || var12 == field_4286);
                var14++;
                var26 = arg0.field_289[arg0.field_290[arg0.field_291[0]] & 255];
                arg0.field_282[var26 & 255] += var14;
                while (var14 > 0) {
                    arg0.field_286[var13] = var26 & 255;
                    var13++;
                    var14--;
                }
                continue;
            } else {
                let var34 = var12 - 1;
                if (var34 < field_4282) {
                    const var35 = arg0.field_291[0];
                    var26 = arg0.field_290[var35 + var34];
                    while (var34 > 3) {
                        const var36 = var35 + var34;
                        arg0.field_290[var36] = arg0.field_290[var36 - 1];
                        arg0.field_290[var36 - 1] = arg0.field_290[var36 - 2];
                        arg0.field_290[var36 - 2] = arg0.field_290[var36 - 3];
                        arg0.field_290[var36 - 3] = arg0.field_290[var36 - 4];
                        var34 -= 4;
                    }
                    while (var34 > 0) {
                        arg0.field_290[var35 + var34] = arg0.field_290[var35 + var34 - 1];
                        var34--;
                    }
                    arg0.field_290[var35] = var26;
                } else {
                    let var37 = Math.floor(var34 / field_4282);
                    const var38 = var34 % field_4282;
                    let var39 = arg0.field_291[var37] + var38;
                    var26 = arg0.field_290[var39];
                    while (var39 > arg0.field_291[var37]) {
                        arg0.field_290[var39] = arg0.field_290[var39 - 1];
                        var39--;
                    }
                    arg0.field_291[var37]++;
                    while (var37 > 0) {
                        arg0.field_291[var37]--;
                        arg0.field_290[arg0.field_291[var37]] = arg0.field_290[arg0.field_291[var37 - 1] + field_4282 - 1];
                        var37--;
                    }
                    arg0.field_291[0]--;
                    arg0.field_290[arg0.field_291[0]] = var26;
                    if (arg0.field_291[0] == 0) {
                        var31 = field_4281 - 1;
                        for (let var40 = 256 / field_4282 - 1; var40 >= 0; var40--) {
                            for (let var41 = field_4282 - 1; var41 >= 0; var41--) {
                                arg0.field_290[var31] = arg0.field_290[arg0.field_291[var40] + var41];
                                var31--;
                            }
                            arg0.field_291[var40] = var31 + 1;
                        }
                    }
                }
                arg0.field_282[arg0.field_289[var26 & 255] & 255]++;
                arg0.field_286[var13] = arg0.field_289[var26 & 255] & 255;
                var13++;
                if (var11 == 0) {
                    var10++;
                    var11 = field_4288;
                    var20 = arg0.field_292[var10];
                    var21 = arg0.field_297[var20];
                    var22 = arg0.field_295[var20];
                    var24 = arg0.field_296[var20];
                    var23 = arg0.base[var20];
                }
                var11--;
                var17 = var21;
                var18 = method_4104(var17, arg0);
                while (true) {
                    if (var18 <= var22![var17]) {
                        break;
                    }
                    var17++;
                    var19 = method_4103(arg0);
                    var18 = (var18 << 1) | var19;
                }
                var12 = var24![var18 - var23![var17]];
                continue;
            }
        }
        arg0.field_273 = 0;
        arg0.field_272 = 0;
        arg0.field_284[0] = 0;
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_284[var3] = arg0.field_282[var3 - 1];
        }
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_284[var3] += arg0.field_284[var3 - 1];
        }
        for (var3 = 0; var3 < var13; var3++) {
            var26 = arg0.field_286[var3] & 255;
            arg0.field_286[arg0.field_284[var26 & 255]] |= var3 << 8;
            arg0.field_284[var26 & 255]++;
        }
        arg0.field_280 = arg0.field_286[arg0.field_279] >> 8;
        arg0.field_283 = 0;
        arg0.field_280 = arg0.field_286[arg0.field_280];
        arg0.field_281 = arg0.field_280 & 255;
        arg0.field_280 >>= 8;
        arg0.field_283++;
        arg0.field_298 = var13;
        method_4101(arg0);
        if (arg0.field_283 == arg0.field_298 + 1 && arg0.field_273 == 0) {
            var25 = true;
        } else {
            var25 = false;
        }
    }
    return;
};

// 854 obf: bootstrap.bgc.x
const method_4101 = (arg0: {
    // 854 obf: bootstrap._gvs
    field_272: number;
    // 854 obf: bootstrap._gvt
    field_273: number;
    // 854 obf: bootstrap._gwk
    field_283: number;
    // 854 obf: bootstrap._gwh
    field_281: number;
    // 854 obf: bootstrap._gwp
    field_286: Uint32Array;
    // 854 obf: bootstrap._gwf
    field_280: number;
    // 854 obf: bootstrap._gvj
    field_267: Uint8Array | null;
    // 854 obf: bootstrap._gvl
    field_268: number;
    // 854 obf: bootstrap._gvn
    field_269: number;
    // 854 obf: bootstrap._gxg
    field_298: number;
    // 854 obf: bootstrap._gvp
    field_270: number;
    // 854 obf: bootstrap._gvq
    field_271: number;
}): void => {
    let var1: number;
    let var2 = arg0.field_272;
    let var3 = arg0.field_273;
    let var4 = arg0.field_283;
    let var5 = arg0.field_281;
    const var6 = arg0.field_286;
    let var7 = arg0.field_280;
    const var8 = arg0.field_267;
    let var9 = arg0.field_268;
    let var10 = arg0.field_269;
    const var11 = var10;
    const var12 = arg0.field_298 + 1;

    _pzi: while (true) {
        if (var3 > 0) {
            while (true) {
                if (var10 == 0) {
                    break _pzi;
                }
                if (var3 == 1) {
                    break;
                }
                var8![var9] = var2;
                var3--;
                var9++;
                var10--;
            }
            if (var10 == 0) {
                var3 = 1;
                break _pzi;
            }
            var8![var9] = var2;
            var9++;
            var10--;
        }
        while (true) {
            if (var4 == var12) {
                var3 = 0;
                break _pzi;
            }
            var2 = var5 & 255;
            var7 = var6[var7];
            var1 = var7 & 255;
            var7 >>= 8;
            var4++;
            if (var1 != var5) {
                var5 = var1;
                if (var10 == 0) {
                    var3 = 1;
                    break _pzi;
                }
                var8![var9] = var2;
                var9++;
                var10--;
                continue;
            }
            if (var4 == var12) {
                if (var10 == 0) {
                    var3 = 1;
                    break _pzi;
                }
                var8![var9] = var2;
                var9++;
                var10--;
                continue;
            }
            break;
        }
        var3 = 2;
        var7 = var6[var7];
        var1 = var7 & 255;
        var7 >>= 8;
        var4++;
        if (var4 == var12) {
            continue;
        }
        if (var1 != var5) {
            var5 = var1;
            continue;
        }
        var3 = 3;
        var7 = var6[var7];
        var1 = var7 & 255;
        var7 >>= 8;
        var4++;
        if (var4 == var12) {
            continue;
        }
        if (var1 != var5) {
            var5 = var1;
            continue;
        }
        var7 = var6[var7];
        var1 = var7 & 255;
        var7 >>= 8;
        var4++;
        var3 = (var1 & 255) + 4;
        var7 = var6[var7];
        var5 = var7 & 255;
        var7 >>= 8;
        var4++;
    }
    const var13 = arg0.field_270;
    arg0.field_270 += var11 - var10;
    if (arg0.field_270 < var13) {
        arg0.field_271++;
    }
    arg0.field_272 = var2;
    arg0.field_273 = var3;
    arg0.field_283 = var4;
    arg0.field_281 = var5;
    arg0.field_286 = var6;
    arg0.field_280 = var7;
    arg0.field_267 = var8;
    arg0.field_268 = var9;
    arg0.field_269 = var10;
};

// 854 obf: bootstrap.bgc.C
const method_4102 = (arg0: {
    // 854 obf: bootstrap._gvx
    field_276: number;
    // 854 obf: bootstrap._gvw
    field_275: number;
    // 854 obf: bootstrap._gvd
    field_262: Uint8Array | null;
    // 854 obf: bootstrap._gve
    field_263: number;
    // 854 obf: bootstrap._gvf
    field_264: number;
    // 854 obf: bootstrap._gvg
    field_265: number;
    // 854 obf: bootstrap._gvi
    field_266: number;
}): number => method_4104(8, arg0);

// 854 obf: bootstrap.bgc.v
const method_4103 = (arg0: {
    // 854 obf: bootstrap._gvx
    field_276: number;
    // 854 obf: bootstrap._gvw
    field_275: number;
    // 854 obf: bootstrap._gvd
    field_262: Uint8Array | null;
    // 854 obf: bootstrap._gve
    field_263: number;
    // 854 obf: bootstrap._gvf
    field_264: number;
    // 854 obf: bootstrap._gvg
    field_265: number;
    // 854 obf: bootstrap._gvi
    field_266: number;
}): number => method_4104(1, arg0);

// 854 obf: bootstrap.bgc.k
const method_4104 = (
    arg0: number,
    arg1: {
        // 854 obf: bootstrap._gvx
        field_276: number;
        // 854 obf: bootstrap._gvw
        field_275: number;
        // 854 obf: bootstrap._gvd
        field_262: Uint8Array | null;
        // 854 obf: bootstrap._gve
        field_263: number;
        // 854 obf: bootstrap._gvf
        field_264: number;
        // 854 obf: bootstrap._gvg
        field_265: number;
        // 854 obf: bootstrap._gvi
        field_266: number;
    }
) => {
    while (true) {
        if (arg1.field_276 >= arg0) {
            const var1 = (arg1.field_275 >> (arg1.field_276 - arg0)) & ((1 << arg0) - 1);
            arg1.field_276 -= arg0;
            return var1;
        }
        arg1.field_275 = (arg1.field_275 << 8) | (arg1.field_262![arg1.field_263] & 255);
        arg1.field_276 += 8;
        arg1.field_263++;
        arg1.field_264--;
        arg1.field_265++;
        if (arg1.field_265 == 0) {
            arg1.field_266++;
        }
    }
};

// 854 obf: bootstrap.bgc.i
const method_4105 = (arg0: {
    // 854 obf: bootstrap._gwq
    field_287: number;
    // 854 obf: bootstrap._gwr
    method_134: boolean[];
    // 854 obf: bootstrap._gwu
    field_289: number[];
}): void => {
    arg0.field_287 = 0;
    for (let var1 = 0; var1 < 256; var1++) {
        if (arg0.method_134[var1]) {
            arg0.field_289[arg0.field_287] = var1 & 255;
            arg0.field_287++;
        }
    }
};

// 854 obf: bootstrap.bgc.e
const method_4106 = (arg0: number[], arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number, arg6: number): void => {
    let var1 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        for (let var3 = 0; var3 < arg6; var3++) {
            if (arg3[var3] == var2) {
                arg2[var1] = var3;
                var1++;
            }
        }
    }
    for (let var2 = 0; var2 < field_4284; var2++) {
        arg1[var2] = 0;
    }
    for (let var2 = 0; var2 < arg6; var2++) {
        arg1[arg3[var2] + 1]++;
    }
    for (let var2 = 1; var2 < field_4284; var2++) {
        arg1[var2] += arg1[var2 - 1];
    }
    for (let var2 = 0; var2 < field_4284; var2++) {
        arg0[var2] = 0;
    }
    let var4 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        var4 += arg1[var2 + 1] - arg1[var2];
        arg0[var2] = var4 - 1;
        var4 <<= 1;
    }
    for (let var2 = arg4 + 1; var2 <= arg5; var2++) {
        arg1[var2] = ((arg0[var2 - 1] + 1) << 1) - arg1[var2];
    }
};
