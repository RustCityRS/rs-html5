import type { HitmarkTypeList } from './HitmarkTypeList';
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { HitmarkConstants } from './HitmarkConstants';

// 858 obf: bootstrap.bww
export class HitmarkType {
    // 858 obf: bootstrap.bww._etf
    readonly method_2815: () => boolean;

    // 858 obf: bootstrap.bww._eth
    readonly method_1812: (arg0: boolean) => void;

    // 858 obf: bootstrap.bww._yl
    readonly getDamageFont: () => number;

    // 858 obf: bootstrap.bww._eti
    readonly getRGB: () => number;

    // 858 obf: bootstrap.bww._etj
    readonly getStickTime$0: () => number;

    // 858 obf: bootstrap.bww._etl
    readonly getScrollToOffsetX: () => number;

    // 858 obf: bootstrap.bww._etm
    readonly getScrollToOffsetY: () => number;

    // 858 obf: bootstrap.bww._dyn
    readonly getFadeOut: () => number;

    // 858 obf: bootstrap.bww._etn
    readonly getReplaceMode: () => number;

    // 858 obf: bootstrap.bww._eto
    readonly getDamageOffsetY: () => number;

    // 858 obf: bootstrap.bww._etq
    readonly getGraphicOffsetX: () => number;

    // 858 obf: bootstrap.bww._etr
    readonly getGraphicOffsetY: () => number;

    // 858 obf: bootstrap.bww.decode
    readonly decode: (arg0: Packet) => void;

    // 858 obf: bootstrap.bww._ets
    method_909: (arg0: number) => string;

    // 858 obf: bootstrap.bww._etu
    readonly method_2816: (arg0: unknown) => unknown;

    // 858 obf: bootstrap.bww._etv
    readonly method_2817: (arg0: unknown) => unknown;

    // 858 obf: bootstrap.bww._etx
    readonly method_2818: (arg0: unknown) => unknown;

    // 858 obf: bootstrap.bww._ety
    readonly method_2819: (arg0: unknown) => unknown;

    // 858 obf: bootstrap.bww._etz
    readonly isMultiMark: () => boolean;

    // 858 obf: bootstrap.bww._eua
    readonly getMultiMark: () => unknown;

