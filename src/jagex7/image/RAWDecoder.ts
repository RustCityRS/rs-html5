import type { Packet } from '../bytepacking/Packet';
import { PalettedSpriteData } from './PalettedSpriteData';
import { SpriteData } from './SpriteData';

// 783 obf: bootstrap.bhq.d
// 783 obf: bootstrap.bhq
export class RAWDecoder {
    // 783 obf: bootstrap.bhq.c
    static readonly #field_4153 = 65535;

    // 783 obf: bootstrap.bhq.b
    static readonly #field_4154 = 0;

    // 783 obf: bootstrap.bhq.a
    static readonly #field_4155 = 1;

    private constructor() {}

    // 783 obf: bootstrap.bhq._tjf
    static loadSprite(arg0: Packet): PalettedSpriteData | SpriteData {
        return RAWDecoder.#method_3903(arg0)[0];
    }

    // 783 obf: bootstrap.bhq._tjh
    static method_172(arg0: Packet): (PalettedSpriteData | SpriteData)[] {
        return RAWDecoder.#method_3903(arg0);
    }

    // 783 obf: bootstrap.bhq.e
    static readonly #method_3903 = (arg0: Packet) => {
        let var1: {
            // 783 obf: bootstrap._fzi
            paddingRight: number;
            // 783 obf: bootstrap.width
            width: number;
            // 783 obf: bootstrap._fzh
            paddingLeft: number;
            // 783 obf: bootstrap._fzk
            paddingBottom: number;
            // 783 obf: bootstrap.height
            height: number;
            // 783 obf: bootstrap._fzj
            paddingTop: number;
            // 783 obf: bootstrap.image
            image: Uint8Array;
            // 783 obf: bootstrap.alpha
            alpha: Uint8Array | undefined;
        };

        arg0.setPos(arg0.getSize() - 2);
        const var2 = arg0.method_171();
        if (var2 !== RAWDecoder.#field_4153) {
            const var3 = new Array<{
                paddingLeft: number;
                paddingTop: number;
                width: number;
                height: number;
                field_78: number[];
                paddingRight: number;
                paddingBottom: number;
                image: Uint8Array;
                alpha: Uint8Array | undefined;
            }>(var2);
            const var4 = new Array<PalettedSpriteData | SpriteData>(var2);
            for (let var5 = 0; var5 < var2; var5++) {
                var3[var5] = {} as {
                    paddingLeft: number;
                    paddingTop: number;
                    width: number;
                    height: number;
                    field_78: number[];
                    paddingRight: number;
                    paddingBottom: number;
                    image: Uint8Array;
                    alpha: Uint8Array | undefined;
                };
            }
            arg0.setPos(arg0.getSize() - 7 - var2 * 8);
            const var6 = arg0.method_171();
            const var7 = arg0.method_171();
            const var8 = (arg0.g1() & 255) + 1;
            for (let var9 = 0; var9 < var2; var9++) {
                var3[var9].paddingLeft = arg0.method_171();
            }
            for (let var10 = 0; var10 < var2; var10++) {
                var3[var10].paddingTop = arg0.method_171();
            }
            for (let var11 = 0; var11 < var2; var11++) {
                var3[var11].width = arg0.method_171();
            }
            for (let var12 = 0; var12 < var2; var12++) {
                var3[var12].height = arg0.method_171();
            }
            for (let var13 = 0; var13 < var2; var13++) {
                var1 = var3[var13];
                var1.paddingRight = var6 - var1.width - var1.paddingLeft;
                var1.paddingBottom = var7 - var1.height - var1.paddingTop;
            }
            arg0.setPos(arg0.getSize() - 7 - var2 * 8 - (var8 - 1) * 3);
            const var14 = new Array<number>(var8);
            for (let var15 = 1; var15 < var8; var15++) {
                var14[var15] = arg0.g3();
                if (var14[var15] === 0) {
                    var14[var15] = 1;
                }
            }
            for (let var16 = 0; var16 < var2; var16++) {
                var3[var16].field_78 = var14;
            }
            arg0.setPos(0);
            for (let var17 = 0; var17 < var2; var17++) {
                var1 = var3[var17];
                const var18 = var1.width * var1.height;
                var1.image = new Uint8Array(var18);
                const var19 = arg0.g1();
                if ((var19 & 2) == 0) {
                    if ((var19 & 1) == 0) {
                        for (let var20 = 0; var20 < var18; var20++) {
                            var1.image[var20] = arg0.g1();
                        }
                    } else {
                        for (let var21 = 0; var21 < var1.width; var21++) {
                            for (let var22 = 0; var22 < var1.height; var22++) {
                                var1.image[var21 + var22 * var1.width] = arg0.g1();
                            }
                        }
                    }
                } else {
                    let var23: boolean | number = false;
                    var1.alpha = new Uint8Array(var18);
                    if ((var19 & 1) == 0) {
                        for (let var24 = 0; var24 < var18; var24++) {
                            var1.image[var24] = arg0.g1();
                        }
                        for (let var25 = 0; var25 < var18; var25++) {
                            const var26 = (var1.alpha[var25] = arg0.g1());
                            var23 = +var23 | +(var26 != -1);
                        }
                    } else {
                        for (let var27 = 0; var27 < var1.width; var27++) {
                            for (let var28 = 0; var28 < var1.height; var28++) {
                                var1.image[var27 + var28 * var1.width] = arg0.g1();
                            }
                        }
                        for (let var29 = 0; var29 < var1.width; var29++) {
                            for (let var30 = 0; var30 < var1.height; var30++) {
                                const var31 = (var1.alpha[var29 + var30 * var1.width] = arg0.g1());
                                var23 = +var23 | +(var31 != -1);
                            }
                        }
                    }
                    if (!var23) {
                        var1.alpha = undefined;
                    }
                }
                var4[var17] = new (PalettedSpriteData as (new (arg0: typeof var1) => PalettedSpriteData) & typeof PalettedSpriteData)(var1);
            }
            return var4;
        } else {
            arg0.setPos(0);
            const var32 = arg0.g1();
            if (var32 == RAWDecoder.#field_4154) {
                const var33 = arg0.g1() === 1;
                const var34 = arg0.method_171();
                const var35 = arg0.method_171();
                const var36 = new Uint8Array(var34 * var35 * 4);
                for (let var37 = 0; var37 < var34 * var35; var37++) {
                    const var38 = arg0.g3();
                    var36[var37 * 4 + 0] = (var38 >> 16) & 255;
                    var36[var37 * 4 + 1] = (var38 >> 8) & 255;
                    var36[var37 * 4 + 2] = var38 & 255;
                    var36[var37 * 4 + 3] = 255;
                }
                if (var33) {
                    for (let var39 = 0; var39 < var34 * var35; var39++) {
                        var36[var39 * 4 + 3] = arg0.g1();
                    }
                }
                return [
                    new SpriteData({
                        width: var34,
                        height: var35,
                        image: var36
                    })
                ];
            } else if (var32 == RAWDecoder.#field_4155) {
                throw new Error('1692 ');
            } else {
                throw new Error('1693 ' + var32);
            }
        }
    };
}
