import type { LocType } from '../../config/loctype/LocType';
import type { Packet } from '../../../../bytepacking/Packet';
import type { LinkMap } from '../LinkMap';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Js5Archive } from '../../config/Js5Archive';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { LocShape } from '../../config/loctype/LocShape';
import { MapFileType } from '../../map/MapFileType';
import { RegionRotate } from '../regions/RegionRotate';

// 780 obf: bootstrap.bgk.a

// 780 obf: bootstrap.bgk.a

// 780 obf: bootstrap.bgk.a
let method_4941: {
    // 780 obf: bootstrap.bgk.a.<init>
    new (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean,
        arg7: boolean,
        arg8: boolean
    ): {
        // 780 obf: bootstrap.bgk.a.level
        level: number;
        // 780 obf: bootstrap.bgk.a.x
        x: number;
        // 780 obf: bootstrap.bgk.a._bnf
        field_954: number;
        // 780 obf: bootstrap.bgk.a._zs
        field_1495: number;
        // 780 obf: bootstrap.bgk.a._dtu
        field_1498: number;
        // 780 obf: bootstrap.bgk.a._dtv
        angle: number;
        // 780 obf: bootstrap.bgk.a._fop
        field_2586: boolean;
        // 780 obf: bootstrap.bgk.a._mum
        field_3721: boolean;
        // 780 obf: bootstrap.bgk.a._fnh
        field_3434: boolean;
        // 780 obf: bootstrap.bgk.a._dts
        field_2585: LocType | null;
        // 780 obf: bootstrap.bgk.a._fng
        field_3433: unknown;
    };

    // 780 obf: bootstrap.bgk.a.<init>
    (
        this: {
            // 780 obf: bootstrap.bgk.a.level
            level: number;
            // 780 obf: bootstrap.bgk.a.x
            x: number;
            // 780 obf: bootstrap.bgk.a._bnf
            field_954: number;
            // 780 obf: bootstrap.bgk.a._zs
            field_1495: number;
            // 780 obf: bootstrap.bgk.a._dtu
            field_1498: number;
            // 780 obf: bootstrap.bgk.a._dtv
            angle: number;
            // 780 obf: bootstrap.bgk.a._fop
            field_2586: boolean;
            // 780 obf: bootstrap.bgk.a._mum
            field_3721: boolean;
            // 780 obf: bootstrap.bgk.a._fnh
            field_3434: boolean;
            // 780 obf: bootstrap.bgk.a._dts
            field_2585: LocType | null;
            // 780 obf: bootstrap.bgk.a._fng
            field_3433: unknown;
        },
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean,
        arg7: boolean,
        arg8: boolean
    ): void;
    // 780 obf: bootstrap.bgk.a.prototype
    prototype: object;
};

