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

// 789 obf: bootstrap.bsr.a

// 789 obf: bootstrap.bsr.a

// 789 obf: bootstrap.bsr.a
let method_4760: {
    // 789 obf: bootstrap.bsr.a.<init>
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
        // 789 obf: bootstrap.bsr.a.level
        level: number;
        // 789 obf: bootstrap.bsr.a.x
        x: number;
        // 789 obf: bootstrap.bsr.a._bmw
        field_118: number;
        // 789 obf: bootstrap.bsr.a._zg
        field_2516: number;
        // 789 obf: bootstrap.bsr.a._duk
        field_2011: number;
        // 789 obf: bootstrap.bsr.a._dum
        angle: number;
        // 789 obf: bootstrap.bsr.a._fqz
        field_3115: boolean;
        // 789 obf: bootstrap.bsr.a._nbo
        field_3561: boolean;
        // 789 obf: bootstrap.bsr.a._fpx
        field_3562: boolean;
        // 789 obf: bootstrap.bsr.a._dui
        field_2010: LocType | null;
        // 789 obf: bootstrap.bsr.a._fpv
        field_3563: unknown;
    };

    // 789 obf: bootstrap.bsr.a.<init>
    (
        this: {
            // 789 obf: bootstrap.bsr.a.level
            level: number;
            // 789 obf: bootstrap.bsr.a.x
            x: number;
            // 789 obf: bootstrap.bsr.a._bmw
            field_118: number;
            // 789 obf: bootstrap.bsr.a._zg
            field_2516: number;
            // 789 obf: bootstrap.bsr.a._duk
            field_2011: number;
            // 789 obf: bootstrap.bsr.a._dum
            angle: number;
            // 789 obf: bootstrap.bsr.a._fqz
            field_3115: boolean;
            // 789 obf: bootstrap.bsr.a._nbo
            field_3561: boolean;
            // 789 obf: bootstrap.bsr.a._fpx
            field_3562: boolean;
            // 789 obf: bootstrap.bsr.a._dui
            field_2010: LocType | null;
            // 789 obf: bootstrap.bsr.a._fpv
            field_3563: unknown;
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
    // 789 obf: bootstrap.bsr.a.prototype
    prototype: object;
};

// 789 obf: bootstrap.bsr
export class LocationLoader {
    // 789 obf: bootstrap.bsr._ctn
    squareX: number;
    // 789 obf: bootstrap.bsr._ctp
    squareZ: number;
    // 789 obf: bootstrap.bsr._fcg
    readonly compositeMap:
        | {
              squareList: { squareX: number; squareZ: number }[];
              clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
          }
        | undefined;
    // 789 obf: bootstrap.bsr._ikr
    field_3564:
        | {
              // 789 obf: bootstrap.bsr.a.level
              level: number;
              // 789 obf: bootstrap.bsr.a.x
              x: number;
              // 789 obf: bootstrap.bsr.a._bmw
              field_118: number;
              // 789 obf: bootstrap.bsr.a._zg
              field_2516: number;
              // 789 obf: bootstrap.bsr.a._duk
              field_2011: number;
              // 789 obf: bootstrap.bsr.a._dum
              angle: number;
              // 789 obf: bootstrap.bsr.a._fqz
              field_3115: boolean;
              // 789 obf: bootstrap.bsr.a._nbo
              field_3561: boolean;
              // 789 obf: bootstrap.bsr.a._fpx
              field_3562: boolean;
              // 789 obf: bootstrap.bsr.a._dui
              field_2010: LocType | null;
              // 789 obf: bootstrap.bsr.a._fpv
              field_3563: unknown;
          }[]
        | null;
    // 789 obf: bootstrap.bsr._nbi
    private field_3565:
        | (
              | {
                    // 789 obf: bootstrap.bsr.a.level
                    level: number;
                    // 789 obf: bootstrap.bsr.a.x
                    x: number;
                    // 789 obf: bootstrap.bsr.a._bmw
                    field_118: number;
                    // 789 obf: bootstrap.bsr.a._zg
                    field_2516: number;
                    // 789 obf: bootstrap.bsr.a._duk
                    field_2011: number;
                    // 789 obf: bootstrap.bsr.a._dum
                    angle: number;
                    // 789 obf: bootstrap.bsr.a._fqz
                    field_3115: boolean;
                    // 789 obf: bootstrap.bsr.a._nbo
                    field_3561: boolean;
                    // 789 obf: bootstrap.bsr.a._fpx
                    field_3562: boolean;
                    // 789 obf: bootstrap.bsr.a._dui
                    field_2010: LocType | null;
                    // 789 obf: bootstrap.bsr.a._fpv
                    field_3563: unknown;
                }[]
              | null
          )[]
        | null;
    // 789 obf: bootstrap.bsr._nbj
    private field_3566:
        | {
              // 789 obf: bootstrap.bsr.a.level
              level: number;
              // 789 obf: bootstrap.bsr.a.x
              x: number;
              // 789 obf: bootstrap.bsr.a._bmw
              field_118: number;
              // 789 obf: bootstrap.bsr.a._zg
              field_2516: number;
              // 789 obf: bootstrap.bsr.a._duk
              field_2011: number;
              // 789 obf: bootstrap.bsr.a._dum
              angle: number;
              // 789 obf: bootstrap.bsr.a._fqz
              field_3115: boolean;
              // 789 obf: bootstrap.bsr.a._nbo
              field_3561: boolean;
              // 789 obf: bootstrap.bsr.a._fpx
              field_3562: boolean;
              // 789 obf: bootstrap.bsr.a._dui
              field_2010: LocType | null;
              // 789 obf: bootstrap.bsr.a._fpv
              field_3563: unknown;
          }[]
        | null;
    // 789 obf: bootstrap.bsr._nbk
    private readonly field_3567: {
        // 789 obf: bootstrap.bsr.a.level
        level: number;
        // 789 obf: bootstrap.bsr.a.x
        x: number;
        // 789 obf: bootstrap.bsr.a._bmw
        field_118: number;
        // 789 obf: bootstrap.bsr.a._zg
        field_2516: number;
        // 789 obf: bootstrap.bsr.a._duk
        field_2011: number;
        // 789 obf: bootstrap.bsr.a._dum
        angle: number;
        // 789 obf: bootstrap.bsr.a._fqz
        field_3115: boolean;
        // 789 obf: bootstrap.bsr.a._nbo
        field_3561: boolean;
        // 789 obf: bootstrap.bsr.a._fpx
        field_3562: boolean;
        // 789 obf: bootstrap.bsr.a._dui
        field_2010: LocType | null;
        // 789 obf: bootstrap.bsr.a._fpv
        field_3563: unknown;
    }[];

    // 789 obf: bootstrap.bsr.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._ctn
        squareX: number | undefined;
        // 789 obf: bootstrap._ctp
        squareZ: number | undefined;
        // 789 obf: bootstrap._fcg
        compositeMap: {
            squareList: { squareX: number; squareZ: number }[];
            clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
        };
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('970 ');
        }

        this.field_3564 = null;
        this.field_3565 = null;
        this.field_3566 = null;
        this.field_3567 = [];
        this.squareX = arg0.squareX;
        this.squareZ = arg0.squareZ;
        this.compositeMap = arg0.compositeMap;
    }

    // 789 obf: bootstrap.bsr._nbm
    method_1935():
        | {
              // 789 obf: bootstrap.bsr.a.level
              level: number;
              // 789 obf: bootstrap.bsr.a.x
              x: number;
              // 789 obf: bootstrap.bsr.a._bmw
              field_118: number;
              // 789 obf: bootstrap.bsr.a._zg
              field_2516: number;
              // 789 obf: bootstrap.bsr.a._duk
              field_2011: number;
              // 789 obf: bootstrap.bsr.a._dum
              angle: number;
              // 789 obf: bootstrap.bsr.a._fqz
              field_3115: boolean;
              // 789 obf: bootstrap.bsr.a._nbo
              field_3561: boolean;
              // 789 obf: bootstrap.bsr.a._fpx
              field_3562: boolean;
              // 789 obf: bootstrap.bsr.a._dui
              field_2010: LocType | null;
              // 789 obf: bootstrap.bsr.a._fpv
              field_3563: unknown;
          }[]
        | null {
        return this.field_3564;
    }

    // 789 obf: bootstrap.bsr._fci
    method_2051(): boolean {
        return this.field_3564 !== null;
    }

    // 789 obf: bootstrap.bsr.load
    load(
        arg0: {
            // 789 obf: bootstrap._tck
            method_858: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: {
            // 789 obf: bootstrap._enp
            method_1493: (arg0: number, arg1: number) => LocType;
        },
        arg2: LinkMap
    ): boolean {
        let var1 = 1;
        if (this.compositeMap !== undefined) {
            var1 = this.compositeMap.squareList.length;
        }
        if (this.field_3565 === null) {
            this.field_3565 = new Array<
                | {
                      // 789 obf: bootstrap.bsr.a.level
                      level: number;
                      // 789 obf: bootstrap.bsr.a.x
                      x: number;
                      // 789 obf: bootstrap.bsr.a._bmw
                      field_118: number;
                      // 789 obf: bootstrap.bsr.a._zg
                      field_2516: number;
                      // 789 obf: bootstrap.bsr.a._duk
                      field_2011: number;
                      // 789 obf: bootstrap.bsr.a._dum
                      angle: number;
                      // 789 obf: bootstrap.bsr.a._fqz
                      field_3115: boolean;
                      // 789 obf: bootstrap.bsr.a._nbo
                      field_3561: boolean;
                      // 789 obf: bootstrap.bsr.a._fpx
                      field_3562: boolean;
                      // 789 obf: bootstrap.bsr.a._dui
                      field_2010: LocType | null;
                      // 789 obf: bootstrap.bsr.a._fpv
                      field_3563: unknown;
                  }[]
                | null
            >(var1);
        }
        if (this.field_3566 === null) {
            (this.field_3566 as
                | {
                      // 789 obf: bootstrap.bsr.a.level
                      level: number;
                      // 789 obf: bootstrap.bsr.a.x
                      x: number;
                      // 789 obf: bootstrap.bsr.a._bmw
                      field_118: number;
                      // 789 obf: bootstrap.bsr.a._zg
                      field_2516: number;
                      // 789 obf: bootstrap.bsr.a._duk
                      field_2011: number;
                      // 789 obf: bootstrap.bsr.a._dum
                      angle: number;
                      // 789 obf: bootstrap.bsr.a._fqz
                      field_3115: boolean;
                      // 789 obf: bootstrap.bsr.a._nbo
                      field_3561: boolean;
                      // 789 obf: bootstrap.bsr.a._fpx
                      field_3562: boolean;
                      // 789 obf: bootstrap.bsr.a._dui
                      field_2010: LocType | null;
                      // 789 obf: bootstrap.bsr.a._fpv
                      field_3563: unknown;
                  }[]
                | Record<
                      number,
                      {
                          // 789 obf: bootstrap.bsr.a.level
                          level: number;
                          // 789 obf: bootstrap.bsr.a.x
                          x: number;
                          // 789 obf: bootstrap.bsr.a._bmw
                          field_118: number;
                          // 789 obf: bootstrap.bsr.a._zg
                          field_2516: number;
                          // 789 obf: bootstrap.bsr.a._duk
                          field_2011: number;
                          // 789 obf: bootstrap.bsr.a._dum
                          angle: number;
                          // 789 obf: bootstrap.bsr.a._fqz
                          field_3115: boolean;
                          // 789 obf: bootstrap.bsr.a._nbo
                          field_3561: boolean;
                          // 789 obf: bootstrap.bsr.a._fpx
                          field_3562: boolean;
                          // 789 obf: bootstrap.bsr.a._dui
                          field_2010: LocType | null;
                          // 789 obf: bootstrap.bsr.a._fpv
                          field_3563: unknown;
                      }
                  >
                | null) = {};
        }
        let var2 = true;
        if (this.compositeMap === undefined) {
            this.field_3565[0] = this.method_3221(arg0, arg2, this.squareX, this.squareZ);
            if (this.field_3565[0] === null) {
                var2 = false;
            }
        } else {
            for (let var3 = 0; var3 < this.compositeMap.squareList.length; var3++) {
                if (this.field_3565[var3] !== null && this.field_3565[var3] !== undefined) {
                    continue;
                }
                this.field_3565[var3] = this.method_3221(
                    arg0,
                    arg2,
                    this.compositeMap.squareList[var3].squareX,
                    this.compositeMap.squareList[var3].squareZ
                );
                if (this.field_3565[var3] === null) {
                    var2 = false;
                }
            }
        }
        if (!var2) {
            return false;
        }
        let var4 = true;
        for (let var5 = 0; var5 < this.field_3565.length; var5++) {
            const var6:
                | {
                      // 789 obf: bootstrap.bsr.a.level
                      level: number;
                      // 789 obf: bootstrap.bsr.a.x
                      x: number;
                      // 789 obf: bootstrap.bsr.a._bmw
                      field_118: number;
                      // 789 obf: bootstrap.bsr.a._zg
                      field_2516: number;
                      // 789 obf: bootstrap.bsr.a._duk
                      field_2011: number;
                      // 789 obf: bootstrap.bsr.a._dum
                      angle: number;
                      // 789 obf: bootstrap.bsr.a._fqz
                      field_3115: boolean;
                      // 789 obf: bootstrap.bsr.a._nbo
                      field_3561: boolean;
                      // 789 obf: bootstrap.bsr.a._fpx
                      field_3562: boolean;
                      // 789 obf: bootstrap.bsr.a._dui
                      field_2010: LocType | null;
                      // 789 obf: bootstrap.bsr.a._fpv
                      field_3563: unknown;
                  }[]
                | null = this.field_3565[var5];
            for (let var7 = 0; var7 < var6!.length; var7++) {
                const var8: {
                    // 789 obf: bootstrap.bsr.a.level
                    level: number;
                    // 789 obf: bootstrap.bsr.a.x
                    x: number;
                    // 789 obf: bootstrap.bsr.a._bmw
                    field_118: number;
                    // 789 obf: bootstrap.bsr.a._zg
                    field_2516: number;
                    // 789 obf: bootstrap.bsr.a._duk
                    field_2011: number;
                    // 789 obf: bootstrap.bsr.a._dum
                    angle: number;
                    // 789 obf: bootstrap.bsr.a._fqz
                    field_3115: boolean;
                    // 789 obf: bootstrap.bsr.a._nbo
                    field_3561: boolean;
                    // 789 obf: bootstrap.bsr.a._fpx
                    field_3562: boolean;
                    // 789 obf: bootstrap.bsr.a._dui
                    field_2010: LocType | null;
                    // 789 obf: bootstrap.bsr.a._fpv
                    field_3563: unknown;
                } = var6![var7];
                if (var8.field_2010 === undefined || var8.field_2010 === null) {
                    var8.field_2010 = arg1.method_1493(Js5ConfigGroup_.field_485.field_480, var8.field_2516);
                    if (var8.field_2010 === undefined || var8.field_2010 === null) {
                        var4 = false;
                    }
                }
            }
        }
        if (!var4) {
            return false;
        }
        for (let var9 = 0; var9 < this.field_3567.length; var9++) {
            const var10 = this.field_3567[var9];
            const var11 = this.field_3566![var10.x * MapConstants.field_109 + var10.field_118];
            if (var11 === null || var11 === undefined) {
                continue;
            }
            var10.field_3563 = (var11.field_2010 as LocType).method_2709();
        }
        this.field_3566 = null;
        this.field_3567.length = 0;
        for (let var12 = 0; var12 < this.field_3565.length; var12++) {
            const var13:
                | {
                      // 789 obf: bootstrap.bsr.a.level
                      level: number;
                      // 789 obf: bootstrap.bsr.a.x
                      x: number;
                      // 789 obf: bootstrap.bsr.a._bmw
                      field_118: number;
                      // 789 obf: bootstrap.bsr.a._zg
                      field_2516: number;
                      // 789 obf: bootstrap.bsr.a._duk
                      field_2011: number;
                      // 789 obf: bootstrap.bsr.a._dum
                      angle: number;
                      // 789 obf: bootstrap.bsr.a._fqz
                      field_3115: boolean;
                      // 789 obf: bootstrap.bsr.a._nbo
                      field_3561: boolean;
                      // 789 obf: bootstrap.bsr.a._fpx
                      field_3562: boolean;
                      // 789 obf: bootstrap.bsr.a._dui
                      field_2010: LocType | null;
                      // 789 obf: bootstrap.bsr.a._fpv
                      field_3563: unknown;
                  }[]
                | null = this.field_3565[var12];
            for (let var14 = 0; var14 < var13!.length; var14++) {
                const var15: {
                    // 789 obf: bootstrap.bsr.a.level
                    level: number;
                    // 789 obf: bootstrap.bsr.a.x
                    x: number;
                    // 789 obf: bootstrap.bsr.a._bmw
                    field_118: number;
                    // 789 obf: bootstrap.bsr.a._zg
                    field_2516: number;
                    // 789 obf: bootstrap.bsr.a._duk
                    field_2011: number;
                    // 789 obf: bootstrap.bsr.a._dum
                    angle: number;
                    // 789 obf: bootstrap.bsr.a._fqz
                    field_3115: boolean;
                    // 789 obf: bootstrap.bsr.a._nbo
                    field_3561: boolean;
                    // 789 obf: bootstrap.bsr.a._fpx
                    field_3562: boolean;
                    // 789 obf: bootstrap.bsr.a._dui
                    field_2010: LocType | null;
                    // 789 obf: bootstrap.bsr.a._fpv
                    field_3563: unknown;
                } = var13![var14];
                const var16 = this.squareX * MapConstants.field_112 + var15.x;
                const var17 = this.squareZ * MapConstants.field_112 + var15.field_118;
                (var15 as typeof var15 & { field_1411: unknown }).field_1411 = var15.field_2010!.method_2737(
                    arg2,
                    var15.level,
                    var16,
                    var17,
                    var15.angle
                );
            }
        }
        if (this.compositeMap === undefined) {
            this.field_3564 = this.field_3565[0];
            for (let var18 = 0; var18 < this.field_3564!.length; var18++) {
                const var19: {
                    // 789 obf: bootstrap.bsr.a.level
                    level: number;
                    // 789 obf: bootstrap.bsr.a.x
                    x: number;
                    // 789 obf: bootstrap.bsr.a._bmw
                    field_118: number;
                    // 789 obf: bootstrap.bsr.a._zg
                    field_2516: number;
                    // 789 obf: bootstrap.bsr.a._duk
                    field_2011: number;
                    // 789 obf: bootstrap.bsr.a._dum
                    angle: number;
                    // 789 obf: bootstrap.bsr.a._fqz
                    field_3115: boolean;
                    // 789 obf: bootstrap.bsr.a._nbo
                    field_3561: boolean;
                    // 789 obf: bootstrap.bsr.a._fpx
                    field_3562: boolean;
                    // 789 obf: bootstrap.bsr.a._dui
                    field_2010: LocType | null;
                    // 789 obf: bootstrap.bsr.a._fpv
                    field_3563: unknown;
                } = this.field_3564![var18];
                if (arg2.method_1437(this.squareX * MapConstants.field_112 + var19.x, this.squareZ * MapConstants.field_112 + var19.field_118)) {
                    var19.level--;
                }
            }
        } else {
            this.field_3564 = new Array<{
                // 789 obf: bootstrap.bsr.a.level
                level: number;
                // 789 obf: bootstrap.bsr.a.x
                x: number;
                // 789 obf: bootstrap.bsr.a._bmw
                field_118: number;
                // 789 obf: bootstrap.bsr.a._zg
                field_2516: number;
                // 789 obf: bootstrap.bsr.a._duk
                field_2011: number;
                // 789 obf: bootstrap.bsr.a._dum
                angle: number;
                // 789 obf: bootstrap.bsr.a._fqz
                field_3115: boolean;
                // 789 obf: bootstrap.bsr.a._nbo
                field_3561: boolean;
                // 789 obf: bootstrap.bsr.a._fpx
                field_3562: boolean;
                // 789 obf: bootstrap.bsr.a._dui
                field_2010: LocType | null;
                // 789 obf: bootstrap.bsr.a._fpv
                field_3563: unknown;
            }>(0);
            for (let var20 = 0; var20 < MapConstants.field_98; var20++) {
                for (let var21 = 0; var21 < MapConstants.field_99; var21++) {
                    for (let var22 = 0; var22 < MapConstants.field_99; var22++) {
                        const var23 = this.compositeMap.clientCompositeZones[var20][var21][var22];
                        if (var23 !== undefined) {
                            const var24 = (var23.zoneX % MapConstants.field_99) * MapConstants.field_100;
                            const var25 = var24 + (MapConstants.field_100 - 1);
                            const var26 = (var23.zoneZ % MapConstants.field_99) * MapConstants.field_100;
                            const var27 = var26 + (MapConstants.field_100 - 1);
                            const var28:
                                | {
                                      // 789 obf: bootstrap.bsr.a.level
                                      level: number;
                                      // 789 obf: bootstrap.bsr.a.x
                                      x: number;
                                      // 789 obf: bootstrap.bsr.a._bmw
                                      field_118: number;
                                      // 789 obf: bootstrap.bsr.a._zg
                                      field_2516: number;
                                      // 789 obf: bootstrap.bsr.a._duk
                                      field_2011: number;
                                      // 789 obf: bootstrap.bsr.a._dum
                                      angle: number;
                                      // 789 obf: bootstrap.bsr.a._fqz
                                      field_3115: boolean;
                                      // 789 obf: bootstrap.bsr.a._nbo
                                      field_3561: boolean;
                                      // 789 obf: bootstrap.bsr.a._fpx
                                      field_3562: boolean;
                                      // 789 obf: bootstrap.bsr.a._dui
                                      field_2010: LocType | null;
                                      // 789 obf: bootstrap.bsr.a._fpv
                                      field_3563: unknown;
                                  }[]
                                | null = this.field_3565[var23.squareIndex];
                            for (let var29 = 0; var29 < var28!.length; var29++) {
                                const var30: {
                                    // 789 obf: bootstrap.bsr.a.level
                                    level: number;
                                    // 789 obf: bootstrap.bsr.a.x
                                    x: number;
                                    // 789 obf: bootstrap.bsr.a._bmw
                                    field_118: number;
                                    // 789 obf: bootstrap.bsr.a._zg
                                    field_2516: number;
                                    // 789 obf: bootstrap.bsr.a._duk
                                    field_2011: number;
                                    // 789 obf: bootstrap.bsr.a._dum
                                    angle: number;
                                    // 789 obf: bootstrap.bsr.a._fqz
                                    field_3115: boolean;
                                    // 789 obf: bootstrap.bsr.a._nbo
                                    field_3561: boolean;
                                    // 789 obf: bootstrap.bsr.a._fpx
                                    field_3562: boolean;
                                    // 789 obf: bootstrap.bsr.a._dui
                                    field_2010: LocType | null;
                                    // 789 obf: bootstrap.bsr.a._fpv
                                    field_3563: unknown;
                                } = var28![var29];
                                if (var30.level === var23.level && var30.x >= var24 && var30.x <= var25 && var30.field_118 >= var26 && var30.field_118 <= var27) {
                                    const var31 = var30.x % MapConstants.field_100;
                                    const var32 = var30.field_118 % MapConstants.field_100;
                                    const var33 = RegionRotate.method_3126(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.field_2010!.method_1940(0),
                                        var30.field_2010!.method_1941(0),
                                        var30.angle
                                    );
                                    const var34 = RegionRotate.method_3127(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.field_2010!.method_1940(0),
                                        var30.field_2010!.method_1941(0),
                                        var30.angle
                                    );
                                    const var35 = var21 * MapConstants.field_100 + var33;
                                    const var36 = var22 * MapConstants.field_100 + var34;
                                    let var37 = var20;
                                    if (arg2.method_1437(this.squareX * MapConstants.field_112 + var35, this.squareZ * MapConstants.field_112 + var36)) {
                                        var37--;
                                    }
                                    (this.field_3564.push as ((arg0: unknown) => number) & typeof this.field_3564.push)({
                                        level: var37,
                                        x: var35,
                                        field_118: var36,
                                        field_2516: var30.field_2516,
                                        field_2011: var30.field_2011,
                                        angle: (var30.angle + var23.zoneAngle) & 3,
                                        field_3115: var30.field_3115,
                                        field_3561: var30.field_3561,
                                        field_1411: (var30 as typeof var30 & { field_1411: unknown }).field_1411,
                                        field_2010: var30.field_2010,
                                        field_3563: var30.field_3563,
                                        field_3562: var30.field_3562
                                    });
                                }
                            }
                        }
                    }
                }
            }
        }
        this.field_3565 = null;
        return true;
    }

    // 789 obf: bootstrap.bsr._jc
    method_135(): void {
        this.field_3564 = null;
        this.field_3565 = null;
    }

    // 789 obf: bootstrap.bsr._nbq
    method_3221(
        arg0: {
            // 789 obf: bootstrap._tck
            method_858: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: LinkMap,
        arg2: number,
        arg3: number
    ):
        | {
              // 789 obf: bootstrap.bsr.a.level
              level: number;
              // 789 obf: bootstrap.bsr.a.x
              x: number;
              // 789 obf: bootstrap.bsr.a._bmw
              field_118: number;
              // 789 obf: bootstrap.bsr.a._zg
              field_2516: number;
              // 789 obf: bootstrap.bsr.a._duk
              field_2011: number;
              // 789 obf: bootstrap.bsr.a._dum
              angle: number;
              // 789 obf: bootstrap.bsr.a._fqz
              field_3115: boolean;
              // 789 obf: bootstrap.bsr.a._nbo
              field_3561: boolean;
              // 789 obf: bootstrap.bsr.a._fpx
              field_3562: boolean;
              // 789 obf: bootstrap.bsr.a._dui
              field_2010: LocType | null;
              // 789 obf: bootstrap.bsr.a._fpv
              field_3563: unknown;
          }[]
        | null {
        const var1 = arg2 | (arg3 << 7);
        let var2 = true;
        if (arg0.method_858(Js5Archive.field_276, var1, MapFileType.field_3271) === false) {
            var2 = false;
        }
        if (arg0.method_858(Js5Archive.field_276, var1, MapFileType.field_3272) === false) {
            var2 = false;
        }
        if (!var2) {
            return null;
        } else {
            const var3 = new Array<{
                // 789 obf: bootstrap.bsr.a.level
                level: number;
                // 789 obf: bootstrap.bsr.a.x
                x: number;
                // 789 obf: bootstrap.bsr.a._bmw
                field_118: number;
                // 789 obf: bootstrap.bsr.a._zg
                field_2516: number;
                // 789 obf: bootstrap.bsr.a._duk
                field_2011: number;
                // 789 obf: bootstrap.bsr.a._dum
                angle: number;
                // 789 obf: bootstrap.bsr.a._fqz
                field_3115: boolean;
                // 789 obf: bootstrap.bsr.a._nbo
                field_3561: boolean;
                // 789 obf: bootstrap.bsr.a._fpx
                field_3562: boolean;
                // 789 obf: bootstrap.bsr.a._dui
                field_2010: LocType | null;
                // 789 obf: bootstrap.bsr.a._fpv
                field_3563: unknown;
            }>(0);
            this.method_3222(arg0, arg1, var1, MapFileType.field_3271, var3, false);
            this.method_3222(arg0, arg1, var1, MapFileType.field_3272, var3, true);
            return var3;
        }
    }

    // 789 obf: bootstrap.bsr._nbs
    method_3222(
        arg0: {
            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: {
            // 789 obf: bootstrap.bsr.a.level
            level: number;
            // 789 obf: bootstrap.bsr.a.x
            x: number;
            // 789 obf: bootstrap.bsr.a._bmw
            field_118: number;
            // 789 obf: bootstrap.bsr.a._zg
            field_2516: number;
            // 789 obf: bootstrap.bsr.a._duk
            field_2011: number;
            // 789 obf: bootstrap.bsr.a._dum
            angle: number;
            // 789 obf: bootstrap.bsr.a._fqz
            field_3115: boolean;
            // 789 obf: bootstrap.bsr.a._nbo
            field_3561: boolean;
            // 789 obf: bootstrap.bsr.a._fpx
            field_3562: boolean;
            // 789 obf: bootstrap.bsr.a._dui
            field_2010: LocType | null;
            // 789 obf: bootstrap.bsr.a._fpv
            field_3563: unknown;
        }[],
        arg5: boolean
    ): undefined {
        const var1 = arg0.getFile(Js5Archive.field_276, arg2, arg3, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            return;
        }
        let var2 = -1;
        while (true) {
            let var3 = 0;
            let var4 = var1.method_296();
            while (var4 === 32767) {
                var3 += var4;
                var4 = var1.method_296();
            }
            var3 += var4;
            if (var3 === 0) {
                break;
            }
            var2 += var3;
            let var5 = 0;
            while (true) {
                const var6 = var1.method_296();
                if (var6 === 0) {
                    break;
                }
                var5 += var6 - 1;
                const var7 = var5 & 63;
                const var8 = (var5 >> 6) & 63;
                const var9 = var5 >> 12;
                const var10 = var1.g1();
                const var11 = var10 >> 2;
                const var12 = new method_4760(
                    var9,
                    var8,
                    var7,
                    var2,
                    var11,
                    var10 & 3,
                    var11 === LocShape.field_1943,
                    !arg5,
                    var11 === LocShape.field_1950
                );
                arg4.push(var12);
                if (LocShape.isWall(var11)) {
                    this.field_3566![var8 * MapConstants.field_109 + var7] = var12;
                }
                if (LocShape.isWallDecorOffset(var11) || var12.field_3562) {
                    this.field_3567.push(var12);
                }
                if (var11 === LocShape.field_1943) {
                    arg4.push(new method_4760(var9, var8, var7, var2, var11, (var10 + 1) & 3, false, !arg5, false));
                } else if (var11 === LocShape.field_1950) {
                    arg4.push(new method_4760(var9, var8, var7, var2, var11, (var10 + 2) & 3, false, !arg5, false));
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

// 789 obf: bootstrap.bsr.a
method_4760 = function initializeLocationLoaderAInstance(
    this: {
        // 789 obf: bootstrap.bsr.a.level
        level: number;
        // 789 obf: bootstrap.bsr.a.x
        x: number;
        // 789 obf: bootstrap.bsr.a._bmw
        field_118: number;
        // 789 obf: bootstrap.bsr.a._zg
        field_2516: number;
        // 789 obf: bootstrap.bsr.a._duk
        field_2011: number;
        // 789 obf: bootstrap.bsr.a._dum
        angle: number;
        // 789 obf: bootstrap.bsr.a._fqz
        field_3115: boolean;
        // 789 obf: bootstrap.bsr.a._nbo
        field_3561: boolean;
        // 789 obf: bootstrap.bsr.a._fpx
        field_3562: boolean;
        // 789 obf: bootstrap.bsr.a._dui
        field_2010: LocType | null;
        // 789 obf: bootstrap.bsr.a._fpv
        field_3563: unknown;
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
    this.field_118 = arg2;
    this.field_2516 = arg3;
    this.field_2011 = arg4;
    this.angle = arg5;
    this.field_3115 = arg6;
    this.field_3561 = arg7;
    this.field_3562 = arg8;
    this.field_2010 = null;
    this.field_3563 = undefined;
} as {
    // 789 obf: bootstrap.bsr.a.<init>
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
        // 789 obf: bootstrap.bsr.a.level
        level: number;
        // 789 obf: bootstrap.bsr.a.x
        x: number;
        // 789 obf: bootstrap.bsr.a._bmw
        field_118: number;
        // 789 obf: bootstrap.bsr.a._zg
        field_2516: number;
        // 789 obf: bootstrap.bsr.a._duk
        field_2011: number;
        // 789 obf: bootstrap.bsr.a._dum
        angle: number;
        // 789 obf: bootstrap.bsr.a._fqz
        field_3115: boolean;
        // 789 obf: bootstrap.bsr.a._nbo
        field_3561: boolean;
        // 789 obf: bootstrap.bsr.a._fpx
        field_3562: boolean;
        // 789 obf: bootstrap.bsr.a._dui
        field_2010: LocType | null;
        // 789 obf: bootstrap.bsr.a._fpv
        field_3563: unknown;
    };

    // 789 obf: bootstrap.bsr.a.<init>
    (
        this: {
            // 789 obf: bootstrap.bsr.a.level
            level: number;
            // 789 obf: bootstrap.bsr.a.x
            x: number;
            // 789 obf: bootstrap.bsr.a._bmw
            field_118: number;
            // 789 obf: bootstrap.bsr.a._zg
            field_2516: number;
            // 789 obf: bootstrap.bsr.a._duk
            field_2011: number;
            // 789 obf: bootstrap.bsr.a._dum
            angle: number;
            // 789 obf: bootstrap.bsr.a._fqz
            field_3115: boolean;
            // 789 obf: bootstrap.bsr.a._nbo
            field_3561: boolean;
            // 789 obf: bootstrap.bsr.a._fpx
            field_3562: boolean;
            // 789 obf: bootstrap.bsr.a._dui
            field_2010: LocType | null;
            // 789 obf: bootstrap.bsr.a._fpv
            field_3563: unknown;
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
    // 789 obf: bootstrap.bsr.a.prototype
    prototype: object;
};