    // 858 obf: bootstrap.bww.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID: unknown;
        // 858 obf: bootstrap._ha
        myList: HitmarkTypeList;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1008 ');
        }
        let method_6718: (arg0: Packet, arg1: number) => void;
        let method_6719: (arg0: unknown) => void;
        let var3: HitmarkTypeList;
        {
            const var4: unknown = arg0.myID;
            var3 = arg0.myList;
        }
        let var5 = false;
        let var6 = -1;
        let var7 = HitmarkConstants.field_1682;
        let var8 = HitmarkConstants.DEFAULT_HITMARK_DURATION;
        let var9 = -1;
        let var10 = -1;
        let var11 = -1;
        let var12 = -1;
        let var13 = 0;
        let var14 = 0;
        let var15 = -1;
        let var16 = '';
        let var17 = HitmarkConstants.field_1681;
        let var18 = 0;
        let var19 = 0;
        let var20 = 0;
        let var21: number[] | null = null;
        let var22 = -1;
        let var23 = -1;
        let var24 = 1;
        let var25 = 1;
        this.method_2815 = (): boolean => {
            return var5;
        };
        this.method_1812 = (arg0: boolean): void => {
            var5 = arg0;
        };
        this.getDamageFont = (): number => {
            return var6;
        };
        this.getRGB = (): number => {
            return var7;
        };
        this.getStickTime$0 = (): number => {
            return var8;
        };
        this.getScrollToOffsetX = (): number => {
            return var13;
        };
        this.getScrollToOffsetY = (): number => {
            return var14;
        };
        this.getFadeOut = (): number => {
            return var15;
        };
        this.getReplaceMode = (): number => {
            return var17;
        };
        this.getDamageOffsetY = (): number => {
            return var18;
        };
        this.getGraphicOffsetX = (): number => {
            return var19;
        };
        this.getGraphicOffsetY = (): number => {
            return var20;
        };
        this.decode = (arg0: Packet): void => {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('1009 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_6718(arg0, var1_2);
            }
        };
        this.method_909 = (arg0: number): string => {
            let var1 = var16;
            arg0 = Math.floor((arg0 * var24) / var25);
            while (true) {
                const var2 = var1.indexOf('%1');
                if (var2 < 0) {
                    break;
                }
                var1 = var1.slice(0, var2) + String(arg0) + var1.slice(var2 + 2);
            }
            return var1;
        };
        this.method_2816 = (arg0: unknown) => {
            if (var9 < 0) {
                return null;
            }
            let var1: unknown = var3.getCachedSprite(var9);
            if (var1 === null) {
                method_6719(arg0);
                var1 = var3.getCachedSprite(var9);
            }
            return var1;
        };
        this.method_2817 = (arg0: unknown) => {
            if (var10 < 0) {
                return null;
            }
            let var1: unknown = var3.getCachedSprite(var10);
            if (var1 === null) {
                method_6719(arg0);
                var1 = var3.getCachedSprite(var10);
            }
            return var1;
        };
        this.method_2818 = (arg0: unknown) => {
            if (var11 < 0) {
                return null;
            }
            let var1: unknown = var3.getCachedSprite(var11);
            if (var1 === null) {
                method_6719(arg0);
                var1 = var3.getCachedSprite(var11);
            }
            return var1;
        };
        this.method_2819 = (arg0: unknown) => {
            if (var12 < 0) {
                return null;
            }
            let var1: unknown = var3.getCachedSprite(var12);
            if (var1 === null) {
                method_6719(arg0);
                var1 = var3.getCachedSprite(var12);
            }
            return var1;
        };
        this.isMultiMark = (): boolean => {
            return var21 !== null;
        };
        method_6718 = (arg0: Packet, arg1: number): void => {
            if (arg1 === 1) {
                var6 = arg0.gSmart2or4null();
            } else if (arg1 === 2) {
                var7 = arg0.g3();
                var5 = true;
            } else if (arg1 === 3) {
                var9 = arg0.gSmart2or4null();
            } else if (arg1 === 4) {
                var11 = arg0.gSmart2or4null();
            } else if (arg1 === 5) {
                var10 = arg0.gSmart2or4null();
            } else if (arg1 === 6) {
                var12 = arg0.gSmart2or4null();
            } else if (arg1 === 7) {
                var13 = arg0.g2s();
            } else if (arg1 === 8) {
                var16 = arg0.gjstr(true);
            } else if (arg1 === 9) {
                var8 = arg0.g2();
            } else if (arg1 === 10) {
                var14 = arg0.g2s();
            } else if (arg1 === 11) {
                var15 = 0;
            } else if (arg1 === 12) {
                var17 = arg0.g1();
            } else if (arg1 === 13) {
                var18 = arg0.g2s();
            } else if (arg1 === 14) {
                var15 = arg0.g2();
            } else if (arg1 === 16) {
                var19 = arg0.g2s();
                var20 = arg0.g2s();
            } else if (arg1 === 17 || arg1 === 18) {
                var23 = arg0.g2();
                if (var23 === 65535) {
                    var23 = -1;
                }
                var22 = arg0.g2();
                if (var22 === 65535) {
                    var22 = -1;
                }
                let var1 = -1;
                if (arg1 === 18) {
                    var1 = arg0.g2();
                    if (var1 === 65535) {
                        var1 = -1;
                    }
                }
                const var2 = arg0.g1();
                var21 = new Array<number>(var2 + 2);
                for (let var3 = 0; var3 <= var2; var3++) {
                    var21[var3] = arg0.g2();
                    if (var21[var3] === 65535) {
                        var21[var3] = -1;
                    }
                }
                var21[var2 + 1] = var1;
            } else if (arg1 === 19) {
                var24 = arg0.g2s();
            } else if (arg1 === 20) {
                var25 = arg0.g2s();
            }
        };
        this.getMultiMark = function getMultiMark() {
            if (var21 === null || var3.getVarValueProvider() === null) {
                return this;
            }
            let var1 = -1;
            if (var23 !== -1) {
                const var2 = var3.getVarTypeProvider().getVarBitType(var23);
                if (var2 !== null && var2 !== undefined) {
                    var1 = (var3.getVarValueProvider() as { getVarBitValue: (arg0: unknown) => number }).getVarBitValue(var2);
                }
            } else if (var22 !== -1) {
                const var3_2 = var3.getVarTypeProvider().getVarType(VarDomainType.PLAYER, var22);
                if (var3_2 !== null && var3_2 !== undefined) {
                    var1 = (var3.getVarValueProvider() as { getVarValue: (arg0: unknown) => number }).getVarValue(var3_2);
                }
            }

            if (var1 < 0 || var1 >= var21.length - 1) {
                const var4 = var21[var21.length - 1];
                if (var4 !== -1) {
                    return var3.list(var4);
                } else {
                    return undefined;
                }
            }
            if (var21[var1] === -1) {
                return undefined;
            }
            return var3.list(var21[var1]);
        };
        method_6719 = (arg0: unknown): void => {
            let var1: ArrayBuffer;

            const var2 = var3.getJs5ResourceProvider();
            if (var9 >= 0 && var3.getCachedSprite(var9) === null) {
                const var3_2 = var2.getFile(Js5Archive.JS5_SPRITES, var9, 0, Js5FetchPriority.SHARED);
                if (var3_2 !== null) {
                    const var4 = RAWDecoder.loadSpriteGroup(var3_2 as Packet);
                    var1 = var4[0].getRGBA() as ArrayBuffer;
                    const var5: Texture2D = new (
                        Texture2D as (new (
                            arg0_2: typeof arg0,
                            arg1: number,
                            arg2: number,
                            arg3: typeof var1,
                            arg4: boolean
                        ) => Texture2D) &
                            typeof Texture2D
                    )(arg0, var4[0].getWidth(), var4[0].getHeight(), var1, false);
                    var5.uploadState();
                    var3.cacheSprite(var5, var9);
                }
            }
            if (var10 >= 0 && var3.getCachedSprite(var10) === null) {
                const var6 = var2.getFile(Js5Archive.JS5_SPRITES, var10, 0, Js5FetchPriority.SHARED);
                if (var6 !== null) {
                    const var7 = RAWDecoder.loadSpriteGroup(var6 as Packet);
                    var1 = var7[0].getRGBA() as ArrayBuffer;
                    const var8: Texture2D = new (
                        Texture2D as (new (
                            arg0_2: typeof arg0,
                            arg1: number,
                            arg2: number,
                            arg3: typeof var1,
                            arg4: boolean
                        ) => Texture2D) &
                            typeof Texture2D
                    )(arg0, var7[0].getWidth(), var7[0].getHeight(), var1, false);
                    var8.uploadState();
                    var3.cacheSprite(var8, var10);
                }
            }
            if (var11 >= 0 && var3.getCachedSprite(var11) === null) {
                const var9_2 = var2.getFile(Js5Archive.JS5_SPRITES, var11, 0, Js5FetchPriority.SHARED);
                if (var9_2 !== null) {
                    const var10_2 = RAWDecoder.loadSpriteGroup(var9_2 as Packet);
                    var1 = var10_2[0].getRGBA() as ArrayBuffer;
                    const var11_2: Texture2D = new (
                        Texture2D as (new (
                            arg0_2: typeof arg0,
                            arg1: number,
                            arg2: number,
                            arg3: typeof var1,
                            arg4: boolean
                        ) => Texture2D) &
                            typeof Texture2D
                    )(arg0, var10_2[0].getWidth(), var10_2[0].getHeight(), var1, false);
                    var11_2.uploadState();
                    var3.cacheSprite(var11_2, var11);
                }
            }
            if (var12 >= 0 && var3.getCachedSprite(var12) === null) {
                const var12_2 = var2.getFile(Js5Archive.JS5_SPRITES, var12, 0, Js5FetchPriority.SHARED);
                if (var12_2 !== null) {
                    const var13 = RAWDecoder.loadSpriteGroup(var12_2 as Packet);
                    var1 = var13[0].getRGBA() as ArrayBuffer;
                    const var14: Texture2D = new (
                        Texture2D as (new (
                            arg0_2: typeof arg0,
                            arg1: number,
                            arg2: number,
                            arg3: typeof var1,
                            arg4: boolean
                        ) => Texture2D) &
                            typeof Texture2D
                    )(arg0, var13[0].getWidth(), var13[0].getHeight(), var1, false);
                    var14.uploadState();
                    var3.cacheSprite(var14, var12);
                }
            }
        };
    }
}
