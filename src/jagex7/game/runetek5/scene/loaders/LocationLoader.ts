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

// 854 obf: bootstrap.bkx.a

// 854 obf: bootstrap.bkx.a

// 854 obf: bootstrap.bkx.a
let method_4649: {
    // 854 obf: bootstrap.bkx.a.<init>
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
        // 854 obf: bootstrap.bkx.a.level
        level: number;
        // 854 obf: bootstrap.bkx.a.x
        x: number;
        // 854 obf: bootstrap.bkx.a._bni
        field_948: number;
        // 854 obf: bootstrap.bkx.a._zy
        field_1695: number;
        // 854 obf: bootstrap.bkx.a._dts
        field_1580: number;
        // 854 obf: bootstrap.bkx.a._dtu
        angle: number;
        // 854 obf: bootstrap.bkx.a._fsq
        field_1698: boolean;
        // 854 obf: bootstrap.bkx.a._noa
        field_1798: boolean;
        // 854 obf: bootstrap.bkx.a._frp
        field_1704: boolean;
        // 854 obf: bootstrap.bkx.a._dtq
        field_1579: LocType | null;
        // 854 obf: bootstrap.bkx.a._fro
        field_1703: unknown;
    };

    // 854 obf: bootstrap.bkx.a.<init>
    (
        this: {
            // 854 obf: bootstrap.bkx.a.level
            level: number;
            // 854 obf: bootstrap.bkx.a.x
            x: number;
            // 854 obf: bootstrap.bkx.a._bni
            field_948: number;
            // 854 obf: bootstrap.bkx.a._zy
            field_1695: number;
            // 854 obf: bootstrap.bkx.a._dts
            field_1580: number;
            // 854 obf: bootstrap.bkx.a._dtu
            angle: number;
            // 854 obf: bootstrap.bkx.a._fsq
            field_1698: boolean;
            // 854 obf: bootstrap.bkx.a._noa
            field_1798: boolean;
            // 854 obf: bootstrap.bkx.a._frp
            field_1704: boolean;
            // 854 obf: bootstrap.bkx.a._dtq
            field_1579: LocType | null;
            // 854 obf: bootstrap.bkx.a._fro
            field_1703: unknown;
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
    // 854 obf: bootstrap.bkx.a.prototype
    prototype: object;
};

// 854 obf: bootstrap.bkx
export class LocationLoader {
    // 854 obf: bootstrap.bkx._cut
    squareX: number;
    // 854 obf: bootstrap.bkx._cuv
    squareZ: number;
    // 854 obf: bootstrap.bkx._fda
    readonly compositeMap:
        | {
              squareList: { squareX: number; squareZ: number }[];
              clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
          }
        | undefined;
    // 854 obf: bootstrap.bkx._itm
    field_1785:
        | {
              // 854 obf: bootstrap.bkx.a.level
              level: number;
              // 854 obf: bootstrap.bkx.a.x
              x: number;
              // 854 obf: bootstrap.bkx.a._bni
              field_948: number;
              // 854 obf: bootstrap.bkx.a._zy
              field_1695: number;
              // 854 obf: bootstrap.bkx.a._dts
              field_1580: number;
              // 854 obf: bootstrap.bkx.a._dtu
              angle: number;
              // 854 obf: bootstrap.bkx.a._fsq
              field_1698: boolean;
              // 854 obf: bootstrap.bkx.a._noa
              field_1798: boolean;
              // 854 obf: bootstrap.bkx.a._frp
              field_1704: boolean;
              // 854 obf: bootstrap.bkx.a._dtq
              field_1579: LocType | null;
              // 854 obf: bootstrap.bkx.a._fro
              field_1703: unknown;
          }[]
        | null;
    // 854 obf: bootstrap.bkx._nnt
    private field_1845:
        | (
              | {
                    // 854 obf: bootstrap.bkx.a.level
                    level: number;
                    // 854 obf: bootstrap.bkx.a.x
                    x: number;
                    // 854 obf: bootstrap.bkx.a._bni
                    field_948: number;
                    // 854 obf: bootstrap.bkx.a._zy
                    field_1695: number;
                    // 854 obf: bootstrap.bkx.a._dts
                    field_1580: number;
                    // 854 obf: bootstrap.bkx.a._dtu
                    angle: number;
                    // 854 obf: bootstrap.bkx.a._fsq
                    field_1698: boolean;
                    // 854 obf: bootstrap.bkx.a._noa
                    field_1798: boolean;
                    // 854 obf: bootstrap.bkx.a._frp
                    field_1704: boolean;
                    // 854 obf: bootstrap.bkx.a._dtq
                    field_1579: LocType | null;
                    // 854 obf: bootstrap.bkx.a._fro
                    field_1703: unknown;
                }[]
              | null
          )[]
        | null;
    // 854 obf: bootstrap.bkx._nnv
    private field_1846:
        | {
              // 854 obf: bootstrap.bkx.a.level
              level: number;
              // 854 obf: bootstrap.bkx.a.x
              x: number;
              // 854 obf: bootstrap.bkx.a._bni
              field_948: number;
              // 854 obf: bootstrap.bkx.a._zy
              field_1695: number;
              // 854 obf: bootstrap.bkx.a._dts
              field_1580: number;
              // 854 obf: bootstrap.bkx.a._dtu
              angle: number;
              // 854 obf: bootstrap.bkx.a._fsq
              field_1698: boolean;
              // 854 obf: bootstrap.bkx.a._noa
              field_1798: boolean;
              // 854 obf: bootstrap.bkx.a._frp
              field_1704: boolean;
              // 854 obf: bootstrap.bkx.a._dtq
              field_1579: LocType | null;
              // 854 obf: bootstrap.bkx.a._fro
              field_1703: unknown;
          }[]
        | null;
    // 854 obf: bootstrap.bkx._nnx
    private readonly field_1847: {
        // 854 obf: bootstrap.bkx.a.level
        level: number;
        // 854 obf: bootstrap.bkx.a.x
        x: number;
        // 854 obf: bootstrap.bkx.a._bni
        field_948: number;
        // 854 obf: bootstrap.bkx.a._zy
        field_1695: number;
        // 854 obf: bootstrap.bkx.a._dts
        field_1580: number;
        // 854 obf: bootstrap.bkx.a._dtu
        angle: number;
        // 854 obf: bootstrap.bkx.a._fsq
        field_1698: boolean;
        // 854 obf: bootstrap.bkx.a._noa
        field_1798: boolean;
        // 854 obf: bootstrap.bkx.a._frp
        field_1704: boolean;
        // 854 obf: bootstrap.bkx.a._dtq
        field_1579: LocType | null;
        // 854 obf: bootstrap.bkx.a._fro
        field_1703: unknown;
    }[];

    // 854 obf: bootstrap.bkx.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._cut
        squareX: number | undefined;
        // 854 obf: bootstrap._cuv
        squareZ: number | undefined;
        // 854 obf: bootstrap._fda
        compositeMap: {
            squareList: { squareX: number; squareZ: number }[];
            clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
        };
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1544 ');
        }

        this.field_1785 = null;
        this.field_1845 = null;
        this.field_1846 = null;
        this.field_1847 = [];
        this.squareX = arg0.squareX;
        this.squareZ = arg0.squareZ;
        this.compositeMap = arg0.compositeMap;
    }

    // 854 obf: bootstrap.bkx._nny
    method_1853():
        | {
              // 854 obf: bootstrap.bkx.a.level
              level: number;
              // 854 obf: bootstrap.bkx.a.x
              x: number;
              // 854 obf: bootstrap.bkx.a._bni
              field_948: number;
              // 854 obf: bootstrap.bkx.a._zy
              field_1695: number;
              // 854 obf: bootstrap.bkx.a._dts
              field_1580: number;
              // 854 obf: bootstrap.bkx.a._dtu
              angle: number;
              // 854 obf: bootstrap.bkx.a._fsq
              field_1698: boolean;
              // 854 obf: bootstrap.bkx.a._noa
              field_1798: boolean;
              // 854 obf: bootstrap.bkx.a._frp
              field_1704: boolean;
              // 854 obf: bootstrap.bkx.a._dtq
              field_1579: LocType | null;
              // 854 obf: bootstrap.bkx.a._fro
              field_1703: unknown;
          }[]
        | null {
        return this.field_1785;
    }

    // 854 obf: bootstrap.bkx._fdc
    method_1528(): boolean {
        return this.field_1785 !== null;
    }

    // 854 obf: bootstrap.bkx.load
    load(
        arg0: {
            // 854 obf: bootstrap._ucq
            method_589: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: {
            // 854 obf: bootstrap._eog
            method_1522: (arg0: number, arg1: number) => LocType;
        },
        arg2: LinkMap
    ): boolean {
        let var1 = 1;
        if (this.compositeMap !== undefined) {
            var1 = this.compositeMap.squareList.length;
        }
        if (this.field_1845 === null) {
            this.field_1845 = new Array<
                | {
                      // 854 obf: bootstrap.bkx.a.level
                      level: number;
                      // 854 obf: bootstrap.bkx.a.x
                      x: number;
                      // 854 obf: bootstrap.bkx.a._bni
                      field_948: number;
                      // 854 obf: bootstrap.bkx.a._zy
                      field_1695: number;
                      // 854 obf: bootstrap.bkx.a._dts
                      field_1580: number;
                      // 854 obf: bootstrap.bkx.a._dtu
                      angle: number;
                      // 854 obf: bootstrap.bkx.a._fsq
                      field_1698: boolean;
                      // 854 obf: bootstrap.bkx.a._noa
                      field_1798: boolean;
                      // 854 obf: bootstrap.bkx.a._frp
                      field_1704: boolean;
                      // 854 obf: bootstrap.bkx.a._dtq
                      field_1579: LocType | null;
                      // 854 obf: bootstrap.bkx.a._fro
                      field_1703: unknown;
                  }[]
                | null
            >(var1);
        }
        if (this.field_1846 === null) {
            (this.field_1846 as
                | {
                      // 854 obf: bootstrap.bkx.a.level
                      level: number;
                      // 854 obf: bootstrap.bkx.a.x
                      x: number;
                      // 854 obf: bootstrap.bkx.a._bni
                      field_948: number;
                      // 854 obf: bootstrap.bkx.a._zy
                      field_1695: number;
                      // 854 obf: bootstrap.bkx.a._dts
                      field_1580: number;
                      // 854 obf: bootstrap.bkx.a._dtu
                      angle: number;
                      // 854 obf: bootstrap.bkx.a._fsq
                      field_1698: boolean;
                      // 854 obf: bootstrap.bkx.a._noa
                      field_1798: boolean;
                      // 854 obf: bootstrap.bkx.a._frp
                      field_1704: boolean;
                      // 854 obf: bootstrap.bkx.a._dtq
                      field_1579: LocType | null;
                      // 854 obf: bootstrap.bkx.a._fro
                      field_1703: unknown;
                  }[]
                | Record<
                      number,
                      {
                          // 854 obf: bootstrap.bkx.a.level
                          level: number;
                          // 854 obf: bootstrap.bkx.a.x
                          x: number;
                          // 854 obf: bootstrap.bkx.a._bni
                          field_948: number;
                          // 854 obf: bootstrap.bkx.a._zy
                          field_1695: number;
                          // 854 obf: bootstrap.bkx.a._dts
                          field_1580: number;
                          // 854 obf: bootstrap.bkx.a._dtu
                          angle: number;
                          // 854 obf: bootstrap.bkx.a._fsq
                          field_1698: boolean;
                          // 854 obf: bootstrap.bkx.a._noa
                          field_1798: boolean;
                          // 854 obf: bootstrap.bkx.a._frp
                          field_1704: boolean;
                          // 854 obf: bootstrap.bkx.a._dtq
                          field_1579: LocType | null;
                          // 854 obf: bootstrap.bkx.a._fro
                          field_1703: unknown;
                      }
                  >
                | null) = {};
        }
        let var2 = true;
        if (this.compositeMap === undefined) {
            this.field_1845[0] = this.method_1854(arg0, arg2, this.squareX, this.squareZ);
            if (this.field_1845[0] === null) {
                var2 = false;
            }
        } else {
            for (let var3 = 0; var3 < this.compositeMap.squareList.length; var3++) {
                if (this.field_1845[var3] !== null && this.field_1845[var3] !== undefined) {
                    continue;
                }
                this.field_1845[var3] = this.method_1854(
                    arg0,
                    arg2,
                    this.compositeMap.squareList[var3].squareX,
                    this.compositeMap.squareList[var3].squareZ
                );
                if (this.field_1845[var3] === null) {
                    var2 = false;
                }
            }
        }
        if (!var2) {
            return false;
        }
        let var4 = true;
        for (let var5 = 0; var5 < this.field_1845.length; var5++) {
            const var6:
                | {
                      // 854 obf: bootstrap.bkx.a.level
                      level: number;
                      // 854 obf: bootstrap.bkx.a.x
                      x: number;
                      // 854 obf: bootstrap.bkx.a._bni
                      field_948: number;
                      // 854 obf: bootstrap.bkx.a._zy
                      field_1695: number;
                      // 854 obf: bootstrap.bkx.a._dts
                      field_1580: number;
                      // 854 obf: bootstrap.bkx.a._dtu
                      angle: number;
                      // 854 obf: bootstrap.bkx.a._fsq
                      field_1698: boolean;
                      // 854 obf: bootstrap.bkx.a._noa
                      field_1798: boolean;
                      // 854 obf: bootstrap.bkx.a._frp
                      field_1704: boolean;
                      // 854 obf: bootstrap.bkx.a._dtq
                      field_1579: LocType | null;
                      // 854 obf: bootstrap.bkx.a._fro
                      field_1703: unknown;
                  }[]
                | null = this.field_1845[var5];
            for (let var7 = 0; var7 < var6!.length; var7++) {
                const var8: {
                    // 854 obf: bootstrap.bkx.a.level
                    level: number;
                    // 854 obf: bootstrap.bkx.a.x
                    x: number;
                    // 854 obf: bootstrap.bkx.a._bni
                    field_948: number;
                    // 854 obf: bootstrap.bkx.a._zy
                    field_1695: number;
                    // 854 obf: bootstrap.bkx.a._dts
                    field_1580: number;
                    // 854 obf: bootstrap.bkx.a._dtu
                    angle: number;
                    // 854 obf: bootstrap.bkx.a._fsq
                    field_1698: boolean;
                    // 854 obf: bootstrap.bkx.a._noa
                    field_1798: boolean;
                    // 854 obf: bootstrap.bkx.a._frp
                    field_1704: boolean;
                    // 854 obf: bootstrap.bkx.a._dtq
                    field_1579: LocType | null;
                    // 854 obf: bootstrap.bkx.a._fro
                    field_1703: unknown;
                } = var6![var7];
                if (var8.field_1579 === undefined || var8.field_1579 === null) {
                    var8.field_1579 = arg1.method_1522(Js5ConfigGroup_.field_592.field_587, var8.field_1695);
                    if (var8.field_1579 === undefined || var8.field_1579 === null) {
                        var4 = false;
                    }
                }
            }
        }
        if (!var4) {
            return false;
        }
        for (let var9 = 0; var9 < this.field_1847.length; var9++) {
            const var10 = this.field_1847[var9];
            const var11 = this.field_1846![var10.x * MapConstants.field_990 + var10.field_948];
            if (var11 === null || var11 === undefined) {
                continue;
            }
            var10.field_1703 = (var11.field_1579 as LocType).method_1856();
        }
        this.field_1846 = null;
        this.field_1847.length = 0;
        for (let var12 = 0; var12 < this.field_1845.length; var12++) {
            const var13:
                | {
                      // 854 obf: bootstrap.bkx.a.level
                      level: number;
                      // 854 obf: bootstrap.bkx.a.x
                      x: number;
                      // 854 obf: bootstrap.bkx.a._bni
                      field_948: number;
                      // 854 obf: bootstrap.bkx.a._zy
                      field_1695: number;
                      // 854 obf: bootstrap.bkx.a._dts
                      field_1580: number;
                      // 854 obf: bootstrap.bkx.a._dtu
                      angle: number;
                      // 854 obf: bootstrap.bkx.a._fsq
                      field_1698: boolean;
                      // 854 obf: bootstrap.bkx.a._noa
                      field_1798: boolean;
                      // 854 obf: bootstrap.bkx.a._frp
                      field_1704: boolean;
                      // 854 obf: bootstrap.bkx.a._dtq
                      field_1579: LocType | null;
                      // 854 obf: bootstrap.bkx.a._fro
                      field_1703: unknown;
                  }[]
                | null = this.field_1845[var12];
            for (let var14 = 0; var14 < var13!.length; var14++) {
                const var15: {
                    // 854 obf: bootstrap.bkx.a.level
                    level: number;
                    // 854 obf: bootstrap.bkx.a.x
                    x: number;
                    // 854 obf: bootstrap.bkx.a._bni
                    field_948: number;
                    // 854 obf: bootstrap.bkx.a._zy
                    field_1695: number;
                    // 854 obf: bootstrap.bkx.a._dts
                    field_1580: number;
                    // 854 obf: bootstrap.bkx.a._dtu
                    angle: number;
                    // 854 obf: bootstrap.bkx.a._fsq
                    field_1698: boolean;
                    // 854 obf: bootstrap.bkx.a._noa
                    field_1798: boolean;
                    // 854 obf: bootstrap.bkx.a._frp
                    field_1704: boolean;
                    // 854 obf: bootstrap.bkx.a._dtq
                    field_1579: LocType | null;
                    // 854 obf: bootstrap.bkx.a._fro
                    field_1703: unknown;
                } = var13![var14];
                const var16 = this.squareX * MapConstants.field_993 + var15.x;
                const var17 = this.squareZ * MapConstants.field_993 + var15.field_948;
                (var15 as typeof var15 & { field_1507: unknown }).field_1507 = var15.field_1579!.method_1679(
                    arg2,
                    var15.level,
                    var16,
                    var17,
                    var15.angle
                );
            }
        }
        if (this.compositeMap === undefined) {
            this.field_1785 = this.field_1845[0];
            for (let var18 = 0; var18 < this.field_1785!.length; var18++) {
                const var19: {
                    // 854 obf: bootstrap.bkx.a.level
                    level: number;
                    // 854 obf: bootstrap.bkx.a.x
                    x: number;
                    // 854 obf: bootstrap.bkx.a._bni
                    field_948: number;
                    // 854 obf: bootstrap.bkx.a._zy
                    field_1695: number;
                    // 854 obf: bootstrap.bkx.a._dts
                    field_1580: number;
                    // 854 obf: bootstrap.bkx.a._dtu
                    angle: number;
                    // 854 obf: bootstrap.bkx.a._fsq
                    field_1698: boolean;
                    // 854 obf: bootstrap.bkx.a._noa
                    field_1798: boolean;
                    // 854 obf: bootstrap.bkx.a._frp
                    field_1704: boolean;
                    // 854 obf: bootstrap.bkx.a._dtq
                    field_1579: LocType | null;
                    // 854 obf: bootstrap.bkx.a._fro
                    field_1703: unknown;
                } = this.field_1785![var18];
                if (arg2.method_1490(this.squareX * MapConstants.field_993 + var19.x, this.squareZ * MapConstants.field_993 + var19.field_948)) {
                    var19.level--;
                }
            }
        } else {
            this.field_1785 = new Array<{
                // 854 obf: bootstrap.bkx.a.level
                level: number;
                // 854 obf: bootstrap.bkx.a.x
                x: number;
                // 854 obf: bootstrap.bkx.a._bni
                field_948: number;
                // 854 obf: bootstrap.bkx.a._zy
                field_1695: number;
                // 854 obf: bootstrap.bkx.a._dts
                field_1580: number;
                // 854 obf: bootstrap.bkx.a._dtu
                angle: number;
                // 854 obf: bootstrap.bkx.a._fsq
                field_1698: boolean;
                // 854 obf: bootstrap.bkx.a._noa
                field_1798: boolean;
                // 854 obf: bootstrap.bkx.a._frp
                field_1704: boolean;
                // 854 obf: bootstrap.bkx.a._dtq
                field_1579: LocType | null;
                // 854 obf: bootstrap.bkx.a._fro
                field_1703: unknown;
            }>(0);
            for (let var20 = 0; var20 < MapConstants.field_91; var20++) {
                for (let var21 = 0; var21 < MapConstants.field_980; var21++) {
                    for (let var22 = 0; var22 < MapConstants.field_980; var22++) {
                        const var23 = this.compositeMap.clientCompositeZones[var20][var21][var22];
                        if (var23 !== undefined) {
                            const var24 = (var23.zoneX % MapConstants.field_980) * MapConstants.field_981;
                            const var25 = var24 + (MapConstants.field_981 - 1);
                            const var26 = (var23.zoneZ % MapConstants.field_980) * MapConstants.field_981;
                            const var27 = var26 + (MapConstants.field_981 - 1);
                            const var28:
                                | {
                                      // 854 obf: bootstrap.bkx.a.level
                                      level: number;
                                      // 854 obf: bootstrap.bkx.a.x
                                      x: number;
                                      // 854 obf: bootstrap.bkx.a._bni
                                      field_948: number;
                                      // 854 obf: bootstrap.bkx.a._zy
                                      field_1695: number;
                                      // 854 obf: bootstrap.bkx.a._dts
                                      field_1580: number;
                                      // 854 obf: bootstrap.bkx.a._dtu
                                      angle: number;
                                      // 854 obf: bootstrap.bkx.a._fsq
                                      field_1698: boolean;
                                      // 854 obf: bootstrap.bkx.a._noa
                                      field_1798: boolean;
                                      // 854 obf: bootstrap.bkx.a._frp
                                      field_1704: boolean;
                                      // 854 obf: bootstrap.bkx.a._dtq
                                      field_1579: LocType | null;
                                      // 854 obf: bootstrap.bkx.a._fro
                                      field_1703: unknown;
                                  }[]
                                | null = this.field_1845[var23.squareIndex];
                            for (let var29 = 0; var29 < var28!.length; var29++) {
                                const var30: {
                                    // 854 obf: bootstrap.bkx.a.level
                                    level: number;
                                    // 854 obf: bootstrap.bkx.a.x
                                    x: number;
                                    // 854 obf: bootstrap.bkx.a._bni
                                    field_948: number;
                                    // 854 obf: bootstrap.bkx.a._zy
                                    field_1695: number;
                                    // 854 obf: bootstrap.bkx.a._dts
                                    field_1580: number;
                                    // 854 obf: bootstrap.bkx.a._dtu
                                    angle: number;
                                    // 854 obf: bootstrap.bkx.a._fsq
                                    field_1698: boolean;
                                    // 854 obf: bootstrap.bkx.a._noa
                                    field_1798: boolean;
                                    // 854 obf: bootstrap.bkx.a._frp
                                    field_1704: boolean;
                                    // 854 obf: bootstrap.bkx.a._dtq
                                    field_1579: LocType | null;
                                    // 854 obf: bootstrap.bkx.a._fro
                                    field_1703: unknown;
                                } = var28![var29];
                                if (var30.level === var23.level && var30.x >= var24 && var30.x <= var25 && var30.field_948 >= var26 && var30.field_948 <= var27) {
                                    const var31 = var30.x % MapConstants.field_981;
                                    const var32 = var30.field_948 % MapConstants.field_981;
                                    const var33 = RegionRotate.method_1506(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.field_1579!.method_1555(0),
                                        var30.field_1579!.method_1556(0),
                                        var30.angle
                                    );
                                    const var34 = RegionRotate.method_1507(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.field_1579!.method_1555(0),
                                        var30.field_1579!.method_1556(0),
                                        var30.angle
                                    );
                                    const var35 = var21 * MapConstants.field_981 + var33;
                                    const var36 = var22 * MapConstants.field_981 + var34;
                                    let var37 = var20;
                                    if (arg2.method_1490(this.squareX * MapConstants.field_993 + var35, this.squareZ * MapConstants.field_993 + var36)) {
                                        var37--;
                                    }
                                    (this.field_1785.push as ((arg0: unknown) => number) & typeof this.field_1785.push)({
                                        level: var37,
                                        x: var35,
                                        field_948: var36,
                                        field_1695: var30.field_1695,
                                        field_1580: var30.field_1580,
                                        angle: (var30.angle + var23.zoneAngle) & 3,
                                        field_1698: var30.field_1698,
                                        field_1798: var30.field_1798,
                                        field_1507: (var30 as typeof var30 & { field_1507: unknown }).field_1507,
                                        field_1579: var30.field_1579,
                                        field_1703: var30.field_1703,
                                        field_1704: var30.field_1704
                                    });
                                }
                            }
                        }
                    }
                }
            }
        }
        this.field_1845 = null;
        return true;
    }

    // 854 obf: bootstrap.bkx._jl
    method_302(): void {
        this.field_1785 = null;
        this.field_1845 = null;
    }

    // 854 obf: bootstrap.bkx._nob
    method_1854(
        arg0: {
            // 854 obf: bootstrap._ucq
            method_589: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: LinkMap,
        arg2: number,
        arg3: number
    ):
        | {
              // 854 obf: bootstrap.bkx.a.level
              level: number;
              // 854 obf: bootstrap.bkx.a.x
              x: number;
              // 854 obf: bootstrap.bkx.a._bni
              field_948: number;
              // 854 obf: bootstrap.bkx.a._zy
              field_1695: number;
              // 854 obf: bootstrap.bkx.a._dts
              field_1580: number;
              // 854 obf: bootstrap.bkx.a._dtu
              angle: number;
              // 854 obf: bootstrap.bkx.a._fsq
              field_1698: boolean;
              // 854 obf: bootstrap.bkx.a._noa
              field_1798: boolean;
              // 854 obf: bootstrap.bkx.a._frp
              field_1704: boolean;
              // 854 obf: bootstrap.bkx.a._dtq
              field_1579: LocType | null;
              // 854 obf: bootstrap.bkx.a._fro
              field_1703: unknown;
          }[]
        | null {
        const var1 = arg2 | (arg3 << 7);
        let var2 = true;
        if (arg0.method_589(Js5Archive.field_654, var1, MapFileType.field_1029) === false) {
            var2 = false;
        }
        if (arg0.method_589(Js5Archive.field_654, var1, MapFileType.field_1030) === false) {
            var2 = false;
        }
        if (!var2) {
            return null;
        } else {
            const var3 = new Array<{
                // 854 obf: bootstrap.bkx.a.level
                level: number;
                // 854 obf: bootstrap.bkx.a.x
                x: number;
                // 854 obf: bootstrap.bkx.a._bni
                field_948: number;
                // 854 obf: bootstrap.bkx.a._zy
                field_1695: number;
                // 854 obf: bootstrap.bkx.a._dts
                field_1580: number;
                // 854 obf: bootstrap.bkx.a._dtu
                angle: number;
                // 854 obf: bootstrap.bkx.a._fsq
                field_1698: boolean;
                // 854 obf: bootstrap.bkx.a._noa
                field_1798: boolean;
                // 854 obf: bootstrap.bkx.a._frp
                field_1704: boolean;
                // 854 obf: bootstrap.bkx.a._dtq
                field_1579: LocType | null;
                // 854 obf: bootstrap.bkx.a._fro
                field_1703: unknown;
            }>(0);
            this.method_1855(arg0, arg1, var1, MapFileType.field_1029, var3, false);
            this.method_1855(arg0, arg1, var1, MapFileType.field_1030, var3, true);
            return var3;
        }
    }

    // 854 obf: bootstrap.bkx._noc
    method_1855(
        arg0: {
            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: {
            // 854 obf: bootstrap.bkx.a.level
            level: number;
            // 854 obf: bootstrap.bkx.a.x
            x: number;
            // 854 obf: bootstrap.bkx.a._bni
            field_948: number;
            // 854 obf: bootstrap.bkx.a._zy
            field_1695: number;
            // 854 obf: bootstrap.bkx.a._dts
            field_1580: number;
            // 854 obf: bootstrap.bkx.a._dtu
            angle: number;
            // 854 obf: bootstrap.bkx.a._fsq
            field_1698: boolean;
            // 854 obf: bootstrap.bkx.a._noa
            field_1798: boolean;
            // 854 obf: bootstrap.bkx.a._frp
            field_1704: boolean;
            // 854 obf: bootstrap.bkx.a._dtq
            field_1579: LocType | null;
            // 854 obf: bootstrap.bkx.a._fro
            field_1703: unknown;
        }[],
        arg5: boolean
    ): undefined {
        const var1 = arg0.getFile(Js5Archive.field_654, arg2, arg3, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            return;
        }
        let var2 = -1;
        while (true) {
            let var3 = 0;
            let var4 = var1.method_167();
            while (var4 === 32767) {
                var3 += var4;
                var4 = var1.method_167();
            }
            var3 += var4;
            if (var3 === 0) {
                break;
            }
            var2 += var3;
            let var5 = 0;
            while (true) {
                const var6 = var1.method_167();
                if (var6 === 0) {
                    break;
                }
                var5 += var6 - 1;
                const var7 = var5 & 63;
                const var8 = (var5 >> 6) & 63;
                const var9 = var5 >> 12;
                const var10 = var1.g1();
                const var11 = var10 >> 2;
                const var12 = new method_4649(
                    var9,
                    var8,
                    var7,
                    var2,
                    var11,
                    var10 & 3,
                    var11 === LocShape.field_1589,
                    !arg5,
                    var11 === LocShape.field_1596
                );
                arg4.push(var12);
                if (LocShape.isWall(var11)) {
                    this.field_1846![var8 * MapConstants.field_990 + var7] = var12;
                }
                if (LocShape.isWallDecorOffset(var11) || var12.field_1704) {
                    this.field_1847.push(var12);
                }
                if (var11 === LocShape.field_1589) {
                    arg4.push(new method_4649(var9, var8, var7, var2, var11, (var10 + 1) & 3, false, !arg5, false));
                } else if (var11 === LocShape.field_1596) {
                    arg4.push(new method_4649(var9, var8, var7, var2, var11, (var10 + 2) & 3, false, !arg5, false));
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

// 854 obf: bootstrap.bkx.a
method_4649 = function initializeLocationLoaderAInstance(
    this: {
        // 854 obf: bootstrap.bkx.a.level
        level: number;
        // 854 obf: bootstrap.bkx.a.x
        x: number;
        // 854 obf: bootstrap.bkx.a._bni
        field_948: number;
        // 854 obf: bootstrap.bkx.a._zy
        field_1695: number;
        // 854 obf: bootstrap.bkx.a._dts
        field_1580: number;
        // 854 obf: bootstrap.bkx.a._dtu
        angle: number;
        // 854 obf: bootstrap.bkx.a._fsq
        field_1698: boolean;
        // 854 obf: bootstrap.bkx.a._noa
        field_1798: boolean;
        // 854 obf: bootstrap.bkx.a._frp
        field_1704: boolean;
        // 854 obf: bootstrap.bkx.a._dtq
        field_1579: LocType | null;
        // 854 obf: bootstrap.bkx.a._fro
        field_1703: unknown;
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
    this.field_948 = arg2;
    this.field_1695 = arg3;
    this.field_1580 = arg4;
    this.angle = arg5;
    this.field_1698 = arg6;
    this.field_1798 = arg7;
    this.field_1704 = arg8;
    this.field_1579 = null;
    this.field_1703 = undefined;
} as {
    // 854 obf: bootstrap.bkx.a.<init>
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
        // 854 obf: bootstrap.bkx.a.level
        level: number;
        // 854 obf: bootstrap.bkx.a.x
        x: number;
        // 854 obf: bootstrap.bkx.a._bni
        field_948: number;
        // 854 obf: bootstrap.bkx.a._zy
        field_1695: number;
        // 854 obf: bootstrap.bkx.a._dts
        field_1580: number;
        // 854 obf: bootstrap.bkx.a._dtu
        angle: number;
        // 854 obf: bootstrap.bkx.a._fsq
        field_1698: boolean;
        // 854 obf: bootstrap.bkx.a._noa
        field_1798: boolean;
        // 854 obf: bootstrap.bkx.a._frp
        field_1704: boolean;
        // 854 obf: bootstrap.bkx.a._dtq
        field_1579: LocType | null;
        // 854 obf: bootstrap.bkx.a._fro
        field_1703: unknown;
    };

    // 854 obf: bootstrap.bkx.a.<init>
    (
        this: {
            // 854 obf: bootstrap.bkx.a.level
            level: number;
            // 854 obf: bootstrap.bkx.a.x
            x: number;
            // 854 obf: bootstrap.bkx.a._bni
            field_948: number;
            // 854 obf: bootstrap.bkx.a._zy
            field_1695: number;
            // 854 obf: bootstrap.bkx.a._dts
            field_1580: number;
            // 854 obf: bootstrap.bkx.a._dtu
            angle: number;
            // 854 obf: bootstrap.bkx.a._fsq
            field_1698: boolean;
            // 854 obf: bootstrap.bkx.a._noa
            field_1798: boolean;
            // 854 obf: bootstrap.bkx.a._frp
            field_1704: boolean;
            // 854 obf: bootstrap.bkx.a._dtq
            field_1579: LocType | null;
            // 854 obf: bootstrap.bkx.a._fro
            field_1703: unknown;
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
    // 854 obf: bootstrap.bkx.a.prototype
    prototype: object;
};
