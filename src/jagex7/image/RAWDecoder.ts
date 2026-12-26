import type { Packet } from '../bytepacking/Packet';
import { PalettedSpriteData } from './PalettedSpriteData';
import { SpriteData } from './SpriteData';

// 822 obf: bootstrap.bdw.b
// 822 obf: bootstrap.bdw
export class RAWDecoder {
    // 822 obf: bootstrap.bdw.h
    static readonly #field_4542 = 65535;

    // 822 obf: bootstrap.bdw.d
    static readonly #field_4543 = 0;

    // 822 obf: bootstrap.bdw.e
    static readonly #field_4544 = 1;

    // 822 obf: bootstrap.bdw.a
    static readonly #field_4545 = 0;

    // 822 obf: bootstrap.bdw.i
    static readonly #field_4546 = 1;

    private constructor() {}

    // 822 obf: bootstrap.bdw._uja
    static loadSprite(arg0: Packet): PalettedSpriteData | SpriteData {
        return RAWDecoder.#method_4188(arg0)[0];
    }

    // 822 obf: bootstrap.bdw._ujb
    static method_494(arg0: Packet): (PalettedSpriteData | SpriteData)[] {
        return RAWDecoder.#method_4188(arg0);
    }

    // 822 obf: bootstrap.bdw.j
    static readonly #method_4188 = (arg0: Packet) => {
        let var1: {
            // 822 obf: bootstrap._gfa
            paddingRight: number;
            // 822 obf: bootstrap.width
            width: number;
            // 822 obf: bootstrap._gey
            paddingLeft: number;
            // 822 obf: bootstrap._gfd
            paddingBottom: number;
            // 822 obf: bootstrap.height
            height: number;
            // 822 obf: bootstrap._gfc
            paddingTop: number;
            // 822 obf: bootstrap.image
            image: Uint8Array;
            // 822 obf: bootstrap.alpha
            alpha: Uint8Array | undefined;
        };

        arg0.setPos(arg0.getSize() - 2);
        const var2 = arg0.method_116();
        const var3 = var2 & 32767;
        const var4 = var2 >> 15;
        const var5 = new Array<PalettedSpriteData | SpriteData>(var3);
        if (var4 === RAWDecoder.#field_4545) {
            const var6 = new Array<{
                paddingLeft: number;
                paddingTop: number;
                width: number;
                height: number;
                field_611: number[];
                paddingRight: number;
                paddingBottom: number;
                image: Uint8Array;
                alpha: Uint8Array | undefined;
            }>(var3);
            for (let var7 = 0; var7 < var3; var7++) {
                var6[var7] = {} as {
                    paddingLeft: number;
                    paddingTop: number;
                    width: number;
                    height: number;
                    field_611: number[];
                    paddingRight: number;
                    paddingBottom: number;
                    image: Uint8Array;
                    alpha: Uint8Array | undefined;
                };
            }
            arg0.setPos(arg0.getSize() - 7 - var3 * 8);
            const var8 = arg0.method_116();
            const var9 = arg0.method_116();
            const var10 = (arg0.g1() & 255) + 1;
            for (let var11 = 0; var11 < var3; var11++) {
                var6[var11].paddingLeft = arg0.method_116();
            }
            for (let var12 = 0; var12 < var3; var12++) {
                var6[var12].paddingTop = arg0.method_116();
            }
            for (let var13 = 0; var13 < var3; var13++) {
                var6[var13].width = arg0.method_116();
            }
            for (let var14 = 0; var14 < var3; var14++) {
                var6[var14].height = arg0.method_116();
            }
            for (let var15 = 0; var15 < var3; var15++) {
                var1 = var6[var15];
                var1.paddingRight = var8 - var1.width - var1.paddingLeft;
                var1.paddingBottom = var9 - var1.height - var1.paddingTop;
            }
            arg0.setPos(arg0.getSize() - 7 - var3 * 8 - (var10 - 1) * 3);
            const var16 = new Array<number>(var10);
            for (let var17 = 1; var17 < var10; var17++) {
                var16[var17] = arg0.g3();
                if (var16[var17] === 0) {
                    var16[var17] = 1;
                }
            }
            for (let var18 = 0; var18 < var3; var18++) {
                var6[var18].field_611 = var16;
            }
            arg0.setPos(0);
            for (let var19 = 0; var19 < var3; var19++) {
                var1 = var6[var19];
                const var20 = var1.width * var1.height;
                var1.image = new Uint8Array(var20);
                const var21 = arg0.g1();
                if ((var21 & 2) == 0) {
                    if ((var21 & 1) == 0) {
                        for (let var22 = 0; var22 < var20; var22++) {
                            var1.image[var22] = arg0.g1();
                        }
                    } else {
                        for (let var23 = 0; var23 < var1.width; var23++) {
                            for (let var24 = 0; var24 < var1.height; var24++) {
                                var1.image[var23 + var24 * var1.width] = arg0.g1();
                            }
                        }
                    }
                } else {
                    let var25: boolean | number = false;
                    var1.alpha = new Uint8Array(var20);
                    if ((var21 & 1) == 0) {
                        for (let var26 = 0; var26 < var20; var26++) {
                            var1.image[var26] = arg0.g1();
                        }
                        for (let var27 = 0; var27 < var20; var27++) {
                            const var28 = (var1.alpha[var27] = arg0.g1());
                            var25 = +var25 | +(var28 != -1);
                        }
                    } else {
                        for (let var29 = 0; var29 < var1.width; var29++) {
                            for (let var30 = 0; var30 < var1.height; var30++) {
                                var1.image[var29 + var30 * var1.width] = arg0.g1();
                            }
                        }
                        for (let var31 = 0; var31 < var1.width; var31++) {
                            for (let var32 = 0; var32 < var1.height; var32++) {
                                const var33 = (var1.alpha[var31 + var32 * var1.width] = arg0.g1());
                                var25 = +var25 | +(var33 != -1);
                            }
                        }
                    }
                    if (!var25) {
                        var1.alpha = undefined;
                    }
                }
                var5[var19] = new (PalettedSpriteData as (new (arg0: typeof var1) => PalettedSpriteData) & typeof PalettedSpriteData)(var1);
            }
        } else {
            arg0.setPos(0);
            const var34 = arg0.g1();
            if (var34 == RAWDecoder.#field_4543) {
                const var35 = arg0.g1() === 1;
                const var36 = arg0.method_116();
                const var37 = arg0.method_116();
                for (let var38 = 0; var38 < var3; var38++) {
                    const var39 = new Uint8Array(var36 * var37 * 4);
                    for (let var40 = 0; var40 < var36 * var37; var40++) {
                        const var41 = arg0.g3();
                        var39[var40 * 4 + 0] = (var41 >> 16) & 255;
                        var39[var40 * 4 + 1] = (var41 >> 8) & 255;
                        var39[var40 * 4 + 2] = var41 & 255;
                        var39[var40 * 4 + 3] = 255;
                    }
                    if (var35) {
                        for (let var42 = 0; var42 < var36 * var37; var42++) {
                            var39[var42 * 4 + 3] = arg0.g1();
                        }
                    }
                    var5[var38] = new SpriteData({
                        width: var36,
                        height: var37,
                        image: var39
                    });
                }
            } else if (var34 == RAWDecoder.#field_4544) {
                throw new Error('1550 ');
            } else {
                throw new Error('1551 ' + var34);
            }
        }
        return var5;
    };
}
