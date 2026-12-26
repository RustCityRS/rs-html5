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

// 822 obf: bootstrap.ku.a

// 822 obf: bootstrap.ku.a

// 822 obf: bootstrap.ku.a
let method_5091: {
    // 822 obf: bootstrap.ku.a.<init>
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
        // 822 obf: bootstrap.ku.a.level
        level: number;
        // 822 obf: bootstrap.ku.a.x
        x: number;
        // 822 obf: bootstrap.ku.a._bnc
        field_1519: number;
        // 822 obf: bootstrap.ku.a._zu
        field_1857: number;
        // 822 obf: bootstrap.ku.a._dwd
        field_1871: number;
        // 822 obf: bootstrap.ku.a._dwf
        angle: number;
        // 822 obf: bootstrap.ku.a._fug
        field_2049: boolean;
        // 822 obf: bootstrap.ku.a._niy
        field_2159: boolean;
        // 822 obf: bootstrap.ku.a._ftg
        field_2055: boolean;
        // 822 obf: bootstrap.ku.a._dwb
        field_1870: LocType | null;
        // 822 obf: bootstrap.ku.a._ftf
        field_2054: unknown;
    };

    // 822 obf: bootstrap.ku.a.<init>
    (
        this: {
            // 822 obf: bootstrap.ku.a.level
            level: number;
            // 822 obf: bootstrap.ku.a.x
            x: number;
            // 822 obf: bootstrap.ku.a._bnc
            field_1519: number;
            // 822 obf: bootstrap.ku.a._zu
            field_1857: number;
            // 822 obf: bootstrap.ku.a._dwd
            field_1871: number;
            // 822 obf: bootstrap.ku.a._dwf
            angle: number;
            // 822 obf: bootstrap.ku.a._fug
            field_2049: boolean;
            // 822 obf: bootstrap.ku.a._niy
            field_2159: boolean;
            // 822 obf: bootstrap.ku.a._ftg
            field_2055: boolean;
            // 822 obf: bootstrap.ku.a._dwb
            field_1870: LocType | null;
            // 822 obf: bootstrap.ku.a._ftf
            field_2054: unknown;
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
    // 822 obf: bootstrap.ku.a.prototype
    prototype: object;
};

// 822 obf: bootstrap.ku
export class LocationLoader {
    // 822 obf: bootstrap.ku._cuk
    squareX: number;
    // 822 obf: bootstrap.ku._cul
    squareZ: number;
    // 822 obf: bootstrap.ku._ffu
    readonly compositeMap:
        | {
              squareList: { squareX: number; squareZ: number }[];
              clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
          }
        | undefined;
    // 822 obf: bootstrap.ku._ipx
    field_2146:
        | {
              // 822 obf: bootstrap.ku.a.level
              level: number;
              // 822 obf: bootstrap.ku.a.x
              x: number;
              // 822 obf: bootstrap.ku.a._bnc
              field_1519: number;
              // 822 obf: bootstrap.ku.a._zu
              field_1857: number;
              // 822 obf: bootstrap.ku.a._dwd
              field_1871: number;
              // 822 obf: bootstrap.ku.a._dwf
              angle: number;
              // 822 obf: bootstrap.ku.a._fug
              field_2049: boolean;
              // 822 obf: bootstrap.ku.a._niy
              field_2159: boolean;
              // 822 obf: bootstrap.ku.a._ftg
              field_2055: boolean;
              // 822 obf: bootstrap.ku.a._dwb
              field_1870: LocType | null;
              // 822 obf: bootstrap.ku.a._ftf
              field_2054: unknown;
          }[]
        | null;
    // 822 obf: bootstrap.ku._nir
    private field_4081:
        | (
              | {
                    // 822 obf: bootstrap.ku.a.level
                    level: number;
                    // 822 obf: bootstrap.ku.a.x
                    x: number;
                    // 822 obf: bootstrap.ku.a._bnc
                    field_1519: number;
                    // 822 obf: bootstrap.ku.a._zu
                    field_1857: number;
                    // 822 obf: bootstrap.ku.a._dwd
                    field_1871: number;
                    // 822 obf: bootstrap.ku.a._dwf
                    angle: number;
                    // 822 obf: bootstrap.ku.a._fug
                    field_2049: boolean;
                    // 822 obf: bootstrap.ku.a._niy
                    field_2159: boolean;
                    // 822 obf: bootstrap.ku.a._ftg
                    field_2055: boolean;
                    // 822 obf: bootstrap.ku.a._dwb
                    field_1870: LocType | null;
                    // 822 obf: bootstrap.ku.a._ftf
                    field_2054: unknown;
                }[]
              | null
          )[]
        | null;
    // 822 obf: bootstrap.ku._nit
    private field_4082:
        | {
              // 822 obf: bootstrap.ku.a.level
              level: number;
              // 822 obf: bootstrap.ku.a.x
              x: number;
              // 822 obf: bootstrap.ku.a._bnc
              field_1519: number;
              // 822 obf: bootstrap.ku.a._zu
              field_1857: number;
              // 822 obf: bootstrap.ku.a._dwd
              field_1871: number;
              // 822 obf: bootstrap.ku.a._dwf
              angle: number;
              // 822 obf: bootstrap.ku.a._fug
              field_2049: boolean;
              // 822 obf: bootstrap.ku.a._niy
              field_2159: boolean;
              // 822 obf: bootstrap.ku.a._ftg
              field_2055: boolean;
              // 822 obf: bootstrap.ku.a._dwb
              field_1870: LocType | null;
              // 822 obf: bootstrap.ku.a._ftf
              field_2054: unknown;
          }[]
        | null;
    // 822 obf: bootstrap.ku._niu
    private readonly field_4083: {
        // 822 obf: bootstrap.ku.a.level
        level: number;
        // 822 obf: bootstrap.ku.a.x
        x: number;
        // 822 obf: bootstrap.ku.a._bnc
        field_1519: number;
        // 822 obf: bootstrap.ku.a._zu
        field_1857: number;
        // 822 obf: bootstrap.ku.a._dwd
        field_1871: number;
        // 822 obf: bootstrap.ku.a._dwf
        angle: number;
        // 822 obf: bootstrap.ku.a._fug
        field_2049: boolean;
        // 822 obf: bootstrap.ku.a._niy
        field_2159: boolean;
        // 822 obf: bootstrap.ku.a._ftg
        field_2055: boolean;
        // 822 obf: bootstrap.ku.a._dwb
        field_1870: LocType | null;
        // 822 obf: bootstrap.ku.a._ftf
        field_2054: unknown;
    }[];

    // 822 obf: bootstrap.ku.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._cuk
        squareX: number | undefined;
        // 822 obf: bootstrap._cul
        squareZ: number | undefined;
        // 822 obf: bootstrap._ffu
        compositeMap: {
            squareList: { squareX: number; squareZ: number }[];
            clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
        };
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1279 ');
        }

        this.field_2146 = null;
        this.field_4081 = null;
        this.field_4082 = null;
        this.field_4083 = [];
        this.squareX = arg0.squareX;
        this.squareZ = arg0.squareZ;
        this.compositeMap = arg0.compositeMap;
    }

    // 822 obf: bootstrap.ku._niw
    method_2375():
        | {
              // 822 obf: bootstrap.ku.a.level
              level: number;
              // 822 obf: bootstrap.ku.a.x
              x: number;
              // 822 obf: bootstrap.ku.a._bnc
              field_1519: number;
              // 822 obf: bootstrap.ku.a._zu
              field_1857: number;
              // 822 obf: bootstrap.ku.a._dwd
              field_1871: number;
              // 822 obf: bootstrap.ku.a._dwf
              angle: number;
              // 822 obf: bootstrap.ku.a._fug
              field_2049: boolean;
              // 822 obf: bootstrap.ku.a._niy
              field_2159: boolean;
              // 822 obf: bootstrap.ku.a._ftg
              field_2055: boolean;
              // 822 obf: bootstrap.ku.a._dwb
              field_1870: LocType | null;
              // 822 obf: bootstrap.ku.a._ftf
              field_2054: unknown;
          }[]
        | null {
        return this.field_2146;
    }

    // 822 obf: bootstrap.ku._ffw
    method_2250(): boolean {
        return this.field_2146 !== null;
    }

    // 822 obf: bootstrap.ku.load
    load(
        arg0: {
            // 822 obf: bootstrap._tqo
            method_581: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 822 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: {
            // 822 obf: bootstrap._eqe
            method_1505: (arg0: number, arg1: number) => LocType;
        },
        arg2: LinkMap
    ): boolean {
        let var1 = 1;
        if (this.compositeMap !== undefined) {
            var1 = this.compositeMap.squareList.length;
        }
        if (this.field_4081 === null) {
            this.field_4081 = new Array<
                | {
                      // 822 obf: bootstrap.ku.a.level
                      level: number;
                      // 822 obf: bootstrap.ku.a.x
                      x: number;
                      // 822 obf: bootstrap.ku.a._bnc
                      field_1519: number;
                      // 822 obf: bootstrap.ku.a._zu
                      field_1857: number;
                      // 822 obf: bootstrap.ku.a._dwd
                      field_1871: number;
                      // 822 obf: bootstrap.ku.a._dwf
                      angle: number;
                      // 822 obf: bootstrap.ku.a._fug
                      field_2049: boolean;
                      // 822 obf: bootstrap.ku.a._niy
                      field_2159: boolean;
                      // 822 obf: bootstrap.ku.a._ftg
                      field_2055: boolean;
                      // 822 obf: bootstrap.ku.a._dwb
                      field_1870: LocType | null;
                      // 822 obf: bootstrap.ku.a._ftf
                      field_2054: unknown;
                  }[]
                | null
            >(var1);
        }
        if (this.field_4082 === null) {
            (this.field_4082 as
                | {
                      // 822 obf: bootstrap.ku.a.level
                      level: number;
                      // 822 obf: bootstrap.ku.a.x
                      x: number;
                      // 822 obf: bootstrap.ku.a._bnc
                      field_1519: number;
                      // 822 obf: bootstrap.ku.a._zu
                      field_1857: number;
                      // 822 obf: bootstrap.ku.a._dwd
                      field_1871: number;
                      // 822 obf: bootstrap.ku.a._dwf
                      angle: number;
                      // 822 obf: bootstrap.ku.a._fug
                      field_2049: boolean;
                      // 822 obf: bootstrap.ku.a._niy
                      field_2159: boolean;
                      // 822 obf: bootstrap.ku.a._ftg
                      field_2055: boolean;
                      // 822 obf: bootstrap.ku.a._dwb
                      field_1870: LocType | null;
                      // 822 obf: bootstrap.ku.a._ftf
                      field_2054: unknown;
                  }[]
                | Record<
                      number,
                      {
                          // 822 obf: bootstrap.ku.a.level
                          level: number;
                          // 822 obf: bootstrap.ku.a.x
                          x: number;
                          // 822 obf: bootstrap.ku.a._bnc
                          field_1519: number;
                          // 822 obf: bootstrap.ku.a._zu
                          field_1857: number;
                          // 822 obf: bootstrap.ku.a._dwd
                          field_1871: number;
                          // 822 obf: bootstrap.ku.a._dwf
                          angle: number;
                          // 822 obf: bootstrap.ku.a._fug
                          field_2049: boolean;
                          // 822 obf: bootstrap.ku.a._niy
                          field_2159: boolean;
                          // 822 obf: bootstrap.ku.a._ftg
                          field_2055: boolean;
                          // 822 obf: bootstrap.ku.a._dwb
                          field_1870: LocType | null;
                          // 822 obf: bootstrap.ku.a._ftf
                          field_2054: unknown;
                      }
                  >
                | null) = {};
        }
        let var2 = true;
        if (this.compositeMap === undefined) {
            this.field_4081[0] = this.method_3892(arg0, arg2, this.squareX, this.squareZ);
            if (this.field_4081[0] === null) {
                var2 = false;
            }
        } else {
            for (let var3 = 0; var3 < this.compositeMap.squareList.length; var3++) {
                if (this.field_4081[var3] !== null && this.field_4081[var3] !== undefined) {
                    continue;
                }
                this.field_4081[var3] = this.method_3892(
                    arg0,
                    arg2,
                    this.compositeMap.squareList[var3].squareX,
                    this.compositeMap.squareList[var3].squareZ
                );
                if (this.field_4081[var3] === null) {
                    var2 = false;
                }
            }
        }
        if (!var2) {
            return false;
        }
        let var4 = true;
        for (let var5 = 0; var5 < this.field_4081.length; var5++) {
            const var6:
                | {
                      // 822 obf: bootstrap.ku.a.level
                      level: number;
                      // 822 obf: bootstrap.ku.a.x
                      x: number;
                      // 822 obf: bootstrap.ku.a._bnc
                      field_1519: number;
                      // 822 obf: bootstrap.ku.a._zu
                      field_1857: number;
                      // 822 obf: bootstrap.ku.a._dwd
                      field_1871: number;
                      // 822 obf: bootstrap.ku.a._dwf
                      angle: number;
                      // 822 obf: bootstrap.ku.a._fug
                      field_2049: boolean;
                      // 822 obf: bootstrap.ku.a._niy
                      field_2159: boolean;
                      // 822 obf: bootstrap.ku.a._ftg
                      field_2055: boolean;
                      // 822 obf: bootstrap.ku.a._dwb
                      field_1870: LocType | null;
                      // 822 obf: bootstrap.ku.a._ftf
                      field_2054: unknown;
                  }[]
                | null = this.field_4081[var5];
            for (let var7 = 0; var7 < var6!.length; var7++) {
                const var8: {
                    // 822 obf: bootstrap.ku.a.level
                    level: number;
                    // 822 obf: bootstrap.ku.a.x
                    x: number;
                    // 822 obf: bootstrap.ku.a._bnc
                    field_1519: number;
                    // 822 obf: bootstrap.ku.a._zu
                    field_1857: number;
                    // 822 obf: bootstrap.ku.a._dwd
                    field_1871: number;
                    // 822 obf: bootstrap.ku.a._dwf
                    angle: number;
                    // 822 obf: bootstrap.ku.a._fug
                    field_2049: boolean;
                    // 822 obf: bootstrap.ku.a._niy
                    field_2159: boolean;
                    // 822 obf: bootstrap.ku.a._ftg
                    field_2055: boolean;
                    // 822 obf: bootstrap.ku.a._dwb
                    field_1870: LocType | null;
                    // 822 obf: bootstrap.ku.a._ftf
                    field_2054: unknown;
                } = var6![var7];
                if (var8.field_1870 === undefined || var8.field_1870 === null) {
                    var8.field_1870 = arg1.method_1505(Js5ConfigGroup_.field_619.field_614, var8.field_1857);
                    if (var8.field_1870 === undefined || var8.field_1870 === null) {
                        var4 = false;
                    }
                }
            }
        }
        if (!var4) {
            return false;
        }
        for (let var9 = 0; var9 < this.field_4083.length; var9++) {
            const var10 = this.field_4083[var9];
            const var11 = this.field_4082![var10.x * MapConstants.field_1141 + var10.field_1519];
            if (var11 === null || var11 === undefined) {
                continue;
            }
            var10.field_2054 = (var11.field_1870 as LocType).method_3485();
        }
        this.field_4082 = null;
        this.field_4083.length = 0;
        for (let var12 = 0; var12 < this.field_4081.length; var12++) {
            const var13:
                | {
                      // 822 obf: bootstrap.ku.a.level
                      level: number;
                      // 822 obf: bootstrap.ku.a.x
                      x: number;
                      // 822 obf: bootstrap.ku.a._bnc
                      field_1519: number;
                      // 822 obf: bootstrap.ku.a._zu
                      field_1857: number;
                      // 822 obf: bootstrap.ku.a._dwd
                      field_1871: number;
                      // 822 obf: bootstrap.ku.a._dwf
                      angle: number;
                      // 822 obf: bootstrap.ku.a._fug
                      field_2049: boolean;
                      // 822 obf: bootstrap.ku.a._niy
                      field_2159: boolean;
                      // 822 obf: bootstrap.ku.a._ftg
                      field_2055: boolean;
                      // 822 obf: bootstrap.ku.a._dwb
                      field_1870: LocType | null;
                      // 822 obf: bootstrap.ku.a._ftf
                      field_2054: unknown;
                  }[]
                | null = this.field_4081[var12];
            for (let var14 = 0; var14 < var13!.length; var14++) {
                const var15: {
                    // 822 obf: bootstrap.ku.a.level
                    level: number;
                    // 822 obf: bootstrap.ku.a.x
                    x: number;
                    // 822 obf: bootstrap.ku.a._bnc
                    field_1519: number;
                    // 822 obf: bootstrap.ku.a._zu
                    field_1857: number;
                    // 822 obf: bootstrap.ku.a._dwd
                    field_1871: number;
                    // 822 obf: bootstrap.ku.a._dwf
                    angle: number;
                    // 822 obf: bootstrap.ku.a._fug
                    field_2049: boolean;
                    // 822 obf: bootstrap.ku.a._niy
                    field_2159: boolean;
                    // 822 obf: bootstrap.ku.a._ftg
                    field_2055: boolean;
                    // 822 obf: bootstrap.ku.a._dwb
                    field_1870: LocType | null;
                    // 822 obf: bootstrap.ku.a._ftf
                    field_2054: unknown;
                } = var13![var14];
                const var16 = this.squareX * MapConstants.field_1144 + var15.x;
                const var17 = this.squareZ * MapConstants.field_1144 + var15.field_1519;
                (var15 as typeof var15 & { field_1617: unknown }).field_1617 = var15.field_1870!.method_2009(
                    arg2,
                    var15.level,
                    var16,
                    var17,
                    var15.angle
                );
            }
        }
        if (this.compositeMap === undefined) {
            this.field_2146 = this.field_4081[0];
            for (let var18 = 0; var18 < this.field_2146!.length; var18++) {
                const var19: {
                    // 822 obf: bootstrap.ku.a.level
                    level: number;
                    // 822 obf: bootstrap.ku.a.x
                    x: number;
                    // 822 obf: bootstrap.ku.a._bnc
                    field_1519: number;
                    // 822 obf: bootstrap.ku.a._zu
                    field_1857: number;
                    // 822 obf: bootstrap.ku.a._dwd
                    field_1871: number;
                    // 822 obf: bootstrap.ku.a._dwf
                    angle: number;
                    // 822 obf: bootstrap.ku.a._fug
                    field_2049: boolean;
                    // 822 obf: bootstrap.ku.a._niy
                    field_2159: boolean;
                    // 822 obf: bootstrap.ku.a._ftg
                    field_2055: boolean;
                    // 822 obf: bootstrap.ku.a._dwb
                    field_1870: LocType | null;
                    // 822 obf: bootstrap.ku.a._ftf
                    field_2054: unknown;
                } = this.field_2146![var18];
                if (arg2.method_1673(this.squareX * MapConstants.field_1144 + var19.x, this.squareZ * MapConstants.field_1144 + var19.field_1519)) {
                    var19.level--;
                }
            }
        } else {
            this.field_2146 = new Array<{
                // 822 obf: bootstrap.ku.a.level
                level: number;
                // 822 obf: bootstrap.ku.a.x
                x: number;
                // 822 obf: bootstrap.ku.a._bnc
                field_1519: number;
                // 822 obf: bootstrap.ku.a._zu
                field_1857: number;
                // 822 obf: bootstrap.ku.a._dwd
                field_1871: number;
                // 822 obf: bootstrap.ku.a._dwf
                angle: number;
                // 822 obf: bootstrap.ku.a._fug
                field_2049: boolean;
                // 822 obf: bootstrap.ku.a._niy
                field_2159: boolean;
                // 822 obf: bootstrap.ku.a._ftg
                field_2055: boolean;
                // 822 obf: bootstrap.ku.a._dwb
                field_1870: LocType | null;
                // 822 obf: bootstrap.ku.a._ftf
                field_2054: unknown;
            }>(0);
            for (let var20 = 0; var20 < MapConstants.field_387; var20++) {
                for (let var21 = 0; var21 < MapConstants.field_1131; var21++) {
                    for (let var22 = 0; var22 < MapConstants.field_1131; var22++) {
                        const var23 = this.compositeMap.clientCompositeZones[var20][var21][var22];
                        if (var23 !== undefined) {
                            const var24 = (var23.zoneX % MapConstants.field_1131) * MapConstants.field_1132;
                            const var25 = var24 + (MapConstants.field_1132 - 1);
                            const var26 = (var23.zoneZ % MapConstants.field_1131) * MapConstants.field_1132;
                            const var27 = var26 + (MapConstants.field_1132 - 1);
                            const var28:
                                | {
                                      // 822 obf: bootstrap.ku.a.level
                                      level: number;
                                      // 822 obf: bootstrap.ku.a.x
                                      x: number;
                                      // 822 obf: bootstrap.ku.a._bnc
                                      field_1519: number;
                                      // 822 obf: bootstrap.ku.a._zu
                                      field_1857: number;
                                      // 822 obf: bootstrap.ku.a._dwd
                                      field_1871: number;
                                      // 822 obf: bootstrap.ku.a._dwf
                                      angle: number;
                                      // 822 obf: bootstrap.ku.a._fug
                                      field_2049: boolean;
                                      // 822 obf: bootstrap.ku.a._niy
                                      field_2159: boolean;
                                      // 822 obf: bootstrap.ku.a._ftg
                                      field_2055: boolean;
                                      // 822 obf: bootstrap.ku.a._dwb
                                      field_1870: LocType | null;
                                      // 822 obf: bootstrap.ku.a._ftf
                                      field_2054: unknown;
                                  }[]
                                | null = this.field_4081[var23.squareIndex];
                            for (let var29 = 0; var29 < var28!.length; var29++) {
                                const var30: {
                                    // 822 obf: bootstrap.ku.a.level
                                    level: number;
                                    // 822 obf: bootstrap.ku.a.x
                                    x: number;
                                    // 822 obf: bootstrap.ku.a._bnc
                                    field_1519: number;
                                    // 822 obf: bootstrap.ku.a._zu
                                    field_1857: number;
                                    // 822 obf: bootstrap.ku.a._dwd
                                    field_1871: number;
                                    // 822 obf: bootstrap.ku.a._dwf
                                    angle: number;
                                    // 822 obf: bootstrap.ku.a._fug
                                    field_2049: boolean;
                                    // 822 obf: bootstrap.ku.a._niy
                                    field_2159: boolean;
                                    // 822 obf: bootstrap.ku.a._ftg
                                    field_2055: boolean;
                                    // 822 obf: bootstrap.ku.a._dwb
                                    field_1870: LocType | null;
                                    // 822 obf: bootstrap.ku.a._ftf
                                    field_2054: unknown;
                                } = var28![var29];
                                if (var30.level === var23.level && var30.x >= var24 && var30.x <= var25 && var30.field_1519 >= var26 && var30.field_1519 <= var27) {
                                    const var31 = var30.x % MapConstants.field_1132;
                                    const var32 = var30.field_1519 % MapConstants.field_1132;
                                    const var33 = RegionRotate.method_3667(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.field_1870!.method_1970(0),
                                        var30.field_1870!.method_1971(0),
                                        var30.angle
                                    );
                                    const var34 = RegionRotate.method_3668(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.field_1870!.method_1970(0),
                                        var30.field_1870!.method_1971(0),
                                        var30.angle
                                    );
                                    const var35 = var21 * MapConstants.field_1132 + var33;
                                    const var36 = var22 * MapConstants.field_1132 + var34;
                                    let var37 = var20;
                                    if (arg2.method_1673(this.squareX * MapConstants.field_1144 + var35, this.squareZ * MapConstants.field_1144 + var36)) {
                                        var37--;
                                    }
                                    (this.field_2146.push as ((arg0: unknown) => number) & typeof this.field_2146.push)({
                                        level: var37,
                                        x: var35,
                                        field_1519: var36,
                                        field_1857: var30.field_1857,
                                        field_1871: var30.field_1871,
                                        angle: (var30.angle + var23.zoneAngle) & 3,
                                        field_2049: var30.field_2049,
                                        field_2159: var30.field_2159,
                                        field_1617: (var30 as typeof var30 & { field_1617: unknown }).field_1617,
                                        field_1870: var30.field_1870,
                                        field_2054: var30.field_2054,
                                        field_2055: var30.field_2055
                                    });
                                }
                            }
                        }
                    }
                }
            }
        }
        this.field_4081 = null;
        return true;
    }

    // 822 obf: bootstrap.ku._jk
    method_150(): void {
        this.field_2146 = null;
        this.field_4081 = null;
    }

    // 822 obf: bootstrap.ku._nja
    method_3892(
        arg0: {
            // 822 obf: bootstrap._tqo
            method_581: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 822 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: LinkMap,
        arg2: number,
        arg3: number
    ):
        | {
              // 822 obf: bootstrap.ku.a.level
              level: number;
              // 822 obf: bootstrap.ku.a.x
              x: number;
              // 822 obf: bootstrap.ku.a._bnc
              field_1519: number;
              // 822 obf: bootstrap.ku.a._zu
              field_1857: number;
              // 822 obf: bootstrap.ku.a._dwd
              field_1871: number;
              // 822 obf: bootstrap.ku.a._dwf
              angle: number;
              // 822 obf: bootstrap.ku.a._fug
              field_2049: boolean;
              // 822 obf: bootstrap.ku.a._niy
              field_2159: boolean;
              // 822 obf: bootstrap.ku.a._ftg
              field_2055: boolean;
              // 822 obf: bootstrap.ku.a._dwb
              field_1870: LocType | null;
              // 822 obf: bootstrap.ku.a._ftf
              field_2054: unknown;
          }[]
        | null {
        const var1 = arg2 | (arg3 << 7);
        let var2 = true;
        if (arg0.method_581(Js5Archive.field_567, var1, MapFileType.field_2684) === false) {
            var2 = false;
        }
        if (arg0.method_581(Js5Archive.field_567, var1, MapFileType.field_2685) === false) {
            var2 = false;
        }
        if (!var2) {
            return null;
        } else {
            const var3 = new Array<{
                // 822 obf: bootstrap.ku.a.level
                level: number;
                // 822 obf: bootstrap.ku.a.x
                x: number;
                // 822 obf: bootstrap.ku.a._bnc
                field_1519: number;
                // 822 obf: bootstrap.ku.a._zu
                field_1857: number;
                // 822 obf: bootstrap.ku.a._dwd
                field_1871: number;
                // 822 obf: bootstrap.ku.a._dwf
                angle: number;
                // 822 obf: bootstrap.ku.a._fug
                field_2049: boolean;
                // 822 obf: bootstrap.ku.a._niy
                field_2159: boolean;
                // 822 obf: bootstrap.ku.a._ftg
                field_2055: boolean;
                // 822 obf: bootstrap.ku.a._dwb
                field_1870: LocType | null;
                // 822 obf: bootstrap.ku.a._ftf
                field_2054: unknown;
            }>(0);
            this.method_3893(arg0, arg1, var1, MapFileType.field_2684, var3, false);
            this.method_3893(arg0, arg1, var1, MapFileType.field_2685, var3, true);
            return var3;
        }
    }

    // 822 obf: bootstrap.ku._njb
    method_3893(
        arg0: {
            // 822 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: {
            // 822 obf: bootstrap.ku.a.level
            level: number;
            // 822 obf: bootstrap.ku.a.x
            x: number;
            // 822 obf: bootstrap.ku.a._bnc
            field_1519: number;
            // 822 obf: bootstrap.ku.a._zu
            field_1857: number;
            // 822 obf: bootstrap.ku.a._dwd
            field_1871: number;
            // 822 obf: bootstrap.ku.a._dwf
            angle: number;
            // 822 obf: bootstrap.ku.a._fug
            field_2049: boolean;
            // 822 obf: bootstrap.ku.a._niy
            field_2159: boolean;
            // 822 obf: bootstrap.ku.a._ftg
            field_2055: boolean;
            // 822 obf: bootstrap.ku.a._dwb
            field_1870: LocType | null;
            // 822 obf: bootstrap.ku.a._ftf
            field_2054: unknown;
        }[],
        arg5: boolean
    ): undefined {
        const var1 = arg0.getFile(Js5Archive.field_567, arg2, arg3, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            return;
        }
        let var2 = -1;
        while (true) {
            let var3 = 0;
            let var4 = var1.method_833();
            while (var4 === 32767) {
                var3 += var4;
                var4 = var1.method_833();
            }
            var3 += var4;
            if (var3 === 0) {
                break;
            }
            var2 += var3;
            let var5 = 0;
            while (true) {
                const var6 = var1.method_833();
                if (var6 === 0) {
                    break;
                }
                var5 += var6 - 1;
                const var7 = var5 & 63;
                const var8 = (var5 >> 6) & 63;
                const var9 = var5 >> 12;
                const var10 = var1.g1();
                const var11 = var10 >> 2;
                const var12 = new method_5091(
                    var9,
                    var8,
                    var7,
                    var2,
                    var11,
                    var10 & 3,
                    var11 === LocShape.field_1880,
                    !arg5,
                    var11 === LocShape.field_1887
                );
                arg4.push(var12);
                if (LocShape.isWall(var11)) {
                    this.field_4082![var8 * MapConstants.field_1141 + var7] = var12;
                }
                if (LocShape.isWallDecorOffset(var11) || var12.field_2055) {
                    this.field_4083.push(var12);
                }
                if (var11 === LocShape.field_1880) {
                    arg4.push(new method_5091(var9, var8, var7, var2, var11, (var10 + 1) & 3, false, !arg5, false));
                } else if (var11 === LocShape.field_1887) {
                    arg4.push(new method_5091(var9, var8, var7, var2, var11, (var10 + 2) & 3, false, !arg5, false));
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

// 822 obf: bootstrap.ku.a
method_5091 = function initializeLocationLoaderAInstance(
    this: {
        // 822 obf: bootstrap.ku.a.level
        level: number;
        // 822 obf: bootstrap.ku.a.x
        x: number;
        // 822 obf: bootstrap.ku.a._bnc
        field_1519: number;
        // 822 obf: bootstrap.ku.a._zu
        field_1857: number;
        // 822 obf: bootstrap.ku.a._dwd
        field_1871: number;
        // 822 obf: bootstrap.ku.a._dwf
        angle: number;
        // 822 obf: bootstrap.ku.a._fug
        field_2049: boolean;
        // 822 obf: bootstrap.ku.a._niy
        field_2159: boolean;
        // 822 obf: bootstrap.ku.a._ftg
        field_2055: boolean;
        // 822 obf: bootstrap.ku.a._dwb
        field_1870: LocType | null;
        // 822 obf: bootstrap.ku.a._ftf
        field_2054: unknown;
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
    this.field_1519 = arg2;
    this.field_1857 = arg3;
    this.field_1871 = arg4;
    this.angle = arg5;
    this.field_2049 = arg6;
    this.field_2159 = arg7;
    this.field_2055 = arg8;
    this.field_1870 = null;
    this.field_2054 = undefined;
} as {
    // 822 obf: bootstrap.ku.a.<init>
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
        // 822 obf: bootstrap.ku.a.level
        level: number;
        // 822 obf: bootstrap.ku.a.x
        x: number;
        // 822 obf: bootstrap.ku.a._bnc
        field_1519: number;
        // 822 obf: bootstrap.ku.a._zu
        field_1857: number;
        // 822 obf: bootstrap.ku.a._dwd
        field_1871: number;
        // 822 obf: bootstrap.ku.a._dwf
        angle: number;
        // 822 obf: bootstrap.ku.a._fug
        field_2049: boolean;
        // 822 obf: bootstrap.ku.a._niy
        field_2159: boolean;
        // 822 obf: bootstrap.ku.a._ftg
        field_2055: boolean;
        // 822 obf: bootstrap.ku.a._dwb
        field_1870: LocType | null;
        // 822 obf: bootstrap.ku.a._ftf
        field_2054: unknown;
    };

    // 822 obf: bootstrap.ku.a.<init>
    (
        this: {
            // 822 obf: bootstrap.ku.a.level
            level: number;
            // 822 obf: bootstrap.ku.a.x
            x: number;
            // 822 obf: bootstrap.ku.a._bnc
            field_1519: number;
            // 822 obf: bootstrap.ku.a._zu
            field_1857: number;
            // 822 obf: bootstrap.ku.a._dwd
            field_1871: number;
            // 822 obf: bootstrap.ku.a._dwf
            angle: number;
            // 822 obf: bootstrap.ku.a._fug
            field_2049: boolean;
            // 822 obf: bootstrap.ku.a._niy
            field_2159: boolean;
            // 822 obf: bootstrap.ku.a._ftg
            field_2055: boolean;
            // 822 obf: bootstrap.ku.a._dwb
            field_1870: LocType | null;
            // 822 obf: bootstrap.ku.a._ftf
            field_2054: unknown;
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
    // 822 obf: bootstrap.ku.a.prototype
    prototype: object;
};
