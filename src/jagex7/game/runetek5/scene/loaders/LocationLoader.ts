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

// 831 obf: bootstrap.bto.a

// 831 obf: bootstrap.bto.a

// 831 obf: bootstrap.bto.a
let method_4882: {
    // 831 obf: bootstrap.bto.a.<init>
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
        // 831 obf: bootstrap.bto.a.level
        level: number;
        // 831 obf: bootstrap.bto.a.x
        x: number;
        // 831 obf: bootstrap.bto.a._bob
        field_1989: number;
        // 831 obf: bootstrap.bto.a._bak
        field_2378: number;
        // 831 obf: bootstrap.bto.a._dwi
        field_2381: number;
        // 831 obf: bootstrap.bto.a._dwj
        angle: number;
        // 831 obf: bootstrap.bto.a._fvg
        field_3544: boolean;
        // 831 obf: bootstrap.bto.a._npf
        field_3788: boolean;
        // 831 obf: bootstrap.bto.a._fty
        field_3547: boolean;
        // 831 obf: bootstrap.bto.a._dwg
        field_2934: LocType | null;
        // 831 obf: bootstrap.bto.a._ftw
        field_3546: unknown;
    };

    // 831 obf: bootstrap.bto.a.<init>
    (
        this: {
            // 831 obf: bootstrap.bto.a.level
            level: number;
            // 831 obf: bootstrap.bto.a.x
            x: number;
            // 831 obf: bootstrap.bto.a._bob
            field_1989: number;
            // 831 obf: bootstrap.bto.a._bak
            field_2378: number;
            // 831 obf: bootstrap.bto.a._dwi
            field_2381: number;
            // 831 obf: bootstrap.bto.a._dwj
            angle: number;
            // 831 obf: bootstrap.bto.a._fvg
            field_3544: boolean;
            // 831 obf: bootstrap.bto.a._npf
            field_3788: boolean;
            // 831 obf: bootstrap.bto.a._fty
            field_3547: boolean;
            // 831 obf: bootstrap.bto.a._dwg
            field_2934: LocType | null;
            // 831 obf: bootstrap.bto.a._ftw
            field_3546: unknown;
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
    // 831 obf: bootstrap.bto.a.prototype
    prototype: object;
};

// 831 obf: bootstrap.bto
export class LocationLoader {
    // 831 obf: bootstrap.bto._cux
    squareX: number;
    // 831 obf: bootstrap.bto._cuy
    squareZ: number;
    // 831 obf: bootstrap.bto._fgd
    readonly compositeMap:
        | {
              squareList: { squareX: number; squareZ: number }[];
              clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
          }
        | undefined;
    // 831 obf: bootstrap.bto._ivn
    field_3777:
        | {
              // 831 obf: bootstrap.bto.a.level
              level: number;
              // 831 obf: bootstrap.bto.a.x
              x: number;
              // 831 obf: bootstrap.bto.a._bob
              field_1989: number;
              // 831 obf: bootstrap.bto.a._bak
              field_2378: number;
              // 831 obf: bootstrap.bto.a._dwi
              field_2381: number;
              // 831 obf: bootstrap.bto.a._dwj
              angle: number;
              // 831 obf: bootstrap.bto.a._fvg
              field_3544: boolean;
              // 831 obf: bootstrap.bto.a._npf
              field_3788: boolean;
              // 831 obf: bootstrap.bto.a._fty
              field_3547: boolean;
              // 831 obf: bootstrap.bto.a._dwg
              field_2934: LocType | null;
              // 831 obf: bootstrap.bto.a._ftw
              field_3546: unknown;
          }[]
        | null;
    // 831 obf: bootstrap.bto._nox
    private field_3824:
        | (
              | {
                    // 831 obf: bootstrap.bto.a.level
                    level: number;
                    // 831 obf: bootstrap.bto.a.x
                    x: number;
                    // 831 obf: bootstrap.bto.a._bob
                    field_1989: number;
                    // 831 obf: bootstrap.bto.a._bak
                    field_2378: number;
                    // 831 obf: bootstrap.bto.a._dwi
                    field_2381: number;
                    // 831 obf: bootstrap.bto.a._dwj
                    angle: number;
                    // 831 obf: bootstrap.bto.a._fvg
                    field_3544: boolean;
                    // 831 obf: bootstrap.bto.a._npf
                    field_3788: boolean;
                    // 831 obf: bootstrap.bto.a._fty
                    field_3547: boolean;
                    // 831 obf: bootstrap.bto.a._dwg
                    field_2934: LocType | null;
                    // 831 obf: bootstrap.bto.a._ftw
                    field_3546: unknown;
                }[]
              | null
          )[]
        | null;
    // 831 obf: bootstrap.bto._noz
    private field_3825:
        | {
              // 831 obf: bootstrap.bto.a.level
              level: number;
              // 831 obf: bootstrap.bto.a.x
              x: number;
              // 831 obf: bootstrap.bto.a._bob
              field_1989: number;
              // 831 obf: bootstrap.bto.a._bak
              field_2378: number;
              // 831 obf: bootstrap.bto.a._dwi
              field_2381: number;
              // 831 obf: bootstrap.bto.a._dwj
              angle: number;
              // 831 obf: bootstrap.bto.a._fvg
              field_3544: boolean;
              // 831 obf: bootstrap.bto.a._npf
              field_3788: boolean;
              // 831 obf: bootstrap.bto.a._fty
              field_3547: boolean;
              // 831 obf: bootstrap.bto.a._dwg
              field_2934: LocType | null;
              // 831 obf: bootstrap.bto.a._ftw
              field_3546: unknown;
          }[]
        | null;
    // 831 obf: bootstrap.bto._npb
    private readonly field_3826: {
        // 831 obf: bootstrap.bto.a.level
        level: number;
        // 831 obf: bootstrap.bto.a.x
        x: number;
        // 831 obf: bootstrap.bto.a._bob
        field_1989: number;
        // 831 obf: bootstrap.bto.a._bak
        field_2378: number;
        // 831 obf: bootstrap.bto.a._dwi
        field_2381: number;
        // 831 obf: bootstrap.bto.a._dwj
        angle: number;
        // 831 obf: bootstrap.bto.a._fvg
        field_3544: boolean;
        // 831 obf: bootstrap.bto.a._npf
        field_3788: boolean;
        // 831 obf: bootstrap.bto.a._fty
        field_3547: boolean;
        // 831 obf: bootstrap.bto.a._dwg
        field_2934: LocType | null;
        // 831 obf: bootstrap.bto.a._ftw
        field_3546: unknown;
    }[];

    // 831 obf: bootstrap.bto.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._cux
        squareX: number | undefined;
        // 831 obf: bootstrap._cuy
        squareZ: number | undefined;
        // 831 obf: bootstrap._fgd
        compositeMap: {
            squareList: { squareX: number; squareZ: number }[];
            clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
        };
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('542 ');
        }

        this.field_3777 = null;
        this.field_3824 = null;
        this.field_3825 = null;
        this.field_3826 = [];
        this.squareX = arg0.squareX;
        this.squareZ = arg0.squareZ;
        this.compositeMap = arg0.compositeMap;
    }

    // 831 obf: bootstrap.bto._npe
    method_2465():
        | {
              // 831 obf: bootstrap.bto.a.level
              level: number;
              // 831 obf: bootstrap.bto.a.x
              x: number;
              // 831 obf: bootstrap.bto.a._bob
              field_1989: number;
              // 831 obf: bootstrap.bto.a._bak
              field_2378: number;
              // 831 obf: bootstrap.bto.a._dwi
              field_2381: number;
              // 831 obf: bootstrap.bto.a._dwj
              angle: number;
              // 831 obf: bootstrap.bto.a._fvg
              field_3544: boolean;
              // 831 obf: bootstrap.bto.a._npf
              field_3788: boolean;
              // 831 obf: bootstrap.bto.a._fty
              field_3547: boolean;
              // 831 obf: bootstrap.bto.a._dwg
              field_2934: LocType | null;
              // 831 obf: bootstrap.bto.a._ftw
              field_3546: unknown;
          }[]
        | null {
        return this.field_3777;
    }

    // 831 obf: bootstrap.bto._fgf
    method_1906(): boolean {
        return this.field_3777 !== null;
    }

    // 831 obf: bootstrap.bto.load
    load(
        arg0: {
            // 831 obf: bootstrap._uau
            method_834: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: {
            // 831 obf: bootstrap._equ
            method_1483: (arg0: number, arg1: number) => LocType;
        },
        arg2: LinkMap
    ): boolean {
        let var1 = 1;
        if (this.compositeMap !== undefined) {
            var1 = this.compositeMap.squareList.length;
        }
        if (this.field_3824 === null) {
            this.field_3824 = new Array<
                | {
                      // 831 obf: bootstrap.bto.a.level
                      level: number;
                      // 831 obf: bootstrap.bto.a.x
                      x: number;
                      // 831 obf: bootstrap.bto.a._bob
                      field_1989: number;
                      // 831 obf: bootstrap.bto.a._bak
                      field_2378: number;
                      // 831 obf: bootstrap.bto.a._dwi
                      field_2381: number;
                      // 831 obf: bootstrap.bto.a._dwj
                      angle: number;
                      // 831 obf: bootstrap.bto.a._fvg
                      field_3544: boolean;
                      // 831 obf: bootstrap.bto.a._npf
                      field_3788: boolean;
                      // 831 obf: bootstrap.bto.a._fty
                      field_3547: boolean;
                      // 831 obf: bootstrap.bto.a._dwg
                      field_2934: LocType | null;
                      // 831 obf: bootstrap.bto.a._ftw
                      field_3546: unknown;
                  }[]
                | null
            >(var1);
        }
        if (this.field_3825 === null) {
            (this.field_3825 as
                | {
                      // 831 obf: bootstrap.bto.a.level
                      level: number;
                      // 831 obf: bootstrap.bto.a.x
                      x: number;
                      // 831 obf: bootstrap.bto.a._bob
                      field_1989: number;
                      // 831 obf: bootstrap.bto.a._bak
                      field_2378: number;
                      // 831 obf: bootstrap.bto.a._dwi
                      field_2381: number;
                      // 831 obf: bootstrap.bto.a._dwj
                      angle: number;
                      // 831 obf: bootstrap.bto.a._fvg
                      field_3544: boolean;
                      // 831 obf: bootstrap.bto.a._npf
                      field_3788: boolean;
                      // 831 obf: bootstrap.bto.a._fty
                      field_3547: boolean;
                      // 831 obf: bootstrap.bto.a._dwg
                      field_2934: LocType | null;
                      // 831 obf: bootstrap.bto.a._ftw
                      field_3546: unknown;
                  }[]
                | Record<
                      number,
                      {
                          // 831 obf: bootstrap.bto.a.level
                          level: number;
                          // 831 obf: bootstrap.bto.a.x
                          x: number;
                          // 831 obf: bootstrap.bto.a._bob
                          field_1989: number;
                          // 831 obf: bootstrap.bto.a._bak
                          field_2378: number;
                          // 831 obf: bootstrap.bto.a._dwi
                          field_2381: number;
                          // 831 obf: bootstrap.bto.a._dwj
                          angle: number;
                          // 831 obf: bootstrap.bto.a._fvg
                          field_3544: boolean;
                          // 831 obf: bootstrap.bto.a._npf
                          field_3788: boolean;
                          // 831 obf: bootstrap.bto.a._fty
                          field_3547: boolean;
                          // 831 obf: bootstrap.bto.a._dwg
                          field_2934: LocType | null;
                          // 831 obf: bootstrap.bto.a._ftw
                          field_3546: unknown;
                      }
                  >
                | null) = {};
        }
        let var2 = true;
        if (this.compositeMap === undefined) {
            this.field_3824[0] = this.method_3452(arg0, arg2, this.squareX, this.squareZ);
            if (this.field_3824[0] === null) {
                var2 = false;
            }
        } else {
            for (let var3 = 0; var3 < this.compositeMap.squareList.length; var3++) {
                if (this.field_3824[var3] !== null && this.field_3824[var3] !== undefined) {
                    continue;
                }
                this.field_3824[var3] = this.method_3452(
                    arg0,
                    arg2,
                    this.compositeMap.squareList[var3].squareX,
                    this.compositeMap.squareList[var3].squareZ
                );
                if (this.field_3824[var3] === null) {
                    var2 = false;
                }
            }
        }
        if (!var2) {
            return false;
        }
        let var4 = true;
        for (let var5 = 0; var5 < this.field_3824.length; var5++) {
            const var6:
                | {
                      // 831 obf: bootstrap.bto.a.level
                      level: number;
                      // 831 obf: bootstrap.bto.a.x
                      x: number;
                      // 831 obf: bootstrap.bto.a._bob
                      field_1989: number;
                      // 831 obf: bootstrap.bto.a._bak
                      field_2378: number;
                      // 831 obf: bootstrap.bto.a._dwi
                      field_2381: number;
                      // 831 obf: bootstrap.bto.a._dwj
                      angle: number;
                      // 831 obf: bootstrap.bto.a._fvg
                      field_3544: boolean;
                      // 831 obf: bootstrap.bto.a._npf
                      field_3788: boolean;
                      // 831 obf: bootstrap.bto.a._fty
                      field_3547: boolean;
                      // 831 obf: bootstrap.bto.a._dwg
                      field_2934: LocType | null;
                      // 831 obf: bootstrap.bto.a._ftw
                      field_3546: unknown;
                  }[]
                | null = this.field_3824[var5];
            for (let var7 = 0; var7 < var6!.length; var7++) {
                const var8: {
                    // 831 obf: bootstrap.bto.a.level
                    level: number;
                    // 831 obf: bootstrap.bto.a.x
                    x: number;
                    // 831 obf: bootstrap.bto.a._bob
                    field_1989: number;
                    // 831 obf: bootstrap.bto.a._bak
                    field_2378: number;
                    // 831 obf: bootstrap.bto.a._dwi
                    field_2381: number;
                    // 831 obf: bootstrap.bto.a._dwj
                    angle: number;
                    // 831 obf: bootstrap.bto.a._fvg
                    field_3544: boolean;
                    // 831 obf: bootstrap.bto.a._npf
                    field_3788: boolean;
                    // 831 obf: bootstrap.bto.a._fty
                    field_3547: boolean;
                    // 831 obf: bootstrap.bto.a._dwg
                    field_2934: LocType | null;
                    // 831 obf: bootstrap.bto.a._ftw
                    field_3546: unknown;
                } = var6![var7];
                if (var8.field_2934 === undefined || var8.field_2934 === null) {
                    var8.field_2934 = arg1.method_1483(Js5ConfigGroup_.field_1272.field_1267, var8.field_2378);
                    if (var8.field_2934 === undefined || var8.field_2934 === null) {
                        var4 = false;
                    }
                }
            }
        }
        if (!var4) {
            return false;
        }
        for (let var9 = 0; var9 < this.field_3826.length; var9++) {
            const var10 = this.field_3826[var9];
            const var11 = this.field_3825![var10.x * MapConstants.field_920 + var10.field_1989];
            if (var11 === null || var11 === undefined) {
                continue;
            }
            var10.field_3546 = (var11.field_2934 as LocType).method_3454();
        }
        this.field_3825 = null;
        this.field_3826.length = 0;
        for (let var12 = 0; var12 < this.field_3824.length; var12++) {
            const var13:
                | {
                      // 831 obf: bootstrap.bto.a.level
                      level: number;
                      // 831 obf: bootstrap.bto.a.x
                      x: number;
                      // 831 obf: bootstrap.bto.a._bob
                      field_1989: number;
                      // 831 obf: bootstrap.bto.a._bak
                      field_2378: number;
                      // 831 obf: bootstrap.bto.a._dwi
                      field_2381: number;
                      // 831 obf: bootstrap.bto.a._dwj
                      angle: number;
                      // 831 obf: bootstrap.bto.a._fvg
                      field_3544: boolean;
                      // 831 obf: bootstrap.bto.a._npf
                      field_3788: boolean;
                      // 831 obf: bootstrap.bto.a._fty
                      field_3547: boolean;
                      // 831 obf: bootstrap.bto.a._dwg
                      field_2934: LocType | null;
                      // 831 obf: bootstrap.bto.a._ftw
                      field_3546: unknown;
                  }[]
                | null = this.field_3824[var12];
            for (let var14 = 0; var14 < var13!.length; var14++) {
                const var15: {
                    // 831 obf: bootstrap.bto.a.level
                    level: number;
                    // 831 obf: bootstrap.bto.a.x
                    x: number;
                    // 831 obf: bootstrap.bto.a._bob
                    field_1989: number;
                    // 831 obf: bootstrap.bto.a._bak
                    field_2378: number;
                    // 831 obf: bootstrap.bto.a._dwi
                    field_2381: number;
                    // 831 obf: bootstrap.bto.a._dwj
                    angle: number;
                    // 831 obf: bootstrap.bto.a._fvg
                    field_3544: boolean;
                    // 831 obf: bootstrap.bto.a._npf
                    field_3788: boolean;
                    // 831 obf: bootstrap.bto.a._fty
                    field_3547: boolean;
                    // 831 obf: bootstrap.bto.a._dwg
                    field_2934: LocType | null;
                    // 831 obf: bootstrap.bto.a._ftw
                    field_3546: unknown;
                } = var13![var14];
                const var16 = this.squareX * MapConstants.field_923 + var15.x;
                const var17 = this.squareZ * MapConstants.field_923 + var15.field_1989;
                (var15 as typeof var15 & { field_2160: unknown }).field_2160 = var15.field_2934!.method_2477(
                    arg2,
                    var15.level,
                    var16,
                    var17,
                    var15.angle
                );
            }
        }
        if (this.compositeMap === undefined) {
            this.field_3777 = this.field_3824[0];
            for (let var18 = 0; var18 < this.field_3777!.length; var18++) {
                const var19: {
                    // 831 obf: bootstrap.bto.a.level
                    level: number;
                    // 831 obf: bootstrap.bto.a.x
                    x: number;
                    // 831 obf: bootstrap.bto.a._bob
                    field_1989: number;
                    // 831 obf: bootstrap.bto.a._bak
                    field_2378: number;
                    // 831 obf: bootstrap.bto.a._dwi
                    field_2381: number;
                    // 831 obf: bootstrap.bto.a._dwj
                    angle: number;
                    // 831 obf: bootstrap.bto.a._fvg
                    field_3544: boolean;
                    // 831 obf: bootstrap.bto.a._npf
                    field_3788: boolean;
                    // 831 obf: bootstrap.bto.a._fty
                    field_3547: boolean;
                    // 831 obf: bootstrap.bto.a._dwg
                    field_2934: LocType | null;
                    // 831 obf: bootstrap.bto.a._ftw
                    field_3546: unknown;
                } = this.field_3777![var18];
                if (arg2.method_1680(this.squareX * MapConstants.field_923 + var19.x, this.squareZ * MapConstants.field_923 + var19.field_1989)) {
                    var19.level--;
                }
            }
        } else {
            this.field_3777 = new Array<{
                // 831 obf: bootstrap.bto.a.level
                level: number;
                // 831 obf: bootstrap.bto.a.x
                x: number;
                // 831 obf: bootstrap.bto.a._bob
                field_1989: number;
                // 831 obf: bootstrap.bto.a._bak
                field_2378: number;
                // 831 obf: bootstrap.bto.a._dwi
                field_2381: number;
                // 831 obf: bootstrap.bto.a._dwj
                angle: number;
                // 831 obf: bootstrap.bto.a._fvg
                field_3544: boolean;
                // 831 obf: bootstrap.bto.a._npf
                field_3788: boolean;
                // 831 obf: bootstrap.bto.a._fty
                field_3547: boolean;
                // 831 obf: bootstrap.bto.a._dwg
                field_2934: LocType | null;
                // 831 obf: bootstrap.bto.a._ftw
                field_3546: unknown;
            }>(0);
            for (let var20 = 0; var20 < MapConstants.field_649; var20++) {
                for (let var21 = 0; var21 < MapConstants.field_910; var21++) {
                    for (let var22 = 0; var22 < MapConstants.field_910; var22++) {
                        const var23 = this.compositeMap.clientCompositeZones[var20][var21][var22];
                        if (var23 !== undefined) {
                            const var24 = (var23.zoneX % MapConstants.field_910) * MapConstants.field_911;
                            const var25 = var24 + (MapConstants.field_911 - 1);
                            const var26 = (var23.zoneZ % MapConstants.field_910) * MapConstants.field_911;
                            const var27 = var26 + (MapConstants.field_911 - 1);
                            const var28:
                                | {
                                      // 831 obf: bootstrap.bto.a.level
                                      level: number;
                                      // 831 obf: bootstrap.bto.a.x
                                      x: number;
                                      // 831 obf: bootstrap.bto.a._bob
                                      field_1989: number;
                                      // 831 obf: bootstrap.bto.a._bak
                                      field_2378: number;
                                      // 831 obf: bootstrap.bto.a._dwi
                                      field_2381: number;
                                      // 831 obf: bootstrap.bto.a._dwj
                                      angle: number;
                                      // 831 obf: bootstrap.bto.a._fvg
                                      field_3544: boolean;
                                      // 831 obf: bootstrap.bto.a._npf
                                      field_3788: boolean;
                                      // 831 obf: bootstrap.bto.a._fty
                                      field_3547: boolean;
                                      // 831 obf: bootstrap.bto.a._dwg
                                      field_2934: LocType | null;
                                      // 831 obf: bootstrap.bto.a._ftw
                                      field_3546: unknown;
                                  }[]
                                | null = this.field_3824[var23.squareIndex];
                            for (let var29 = 0; var29 < var28!.length; var29++) {
                                const var30: {
                                    // 831 obf: bootstrap.bto.a.level
                                    level: number;
                                    // 831 obf: bootstrap.bto.a.x
                                    x: number;
                                    // 831 obf: bootstrap.bto.a._bob
                                    field_1989: number;
                                    // 831 obf: bootstrap.bto.a._bak
                                    field_2378: number;
                                    // 831 obf: bootstrap.bto.a._dwi
                                    field_2381: number;
                                    // 831 obf: bootstrap.bto.a._dwj
                                    angle: number;
                                    // 831 obf: bootstrap.bto.a._fvg
                                    field_3544: boolean;
                                    // 831 obf: bootstrap.bto.a._npf
                                    field_3788: boolean;
                                    // 831 obf: bootstrap.bto.a._fty
                                    field_3547: boolean;
                                    // 831 obf: bootstrap.bto.a._dwg
                                    field_2934: LocType | null;
                                    // 831 obf: bootstrap.bto.a._ftw
                                    field_3546: unknown;
                                } = var28![var29];
                                if (var30.level === var23.level && var30.x >= var24 && var30.x <= var25 && var30.field_1989 >= var26 && var30.field_1989 <= var27) {
                                    const var31 = var30.x % MapConstants.field_911;
                                    const var32 = var30.field_1989 % MapConstants.field_911;
                                    const var33 = RegionRotate.method_2880(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.field_2934!.method_2470(0),
                                        var30.field_2934!.method_2471(0),
                                        var30.angle
                                    );
                                    const var34 = RegionRotate.method_2881(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.field_2934!.method_2470(0),
                                        var30.field_2934!.method_2471(0),
                                        var30.angle
                                    );
                                    const var35 = var21 * MapConstants.field_911 + var33;
                                    const var36 = var22 * MapConstants.field_911 + var34;
                                    let var37 = var20;
                                    if (arg2.method_1680(this.squareX * MapConstants.field_923 + var35, this.squareZ * MapConstants.field_923 + var36)) {
                                        var37--;
                                    }
                                    (this.field_3777.push as ((arg0: unknown) => number) & typeof this.field_3777.push)({
                                        level: var37,
                                        x: var35,
                                        field_1989: var36,
                                        field_2378: var30.field_2378,
                                        field_2381: var30.field_2381,
                                        angle: (var30.angle + var23.zoneAngle) & 3,
                                        field_3544: var30.field_3544,
                                        field_3788: var30.field_3788,
                                        field_2160: (var30 as typeof var30 & { field_2160: unknown }).field_2160,
                                        field_2934: var30.field_2934,
                                        field_3546: var30.field_3546,
                                        field_3547: var30.field_3547
                                    });
                                }
                            }
                        }
                    }
                }
            }
        }
        this.field_3824 = null;
        return true;
    }

    // 831 obf: bootstrap.bto._je
    method_420(): void {
        this.field_3777 = null;
        this.field_3824 = null;
    }

    // 831 obf: bootstrap.bto._npg
    method_3452(
        arg0: {
            // 831 obf: bootstrap._uau
            method_834: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: LinkMap,
        arg2: number,
        arg3: number
    ):
        | {
              // 831 obf: bootstrap.bto.a.level
              level: number;
              // 831 obf: bootstrap.bto.a.x
              x: number;
              // 831 obf: bootstrap.bto.a._bob
              field_1989: number;
              // 831 obf: bootstrap.bto.a._bak
              field_2378: number;
              // 831 obf: bootstrap.bto.a._dwi
              field_2381: number;
              // 831 obf: bootstrap.bto.a._dwj
              angle: number;
              // 831 obf: bootstrap.bto.a._fvg
              field_3544: boolean;
              // 831 obf: bootstrap.bto.a._npf
              field_3788: boolean;
              // 831 obf: bootstrap.bto.a._fty
              field_3547: boolean;
              // 831 obf: bootstrap.bto.a._dwg
              field_2934: LocType | null;
              // 831 obf: bootstrap.bto.a._ftw
              field_3546: unknown;
          }[]
        | null {
        const var1 = arg2 | (arg3 << 7);
        let var2 = true;
        if (arg0.method_834(Js5Archive.field_1062, var1, MapFileType.field_3425) === false) {
            var2 = false;
        }
        if (arg0.method_834(Js5Archive.field_1062, var1, MapFileType.field_3426) === false) {
            var2 = false;
        }
        if (!var2) {
            return null;
        } else {
            const var3 = new Array<{
                // 831 obf: bootstrap.bto.a.level
                level: number;
                // 831 obf: bootstrap.bto.a.x
                x: number;
                // 831 obf: bootstrap.bto.a._bob
                field_1989: number;
                // 831 obf: bootstrap.bto.a._bak
                field_2378: number;
                // 831 obf: bootstrap.bto.a._dwi
                field_2381: number;
                // 831 obf: bootstrap.bto.a._dwj
                angle: number;
                // 831 obf: bootstrap.bto.a._fvg
                field_3544: boolean;
                // 831 obf: bootstrap.bto.a._npf
                field_3788: boolean;
                // 831 obf: bootstrap.bto.a._fty
                field_3547: boolean;
                // 831 obf: bootstrap.bto.a._dwg
                field_2934: LocType | null;
                // 831 obf: bootstrap.bto.a._ftw
                field_3546: unknown;
            }>(0);
            this.method_3453(arg0, arg1, var1, MapFileType.field_3425, var3, false);
            this.method_3453(arg0, arg1, var1, MapFileType.field_3426, var3, true);
            return var3;
        }
    }

    // 831 obf: bootstrap.bto._npi
    method_3453(
        arg0: {
            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: {
            // 831 obf: bootstrap.bto.a.level
            level: number;
            // 831 obf: bootstrap.bto.a.x
            x: number;
            // 831 obf: bootstrap.bto.a._bob
            field_1989: number;
            // 831 obf: bootstrap.bto.a._bak
            field_2378: number;
            // 831 obf: bootstrap.bto.a._dwi
            field_2381: number;
            // 831 obf: bootstrap.bto.a._dwj
            angle: number;
            // 831 obf: bootstrap.bto.a._fvg
            field_3544: boolean;
            // 831 obf: bootstrap.bto.a._npf
            field_3788: boolean;
            // 831 obf: bootstrap.bto.a._fty
            field_3547: boolean;
            // 831 obf: bootstrap.bto.a._dwg
            field_2934: LocType | null;
            // 831 obf: bootstrap.bto.a._ftw
            field_3546: unknown;
        }[],
        arg5: boolean
    ): undefined {
        const var1 = arg0.getFile(Js5Archive.field_1062, arg2, arg3, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            return;
        }
        let var2 = -1;
        while (true) {
            let var3 = 0;
            let var4 = var1.method_232();
            while (var4 === 32767) {
                var3 += var4;
                var4 = var1.method_232();
            }
            var3 += var4;
            if (var3 === 0) {
                break;
            }
            var2 += var3;
            let var5 = 0;
            while (true) {
                const var6 = var1.method_232();
                if (var6 === 0) {
                    break;
                }
                var5 += var6 - 1;
                const var7 = var5 & 63;
                const var8 = (var5 >> 6) & 63;
                const var9 = var5 >> 12;
                const var10 = var1.g1();
                const var11 = var10 >> 2;
                const var12 = new method_4882(
                    var9,
                    var8,
                    var7,
                    var2,
                    var11,
                    var10 & 3,
                    var11 === LocShape.field_2390,
                    !arg5,
                    var11 === LocShape.field_2397
                );
                arg4.push(var12);
                if (LocShape.isWall(var11)) {
                    this.field_3825![var8 * MapConstants.field_920 + var7] = var12;
                }
                if (LocShape.isWallDecorOffset(var11) || var12.field_3547) {
                    this.field_3826.push(var12);
                }
                if (var11 === LocShape.field_2390) {
                    arg4.push(new method_4882(var9, var8, var7, var2, var11, (var10 + 1) & 3, false, !arg5, false));
                } else if (var11 === LocShape.field_2397) {
                    arg4.push(new method_4882(var9, var8, var7, var2, var11, (var10 + 2) & 3, false, !arg5, false));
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

// 831 obf: bootstrap.bto.a
method_4882 = function initializeLocationLoaderAInstance(
    this: {
        // 831 obf: bootstrap.bto.a.level
        level: number;
        // 831 obf: bootstrap.bto.a.x
        x: number;
        // 831 obf: bootstrap.bto.a._bob
        field_1989: number;
        // 831 obf: bootstrap.bto.a._bak
        field_2378: number;
        // 831 obf: bootstrap.bto.a._dwi
        field_2381: number;
        // 831 obf: bootstrap.bto.a._dwj
        angle: number;
        // 831 obf: bootstrap.bto.a._fvg
        field_3544: boolean;
        // 831 obf: bootstrap.bto.a._npf
        field_3788: boolean;
        // 831 obf: bootstrap.bto.a._fty
        field_3547: boolean;
        // 831 obf: bootstrap.bto.a._dwg
        field_2934: LocType | null;
        // 831 obf: bootstrap.bto.a._ftw
        field_3546: unknown;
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
    this.field_1989 = arg2;
    this.field_2378 = arg3;
    this.field_2381 = arg4;
    this.angle = arg5;
    this.field_3544 = arg6;
    this.field_3788 = arg7;
    this.field_3547 = arg8;
    this.field_2934 = null;
    this.field_3546 = undefined;
} as {
    // 831 obf: bootstrap.bto.a.<init>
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
        // 831 obf: bootstrap.bto.a.level
        level: number;
        // 831 obf: bootstrap.bto.a.x
        x: number;
        // 831 obf: bootstrap.bto.a._bob
        field_1989: number;
        // 831 obf: bootstrap.bto.a._bak
        field_2378: number;
        // 831 obf: bootstrap.bto.a._dwi
        field_2381: number;
        // 831 obf: bootstrap.bto.a._dwj
        angle: number;
        // 831 obf: bootstrap.bto.a._fvg
        field_3544: boolean;
        // 831 obf: bootstrap.bto.a._npf
        field_3788: boolean;
        // 831 obf: bootstrap.bto.a._fty
        field_3547: boolean;
        // 831 obf: bootstrap.bto.a._dwg
        field_2934: LocType | null;
        // 831 obf: bootstrap.bto.a._ftw
        field_3546: unknown;
    };

    // 831 obf: bootstrap.bto.a.<init>
    (
        this: {
            // 831 obf: bootstrap.bto.a.level
            level: number;
            // 831 obf: bootstrap.bto.a.x
            x: number;
            // 831 obf: bootstrap.bto.a._bob
            field_1989: number;
            // 831 obf: bootstrap.bto.a._bak
            field_2378: number;
            // 831 obf: bootstrap.bto.a._dwi
            field_2381: number;
            // 831 obf: bootstrap.bto.a._dwj
            angle: number;
            // 831 obf: bootstrap.bto.a._fvg
            field_3544: boolean;
            // 831 obf: bootstrap.bto.a._npf
            field_3788: boolean;
            // 831 obf: bootstrap.bto.a._fty
            field_3547: boolean;
            // 831 obf: bootstrap.bto.a._dwg
            field_2934: LocType | null;
            // 831 obf: bootstrap.bto.a._ftw
            field_3546: unknown;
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
    // 831 obf: bootstrap.bto.a.prototype
    prototype: object;
};
