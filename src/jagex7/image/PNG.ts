import { Packet } from '../bytepacking/Packet';
import { Zlib } from '../js5/compression/Zlib';

// 854 obf: bootstrap.bhp.a
// 854 obf: bootstrap.bhp
export class PNG {
    readonly #field_3: Uint8Array | undefined;
    readonly #field_5: number | undefined;
    readonly #field_6: number | undefined;

    // 854 obf: bootstrap.bhp.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._ggg
        field_1164: unknown;
        // 854 obf: bootstrap._ggi
        field_1165: boolean;
    }) {
        if (arg0.field_1164 === undefined) {
            throw new Error('1218 ');
        }
        let var1: number | undefined;
        let var2: number;
        let var4: number[] | undefined;
        let var8: number | undefined;
        const var9 = 0;
        const var10 = 2;
        const var11 = 3;
        const var12 = 4;
        const var13 = 6;
        const var14 = 0;
        const var15 = 0;
        const var16 = 0;
        const var17 = 1;
        let var18: number | undefined;
        let var19: number | undefined;
        const var20 = 0;
        const var21 = 1;
        const var22 = 2;
        const var23 = 3;
        const var24 = 4;
        let var25 = false;

        const var26 = (Packet as ((arg0: undefined, arg1: {} | null) => Packet) & typeof Packet)(undefined, arg0.field_1164);
        if (arg0.field_1165) {
            var25 = true;
        }
        var26.g1();
        const var27 = var26.g1();
        const var28 = var26.g1();
        const var29 = var26.g1();
        if (var27 !== 80 || var28 !== 78 || var29 !== 71) {
            throw new Error('1205 ');
        }
        var26.g4();
        let var30: Packet | null = null;
        while (true) {
            const var31 = var26.g4();
            let var32 = '';
            for (let var33 = 0; var33 < 4; var33++) {
                var32 += String.fromCharCode(var26.g1());
            }
            const var34 = var26.getPos();
            if (var32 === 'IHDR') {
                this.#field_5 = var26.g4();
                this.#field_6 = var26.g4();
                const var35 = var26.g1();
                if (var35 !== 8) {
                    throw new Error('1206 ' + var35);
                }
                var8 = var26.g1();
                const var36 = var26.g1();
                if (var36 !== var14) {
                    throw new Error('1207 ' + var36);
                }
                const var37 = var26.g1();
                if (var37 !== var15) {
                    throw new Error('1208 ' + var37);
                }
                const var38 = var26.g1();
                if (var38 !== var16 && var38 !== var17) {
                    throw new Error('1209 ' + var38);
                }
                this.#field_3 = new Uint8Array(this.#field_5 * this.#field_6 * 4);

                if (var8 === var9) {
                    var1 = 1;
                } else if (var8 === var10) {
                    var1 = 3;
                } else if (var8 === var11) {
                    var1 = 1;
                } else if (var8 === var12) {
                    var1 = 2;
                } else if (var8 === var13) {
                    var1 = 4;
                }

                var18 = var1! * var35;
                var19 = var18 / 8;
            } else if (var32 === 'PLTE') {
                const var39 = var31 / 3;
                var4 = new Array<number>(var39);
                for (let var40 = 0; var40 < var39; var40++) {
                    const var41 = var26.g3();
                    if (var25 && var41 === 0) {
                        var4[var40] = 0;
                    } else {
                        var4[var40] = (var41 << 8) | 255;
                    }
                }
            } else if (var32 === 'IDAT') {
                if (var30 === null) {
                    var30 = Packet(var31);
                } else {
                    const var42: Packet = var30;
                    var30 = Packet(var42.getSize() + var31);
                    var30.pArrayBuffer(var42.getData(), 0, var42.getSize());
                }
                var30.pArrayBuffer(var26.getData(), var26.getPos(), var31);
                var26.setPos(var26.getPos() + var31);
            } else if (var32 === 'tRNS') {
                if (var8 === var11) {
                    for (let var43 = 0; var43 < var4!.length; var43++) {
                        var4![var43] &= 0xffffff00;
                        var4![var43] |= var26.g1();
                    }
                } else if (var8 === var10) {
                    throw new Error('1210 ');
                } else if (var8 === var9) {
                    throw new Error('1211 ');
                } else {
                    throw new Error('1212 ');
                }
            } else if (var32 === 'IEND') {
                break;
            } else {
                var26.setPos(var26.getPos() + var31);
            }

            if (var34 + var31 !== var26.getPos()) {
                throw new Error('1213 ' + var32);
            }
            const var44 = var26.g4();
        }
        const var45 = new Zlib.field_1163(new Uint8Array(var30!.getData()));
        const var46 = Packet(undefined, (var45 as { method_1141: () => ArrayBuffer | undefined }).method_1141());
        let var47: Uint8Array<ArrayBuffer> | Packet = new Uint8Array(this.#field_5! * this.#field_6! * (var18! / 8));
        let var48 = 0;
        let var49 = 0;
        while (var48 < this.#field_6!) {
            const var50 = var46.g1();
            if (var50 === var20) {
                for (let var51 = 0; var51 < this.#field_5! * var19!; var51++) {
                    var47[var49++] = var46.g1();
                }
            } else if (var50 === var21) {
                for (let var52 = 0; var52 < this.#field_5! * var19!; var52++) {
                    const var53 = var46.g1();
                    const var54 = var52 < var19! ? 0 : var47[var49 - var19!];
                    var47[var49++] = (var53 + var54) & 255;
                }
            } else if (var50 === var22) {
                for (let var55 = 0; var55 < this.#field_5! * var19!; var55++) {
                    const var56 = var46.g1();
                    const var57 = var48 <= 0 ? 0 : var47[var49 - this.#field_5! * var19!];
                    var47[var49++] = (var56 + var57) & 255;
                }
            } else if (var50 === var23) {
                for (let var58 = 0; var58 < this.#field_5! * var19!; var58++) {
                    const var59 = var46.g1();
                    const var60 = var58 < var19! ? 0 : var47[var49 - var19!];
                    const var61 = var48 <= 0 ? 0 : var47[var49 - this.#field_5! * var19!];
                    const var62 = Math.floor((var60 + var61) / 2);
                    var47[var49++] = (var59 + var62) & 255;
                }
            } else if (var50 === var24) {
                for (let var63 = 0; var63 < this.#field_5! * var19!; var63++) {
                    const var64 = var46.g1();
                    const var65 = var63 < var19! ? 0 : var47[var49 - var19!];
                    const var66 = var48 <= 0 ? 0 : var47[var49 - this.#field_5! * var19!];
                    const var67 = var48 <= 0 || var63 < var19! ? 0 : var47[var49 - this.#field_5! * var19! - var19!];
                    const var68 = var65 + var66 - var67;
                    const var69 = Math.abs(var68 - var65);
                    const var70 = Math.abs(var68 - var66);
                    const var71 = Math.abs(var68 - var67);

                    if (var69 <= var70 && var69 <= var71) {
                        var2 = var65;
                    } else if (var70 <= var71) {
                        var2 = var66;
                    } else {
                        var2 = var67;
                    }

                    var47[var49++] = (var64 + var2) & 255;
                }
            } else {
                throw new Error('1214 ' + var50);
            }

            var48++;
        }
        if (var49 !== this.#field_5! * this.#field_6! * (var18! / 8)) {
            throw new Error('1215 ' + var49);
        }
        var47 = Packet(undefined, var47.buffer);
        if (var8 === var9) {
            for (let var72 = 0; var72 < this.#field_5! * this.#field_6!; var72++) {
                const var73 = var47.g1();
                this.#field_3![var72 * 4 + 0] = var73;
                this.#field_3![var72 * 4 + 1] = var73;
                this.#field_3![var72 * 4 + 2] = var73;
                this.#field_3![var72 * 4 + 3] = 255;
            }
        } else if (var8 === var10) {
            for (let var74 = 0; var74 < this.#field_5! * this.#field_6!; var74++) {
                this.#field_3![var74 * 4 + 0] = var47.g1();
                this.#field_3![var74 * 4 + 1] = var47.g1();
                this.#field_3![var74 * 4 + 2] = var47.g1();
                if (var25 && ((((this.#field_3![var74 * 4 + 0] === this.#field_3![var74 * 4 + 1]) as boolean | number) === this.#field_3![var74 * 4 + 2]) as boolean | number) === 0) {
                    this.#field_3![var74 * 4 + 3] = 0;
                } else {
                    this.#field_3![var74 * 4 + 3] = 255;
                }
            }
        } else if (var8 === var11) {
            for (let var75 = 0; var75 < this.#field_5! * this.#field_6!; var75++) {
                const var76 = var4![var47.g1()];
                if (var76 === undefined) {
                    throw new Error('1216 ');
                }
                this.#field_3![var75 * 4 + 0] = (var76 >> 24) & 255;
                this.#field_3![var75 * 4 + 1] = (var76 >> 16) & 255;
                this.#field_3![var75 * 4 + 2] = (var76 >> 8) & 255;
                this.#field_3![var75 * 4 + 3] = var76 & 255;
            }
        } else if (var8 === var12) {
            for (let var77 = 0; var77 < this.#field_5! * this.#field_6!; var77++) {
                const var78 = var47.g1();
                this.#field_3![var77 * 4 + 0] = var78;
                this.#field_3![var77 * 4 + 1] = var78;
                this.#field_3![var77 * 4 + 2] = var78;
                this.#field_3![var77 * 4 + 3] = var47.g1();
            }
        } else if (var8 === var13) {
            for (let var79 = 0; var79 < this.#field_5! * this.#field_6!; var79++) {
                this.#field_3![var79 * 4 + 0] = var47.g1();
                this.#field_3![var79 * 4 + 1] = var47.g1();
                this.#field_3![var79 * 4 + 2] = var47.g1();
                this.#field_3![var79 * 4 + 3] = var47.g1();
            }
        }
        if (var47.getPos() !== var47.getSize()) {
            throw new Error('1217 ');
        }
    }

    // 854 obf: bootstrap.bhp._ghu
    method_1145(): Uint8Array<ArrayBufferLike> | undefined {
        return this.#field_3;
    }

    // 854 obf: bootstrap.bhp._eil
    getWidth(): number | undefined {
        return this.#field_5;
    }

    // 854 obf: bootstrap.bhp._eim
    getHeight(): number | undefined {
        return this.#field_6;
    }
}