// 780 obf: bootstrap.bgk
export class LocationLoader {
    // 780 obf: bootstrap.bgk._csz
    squareX: number;
    // 780 obf: bootstrap.bgk._ctb
    squareZ: number;
    // 780 obf: bootstrap.bgk._fah
    readonly compositeMap:
        | {
              squareList: { squareX: number; squareZ: number }[];
              clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
          }
        | undefined;
    // 780 obf: bootstrap.bgk._ijj
    field_3705:
        | {
              // 780 obf: bootstrap.bgk.a.level
              level: number;
              // 780 obf: bootstrap.bgk.a.x
              x: number;
              // 780 obf: bootstrap.bgk.a._bnf
              field_954: number;
              // 780 obf: bootstrap.bgk.a._zs
              field_1495: number;
              // 780 obf: bootstrap.bgk.a._dtu
              field_1498: number;
              // 780 obf: bootstrap.bgk.a._dtv
              angle: number;
              // 780 obf: bootstrap.bgk.a._fop
              field_2586: boolean;
              // 780 obf: bootstrap.bgk.a._mum
              field_3721: boolean;
              // 780 obf: bootstrap.bgk.a._fnh
              field_3434: boolean;
              // 780 obf: bootstrap.bgk.a._dts
              field_2585: LocType | null;
              // 780 obf: bootstrap.bgk.a._fng
              field_3433: unknown;
          }[]
        | null;
    // 780 obf: bootstrap.bgk._mug
    private field_3911:
        | (
              | {
                    // 780 obf: bootstrap.bgk.a.level
                    level: number;
                    // 780 obf: bootstrap.bgk.a.x
                    x: number;
                    // 780 obf: bootstrap.bgk.a._bnf
                    field_954: number;
                    // 780 obf: bootstrap.bgk.a._zs
                    field_1495: number;
                    // 780 obf: bootstrap.bgk.a._dtu
                    field_1498: number;
                    // 780 obf: bootstrap.bgk.a._dtv
                    angle: number;
                    // 780 obf: bootstrap.bgk.a._fop
                    field_2586: boolean;
                    // 780 obf: bootstrap.bgk.a._mum
                    field_3721: boolean;
                    // 780 obf: bootstrap.bgk.a._fnh
                    field_3434: boolean;
                    // 780 obf: bootstrap.bgk.a._dts
                    field_2585: LocType | null;
                    // 780 obf: bootstrap.bgk.a._fng
                    field_3433: unknown;
                }[]
              | null
          )[]
        | null;
    // 780 obf: bootstrap.bgk._mui
    private field_3912:
        | {
              // 780 obf: bootstrap.bgk.a.level
              level: number;
              // 780 obf: bootstrap.bgk.a.x
              x: number;
              // 780 obf: bootstrap.bgk.a._bnf
              field_954: number;
              // 780 obf: bootstrap.bgk.a._zs
              field_1495: number;
              // 780 obf: bootstrap.bgk.a._dtu
              field_1498: number;
              // 780 obf: bootstrap.bgk.a._dtv
              angle: number;
              // 780 obf: bootstrap.bgk.a._fop
              field_2586: boolean;
              // 780 obf: bootstrap.bgk.a._mum
              field_3721: boolean;
              // 780 obf: bootstrap.bgk.a._fnh
              field_3434: boolean;
              // 780 obf: bootstrap.bgk.a._dts
              field_2585: LocType | null;
              // 780 obf: bootstrap.bgk.a._fng
              field_3433: unknown;
          }[]
        | null;
    // 780 obf: bootstrap.bgk._muj
    private readonly field_3913: {
        // 780 obf: bootstrap.bgk.a.level
        level: number;
        // 780 obf: bootstrap.bgk.a.x
        x: number;
        // 780 obf: bootstrap.bgk.a._bnf
        field_954: number;
        // 780 obf: bootstrap.bgk.a._zs
        field_1495: number;
        // 780 obf: bootstrap.bgk.a._dtu
        field_1498: number;
        // 780 obf: bootstrap.bgk.a._dtv
        angle: number;
        // 780 obf: bootstrap.bgk.a._fop
        field_2586: boolean;
        // 780 obf: bootstrap.bgk.a._mum
        field_3721: boolean;
        // 780 obf: bootstrap.bgk.a._fnh
        field_3434: boolean;
        // 780 obf: bootstrap.bgk.a._dts
        field_2585: LocType | null;
        // 780 obf: bootstrap.bgk.a._fng
        field_3433: unknown;
    }[];

