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

// 855 obf: bootstrap.bmb.a

// 855 obf: bootstrap.bmb.a

// 855 obf: bootstrap.bmb.a
let method_4769: {
    // 855 obf: bootstrap.bmb.a.<init>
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
        // 855 obf: bootstrap.bmb.a.level
        level: number;
        // 855 obf: bootstrap.bmb.a.x
        x: number;
        // 855 obf: bootstrap.bmb.a._bmz
        field_1636: number;
        // 855 obf: bootstrap.bmb.a._zt
        field_2112: number;
        // 855 obf: bootstrap.bmb.a._dta
        field_2116: number;
        // 855 obf: bootstrap.bmb.a._dtb
        angle: number;
        // 855 obf: bootstrap.bmb.a._fsl
        field_2117: boolean;
        // 855 obf: bootstrap.bmb.a._nnx
        field_2934: boolean;
        // 855 obf: bootstrap.bmb.a._frd
        field_2124: boolean;
        // 855 obf: bootstrap.bmb.a._dsz
        field_2094: LocType | null;
        // 855 obf: bootstrap.bmb.a._frc
        field_2123: unknown;
    };

    // 855 obf: bootstrap.bmb.a.<init>
    (
        this: {
            // 855 obf: bootstrap.bmb.a.level
            level: number;
            // 855 obf: bootstrap.bmb.a.x
            x: number;
            // 855 obf: bootstrap.bmb.a._bmz
            field_1636: number;
            // 855 obf: bootstrap.bmb.a._zt
            field_2112: number;
            // 855 obf: bootstrap.bmb.a._dta
            field_2116: number;
            // 855 obf: bootstrap.bmb.a._dtb
            angle: number;
            // 855 obf: bootstrap.bmb.a._fsl
            field_2117: boolean;
            // 855 obf: bootstrap.bmb.a._nnx
            field_2934: boolean;
            // 855 obf: bootstrap.bmb.a._frd
            field_2124: boolean;
            // 855 obf: bootstrap.bmb.a._dsz
            field_2094: LocType | null;
            // 855 obf: bootstrap.bmb.a._frc
            field_2123: unknown;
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
    // 855 obf: bootstrap.bmb.a.prototype
    prototype: object;
};

// 855 obf: bootstrap.bmb
export class LocationLoader {
    // 855 obf: bootstrap.bmb._cui
    squareX: number;
    // 855 obf: bootstrap.bmb._cuj
    squareZ: number;
    // 855 obf: bootstrap.bmb._fce
    readonly compositeMap:
        | {
              squareList: { squareX: number; squareZ: number }[];
              clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
          }
        | undefined;
    // 855 obf: bootstrap.bmb._itl
    field_2923:
        | {
              // 855 obf: bootstrap.bmb.a.level
              level: number;
              // 855 obf: bootstrap.bmb.a.x
              x: number;
              // 855 obf: bootstrap.bmb.a._bmz
              field_1636: number;
              // 855 obf: bootstrap.bmb.a._zt
              field_2112: number;
              // 855 obf: bootstrap.bmb.a._dta
              field_2116: number;
              // 855 obf: bootstrap.bmb.a._dtb
              angle: number;
              // 855 obf: bootstrap.bmb.a._fsl
              field_2117: boolean;
              // 855 obf: bootstrap.bmb.a._nnx
              field_2934: boolean;
              // 855 obf: bootstrap.bmb.a._frd
              field_2124: boolean;
              // 855 obf: bootstrap.bmb.a._dsz
              field_2094: LocType | null;
              // 855 obf: bootstrap.bmb.a._frc
              field_2123: unknown;
          }[]
        | null;
    // 855 obf: bootstrap.bmb._nns
    private field_2966:
        | (
              | {
                    // 855 obf: bootstrap.bmb.a.level
                    level: number;
                    // 855 obf: bootstrap.bmb.a.x
                    x: number;
                    // 855 obf: bootstrap.bmb.a._bmz
                    field_1636: number;
                    // 855 obf: bootstrap.bmb.a._zt
                    field_2112: number;
                    // 855 obf: bootstrap.bmb.a._dta
                    field_2116: number;
                    // 855 obf: bootstrap.bmb.a._dtb
                    angle: number;
                    // 855 obf: bootstrap.bmb.a._fsl
                    field_2117: boolean;
                    // 855 obf: bootstrap.bmb.a._nnx
                    field_2934: boolean;
                    // 855 obf: bootstrap.bmb.a._frd
                    field_2124: boolean;
                    // 855 obf: bootstrap.bmb.a._dsz
                    field_2094: LocType | null;
                    // 855 obf: bootstrap.bmb.a._frc
                    field_2123: unknown;
                }[]
              | null
          )[]
        | null;
    // 855 obf: bootstrap.bmb._nnt
    private field_2967:
        | {
              // 855 obf: bootstrap.bmb.a.level
              level: number;
              // 855 obf: bootstrap.bmb.a.x
              x: number;
              // 855 obf: bootstrap.bmb.a._bmz
              field_1636: number;
              // 855 obf: bootstrap.bmb.a._zt
              field_2112: number;
              // 855 obf: bootstrap.bmb.a._dta
              field_2116: number;
              // 855 obf: bootstrap.bmb.a._dtb
              angle: number;
              // 855 obf: bootstrap.bmb.a._fsl
              field_2117: boolean;
              // 855 obf: bootstrap.bmb.a._nnx
              field_2934: boolean;
              // 855 obf: bootstrap.bmb.a._frd
              field_2124: boolean;
              // 855 obf: bootstrap.bmb.a._dsz
              field_2094: LocType | null;
              // 855 obf: bootstrap.bmb.a._frc
              field_2123: unknown;
          }[]
        | null;
    // 855 obf: bootstrap.bmb._nnu
    private readonly field_2968: {
        // 855 obf: bootstrap.bmb.a.level
        level: number;
        // 855 obf: bootstrap.bmb.a.x
        x: number;
        // 855 obf: bootstrap.bmb.a._bmz
        field_1636: number;
        // 855 obf: bootstrap.bmb.a._zt
        field_2112: number;
        // 855 obf: bootstrap.bmb.a._dta
        field_2116: number;
        // 855 obf: bootstrap.bmb.a._dtb
        angle: number;
        // 855 obf: bootstrap.bmb.a._fsl
        field_2117: boolean;
        // 855 obf: bootstrap.bmb.a._nnx
        field_2934: boolean;
        // 855 obf: bootstrap.bmb.a._frd
        field_2124: boolean;
        // 855 obf: bootstrap.bmb.a._dsz
        field_2094: LocType | null;
        // 855 obf: bootstrap.bmb.a._frc
        field_2123: unknown;
    }[];

    // 855 obf: bootstrap.bmb.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._cui
        squareX: number | undefined;
        // 855 obf: bootstrap._cuj
        squareZ: number | undefined;
        // 855 obf: bootstrap._fce
        compositeMap: {
            squareList: { squareX: number; squareZ: number }[];
            clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
        };
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1335 ');
        }

        this.field_2923 = null;
        this.field_2966 = null;
        this.field_2967 = null;
        this.field_2968 = [];
        this.squareX = arg0.squareX;
        this.squareZ = arg0.squareZ;
        this.compositeMap = arg0.compositeMap;
    }

    // 855 obf: bootstrap.bmb._nnw
    method_2689():
        | {
              // 855 obf: bootstrap.bmb.a.level
              level: number;
              // 855 obf: bootstrap.bmb.a.x
              x: number;
              // 855 obf: bootstrap.bmb.a._bmz
              field_1636: number;
              // 855 obf: bootstrap.bmb.a._zt
              field_2112: number;
              // 855 obf: bootstrap.bmb.a._dta
              field_2116: number;
              // 855 obf: bootstrap.bmb.a._dtb
              angle: number;
              // 855 obf: bootstrap.bmb.a._fsl
              field_2117: boolean;
              // 855 obf: bootstrap.bmb.a._nnx
              field_2934: boolean;
              // 855 obf: bootstrap.bmb.a._frd
              field_2124: boolean;
              // 855 obf: bootstrap.bmb.a._dsz
              field_2094: LocType | null;
              // 855 obf: bootstrap.bmb.a._frc
              field_2123: unknown;
          }[]
        | null {
        return this.field_2923;
    }

    // 855 obf: bootstrap.bmb._fcg
    method_2680(): boolean {
        return this.field_2923 !== null;
    }

    // 855 obf: bootstrap.bmb.load
    load(
        arg0: {
            // 855 obf: bootstrap._ucu
            method_778: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: {
            // 855 obf: bootstrap._enb
            method_1317: (arg0: number, arg1: number) => LocType;
        },
        arg2: LinkMap
    ): boolean {
        let var1 = 1;
        if (this.compositeMap !== undefined) {
            var1 = this.compositeMap.squareList.length;
        }
        if (this.field_2966 === null) {
            this.field_2966 = new Array<
                | {
                      // 855 obf: bootstrap.bmb.a.level
                      level: number;
                      // 855 obf: bootstrap.bmb.a.x
                      x: number;
                      // 855 obf: bootstrap.bmb.a._bmz
                      field_1636: number;
                      // 855 obf: bootstrap.bmb.a._zt
                      field_2112: number;
                      // 855 obf: bootstrap.bmb.a._dta
                      field_2116: number;
                      // 855 obf: bootstrap.bmb.a._dtb
                      angle: number;
                      // 855 obf: bootstrap.bmb.a._fsl
                      field_2117: boolean;
                      // 855 obf: bootstrap.bmb.a._nnx
                      field_2934: boolean;
                      // 855 obf: bootstrap.bmb.a._frd
                      field_2124: boolean;
                      // 855 obf: bootstrap.bmb.a._dsz
                      field_2094: LocType | null;
                      // 855 obf: bootstrap.bmb.a._frc
                      field_2123: unknown;
                  }[]
                | null
            >(var1);
        }
        if (this.field_2967 === null) {
            (this.field_2967 as
                | {
                      // 855 obf: bootstrap.bmb.a.level
                      level: number;
                      // 855 obf: bootstrap.bmb.a.x
                      x: number;
                      // 855 obf: bootstrap.bmb.a._bmz
                      field_1636: number;
                      // 855 obf: bootstrap.bmb.a._zt
                      field_2112: number;
                      // 855 obf: bootstrap.bmb.a._dta
                      field_2116: number;
                      // 855 obf: bootstrap.bmb.a._dtb
                      angle: number;
                      // 855 obf: bootstrap.bmb.a._fsl
                      field_2117: boolean;
                      // 855 obf: bootstrap.bmb.a._nnx
                      field_2934: boolean;
                      // 855 obf: bootstrap.bmb.a._frd
                      field_2124: boolean;
                      // 855 obf: bootstrap.bmb.a._dsz
                      field_2094: LocType | null;
                      // 855 obf: bootstrap.bmb.a._frc
                      field_2123: unknown;
                  }[]
                | Record<
                      number,
                      {
                          // 855 obf: bootstrap.bmb.a.level
                          level: number;
                          // 855 obf: bootstrap.bmb.a.x
                          x: number;
                          // 855 obf: bootstrap.bmb.a._bmz
                          field_1636: number;
                          // 855 obf: bootstrap.bmb.a._zt
                          field_2112: number;
                          // 855 obf: bootstrap.bmb.a._dta
                          field_2116: number;
                          // 855 obf: bootstrap.bmb.a._dtb
                          angle: number;
                          // 855 obf: bootstrap.bmb.a._fsl
                          field_2117: boolean;
                          // 855 obf: bootstrap.bmb.a._nnx
                          field_2934: boolean;
                          // 855 obf: bootstrap.bmb.a._frd
                          field_2124: boolean;
                          // 855 obf: bootstrap.bmb.a._dsz
                          field_2094: LocType | null;
                          // 855 obf: bootstrap.bmb.a._frc
                          field_2123: unknown;
                      }
                  >
                | null) = {};
        }
        let var2 = true;
        if (this.compositeMap === undefined) {
            this.field_2966[0] = this.method_2690(arg0, arg2, this.squareX, this.squareZ);
            if (this.field_2966[0] === null) {
                var2 = false;
            }
        } else {
            for (let var3 = 0; var3 < this.compositeMap.squareList.length; var3++) {
                if (this.field_2966[var3] !== null && this.field_2966[var3] !== undefined) {
                    continue;
                }
                this.field_2966[var3] = this.method_2690(
                    arg0,
                    arg2,
                    this.compositeMap.squareList[var3].squareX,
                    this.compositeMap.squareList[var3].squareZ
                );
                if (this.field_2966[var3] === null) {
                    var2 = false;
                }
            }
        }
        if (!var2) {
            return false;
        }
        let var4 = true;
        for (let var5 = 0; var5 < this.field_2966.length; var5++) {
            const var6:
                | {
                      // 855 obf: bootstrap.bmb.a.level
                      level: number;
                      // 855 obf: bootstrap.bmb.a.x
                      x: number;
                      // 855 obf: bootstrap.bmb.a._bmz
                      field_1636: number;
                      // 855 obf: bootstrap.bmb.a._zt
                      field_2112: number;
                      // 855 obf: bootstrap.bmb.a._dta
                      field_2116: number;
                      // 855 obf: bootstrap.bmb.a._dtb
                      angle: number;
                      // 855 obf: bootstrap.bmb.a._fsl
                      field_2117: boolean;
                      // 855 obf: bootstrap.bmb.a._nnx
                      field_2934: boolean;
                      // 855 obf: bootstrap.bmb.a._frd
                      field_2124: boolean;
                      // 855 obf: bootstrap.bmb.a._dsz
                      field_2094: LocType | null;
                      // 855 obf: bootstrap.bmb.a._frc
                      field_2123: unknown;
                  }[]
                | null = this.field_2966[var5];
            for (let var7 = 0; var7 < var6!.length; var7++) {
                const var8: {
                    // 855 obf: bootstrap.bmb.a.level
                    level: number;
                    // 855 obf: bootstrap.bmb.a.x
                    x: number;
                    // 855 obf: bootstrap.bmb.a._bmz
                    field_1636: number;
                    // 855 obf: bootstrap.bmb.a._zt
                    field_2112: number;
                    // 855 obf: bootstrap.bmb.a._dta
                    field_2116: number;
                    // 855 obf: bootstrap.bmb.a._dtb
                    angle: number;
                    // 855 obf: bootstrap.bmb.a._fsl
                    field_2117: boolean;
                    // 855 obf: bootstrap.bmb.a._nnx
                    field_2934: boolean;
                    // 855 obf: bootstrap.bmb.a._frd
                    field_2124: boolean;
                    // 855 obf: bootstrap.bmb.a._dsz
                    field_2094: LocType | null;
                    // 855 obf: bootstrap.bmb.a._frc
                    field_2123: unknown;
                } = var6![var7];
                if (var8.field_2094 === undefined || var8.field_2094 === null) {
                    var8.field_2094 = arg1.method_1317(Js5ConfigGroup_.field_335.field_330, var8.field_2112);
                    if (var8.field_2094 === undefined || var8.field_2094 === null) {
                        var4 = false;
                    }
                }
            }
        }
        if (!var4) {
            return false;
        }
        for (let var9 = 0; var9 < this.field_2968.length; var9++) {
            const var10 = this.field_2968[var9];
            const var11 = this.field_2967![var10.x * MapConstants.field_1426 + var10.field_1636];
            if (var11 === null || var11 === undefined) {
                continue;
            }
            var10.field_2123 = (var11.field_2094 as LocType).method_1985();
        }
        this.field_2967 = null;
        this.field_2968.length = 0;
        for (let var12 = 0; var12 < this.field_2966.length; var12++) {
            const var13:
                | {
                      // 855 obf: bootstrap.bmb.a.level
                      level: number;
                      // 855 obf: bootstrap.bmb.a.x
                      x: number;
                      // 855 obf: bootstrap.bmb.a._bmz
                      field_1636: number;
                      // 855 obf: bootstrap.bmb.a._zt
                      field_2112: number;
                      // 855 obf: bootstrap.bmb.a._dta
                      field_2116: number;
                      // 855 obf: bootstrap.bmb.a._dtb
                      angle: number;
                      // 855 obf: bootstrap.bmb.a._fsl
                      field_2117: boolean;
                      // 855 obf: bootstrap.bmb.a._nnx
                      field_2934: boolean;
                      // 855 obf: bootstrap.bmb.a._frd
                      field_2124: boolean;
                      // 855 obf: bootstrap.bmb.a._dsz
                      field_2094: LocType | null;
                      // 855 obf: bootstrap.bmb.a._frc
                      field_2123: unknown;
                  }[]
                | null = this.field_2966[var12];
            for (let var14 = 0; var14 < var13!.length; var14++) {
                const var15: {
                    // 855 obf: bootstrap.bmb.a.level
                    level: number;
                    // 855 obf: bootstrap.bmb.a.x
                    x: number;
                    // 855 obf: bootstrap.bmb.a._bmz
                    field_1636: number;
                    // 855 obf: bootstrap.bmb.a._zt
                    field_2112: number;
                    // 855 obf: bootstrap.bmb.a._dta
                    field_2116: number;
                    // 855 obf: bootstrap.bmb.a._dtb
                    angle: number;
                    // 855 obf: bootstrap.bmb.a._fsl
                    field_2117: boolean;
                    // 855 obf: bootstrap.bmb.a._nnx
                    field_2934: boolean;
                    // 855 obf: bootstrap.bmb.a._frd
                    field_2124: boolean;
                    // 855 obf: bootstrap.bmb.a._dsz
                    field_2094: LocType | null;
                    // 855 obf: bootstrap.bmb.a._frc
                    field_2123: unknown;
                } = var13![var14];
                const var16 = this.squareX * MapConstants.field_1429 + var15.x;
                const var17 = this.squareZ * MapConstants.field_1429 + var15.field_1636;
                (var15 as typeof var15 & { field_2101: unknown }).field_2101 = var15.field_2094!.method_1873(
                    arg2,
                    var15.level,
                    var16,
                    var17,
                    var15.angle
                );
            }
        }
        if (this.compositeMap === undefined) {
            this.field_2923 = this.field_2966[0];
            for (let var18 = 0; var18 < this.field_2923!.length; var18++) {
                const var19: {
                    // 855 obf: bootstrap.bmb.a.level
                    level: number;
                    // 855 obf: bootstrap.bmb.a.x
                    x: number;
                    // 855 obf: bootstrap.bmb.a._bmz
                    field_1636: number;
                    // 855 obf: bootstrap.bmb.a._zt
                    field_2112: number;
                    // 855 obf: bootstrap.bmb.a._dta
                    field_2116: number;
                    // 855 obf: bootstrap.bmb.a._dtb
                    angle: number;
                    // 855 obf: bootstrap.bmb.a._fsl
                    field_2117: boolean;
                    // 855 obf: bootstrap.bmb.a._nnx
                    field_2934: boolean;
                    // 855 obf: bootstrap.bmb.a._frd
                    field_2124: boolean;
                    // 855 obf: bootstrap.bmb.a._dsz
                    field_2094: LocType | null;
                    // 855 obf: bootstrap.bmb.a._frc
                    field_2123: unknown;
                } = this.field_2923![var18];
                if (arg2.method_1329(this.squareX * MapConstants.field_1429 + var19.x, this.squareZ * MapConstants.field_1429 + var19.field_1636)) {
                    var19.level--;
                }
            }
        } else {
            this.field_2923 = new Array<{
                // 855 obf: bootstrap.bmb.a.level
                level: number;
                // 855 obf: bootstrap.bmb.a.x
                x: number;
                // 855 obf: bootstrap.bmb.a._bmz
                field_1636: number;
                // 855 obf: bootstrap.bmb.a._zt
                field_2112: number;
                // 855 obf: bootstrap.bmb.a._dta
                field_2116: number;
                // 855 obf: bootstrap.bmb.a._dtb
                angle: number;
                // 855 obf: bootstrap.bmb.a._fsl
                field_2117: boolean;
                // 855 obf: bootstrap.bmb.a._nnx
                field_2934: boolean;
                // 855 obf: bootstrap.bmb.a._frd
                field_2124: boolean;
                // 855 obf: bootstrap.bmb.a._dsz
                field_2094: LocType | null;
                // 855 obf: bootstrap.bmb.a._frc
                field_2123: unknown;
            }>(0);
            for (let var20 = 0; var20 < MapConstants.field_722; var20++) {
                for (let var21 = 0; var21 < MapConstants.field_1416; var21++) {
                    for (let var22 = 0; var22 < MapConstants.field_1416; var22++) {
                        const var23 = this.compositeMap.clientCompositeZones[var20][var21][var22];
                        if (var23 !== undefined) {
                            const var24 = (var23.zoneX % MapConstants.field_1416) * MapConstants.field_1417;
                            const var25 = var24 + (MapConstants.field_1417 - 1);
                            const var26 = (var23.zoneZ % MapConstants.field_1416) * MapConstants.field_1417;
                            const var27 = var26 + (MapConstants.field_1417 - 1);
                            const var28:
                                | {
                                      // 855 obf: bootstrap.bmb.a.level
                                      level: number;
                                      // 855 obf: bootstrap.bmb.a.x
                                      x: number;
                                      // 855 obf: bootstrap.bmb.a._bmz
                                      field_1636: number;
                                      // 855 obf: bootstrap.bmb.a._zt
                                      field_2112: number;
                                      // 855 obf: bootstrap.bmb.a._dta
                                      field_2116: number;
                                      // 855 obf: bootstrap.bmb.a._dtb
                                      angle: number;
                                      // 855 obf: bootstrap.bmb.a._fsl
                                      field_2117: boolean;
                                      // 855 obf: bootstrap.bmb.a._nnx
                                      field_2934: boolean;
                                      // 855 obf: bootstrap.bmb.a._frd
                                      field_2124: boolean;
                                      // 855 obf: bootstrap.bmb.a._dsz
                                      field_2094: LocType | null;
                                      // 855 obf: bootstrap.bmb.a._frc
                                      field_2123: unknown;
                                  }[]
                                | null = this.field_2966[var23.squareIndex];
                            for (let var29 = 0; var29 < var28!.length; var29++) {
                                const var30: {
                                    // 855 obf: bootstrap.bmb.a.level
                                    level: number;
                                    // 855 obf: bootstrap.bmb.a.x
                                    x: number;
                                    // 855 obf: bootstrap.bmb.a._bmz
                                    field_1636: number;
                                    // 855 obf: bootstrap.bmb.a._zt
                                    field_2112: number;
                                    // 855 obf: bootstrap.bmb.a._dta
                                    field_2116: number;
                                    // 855 obf: bootstrap.bmb.a._dtb
                                    angle: number;
                                    // 855 obf: bootstrap.bmb.a._fsl
                                    field_2117: boolean;
                                    // 855 obf: bootstrap.bmb.a._nnx
                                    field_2934: boolean;
                                    // 855 obf: bootstrap.bmb.a._frd
                                    field_2124: boolean;
                                    // 855 obf: bootstrap.bmb.a._dsz
                                    field_2094: LocType | null;
                                    // 855 obf: bootstrap.bmb.a._frc
                                    field_2123: unknown;
                                } = var28![var29];
                                if (var30.level === var23.level && var30.x >= var24 && var30.x <= var25 && var30.field_1636 >= var26 && var30.field_1636 <= var27) {
                                    const var31 = var30.x % MapConstants.field_1417;
                                    const var32 = var30.field_1636 % MapConstants.field_1417;
                                    const var33 = RegionRotate.method_2647(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.field_2094!.method_1802(0),
                                        var30.field_2094!.method_1803(0),
                                        var30.angle
                                    );
                                    const var34 = RegionRotate.method_2648(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.field_2094!.method_1802(0),
                                        var30.field_2094!.method_1803(0),
                                        var30.angle
                                    );
                                    const var35 = var21 * MapConstants.field_1417 + var33;
                                    const var36 = var22 * MapConstants.field_1417 + var34;
                                    let var37 = var20;
                                    if (arg2.method_1329(this.squareX * MapConstants.field_1429 + var35, this.squareZ * MapConstants.field_1429 + var36)) {
                                        var37--;
                                    }
                                    (this.field_2923.push as ((arg0: unknown) => number) & typeof this.field_2923.push)({
                                        level: var37,
                                        x: var35,
                                        field_1636: var36,
                                        field_2112: var30.field_2112,
                                        field_2116: var30.field_2116,
                                        angle: (var30.angle + var23.zoneAngle) & 3,
                                        field_2117: var30.field_2117,
                                        field_2934: var30.field_2934,
                                        field_2101: (var30 as typeof var30 & { field_2101: unknown }).field_2101,
                                        field_2094: var30.field_2094,
                                        field_2123: var30.field_2123,
                                        field_2124: var30.field_2124
                                    });
                                }
                            }
                        }
                    }
                }
            }
        }
        this.field_2966 = null;
        return true;
    }

    // 855 obf: bootstrap.bmb._jd
    method_93(): void {
        this.field_2923 = null;
        this.field_2966 = null;
    }

    // 855 obf: bootstrap.bmb._nnz
    method_2690(
        arg0: {
            // 855 obf: bootstrap._ucu
            method_778: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: LinkMap,
        arg2: number,
        arg3: number
    ):
        | {
              // 855 obf: bootstrap.bmb.a.level
              level: number;
              // 855 obf: bootstrap.bmb.a.x
              x: number;
              // 855 obf: bootstrap.bmb.a._bmz
              field_1636: number;
              // 855 obf: bootstrap.bmb.a._zt
              field_2112: number;
              // 855 obf: bootstrap.bmb.a._dta
              field_2116: number;
              // 855 obf: bootstrap.bmb.a._dtb
              angle: number;
              // 855 obf: bootstrap.bmb.a._fsl
              field_2117: boolean;
              // 855 obf: bootstrap.bmb.a._nnx
              field_2934: boolean;
              // 855 obf: bootstrap.bmb.a._frd
              field_2124: boolean;
              // 855 obf: bootstrap.bmb.a._dsz
              field_2094: LocType | null;
              // 855 obf: bootstrap.bmb.a._frc
              field_2123: unknown;
          }[]
        | null {
        const var1 = arg2 | (arg3 << 7);
        let var2 = true;
        if (arg0.method_778(Js5Archive.field_393, var1, MapFileType.field_2784) === false) {
            var2 = false;
        }
        if (arg0.method_778(Js5Archive.field_393, var1, MapFileType.field_2785) === false) {
            var2 = false;
        }
        if (!var2) {
            return null;
        } else {
            const var3 = new Array<{
                // 855 obf: bootstrap.bmb.a.level
                level: number;
                // 855 obf: bootstrap.bmb.a.x
                x: number;
                // 855 obf: bootstrap.bmb.a._bmz
                field_1636: number;
                // 855 obf: bootstrap.bmb.a._zt
                field_2112: number;
                // 855 obf: bootstrap.bmb.a._dta
                field_2116: number;
                // 855 obf: bootstrap.bmb.a._dtb
                angle: number;
                // 855 obf: bootstrap.bmb.a._fsl
                field_2117: boolean;
                // 855 obf: bootstrap.bmb.a._nnx
                field_2934: boolean;
                // 855 obf: bootstrap.bmb.a._frd
                field_2124: boolean;
                // 855 obf: bootstrap.bmb.a._dsz
                field_2094: LocType | null;
                // 855 obf: bootstrap.bmb.a._frc
                field_2123: unknown;
            }>(0);
            this.method_2691(arg0, arg1, var1, MapFileType.field_2784, var3, false);
            this.method_2691(arg0, arg1, var1, MapFileType.field_2785, var3, true);
            return var3;
        }
    }

    // 855 obf: bootstrap.bmb._nob
    method_2691(
        arg0: {
            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: {
            // 855 obf: bootstrap.bmb.a.level
            level: number;
            // 855 obf: bootstrap.bmb.a.x
            x: number;
            // 855 obf: bootstrap.bmb.a._bmz
            field_1636: number;
            // 855 obf: bootstrap.bmb.a._zt
            field_2112: number;
            // 855 obf: bootstrap.bmb.a._dta
            field_2116: number;
            // 855 obf: bootstrap.bmb.a._dtb
            angle: number;
            // 855 obf: bootstrap.bmb.a._fsl
            field_2117: boolean;
            // 855 obf: bootstrap.bmb.a._nnx
            field_2934: boolean;
            // 855 obf: bootstrap.bmb.a._frd
            field_2124: boolean;
            // 855 obf: bootstrap.bmb.a._dsz
            field_2094: LocType | null;
            // 855 obf: bootstrap.bmb.a._frc
            field_2123: unknown;
        }[],
        arg5: boolean
    ): undefined {
        const var1 = arg0.getFile(Js5Archive.field_393, arg2, arg3, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            return;
        }
        let var2 = -1;
        while (true) {
            let var3 = 0;
            let var4 = var1.method_652();
            while (var4 === 32767) {
                var3 += var4;
                var4 = var1.method_652();
            }
            var3 += var4;
            if (var3 === 0) {
                break;
            }
            var2 += var3;
            let var5 = 0;
            while (true) {
                const var6 = var1.method_652();
                if (var6 === 0) {
                    break;
                }
                var5 += var6 - 1;
                const var7 = var5 & 63;
                const var8 = (var5 >> 6) & 63;
                const var9 = var5 >> 12;
                const var10 = var1.g1();
                const var11 = var10 >> 2;
                const var12 = new method_4769(
                    var9,
                    var8,
                    var7,
                    var2,
                    var11,
                    var10 & 3,
                    var11 === LocShape.field_2041,
                    !arg5,
                    var11 === LocShape.field_2048
                );
                arg4.push(var12);
                if (LocShape.isWall(var11)) {
                    this.field_2967![var8 * MapConstants.field_1426 + var7] = var12;
                }
                if (LocShape.isWallDecorOffset(var11) || var12.field_2124) {
                    this.field_2968.push(var12);
                }
                if (var11 === LocShape.field_2041) {
                    arg4.push(new method_4769(var9, var8, var7, var2, var11, (var10 + 1) & 3, false, !arg5, false));
                } else if (var11 === LocShape.field_2048) {
                    arg4.push(new method_4769(var9, var8, var7, var2, var11, (var10 + 2) & 3, false, !arg5, false));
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

// 855 obf: bootstrap.bmb.a
method_4769 = function initializeLocationLoaderAInstance(
    this: {
        // 855 obf: bootstrap.bmb.a.level
        level: number;
        // 855 obf: bootstrap.bmb.a.x
        x: number;
        // 855 obf: bootstrap.bmb.a._bmz
        field_1636: number;
        // 855 obf: bootstrap.bmb.a._zt
        field_2112: number;
        // 855 obf: bootstrap.bmb.a._dta
        field_2116: number;
        // 855 obf: bootstrap.bmb.a._dtb
        angle: number;
        // 855 obf: bootstrap.bmb.a._fsl
        field_2117: boolean;
        // 855 obf: bootstrap.bmb.a._nnx
        field_2934: boolean;
        // 855 obf: bootstrap.bmb.a._frd
        field_2124: boolean;
        // 855 obf: bootstrap.bmb.a._dsz
        field_2094: LocType | null;
        // 855 obf: bootstrap.bmb.a._frc
        field_2123: unknown;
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
    this.field_1636 = arg2;
    this.field_2112 = arg3;
    this.field_2116 = arg4;
    this.angle = arg5;
    this.field_2117 = arg6;
    this.field_2934 = arg7;
    this.field_2124 = arg8;
    this.field_2094 = null;
    this.field_2123 = undefined;
} as {
    // 855 obf: bootstrap.bmb.a.<init>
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
        // 855 obf: bootstrap.bmb.a.level
        level: number;
        // 855 obf: bootstrap.bmb.a.x
        x: number;
        // 855 obf: bootstrap.bmb.a._bmz
        field_1636: number;
        // 855 obf: bootstrap.bmb.a._zt
        field_2112: number;
        // 855 obf: bootstrap.bmb.a._dta
        field_2116: number;
        // 855 obf: bootstrap.bmb.a._dtb
        angle: number;
        // 855 obf: bootstrap.bmb.a._fsl
        field_2117: boolean;
        // 855 obf: bootstrap.bmb.a._nnx
        field_2934: boolean;
        // 855 obf: bootstrap.bmb.a._frd
        field_2124: boolean;
        // 855 obf: bootstrap.bmb.a._dsz
        field_2094: LocType | null;
        // 855 obf: bootstrap.bmb.a._frc
        field_2123: unknown;
    };

    // 855 obf: bootstrap.bmb.a.<init>
    (
        this: {
            // 855 obf: bootstrap.bmb.a.level
            level: number;
            // 855 obf: bootstrap.bmb.a.x
            x: number;
            // 855 obf: bootstrap.bmb.a._bmz
            field_1636: number;
            // 855 obf: bootstrap.bmb.a._zt
            field_2112: number;
            // 855 obf: bootstrap.bmb.a._dta
            field_2116: number;
            // 855 obf: bootstrap.bmb.a._dtb
            angle: number;
            // 855 obf: bootstrap.bmb.a._fsl
            field_2117: boolean;
            // 855 obf: bootstrap.bmb.a._nnx
            field_2934: boolean;
            // 855 obf: bootstrap.bmb.a._frd
            field_2124: boolean;
            // 855 obf: bootstrap.bmb.a._dsz
            field_2094: LocType | null;
            // 855 obf: bootstrap.bmb.a._frc
            field_2123: unknown;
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
    // 855 obf: bootstrap.bmb.a.prototype
    prototype: object;
};
