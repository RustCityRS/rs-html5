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

// 858 obf: bootstrap.qn.a

// 858 obf: bootstrap.qn.a

// 858 obf: bootstrap.qn.a
let method_3457: {
    // 858 obf: bootstrap.qn.a.<init>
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
        // 858 obf: bootstrap.qn.a.level
        level: number;
        // 858 obf: bootstrap.qn.a.x
        x: number;
        // 858 obf: bootstrap.qn.a._bnu
        z: number;
        // 858 obf: bootstrap.qn.a._zw
        field_1126: number;
        // 858 obf: bootstrap.qn.a._dtu
        shape: number;
        // 858 obf: bootstrap.qn.a._dtv
        angle: number;
        // 858 obf: bootstrap.qn.a._fse
        field_1215: boolean;
        // 858 obf: bootstrap.qn.a._nno
        field_1275: boolean;
        // 858 obf: bootstrap.qn.a._fqw
        field_1220: boolean;
        // 858 obf: bootstrap.qn.a._dtt
        config: LocType | null;
        // 858 obf: bootstrap.qn.a._fqu
        field_1219: unknown;
    };

    // 858 obf: bootstrap.qn.a.<init>
    (
        this: {
            // 858 obf: bootstrap.qn.a.level
            level: number;
            // 858 obf: bootstrap.qn.a.x
            x: number;
            // 858 obf: bootstrap.qn.a._bnu
            z: number;
            // 858 obf: bootstrap.qn.a._zw
            field_1126: number;
            // 858 obf: bootstrap.qn.a._dtu
            shape: number;
            // 858 obf: bootstrap.qn.a._dtv
            angle: number;
            // 858 obf: bootstrap.qn.a._fse
            field_1215: boolean;
            // 858 obf: bootstrap.qn.a._nno
            field_1275: boolean;
            // 858 obf: bootstrap.qn.a._fqw
            field_1220: boolean;
            // 858 obf: bootstrap.qn.a._dtt
            config: LocType | null;
            // 858 obf: bootstrap.qn.a._fqu
            field_1219: unknown;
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
    // 858 obf: bootstrap.qn.a.prototype
    prototype: object;
};

// 858 obf: bootstrap.qn
export class LocationLoader {
    // 858 obf: bootstrap.qn._cvc
    squareX: number;
    // 858 obf: bootstrap.qn._cvd
    squareZ: number;
    // 858 obf: bootstrap.qn._fcc
    readonly compositeMap:
        | {
              squareList: { squareX: number; squareZ: number }[];
              clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
          }
        | undefined;
    // 858 obf: bootstrap.qn._itl
    field_1260:
        | {
              // 858 obf: bootstrap.qn.a.level
              level: number;
              // 858 obf: bootstrap.qn.a.x
              x: number;
              // 858 obf: bootstrap.qn.a._bnu
              z: number;
              // 858 obf: bootstrap.qn.a._zw
              field_1126: number;
              // 858 obf: bootstrap.qn.a._dtu
              shape: number;
              // 858 obf: bootstrap.qn.a._dtv
              angle: number;
              // 858 obf: bootstrap.qn.a._fse
              field_1215: boolean;
              // 858 obf: bootstrap.qn.a._nno
              field_1275: boolean;
              // 858 obf: bootstrap.qn.a._fqw
              field_1220: boolean;
              // 858 obf: bootstrap.qn.a._dtt
              config: LocType | null;
              // 858 obf: bootstrap.qn.a._fqu
              field_1219: unknown;
          }[]
        | null;
    // 858 obf: bootstrap.qn._nng
    private field_1338:
        | (
              | {
                    // 858 obf: bootstrap.qn.a.level
                    level: number;
                    // 858 obf: bootstrap.qn.a.x
                    x: number;
                    // 858 obf: bootstrap.qn.a._bnu
                    z: number;
                    // 858 obf: bootstrap.qn.a._zw
                    field_1126: number;
                    // 858 obf: bootstrap.qn.a._dtu
                    shape: number;
                    // 858 obf: bootstrap.qn.a._dtv
                    angle: number;
                    // 858 obf: bootstrap.qn.a._fse
                    field_1215: boolean;
                    // 858 obf: bootstrap.qn.a._nno
                    field_1275: boolean;
                    // 858 obf: bootstrap.qn.a._fqw
                    field_1220: boolean;
                    // 858 obf: bootstrap.qn.a._dtt
                    config: LocType | null;
                    // 858 obf: bootstrap.qn.a._fqu
                    field_1219: unknown;
                }[]
              | null
          )[]
        | null;
    // 858 obf: bootstrap.qn._nni
    private field_1339:
        | {
              // 858 obf: bootstrap.qn.a.level
              level: number;
              // 858 obf: bootstrap.qn.a.x
              x: number;
              // 858 obf: bootstrap.qn.a._bnu
              z: number;
              // 858 obf: bootstrap.qn.a._zw
              field_1126: number;
              // 858 obf: bootstrap.qn.a._dtu
              shape: number;
              // 858 obf: bootstrap.qn.a._dtv
              angle: number;
              // 858 obf: bootstrap.qn.a._fse
              field_1215: boolean;
              // 858 obf: bootstrap.qn.a._nno
              field_1275: boolean;
              // 858 obf: bootstrap.qn.a._fqw
              field_1220: boolean;
              // 858 obf: bootstrap.qn.a._dtt
              config: LocType | null;
              // 858 obf: bootstrap.qn.a._fqu
              field_1219: unknown;
          }[]
        | null;
    // 858 obf: bootstrap.qn._nnk
    private readonly field_1340: {
        // 858 obf: bootstrap.qn.a.level
        level: number;
        // 858 obf: bootstrap.qn.a.x
        x: number;
        // 858 obf: bootstrap.qn.a._bnu
        z: number;
        // 858 obf: bootstrap.qn.a._zw
        field_1126: number;
        // 858 obf: bootstrap.qn.a._dtu
        shape: number;
        // 858 obf: bootstrap.qn.a._dtv
        angle: number;
        // 858 obf: bootstrap.qn.a._fse
        field_1215: boolean;
        // 858 obf: bootstrap.qn.a._nno
        field_1275: boolean;
        // 858 obf: bootstrap.qn.a._fqw
        field_1220: boolean;
        // 858 obf: bootstrap.qn.a._dtt
        config: LocType | null;
        // 858 obf: bootstrap.qn.a._fqu
        field_1219: unknown;
    }[];

    // 858 obf: bootstrap.qn.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._cvc
        squareX: number | undefined;
        // 858 obf: bootstrap._cvd
        squareZ: number | undefined;
        // 858 obf: bootstrap._fcc
        compositeMap: {
            squareList: { squareX: number; squareZ: number }[];
            clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
        };
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1408 ');
        }

        this.field_1260 = null;
        this.field_1338 = null;
        this.field_1339 = null;
        this.field_1340 = [];
        this.squareX = arg0.squareX;
        this.squareZ = arg0.squareZ;
        this.compositeMap = arg0.compositeMap;
    }

    // 858 obf: bootstrap.qn._nnm
    method_1342():
        | {
              // 858 obf: bootstrap.qn.a.level
              level: number;
              // 858 obf: bootstrap.qn.a.x
              x: number;
              // 858 obf: bootstrap.qn.a._bnu
              z: number;
              // 858 obf: bootstrap.qn.a._zw
              field_1126: number;
              // 858 obf: bootstrap.qn.a._dtu
              shape: number;
              // 858 obf: bootstrap.qn.a._dtv
              angle: number;
              // 858 obf: bootstrap.qn.a._fse
              field_1215: boolean;
              // 858 obf: bootstrap.qn.a._nno
              field_1275: boolean;
              // 858 obf: bootstrap.qn.a._fqw
              field_1220: boolean;
              // 858 obf: bootstrap.qn.a._dtt
              config: LocType | null;
              // 858 obf: bootstrap.qn.a._fqu
              field_1219: unknown;
          }[]
        | null {
        return this.field_1260;
    }

    // 858 obf: bootstrap.qn._fce
    method_699(): boolean {
        return this.field_1260 !== null;
    }

    // 858 obf: bootstrap.qn.load
    load(
        arg0: {
            // 858 obf: bootstrap._ubj
            fileReady: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 858 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: {
            // 858 obf: bootstrap._enn
            getConfigType: (arg0: number, arg1: number) => LocType;
        },
        arg2: LinkMap
    ): boolean {
        let var1 = 1;
        if (this.compositeMap !== undefined) {
            var1 = this.compositeMap.squareList.length;
        }
        if (this.field_1338 === null) {
            this.field_1338 = new Array<
                | {
                      // 858 obf: bootstrap.qn.a.level
                      level: number;
                      // 858 obf: bootstrap.qn.a.x
                      x: number;
                      // 858 obf: bootstrap.qn.a._bnu
                      z: number;
                      // 858 obf: bootstrap.qn.a._zw
                      field_1126: number;
                      // 858 obf: bootstrap.qn.a._dtu
                      shape: number;
                      // 858 obf: bootstrap.qn.a._dtv
                      angle: number;
                      // 858 obf: bootstrap.qn.a._fse
                      field_1215: boolean;
                      // 858 obf: bootstrap.qn.a._nno
                      field_1275: boolean;
                      // 858 obf: bootstrap.qn.a._fqw
                      field_1220: boolean;
                      // 858 obf: bootstrap.qn.a._dtt
                      config: LocType | null;
                      // 858 obf: bootstrap.qn.a._fqu
                      field_1219: unknown;
                  }[]
                | null
            >(var1);
        }
        if (this.field_1339 === null) {
            (this.field_1339 as
                | {
                      // 858 obf: bootstrap.qn.a.level
                      level: number;
                      // 858 obf: bootstrap.qn.a.x
                      x: number;
                      // 858 obf: bootstrap.qn.a._bnu
                      z: number;
                      // 858 obf: bootstrap.qn.a._zw
                      field_1126: number;
                      // 858 obf: bootstrap.qn.a._dtu
                      shape: number;
                      // 858 obf: bootstrap.qn.a._dtv
                      angle: number;
                      // 858 obf: bootstrap.qn.a._fse
                      field_1215: boolean;
                      // 858 obf: bootstrap.qn.a._nno
                      field_1275: boolean;
                      // 858 obf: bootstrap.qn.a._fqw
                      field_1220: boolean;
                      // 858 obf: bootstrap.qn.a._dtt
                      config: LocType | null;
                      // 858 obf: bootstrap.qn.a._fqu
                      field_1219: unknown;
                  }[]
                | Record<
                      number,
                      {
                          // 858 obf: bootstrap.qn.a.level
                          level: number;
                          // 858 obf: bootstrap.qn.a.x
                          x: number;
                          // 858 obf: bootstrap.qn.a._bnu
                          z: number;
                          // 858 obf: bootstrap.qn.a._zw
                          field_1126: number;
                          // 858 obf: bootstrap.qn.a._dtu
                          shape: number;
                          // 858 obf: bootstrap.qn.a._dtv
                          angle: number;
                          // 858 obf: bootstrap.qn.a._fse
                          field_1215: boolean;
                          // 858 obf: bootstrap.qn.a._nno
                          field_1275: boolean;
                          // 858 obf: bootstrap.qn.a._fqw
                          field_1220: boolean;
                          // 858 obf: bootstrap.qn.a._dtt
                          config: LocType | null;
                          // 858 obf: bootstrap.qn.a._fqu
                          field_1219: unknown;
                      }
                  >
                | null) = {};
        }
        let var2 = true;
        if (this.compositeMap === undefined) {
            this.field_1338[0] = this.method_1343(arg0, arg2, this.squareX, this.squareZ);
            if (this.field_1338[0] === null) {
                var2 = false;
            }
        } else {
            for (let var3 = 0; var3 < this.compositeMap.squareList.length; var3++) {
                if (this.field_1338[var3] !== null && this.field_1338[var3] !== undefined) {
                    continue;
                }
                this.field_1338[var3] = this.method_1343(
                    arg0,
                    arg2,
                    this.compositeMap.squareList[var3].squareX,
                    this.compositeMap.squareList[var3].squareZ
                );
                if (this.field_1338[var3] === null) {
                    var2 = false;
                }
            }
        }
        if (!var2) {
            return false;
        }
        let var4 = true;
        for (let var5 = 0; var5 < this.field_1338.length; var5++) {
            const var6:
                | {
                      // 858 obf: bootstrap.qn.a.level
                      level: number;
                      // 858 obf: bootstrap.qn.a.x
                      x: number;
                      // 858 obf: bootstrap.qn.a._bnu
                      z: number;
                      // 858 obf: bootstrap.qn.a._zw
                      field_1126: number;
                      // 858 obf: bootstrap.qn.a._dtu
                      shape: number;
                      // 858 obf: bootstrap.qn.a._dtv
                      angle: number;
                      // 858 obf: bootstrap.qn.a._fse
                      field_1215: boolean;
                      // 858 obf: bootstrap.qn.a._nno
                      field_1275: boolean;
                      // 858 obf: bootstrap.qn.a._fqw
                      field_1220: boolean;
                      // 858 obf: bootstrap.qn.a._dtt
                      config: LocType | null;
                      // 858 obf: bootstrap.qn.a._fqu
                      field_1219: unknown;
                  }[]
                | null = this.field_1338[var5];
            for (let var7 = 0; var7 < var6!.length; var7++) {
                const var8: {
                    // 858 obf: bootstrap.qn.a.level
                    level: number;
                    // 858 obf: bootstrap.qn.a.x
                    x: number;
                    // 858 obf: bootstrap.qn.a._bnu
                    z: number;
                    // 858 obf: bootstrap.qn.a._zw
                    field_1126: number;
                    // 858 obf: bootstrap.qn.a._dtu
                    shape: number;
                    // 858 obf: bootstrap.qn.a._dtv
                    angle: number;
                    // 858 obf: bootstrap.qn.a._fse
                    field_1215: boolean;
                    // 858 obf: bootstrap.qn.a._nno
                    field_1275: boolean;
                    // 858 obf: bootstrap.qn.a._fqw
                    field_1220: boolean;
                    // 858 obf: bootstrap.qn.a._dtt
                    config: LocType | null;
                    // 858 obf: bootstrap.qn.a._fqu
                    field_1219: unknown;
                } = var6![var7];
                if (var8.config === undefined || var8.config === null) {
                    var8.config = arg1.getConfigType(Js5ConfigGroup_.LOCTYPE.groupId, var8.field_1126);
                    if (var8.config === undefined || var8.config === null) {
                        var4 = false;
                    }
                }
            }
        }
        if (!var4) {
            return false;
        }
        for (let var9 = 0; var9 < this.field_1340.length; var9++) {
            const var10 = this.field_1340[var9];
            const var11 = this.field_1339![var10.x * MapConstants.field_789 + var10.z];
            if (var11 === null || var11 === undefined) {
                continue;
            }
            var10.field_1219 = (var11.config as LocType).getWallWidth();
        }
        this.field_1339 = null;
        this.field_1340.length = 0;
        for (let var12 = 0; var12 < this.field_1338.length; var12++) {
            const var13:
                | {
                      // 858 obf: bootstrap.qn.a.level
                      level: number;
                      // 858 obf: bootstrap.qn.a.x
                      x: number;
                      // 858 obf: bootstrap.qn.a._bnu
                      z: number;
                      // 858 obf: bootstrap.qn.a._zw
                      field_1126: number;
                      // 858 obf: bootstrap.qn.a._dtu
                      shape: number;
                      // 858 obf: bootstrap.qn.a._dtv
                      angle: number;
                      // 858 obf: bootstrap.qn.a._fse
                      field_1215: boolean;
                      // 858 obf: bootstrap.qn.a._nno
                      field_1275: boolean;
                      // 858 obf: bootstrap.qn.a._fqw
                      field_1220: boolean;
                      // 858 obf: bootstrap.qn.a._dtt
                      config: LocType | null;
                      // 858 obf: bootstrap.qn.a._fqu
                      field_1219: unknown;
                  }[]
                | null = this.field_1338[var12];
            for (let var14 = 0; var14 < var13!.length; var14++) {
                const var15: {
                    // 858 obf: bootstrap.qn.a.level
                    level: number;
                    // 858 obf: bootstrap.qn.a.x
                    x: number;
                    // 858 obf: bootstrap.qn.a._bnu
                    z: number;
                    // 858 obf: bootstrap.qn.a._zw
                    field_1126: number;
                    // 858 obf: bootstrap.qn.a._dtu
                    shape: number;
                    // 858 obf: bootstrap.qn.a._dtv
                    angle: number;
                    // 858 obf: bootstrap.qn.a._fse
                    field_1215: boolean;
                    // 858 obf: bootstrap.qn.a._nno
                    field_1275: boolean;
                    // 858 obf: bootstrap.qn.a._fqw
                    field_1220: boolean;
                    // 858 obf: bootstrap.qn.a._dtt
                    config: LocType | null;
                    // 858 obf: bootstrap.qn.a._fqu
                    field_1219: unknown;
                } = var13![var14];
                const var16 = this.squareX * MapConstants.TILES_PER_SQUARE + var15.x;
                const var17 = this.squareZ * MapConstants.TILES_PER_SQUARE + var15.z;
                (var15 as typeof var15 & { field_1103: unknown }).field_1103 = var15.config!.method_1267(
                    arg2,
                    var15.level,
                    var16,
                    var17,
                    var15.angle
                );
            }
        }
        if (this.compositeMap === undefined) {
            this.field_1260 = this.field_1338[0];
            for (let var18 = 0; var18 < this.field_1260!.length; var18++) {
                const var19: {
                    // 858 obf: bootstrap.qn.a.level
                    level: number;
                    // 858 obf: bootstrap.qn.a.x
                    x: number;
                    // 858 obf: bootstrap.qn.a._bnu
                    z: number;
                    // 858 obf: bootstrap.qn.a._zw
                    field_1126: number;
                    // 858 obf: bootstrap.qn.a._dtu
                    shape: number;
                    // 858 obf: bootstrap.qn.a._dtv
                    angle: number;
                    // 858 obf: bootstrap.qn.a._fse
                    field_1215: boolean;
                    // 858 obf: bootstrap.qn.a._nno
                    field_1275: boolean;
                    // 858 obf: bootstrap.qn.a._fqw
                    field_1220: boolean;
                    // 858 obf: bootstrap.qn.a._dtt
                    config: LocType | null;
                    // 858 obf: bootstrap.qn.a._fqu
                    field_1219: unknown;
                } = this.field_1260![var18];
                if (arg2.isLinkBelow(this.squareX * MapConstants.TILES_PER_SQUARE + var19.x, this.squareZ * MapConstants.TILES_PER_SQUARE + var19.z)) {
                    var19.level--;
                }
            }
        } else {
            this.field_1260 = new Array<{
                // 858 obf: bootstrap.qn.a.level
                level: number;
                // 858 obf: bootstrap.qn.a.x
                x: number;
                // 858 obf: bootstrap.qn.a._bnu
                z: number;
                // 858 obf: bootstrap.qn.a._zw
                field_1126: number;
                // 858 obf: bootstrap.qn.a._dtu
                shape: number;
                // 858 obf: bootstrap.qn.a._dtv
                angle: number;
                // 858 obf: bootstrap.qn.a._fse
                field_1215: boolean;
                // 858 obf: bootstrap.qn.a._nno
                field_1275: boolean;
                // 858 obf: bootstrap.qn.a._fqw
                field_1220: boolean;
                // 858 obf: bootstrap.qn.a._dtt
                config: LocType | null;
                // 858 obf: bootstrap.qn.a._fqu
                field_1219: unknown;
            }>(0);
            for (let var20 = 0; var20 < MapConstants.LEVELS; var20++) {
                for (let var21 = 0; var21 < MapConstants.ZONES_PER_SQUARE; var21++) {
                    for (let var22 = 0; var22 < MapConstants.ZONES_PER_SQUARE; var22++) {
                        const var23 = this.compositeMap.clientCompositeZones[var20][var21][var22];
                        if (var23 !== undefined) {
                            const var24 = (var23.zoneX % MapConstants.ZONES_PER_SQUARE) * MapConstants.TILES_PER_ZONE;
                            const var25 = var24 + (MapConstants.TILES_PER_ZONE - 1);
                            const var26 = (var23.zoneZ % MapConstants.ZONES_PER_SQUARE) * MapConstants.TILES_PER_ZONE;
                            const var27 = var26 + (MapConstants.TILES_PER_ZONE - 1);
                            const var28:
                                | {
                                      // 858 obf: bootstrap.qn.a.level
                                      level: number;
                                      // 858 obf: bootstrap.qn.a.x
                                      x: number;
                                      // 858 obf: bootstrap.qn.a._bnu
                                      z: number;
                                      // 858 obf: bootstrap.qn.a._zw
                                      field_1126: number;
                                      // 858 obf: bootstrap.qn.a._dtu
                                      shape: number;
                                      // 858 obf: bootstrap.qn.a._dtv
                                      angle: number;
                                      // 858 obf: bootstrap.qn.a._fse
                                      field_1215: boolean;
                                      // 858 obf: bootstrap.qn.a._nno
                                      field_1275: boolean;
                                      // 858 obf: bootstrap.qn.a._fqw
                                      field_1220: boolean;
                                      // 858 obf: bootstrap.qn.a._dtt
                                      config: LocType | null;
                                      // 858 obf: bootstrap.qn.a._fqu
                                      field_1219: unknown;
                                  }[]
                                | null = this.field_1338[var23.squareIndex];
                            for (let var29 = 0; var29 < var28!.length; var29++) {
                                const var30: {
                                    // 858 obf: bootstrap.qn.a.level
                                    level: number;
                                    // 858 obf: bootstrap.qn.a.x
                                    x: number;
                                    // 858 obf: bootstrap.qn.a._bnu
                                    z: number;
                                    // 858 obf: bootstrap.qn.a._zw
                                    field_1126: number;
                                    // 858 obf: bootstrap.qn.a._dtu
                                    shape: number;
                                    // 858 obf: bootstrap.qn.a._dtv
                                    angle: number;
                                    // 858 obf: bootstrap.qn.a._fse
                                    field_1215: boolean;
                                    // 858 obf: bootstrap.qn.a._nno
                                    field_1275: boolean;
                                    // 858 obf: bootstrap.qn.a._fqw
                                    field_1220: boolean;
                                    // 858 obf: bootstrap.qn.a._dtt
                                    config: LocType | null;
                                    // 858 obf: bootstrap.qn.a._fqu
                                    field_1219: unknown;
                                } = var28![var29];
                                if (var30.level === var23.level && var30.x >= var24 && var30.x <= var25 && var30.z >= var26 && var30.z <= var27) {
                                    const var31 = var30.x % MapConstants.TILES_PER_ZONE;
                                    const var32 = var30.z % MapConstants.TILES_PER_ZONE;
                                    const var33 = RegionRotate.regionRotateLocationX(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.config!.getLocWidth(0),
                                        var30.config!.getLocLength(0),
                                        var30.angle
                                    );
                                    const var34 = RegionRotate.regionRotateLocationZ(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.config!.getLocWidth(0),
                                        var30.config!.getLocLength(0),
                                        var30.angle
                                    );
                                    const var35 = var21 * MapConstants.TILES_PER_ZONE + var33;
                                    const var36 = var22 * MapConstants.TILES_PER_ZONE + var34;
                                    let var37 = var20;
                                    if (arg2.isLinkBelow(this.squareX * MapConstants.TILES_PER_SQUARE + var35, this.squareZ * MapConstants.TILES_PER_SQUARE + var36)) {
                                        var37--;
                                    }
                                    (this.field_1260.push as ((arg0: unknown) => number) & typeof this.field_1260.push)({
                                        level: var37,
                                        x: var35,
                                        z: var36,
                                        field_1126: var30.field_1126,
                                        shape: var30.shape,
                                        angle: (var30.angle + var23.zoneAngle) & 3,
                                        field_1215: var30.field_1215,
                                        field_1275: var30.field_1275,
                                        field_1103: (var30 as typeof var30 & { field_1103: unknown }).field_1103,
                                        config: var30.config,
                                        field_1219: var30.field_1219,
                                        field_1220: var30.field_1220
                                    });
                                }
                            }
                        }
                    }
                }
            }
        }
        this.field_1338 = null;
        return true;
    }

    // 858 obf: bootstrap.qn._iv
    destroy(): void {
        this.field_1260 = null;
        this.field_1338 = null;
    }

    // 858 obf: bootstrap.qn._nnp
    method_1343(
        arg0: {
            // 858 obf: bootstrap._ubj
            fileReady: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 858 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: LinkMap,
        arg2: number,
        arg3: number
    ):
        | {
              // 858 obf: bootstrap.qn.a.level
              level: number;
              // 858 obf: bootstrap.qn.a.x
              x: number;
              // 858 obf: bootstrap.qn.a._bnu
              z: number;
              // 858 obf: bootstrap.qn.a._zw
              field_1126: number;
              // 858 obf: bootstrap.qn.a._dtu
              shape: number;
              // 858 obf: bootstrap.qn.a._dtv
              angle: number;
              // 858 obf: bootstrap.qn.a._fse
              field_1215: boolean;
              // 858 obf: bootstrap.qn.a._nno
              field_1275: boolean;
              // 858 obf: bootstrap.qn.a._fqw
              field_1220: boolean;
              // 858 obf: bootstrap.qn.a._dtt
              config: LocType | null;
              // 858 obf: bootstrap.qn.a._fqu
              field_1219: unknown;
          }[]
        | null {
        const var1 = arg2 | (arg3 << 7);
        let var2 = true;
        if (arg0.fileReady(Js5Archive.JS5_MAPS, var1, MapFileType.LOCATIONS) === false) {
            var2 = false;
        }
        if (arg0.fileReady(Js5Archive.JS5_MAPS, var1, MapFileType.LOCATIONS_UNDERWATER) === false) {
            var2 = false;
        }
        if (!var2) {
            return null;
        } else {
            const var3 = new Array<{
                // 858 obf: bootstrap.qn.a.level
                level: number;
                // 858 obf: bootstrap.qn.a.x
                x: number;
                // 858 obf: bootstrap.qn.a._bnu
                z: number;
                // 858 obf: bootstrap.qn.a._zw
                field_1126: number;
                // 858 obf: bootstrap.qn.a._dtu
                shape: number;
                // 858 obf: bootstrap.qn.a._dtv
                angle: number;
                // 858 obf: bootstrap.qn.a._fse
                field_1215: boolean;
                // 858 obf: bootstrap.qn.a._nno
                field_1275: boolean;
                // 858 obf: bootstrap.qn.a._fqw
                field_1220: boolean;
                // 858 obf: bootstrap.qn.a._dtt
                config: LocType | null;
                // 858 obf: bootstrap.qn.a._fqu
                field_1219: unknown;
            }>(0);
            this.method_1344(arg0, arg1, var1, MapFileType.LOCATIONS, var3, false);
            this.method_1344(arg0, arg1, var1, MapFileType.LOCATIONS_UNDERWATER, var3, true);
            return var3;
        }
    }

    // 858 obf: bootstrap.qn._nnr
    method_1344(
        arg0: {
            // 858 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: LinkMap,
        arg2: number,
        arg3: number,
        arg4: {
            // 858 obf: bootstrap.qn.a.level
            level: number;
            // 858 obf: bootstrap.qn.a.x
            x: number;
            // 858 obf: bootstrap.qn.a._bnu
            z: number;
            // 858 obf: bootstrap.qn.a._zw
            field_1126: number;
            // 858 obf: bootstrap.qn.a._dtu
            shape: number;
            // 858 obf: bootstrap.qn.a._dtv
            angle: number;
            // 858 obf: bootstrap.qn.a._fse
            field_1215: boolean;
            // 858 obf: bootstrap.qn.a._nno
            field_1275: boolean;
            // 858 obf: bootstrap.qn.a._fqw
            field_1220: boolean;
            // 858 obf: bootstrap.qn.a._dtt
            config: LocType | null;
            // 858 obf: bootstrap.qn.a._fqu
            field_1219: unknown;
        }[],
        arg5: boolean
    ): undefined {
        const var1 = arg0.getFile(Js5Archive.JS5_MAPS, arg2, arg3, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            return;
        }
        let var2 = -1;
        while (true) {
            let var3 = 0;
            let var4 = var1.gSmart1or2();
            while (var4 === 32767) {
                var3 += var4;
                var4 = var1.gSmart1or2();
            }
            var3 += var4;
            if (var3 === 0) {
                break;
            }
            var2 += var3;
            let var5 = 0;
            while (true) {
                const var6 = var1.gSmart1or2();
                if (var6 === 0) {
                    break;
                }
                var5 += var6 - 1;
                const var7 = var5 & 63;
                const var8 = (var5 >> 6) & 63;
                const var9 = var5 >> 12;
                const var10 = var1.g1();
                const var11 = var10 >> 2;
                const var12 = new method_3457(
                    var9,
                    var8,
                    var7,
                    var2,
                    var11,
                    var10 & 3,
                    var11 === LocShape.WALL_L,
                    !arg5,
                    var11 === LocShape.WALLDECOR_DIAGONAL_BOTH
                );
                arg4.push(var12);
                if (LocShape.isWall(var11)) {
                    this.field_1339![var8 * MapConstants.field_789 + var7] = var12;
                }
                if (LocShape.isWallDecorOffset(var11) || var12.field_1220) {
                    this.field_1340.push(var12);
                }
                if (var11 === LocShape.WALL_L) {
                    arg4.push(new method_3457(var9, var8, var7, var2, var11, (var10 + 1) & 3, false, !arg5, false));
                } else if (var11 === LocShape.WALLDECOR_DIAGONAL_BOTH) {
                    arg4.push(new method_3457(var9, var8, var7, var2, var11, (var10 + 2) & 3, false, !arg5, false));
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

// 858 obf: bootstrap.qn.a
method_3457 = function initializeLocationLoaderAInstance(
    this: {
        // 858 obf: bootstrap.qn.a.level
        level: number;
        // 858 obf: bootstrap.qn.a.x
        x: number;
        // 858 obf: bootstrap.qn.a._bnu
        z: number;
        // 858 obf: bootstrap.qn.a._zw
        field_1126: number;
        // 858 obf: bootstrap.qn.a._dtu
        shape: number;
        // 858 obf: bootstrap.qn.a._dtv
        angle: number;
        // 858 obf: bootstrap.qn.a._fse
        field_1215: boolean;
        // 858 obf: bootstrap.qn.a._nno
        field_1275: boolean;
        // 858 obf: bootstrap.qn.a._fqw
        field_1220: boolean;
        // 858 obf: bootstrap.qn.a._dtt
        config: LocType | null;
        // 858 obf: bootstrap.qn.a._fqu
        field_1219: unknown;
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
    this.z = arg2;
    this.field_1126 = arg3;
    this.shape = arg4;
    this.angle = arg5;
    this.field_1215 = arg6;
    this.field_1275 = arg7;
    this.field_1220 = arg8;
    this.config = null;
    this.field_1219 = undefined;
} as {
    // 858 obf: bootstrap.qn.a.<init>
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
        // 858 obf: bootstrap.qn.a.level
        level: number;
        // 858 obf: bootstrap.qn.a.x
        x: number;
        // 858 obf: bootstrap.qn.a._bnu
        z: number;
        // 858 obf: bootstrap.qn.a._zw
        field_1126: number;
        // 858 obf: bootstrap.qn.a._dtu
        shape: number;
        // 858 obf: bootstrap.qn.a._dtv
        angle: number;
        // 858 obf: bootstrap.qn.a._fse
        field_1215: boolean;
        // 858 obf: bootstrap.qn.a._nno
        field_1275: boolean;
        // 858 obf: bootstrap.qn.a._fqw
        field_1220: boolean;
        // 858 obf: bootstrap.qn.a._dtt
        config: LocType | null;
        // 858 obf: bootstrap.qn.a._fqu
        field_1219: unknown;
    };

    // 858 obf: bootstrap.qn.a.<init>
    (
        this: {
            // 858 obf: bootstrap.qn.a.level
            level: number;
            // 858 obf: bootstrap.qn.a.x
            x: number;
            // 858 obf: bootstrap.qn.a._bnu
            z: number;
            // 858 obf: bootstrap.qn.a._zw
            field_1126: number;
            // 858 obf: bootstrap.qn.a._dtu
            shape: number;
            // 858 obf: bootstrap.qn.a._dtv
            angle: number;
            // 858 obf: bootstrap.qn.a._fse
            field_1215: boolean;
            // 858 obf: bootstrap.qn.a._nno
            field_1275: boolean;
            // 858 obf: bootstrap.qn.a._fqw
            field_1220: boolean;
            // 858 obf: bootstrap.qn.a._dtt
            config: LocType | null;
            // 858 obf: bootstrap.qn.a._fqu
            field_1219: unknown;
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
    // 858 obf: bootstrap.qn.a.prototype
    prototype: object;
};