    // 780 obf: bootstrap.bgk.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._csz
        squareX: number | undefined;
        // 780 obf: bootstrap._ctb
        squareZ: number | undefined;
        // 780 obf: bootstrap._fah
        compositeMap: {
            squareList: { squareX: number; squareZ: number }[];
            clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
        };
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1155 ');
        }

        this.field_3705 = null;
        this.field_3911 = null;
        this.field_3912 = null;
        this.field_3913 = [];
        this.squareX = arg0.squareX;
        this.squareZ = arg0.squareZ;
        this.compositeMap = arg0.compositeMap;
    }

    // 780 obf: bootstrap.bgk._muk
    method_2611():
        | {
              // 780 obf: bootstrap.bgk.a.level
              level: number;
              // 780 obf: bootstrap.bgk.a.x
              x: number;
              // 780 obf: bootstrap.bgk.a._bnf
              field_954: number;
              // 780 obf: bootstrap.bgk.a._zs
              field_1495: number;
              // 780 obf: bootstrap.bgk.a._dtu
              field_1498: number;
              // 780 obf: bootstrap.bgk.a._dtv
              angle: number;
              // 780 obf: bootstrap.bgk.a._fop
              field_2586: boolean;
              // 780 obf: bootstrap.bgk.a._mum
              field_3721: boolean;
              // 780 obf: bootstrap.bgk.a._fnh
              field_3434: boolean;
              // 780 obf: bootstrap.bgk.a._dts
              field_2585: LocType | null;
              // 780 obf: bootstrap.bgk.a._fng
              field_3433: unknown;
          }[]
        | null {
        return this.field_3705;
    }

    // 780 obf: bootstrap.bgk._fai
    method_1791(): boolean {
        return this.field_3705 !== null;
    }

    // 780 obf: bootstrap.bgk.load
    load(
        arg0: {
            // 780 obf: bootstrap._srg
            method_539: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: {
            // 780 obf: bootstrap._elu
            method_1446: (arg0: number, arg1: number) => LocType;
        },
        arg2: LinkMap
    ): boolean {
        let var1 = 1;
        if (this.compositeMap !== undefined) {
            var1 = this.compositeMap.squareList.length;
        }
        if (this.field_3911 === null) {
            this.field_3911 = new Array<
                | {
                      // 780 obf: bootstrap.bgk.a.level
                      level: number;
                      // 780 obf: bootstrap.bgk.a.x
                      x: number;
                      // 780 obf: bootstrap.bgk.a._bnf
                      field_954: number;
                      // 780 obf: bootstrap.bgk.a._zs
                      field_1495: number;
                      // 780 obf: bootstrap.bgk.a._dtu
                      field_1498: number;
                      // 780 obf: bootstrap.bgk.a._dtv
                      angle: number;
                      // 780 obf: bootstrap.bgk.a._fop
                      field_2586: boolean;
                      // 780 obf: bootstrap.bgk.a._mum
                      field_3721: boolean;
                      // 780 obf: bootstrap.bgk.a._fnh
                      field_3434: boolean;
                      // 780 obf: bootstrap.bgk.a._dts
                      field_2585: LocType | null;
                      // 780 obf: bootstrap.bgk.a._fng
                      field_3433: unknown;
                  }[]
                | null
            >(var1);
        }
        if (this.field_3912 === null) {
            (this.field_3912 as
                | {
                      // 780 obf: bootstrap.bgk.a.level
                      level: number;
                      // 780 obf: bootstrap.bgk.a.x
                      x: number;
                      // 780 obf: bootstrap.bgk.a._bnf
                      field_954: number;
                      // 780 obf: bootstrap.bgk.a._zs
                      field_1495: number;
                      // 780 obf: bootstrap.bgk.a._dtu
                      field_1498: number;
                      // 780 obf: bootstrap.bgk.a._dtv
                      angle: number;
                      // 780 obf: bootstrap.bgk.a._fop
                      field_2586: boolean;
                      // 780 obf: bootstrap.bgk.a._mum
                      field_3721: boolean;
                      // 780 obf: bootstrap.bgk.a._fnh
                      field_3434: boolean;
                      // 780 obf: bootstrap.bgk.a._dts
                      field_2585: LocType | null;
                      // 780 obf: bootstrap.bgk.a._fng
                      field_3433: unknown;
                  }[]
                | Record<
                      number,
                      {
                          // 780 obf: bootstrap.bgk.a.level
                          level: number;
                          // 780 obf: bootstrap.bgk.a.x
                          x: number;
                          // 780 obf: bootstrap.bgk.a._bnf
                          field_954: number;
                          // 780 obf: bootstrap.bgk.a._zs
                          field_1495: number;
                          // 780 obf: bootstrap.bgk.a._dtu
                          field_1498: number;
                          // 780 obf: bootstrap.bgk.a._dtv
                          angle: number;
                          // 780 obf: bootstrap.bgk.a._fop
                          field_2586: boolean;
                          // 780 obf: bootstrap.bgk.a._mum
                          field_3721: boolean;
                          // 780 obf: bootstrap.bgk.a._fnh
                          field_3434: boolean;
                          // 780 obf: bootstrap.bgk.a._dts
                          field_2585: LocType | null;
                          // 780 obf: bootstrap.bgk.a._fng
                          field_3433: unknown;
                      }
                  >
                | null) = {};
        }
        let var2 = true;
        if (this.compositeMap === undefined) {
            this.field_3911[0] = this.method_3681(arg0, arg2, this.squareX, this.squareZ);
            if (this.field_3911[0] === null) {
                var2 = false;
            }
        } else {
            for (let var3 = 0; var3 < this.compositeMap.squareList.length; var3++) {
                if (this.field_3911[var3] !== null && this.field_3911[var3] !== undefined) {
                    continue;
                }
                this.field_3911[var3] = this.method_3681(
                    arg0,
                    arg2,
                    this.compositeMap.squareList[var3].squareX,
                    this.compositeMap.squareList[var3].squareZ
                );
                if (this.field_3911[var3] === null) {
                    var2 = false;
                }
            }
        }
        if (!var2) {
            return false;
        }
        let var4 = true;
        for (let var5 = 0; var5 < this.field_3911.length; var5++) {
            const var6:
                | {
                      // 780 obf: bootstrap.bgk.a.level
                      level: number;
                      // 780 obf: bootstrap.bgk.a.x
                      x: number;
                      // 780 obf: bootstrap.bgk.a._bnf
                      field_954: number;
                      // 780 obf: bootstrap.bgk.a._zs
                      field_1495: number;
                      // 780 obf: bootstrap.bgk.a._dtu
                      field_1498: number;
                      // 780 obf: bootstrap.bgk.a._dtv
                      angle: number;
                      // 780 obf: bootstrap.bgk.a._fop
                      field_2586: boolean;
                      // 780 obf: bootstrap.bgk.a._mum
                      field_3721: boolean;
                      // 780 obf: bootstrap.bgk.a._fnh
                      field_3434: boolean;
                      // 780 obf: bootstrap.bgk.a._dts
                      field_2585: LocType | null;
                      // 780 obf: bootstrap.bgk.a._fng
                      field_3433: unknown;
                  }[]
                | null = this.field_3911[var5];
            for (let var7 = 0; var7 < var6!.length; var7++) {
                const var8: {
                    // 780 obf: bootstrap.bgk.a.level
                    level: number;
                    // 780 obf: bootstrap.bgk.a.x
                    x: number;
                    // 780 obf: bootstrap.bgk.a._bnf
                    field_954: number;
                    // 780 obf: bootstrap.bgk.a._zs
                    field_1495: number;
                    // 780 obf: bootstrap.bgk.a._dtu
                    field_1498: number;
                    // 780 obf: bootstrap.bgk.a._dtv
                    angle: number;
                    // 780 obf: bootstrap.bgk.a._fop
                    field_2586: boolean;
                    // 780 obf: bootstrap.bgk.a._mum
                    field_3721: boolean;
                    // 780 obf: bootstrap.bgk.a._fnh
                    field_3434: boolean;
                    // 780 obf: bootstrap.bgk.a._dts
                    field_2585: LocType | null;
                    // 780 obf: bootstrap.bgk.a._fng
                    field_3433: unknown;
                } = var6![var7];
                if (var8.field_2585 === undefined || var8.field_2585 === null) {
                    var8.field_2585 = arg1.method_1446(Js5ConfigGroup_.field_332.field_327, var8.field_1495);
                    if (var8.field_2585 === undefined || var8.field_2585 === null) {
                        var4 = false;
                    }
                }
            }
        }
        if (!var4) {
            return false;
        }
        for (let var9 = 0; var9 < this.field_3913.length; var9++) {
            const var10 = this.field_3913[var9];
            const var11 = this.field_3912![var10.x * MapConstants.field_945 + var10.field_954];
            if (var11 === null || var11 === undefined) {
                continue;
            }
            var10.field_3433 = (var11.field_2585 as LocType).method_1937();
        }
        this.field_3912 = null;
        this.field_3913.length = 0;
        for (let var12 = 0; var12 < this.field_3911.length; var12++) {
            const var13:
                | {
                      // 780 obf: bootstrap.bgk.a.level
                      level: number;
                      // 780 obf: bootstrap.bgk.a.x
                      x: number;
                      // 780 obf: bootstrap.bgk.a._bnf
                      field_954: number;
                      // 780 obf: bootstrap.bgk.a._zs
                      field_1495: number;
                      // 780 obf: bootstrap.bgk.a._dtu
                      field_1498: number;
                      // 780 obf: bootstrap.bgk.a._dtv
                      angle: number;
                      // 780 obf: bootstrap.bgk.a._fop
                      field_2586: boolean;
                      // 780 obf: bootstrap.bgk.a._mum
                      field_3721: boolean;
                      // 780 obf: bootstrap.bgk.a._fnh
                      field_3434: boolean;
                      // 780 obf: bootstrap.bgk.a._dts
                      field_2585: LocType | null;
                      // 780 obf: bootstrap.bgk.a._fng
                      field_3433: unknown;
                  }[]
                | null = this.field_3911[var12];
            for (let var14 = 0; var14 < var13!.length; var14++) {
                const var15: {
                    // 780 obf: bootstrap.bgk.a.level
                    level: number;
                    // 780 obf: bootstrap.bgk.a.x
                    x: number;
                    // 780 obf: bootstrap.bgk.a._bnf
                    field_954: number;
                    // 780 obf: bootstrap.bgk.a._zs
                    field_1495: number;
                    // 780 obf: bootstrap.bgk.a._dtu
                    field_1498: number;
                    // 780 obf: bootstrap.bgk.a._dtv
                    angle: number;
                    // 780 obf: bootstrap.bgk.a._fop
                    field_2586: boolean;
                    // 780 obf: bootstrap.bgk.a._mum
                    field_3721: boolean;
                    // 780 obf: bootstrap.bgk.a._fnh
                    field_3434: boolean;
                    // 780 obf: bootstrap.bgk.a._dts
                    field_2585: LocType | null;
                    // 780 obf: bootstrap.bgk.a._fng
                    field_3433: unknown;
                } = var13![var14];
                const var16 = this.squareX * MapConstants.field_948 + var15.x;
                const var17 = this.squareZ * MapConstants.field_948 + var15.field_954;
                (var15 as typeof var15 & { field_1397: unknown }).field_1397 = var15.field_2585!.method_1970(
                    arg2,
                    var15.level,
                    var16,
                    var17,
                    var15.angle
                );
            }
        }
        if (this.compositeMap === undefined) {
            this.field_3705 = this.field_3911[0];
            for (let var18 = 0; var18 < this.field_3705!.length; var18++) {
                const var19: {
                    // 780 obf: bootstrap.bgk.a.level
                    level: number;
                    // 780 obf: bootstrap.bgk.a.x
                    x: number;
                    // 780 obf: bootstrap.bgk.a._bnf
                    field_954: number;
                    // 780 obf: bootstrap.bgk.a._zs
                    field_1495: number;
                    // 780 obf: bootstrap.bgk.a._dtu
                    field_1498: number;
                    // 780 obf: bootstrap.bgk.a._dtv
                    angle: number;
                    // 780 obf: bootstrap.bgk.a._fop
                    field_2586: boolean;
                    // 780 obf: bootstrap.bgk.a._mum
                    field_3721: boolean;
                    // 780 obf: bootstrap.bgk.a._fnh
                    field_3434: boolean;
                    // 780 obf: bootstrap.bgk.a._dts
                    field_2585: LocType | null;
                    // 780 obf: bootstrap.bgk.a._fng
                    field_3433: unknown;
                } = this.field_3705![var18];
                if (arg2.method_1437(this.squareX * MapConstants.field_948 + var19.x, this.squareZ * MapConstants.field_948 + var19.field_954)) {
                    var19.level--;
                }
            }
        } else {
            this.field_3705 = new Array<{
                // 780 obf: bootstrap.bgk.a.level
                level: number;
                // 780 obf: bootstrap.bgk.a.x
                x: number;
                // 780 obf: bootstrap.bgk.a._bnf
                field_954: number;
                // 780 obf: bootstrap.bgk.a._zs
                field_1495: number;
                // 780 obf: bootstrap.bgk.a._dtu
                field_1498: number;
                // 780 obf: bootstrap.bgk.a._dtv
                angle: number;
                // 780 obf: bootstrap.bgk.a._fop
                field_2586: boolean;
                // 780 obf: bootstrap.bgk.a._mum
                field_3721: boolean;
                // 780 obf: bootstrap.bgk.a._fnh
                field_3434: boolean;
                // 780 obf: bootstrap.bgk.a._dts
                field_2585: LocType | null;
                // 780 obf: bootstrap.bgk.a._fng
                field_3433: unknown;
            }>(0);
            for (let var20 = 0; var20 < MapConstants.field_389; var20++) {
                for (let var21 = 0; var21 < MapConstants.field_935; var21++) {
                    for (let var22 = 0; var22 < MapConstants.field_935; var22++) {
                        const var23 = this.compositeMap.clientCompositeZones[var20][var21][var22];
                        if (var23 !== undefined) {
                            const var24 = (var23.zoneX % MapConstants.field_935) * MapConstants.field_936;
                            const var25 = var24 + (MapConstants.field_936 - 1);
                            const var26 = (var23.zoneZ % MapConstants.field_935) * MapConstants.field_936;
                            const var27 = var26 + (MapConstants.field_936 - 1);
                            const var28:
                                | {
                                      // 780 obf: bootstrap.bgk.a.level
                                      level: number;
                                      // 780 obf: bootstrap.bgk.a.x
                                      x: number;
                                      // 780 obf: bootstrap.bgk.a._bnf
                                      field_954: number;
                                      // 780 obf: bootstrap.bgk.a._zs
                                      field_1495: number;
                                      // 780 obf: bootstrap.bgk.a._dtu
                                      field_1498: number;
                                      // 780 obf: bootstrap.bgk.a._dtv
                                      angle: number;
                                      // 780 obf: bootstrap.bgk.a._fop
                                      field_2586: boolean;
                                      // 780 obf: bootstrap.bgk.a._mum
                                      field_3721: boolean;
                                      // 780 obf: bootstrap.bgk.a._fnh
                                      field_3434: boolean;
                                      // 780 obf: bootstrap.bgk.a._dts
                                      field_2585: LocType | null;
                                      // 780 obf: bootstrap.bgk.a._fng
                                      field_3433: unknown;
                                  }[]
                                | null = this.field_3911[var23.squareIndex];
                            for (let var29 = 0; var29 < var28!.length; var29++) {
                                const var30: {
                                    // 780 obf: bootstrap.bgk.a.level
                                    level: number;
                                    // 780 obf: bootstrap.bgk.a.x
                                    x: number;
                                    // 780 obf: bootstrap.bgk.a._bnf
                                    field_954: number;
                                    // 780 obf: bootstrap.bgk.a._zs
                                    field_1495: number;
                                    // 780 obf: bootstrap.bgk.a._dtu
                                    field_1498: number;
                                    // 780 obf: bootstrap.bgk.a._dtv
                                    angle: number;
                                    // 780 obf: bootstrap.bgk.a._fop
                                    field_2586: boolean;
                                    // 780 obf: bootstrap.bgk.a._mum
                                    field_3721: boolean;
                                    // 780 obf: bootstrap.bgk.a._fnh
                                    field_3434: boolean;
                                    // 780 obf: bootstrap.bgk.a._dts
                                    field_2585: LocType | null;
                                    // 780 obf: bootstrap.bgk.a._fng
                                    field_3433: unknown;
                                } = var28![var29];
                                if (var30.level === var23.level && var30.x >= var24 && var30.x <= var25 && var30.field_954 >= var26 && var30.field_954 <= var27) {
                                    const var31 = var30.x % MapConstants.field_936;
                                    const var32 = var30.field_954 % MapConstants.field_936;
                                    const var33 = RegionRotate.method_3561(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.field_2585!.method_1916(0),
                                        var30.field_2585!.method_1917(0),
                                        var30.angle
                                    );
                                    const var34 = RegionRotate.method_3562(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.field_2585!.method_1916(0),
                                        var30.field_2585!.method_1917(0),
                                        var30.angle
                                    );
                                    const var35 = var21 * MapConstants.field_936 + var33;
                                    const var36 = var22 * MapConstants.field_936 + var34;
                                    let var37 = var20;
                                    if (arg2.method_1437(this.squareX * MapConstants.field_948 + var35, this.squareZ * MapConstants.field_948 + var36)) {
                                        var37--;
                                    }
                                    (this.field_3705.push as ((arg0: unknown) => number) & typeof this.field_3705.push)({
                                        level: var37,
                                        x: var35,
                                        field_954: var36,
                                        field_1495: var30.field_1495,
                                        field_1498: var30.field_1498,
                                        angle: (var30.angle + var23.zoneAngle) & 3,
                                        field_2586: var30.field_2586,
                                        field_3721: var30.field_3721,
                                        field_1397: (var30 as typeof var30 & { field_1397: unknown }).field_1397,
                                        field_2585: var30.field_2585,
                                        field_3433: var30.field_3433,
                                        field_3434: var30.field_3434
                                    });
                                }
                            }
                        }
                    }
                }
            }
        }
        this.field_3911 = null;
        return true;
    }

    // 780 obf: bootstrap.bgk._iq
    method_607(): void {
        this.field_3705 = null;
        this.field_3911 = null;
    }

    // 780 obf: bootstrap.bgk._muo
    method_3681(
        arg0: {
            // 780 obf: bootstrap._srg
            method_539: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: LinkMap,
        arg2: number,
        arg3: number
    ):
        | {
              // 780 obf: bootstrap.bgk.a.level
              level: number;
              // 780 obf: bootstrap.bgk.a.x
              x: number;
              // 780 obf: bootstrap.bgk.a._bnf
              field_954: number;
              // 780 obf: bootstrap.bgk.a._zs
              field_1495: number;
              // 780 obf: bootstrap.bgk.a._dtu
              field_1498: number;
              // 780 obf: bootstrap.bgk.a._dtv
              angle: number;
              // 780 obf: bootstrap.bgk.a._fop
              field_2586: boolean;
              // 780 obf: bootstrap.bgk.a._mum
              field_3721: boolean;
              // 780 obf: bootstrap.bgk.a._fnh
              field_3434: boolean;
              // 780 obf: bootstrap.bgk.a._dts
              field_2585: LocType | null;
              // 780 obf: bootstrap.bgk.a._fng
              field_3433: unknown;
          }[]
        | null {
        const var1 = arg2 | (arg3 << 7);
        let var2 = true;
        if (arg0.method_539(Js5Archive.field_875, var1, MapFileType.field_3458) === false) {
            var2 = false;
        }
        if (arg0.method_539(Js5Archive.field_875, var1, MapFileType.field_3459) === false) {
            var2 = false;
        }
        if (!var2) {
            return null;
        } else {
            const var3 = new Array<{
                // 780 obf: bootstrap.bgk.a.level
                level: number;
                // 780 obf: bootstrap.bgk.a.x
                x: number;
                // 780 obf: bootstrap.bgk.a._bnf
                field_954: number;
                // 780 obf: bootstrap.bgk.a._zs
                field_1495: number;
                // 780 obf: bootstrap.bgk.a._dtu
                field_1498: number;
                // 780 obf: bootstrap.bgk.a._dtv
                angle: number;
                // 780 obf: bootstrap.bgk.a._fop
                field_2586: boolean;
                // 780 obf: bootstrap.bgk.a._mum
                field_3721: boolean;
                // 780 obf: bootstrap.bgk.a._fnh
                field_3434: boolean;
                // 780 obf: bootstrap.bgk.a._dts
                field_2585: LocType | null;
                // 780 obf: bootstrap.bgk.a._fng
                field_3433: unknown;
            }>(0);
            this.method_3682(arg0, arg1, var1, MapFileType.field_3458, var3, false);
            this.method_3682(arg0, arg1, var1, MapFileType.field_3459, var3, true);
            return var3;
        }
    }

    // 780 obf: bootstrap.bgk._mup
    method_3682(
        arg0: {
            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: {
            // 780 obf: bootstrap.bgk.a.level
            level: number;
            // 780 obf: bootstrap.bgk.a.x
            x: number;
            // 780 obf: bootstrap.bgk.a._bnf
            field_954: number;
            // 780 obf: bootstrap.bgk.a._zs
            field_1495: number;
            // 780 obf: bootstrap.bgk.a._dtu
            field_1498: number;
            // 780 obf: bootstrap.bgk.a._dtv
            angle: number;
            // 780 obf: bootstrap.bgk.a._fop
            field_2586: boolean;
            // 780 obf: bootstrap.bgk.a._mum
            field_3721: boolean;
            // 780 obf: bootstrap.bgk.a._fnh
            field_3434: boolean;
            // 780 obf: bootstrap.bgk.a._dts
            field_2585: LocType | null;
            // 780 obf: bootstrap.bgk.a._fng
            field_3433: unknown;
        }[],
        arg5: boolean
    ): undefined {
        const var1 = arg0.getFile(Js5Archive.field_875, arg2, arg3, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            return;
        }
        let var2 = -1;
        while (true) {
            let var3 = 0;
            let var4 = var1.method_306();
            while (var4 === 32767) {
                var3 += var4;
                var4 = var1.method_306();
            }
            var3 += var4;
            if (var3 === 0) {
                break;
            }
            var2 += var3;
            let var5 = 0;
            while (true) {
                const var6 = var1.method_306();
                if (var6 === 0) {
                    break;
                }
                var5 += var6 - 1;
                const var7 = var5 & 63;
                const var8 = (var5 >> 6) & 63;
                const var9 = var5 >> 12;
                const var10 = var1.g1();
                const var11 = var10 >> 2;
                const var12 = new method_4941(
                    var9,
                    var8,
                    var7,
                    var2,
                    var11,
                    var10 & 3,
                    var11 === LocShape.field_1513,
                    !arg5,
                    var11 === LocShape.field_1520
                );
                arg4.push(var12);
                if (LocShape.isWall(var11)) {
                    this.field_3912![var8 * MapConstants.field_945 + var7] = var12;
                }
                if (LocShape.isWallDecorOffset(var11) || var12.field_3434) {
                    this.field_3913.push(var12);
                }
                if (var11 === LocShape.field_1513) {
                    arg4.push(new method_4941(var9, var8, var7, var2, var11, (var10 + 1) & 3, false, !arg5, false));
                } else if (var11 === LocShape.field_1520) {
                    arg4.push(new method_4941(var9, var8, var7, var2, var11, (var10 + 2) & 3, false, !arg5, false));
                }
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.bgk.a
method_4941 = function initializeLocationLoaderAInstance(
    this: {
        // 780 obf: bootstrap.bgk.a.level
        level: number;
        // 780 obf: bootstrap.bgk.a.x
        x: number;
        // 780 obf: bootstrap.bgk.a._bnf
        field_954: number;
        // 780 obf: bootstrap.bgk.a._zs
        field_1495: number;
        // 780 obf: bootstrap.bgk.a._dtu
        field_1498: number;
        // 780 obf: bootstrap.bgk.a._dtv
        angle: number;
        // 780 obf: bootstrap.bgk.a._fop
        field_2586: boolean;
        // 780 obf: bootstrap.bgk.a._mum
        field_3721: boolean;
        // 780 obf: bootstrap.bgk.a._fnh
        field_3434: boolean;
        // 780 obf: bootstrap.bgk.a._dts
        field_2585: LocType | null;
        // 780 obf: bootstrap.bgk.a._fng
        field_3433: unknown;
    },
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: boolean,
    arg7: boolean,
    arg8: boolean
): void {
    this.level = arg0;
    this.x = arg1;
    this.field_954 = arg2;
    this.field_1495 = arg3;
    this.field_1498 = arg4;
    this.angle = arg5;
    this.field_2586 = arg6;
    this.field_3721 = arg7;
    this.field_3434 = arg8;
    this.field_2585 = null;
    this.field_3433 = undefined;
} as {
    // 780 obf: bootstrap.bgk.a.<init>
    new (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean,
        arg7: boolean,
        arg8: boolean
    ): {
        // 780 obf: bootstrap.bgk.a.level
        level: number;
        // 780 obf: bootstrap.bgk.a.x
        x: number;
        // 780 obf: bootstrap.bgk.a._bnf
        field_954: number;
        // 780 obf: bootstrap.bgk.a._zs
        field_1495: number;
        // 780 obf: bootstrap.bgk.a._dtu
        field_1498: number;
        // 780 obf: bootstrap.bgk.a._dtv
        angle: number;
        // 780 obf: bootstrap.bgk.a._fop
        field_2586: boolean;
        // 780 obf: bootstrap.bgk.a._mum
        field_3721: boolean;
        // 780 obf: bootstrap.bgk.a._fnh
        field_3434: boolean;
        // 780 obf: bootstrap.bgk.a._dts
        field_2585: LocType | null;
        // 780 obf: bootstrap.bgk.a._fng
        field_3433: unknown;
    };

    // 780 obf: bootstrap.bgk.a.<init>
    (
        this: {
            // 780 obf: bootstrap.bgk.a.level
            level: number;
            // 780 obf: bootstrap.bgk.a.x
            x: number;
            // 780 obf: bootstrap.bgk.a._bnf
            field_954: number;
            // 780 obf: bootstrap.bgk.a._zs
            field_1495: number;
            // 780 obf: bootstrap.bgk.a._dtu
            field_1498: number;
            // 780 obf: bootstrap.bgk.a._dtv
            angle: number;
            // 780 obf: bootstrap.bgk.a._fop
            field_2586: boolean;
            // 780 obf: bootstrap.bgk.a._mum
            field_3721: boolean;
            // 780 obf: bootstrap.bgk.a._fnh
            field_3434: boolean;
            // 780 obf: bootstrap.bgk.a._dts
            field_2585: LocType | null;
            // 780 obf: bootstrap.bgk.a._fng
            field_3433: unknown;
        },
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean,
        arg7: boolean,
        arg8: boolean
    ): void;
    // 780 obf: bootstrap.bgk.a.prototype
    prototype: object;
};
