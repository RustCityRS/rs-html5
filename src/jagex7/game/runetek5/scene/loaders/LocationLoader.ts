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

// 783 obf: bootstrap.pn.a

// 783 obf: bootstrap.pn.a

// 783 obf: bootstrap.pn.a
let method_4683: {
    // 783 obf: bootstrap.pn.a.<init>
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
        // 783 obf: bootstrap.pn.a.level
        level: number;
        // 783 obf: bootstrap.pn.a.x
        x: number;
        // 783 obf: bootstrap.pn.a._bmu
        field_1784: number;
        // 783 obf: bootstrap.pn.a._zk
        field_2349: number;
        // 783 obf: bootstrap.pn.a._dtb
        field_2308: number;
        // 783 obf: bootstrap.pn.a._dtc
        angle: number;
        // 783 obf: bootstrap.pn.a._fon
        field_2564: boolean;
        // 783 obf: bootstrap.pn.a._mto
        field_2625: boolean;
        // 783 obf: bootstrap.pn.a._fnd
        field_2570: boolean;
        // 783 obf: bootstrap.pn.a._dta
        field_2307: LocType | null;
        // 783 obf: bootstrap.pn.a._fnc
        field_2569: unknown;
    };

    // 783 obf: bootstrap.pn.a.<init>
    (
        this: {
            // 783 obf: bootstrap.pn.a.level
            level: number;
            // 783 obf: bootstrap.pn.a.x
            x: number;
            // 783 obf: bootstrap.pn.a._bmu
            field_1784: number;
            // 783 obf: bootstrap.pn.a._zk
            field_2349: number;
            // 783 obf: bootstrap.pn.a._dtb
            field_2308: number;
            // 783 obf: bootstrap.pn.a._dtc
            angle: number;
            // 783 obf: bootstrap.pn.a._fon
            field_2564: boolean;
            // 783 obf: bootstrap.pn.a._mto
            field_2625: boolean;
            // 783 obf: bootstrap.pn.a._fnd
            field_2570: boolean;
            // 783 obf: bootstrap.pn.a._dta
            field_2307: LocType | null;
            // 783 obf: bootstrap.pn.a._fnc
            field_2569: unknown;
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
    // 783 obf: bootstrap.pn.a.prototype
    prototype: object;
};

// 783 obf: bootstrap.pn
export class LocationLoader {
    // 783 obf: bootstrap.pn._cst
    squareX: number;
    // 783 obf: bootstrap.pn._csu
    squareZ: number;
    // 783 obf: bootstrap.pn._fad
    readonly compositeMap:
        | {
              squareList: { squareX: number; squareZ: number }[];
              clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
          }
        | undefined;
    // 783 obf: bootstrap.pn._iiu
    field_2612:
        | {
              // 783 obf: bootstrap.pn.a.level
              level: number;
              // 783 obf: bootstrap.pn.a.x
              x: number;
              // 783 obf: bootstrap.pn.a._bmu
              field_1784: number;
              // 783 obf: bootstrap.pn.a._zk
              field_2349: number;
              // 783 obf: bootstrap.pn.a._dtb
              field_2308: number;
              // 783 obf: bootstrap.pn.a._dtc
              angle: number;
              // 783 obf: bootstrap.pn.a._fon
              field_2564: boolean;
              // 783 obf: bootstrap.pn.a._mto
              field_2625: boolean;
              // 783 obf: bootstrap.pn.a._fnd
              field_2570: boolean;
              // 783 obf: bootstrap.pn.a._dta
              field_2307: LocType | null;
              // 783 obf: bootstrap.pn.a._fnc
              field_2569: unknown;
          }[]
        | null;
    // 783 obf: bootstrap.pn._mti
    private field_3455:
        | (
              | {
                    // 783 obf: bootstrap.pn.a.level
                    level: number;
                    // 783 obf: bootstrap.pn.a.x
                    x: number;
                    // 783 obf: bootstrap.pn.a._bmu
                    field_1784: number;
                    // 783 obf: bootstrap.pn.a._zk
                    field_2349: number;
                    // 783 obf: bootstrap.pn.a._dtb
                    field_2308: number;
                    // 783 obf: bootstrap.pn.a._dtc
                    angle: number;
                    // 783 obf: bootstrap.pn.a._fon
                    field_2564: boolean;
                    // 783 obf: bootstrap.pn.a._mto
                    field_2625: boolean;
                    // 783 obf: bootstrap.pn.a._fnd
                    field_2570: boolean;
                    // 783 obf: bootstrap.pn.a._dta
                    field_2307: LocType | null;
                    // 783 obf: bootstrap.pn.a._fnc
                    field_2569: unknown;
                }[]
              | null
          )[]
        | null;
    // 783 obf: bootstrap.pn._mtk
    private field_3456:
        | {
              // 783 obf: bootstrap.pn.a.level
              level: number;
              // 783 obf: bootstrap.pn.a.x
              x: number;
              // 783 obf: bootstrap.pn.a._bmu
              field_1784: number;
              // 783 obf: bootstrap.pn.a._zk
              field_2349: number;
              // 783 obf: bootstrap.pn.a._dtb
              field_2308: number;
              // 783 obf: bootstrap.pn.a._dtc
              angle: number;
              // 783 obf: bootstrap.pn.a._fon
              field_2564: boolean;
              // 783 obf: bootstrap.pn.a._mto
              field_2625: boolean;
              // 783 obf: bootstrap.pn.a._fnd
              field_2570: boolean;
              // 783 obf: bootstrap.pn.a._dta
              field_2307: LocType | null;
              // 783 obf: bootstrap.pn.a._fnc
              field_2569: unknown;
          }[]
        | null;
    // 783 obf: bootstrap.pn._mtm
    private readonly field_3457: {
        // 783 obf: bootstrap.pn.a.level
        level: number;
        // 783 obf: bootstrap.pn.a.x
        x: number;
        // 783 obf: bootstrap.pn.a._bmu
        field_1784: number;
        // 783 obf: bootstrap.pn.a._zk
        field_2349: number;
        // 783 obf: bootstrap.pn.a._dtb
        field_2308: number;
        // 783 obf: bootstrap.pn.a._dtc
        angle: number;
        // 783 obf: bootstrap.pn.a._fon
        field_2564: boolean;
        // 783 obf: bootstrap.pn.a._mto
        field_2625: boolean;
        // 783 obf: bootstrap.pn.a._fnd
        field_2570: boolean;
        // 783 obf: bootstrap.pn.a._dta
        field_2307: LocType | null;
        // 783 obf: bootstrap.pn.a._fnc
        field_2569: unknown;
    }[];

    // 783 obf: bootstrap.pn.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._cst
        squareX: number | undefined;
        // 783 obf: bootstrap._csu
        squareZ: number | undefined;
        // 783 obf: bootstrap._fad
        compositeMap: {
            squareList: { squareX: number; squareZ: number }[];
            clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
        };
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1432 ');
        }

        this.field_2612 = null;
        this.field_3455 = null;
        this.field_3456 = null;
        this.field_3457 = [];
        this.squareX = arg0.squareX;
        this.squareZ = arg0.squareZ;
        this.compositeMap = arg0.compositeMap;
    }

    // 783 obf: bootstrap.pn._mtn
    method_3135():
        | {
              // 783 obf: bootstrap.pn.a.level
              level: number;
              // 783 obf: bootstrap.pn.a.x
              x: number;
              // 783 obf: bootstrap.pn.a._bmu
              field_1784: number;
              // 783 obf: bootstrap.pn.a._zk
              field_2349: number;
              // 783 obf: bootstrap.pn.a._dtb
              field_2308: number;
              // 783 obf: bootstrap.pn.a._dtc
              angle: number;
              // 783 obf: bootstrap.pn.a._fon
              field_2564: boolean;
              // 783 obf: bootstrap.pn.a._mto
              field_2625: boolean;
              // 783 obf: bootstrap.pn.a._fnd
              field_2570: boolean;
              // 783 obf: bootstrap.pn.a._dta
              field_2307: LocType | null;
              // 783 obf: bootstrap.pn.a._fnc
              field_2569: unknown;
          }[]
        | null {
        return this.field_2612;
    }

    // 783 obf: bootstrap.pn._faf
    method_3065(): boolean {
        return this.field_2612 !== null;
    }

    // 783 obf: bootstrap.pn.load
    load(
        arg0: {
            // 783 obf: bootstrap._ssf
            method_582: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: {
            // 783 obf: bootstrap._elb
            method_2019: (arg0: number, arg1: number) => LocType;
        },
        arg2: LinkMap
    ): boolean {
        let var1 = 1;
        if (this.compositeMap !== undefined) {
            var1 = this.compositeMap.squareList.length;
        }
        if (this.field_3455 === null) {
            this.field_3455 = new Array<
                | {
                      // 783 obf: bootstrap.pn.a.level
                      level: number;
                      // 783 obf: bootstrap.pn.a.x
                      x: number;
                      // 783 obf: bootstrap.pn.a._bmu
                      field_1784: number;
                      // 783 obf: bootstrap.pn.a._zk
                      field_2349: number;
                      // 783 obf: bootstrap.pn.a._dtb
                      field_2308: number;
                      // 783 obf: bootstrap.pn.a._dtc
                      angle: number;
                      // 783 obf: bootstrap.pn.a._fon
                      field_2564: boolean;
                      // 783 obf: bootstrap.pn.a._mto
                      field_2625: boolean;
                      // 783 obf: bootstrap.pn.a._fnd
                      field_2570: boolean;
                      // 783 obf: bootstrap.pn.a._dta
                      field_2307: LocType | null;
                      // 783 obf: bootstrap.pn.a._fnc
                      field_2569: unknown;
                  }[]
                | null
            >(var1);
        }
        if (this.field_3456 === null) {
            (this.field_3456 as
                | {
                      // 783 obf: bootstrap.pn.a.level
                      level: number;
                      // 783 obf: bootstrap.pn.a.x
                      x: number;
                      // 783 obf: bootstrap.pn.a._bmu
                      field_1784: number;
                      // 783 obf: bootstrap.pn.a._zk
                      field_2349: number;
                      // 783 obf: bootstrap.pn.a._dtb
                      field_2308: number;
                      // 783 obf: bootstrap.pn.a._dtc
                      angle: number;
                      // 783 obf: bootstrap.pn.a._fon
                      field_2564: boolean;
                      // 783 obf: bootstrap.pn.a._mto
                      field_2625: boolean;
                      // 783 obf: bootstrap.pn.a._fnd
                      field_2570: boolean;
                      // 783 obf: bootstrap.pn.a._dta
                      field_2307: LocType | null;
                      // 783 obf: bootstrap.pn.a._fnc
                      field_2569: unknown;
                  }[]
                | Record<
                      number,
                      {
                          // 783 obf: bootstrap.pn.a.level
                          level: number;
                          // 783 obf: bootstrap.pn.a.x
                          x: number;
                          // 783 obf: bootstrap.pn.a._bmu
                          field_1784: number;
                          // 783 obf: bootstrap.pn.a._zk
                          field_2349: number;
                          // 783 obf: bootstrap.pn.a._dtb
                          field_2308: number;
                          // 783 obf: bootstrap.pn.a._dtc
                          angle: number;
                          // 783 obf: bootstrap.pn.a._fon
                          field_2564: boolean;
                          // 783 obf: bootstrap.pn.a._mto
                          field_2625: boolean;
                          // 783 obf: bootstrap.pn.a._fnd
                          field_2570: boolean;
                          // 783 obf: bootstrap.pn.a._dta
                          field_2307: LocType | null;
                          // 783 obf: bootstrap.pn.a._fnc
                          field_2569: unknown;
                      }
                  >
                | null) = {};
        }
        let var2 = true;
        if (this.compositeMap === undefined) {
            this.field_3455[0] = this.method_3136(arg0, arg2, this.squareX, this.squareZ);
            if (this.field_3455[0] === null) {
                var2 = false;
            }
        } else {
            for (let var3 = 0; var3 < this.compositeMap.squareList.length; var3++) {
                if (this.field_3455[var3] !== null && this.field_3455[var3] !== undefined) {
                    continue;
                }
                this.field_3455[var3] = this.method_3136(
                    arg0,
                    arg2,
                    this.compositeMap.squareList[var3].squareX,
                    this.compositeMap.squareList[var3].squareZ
                );
                if (this.field_3455[var3] === null) {
                    var2 = false;
                }
            }
        }
        if (!var2) {
            return false;
        }
        let var4 = true;
        for (let var5 = 0; var5 < this.field_3455.length; var5++) {
            const var6:
                | {
                      // 783 obf: bootstrap.pn.a.level
                      level: number;
                      // 783 obf: bootstrap.pn.a.x
                      x: number;
                      // 783 obf: bootstrap.pn.a._bmu
                      field_1784: number;
                      // 783 obf: bootstrap.pn.a._zk
                      field_2349: number;
                      // 783 obf: bootstrap.pn.a._dtb
                      field_2308: number;
                      // 783 obf: bootstrap.pn.a._dtc
                      angle: number;
                      // 783 obf: bootstrap.pn.a._fon
                      field_2564: boolean;
                      // 783 obf: bootstrap.pn.a._mto
                      field_2625: boolean;
                      // 783 obf: bootstrap.pn.a._fnd
                      field_2570: boolean;
                      // 783 obf: bootstrap.pn.a._dta
                      field_2307: LocType | null;
                      // 783 obf: bootstrap.pn.a._fnc
                      field_2569: unknown;
                  }[]
                | null = this.field_3455[var5];
            for (let var7 = 0; var7 < var6!.length; var7++) {
                const var8: {
                    // 783 obf: bootstrap.pn.a.level
                    level: number;
                    // 783 obf: bootstrap.pn.a.x
                    x: number;
                    // 783 obf: bootstrap.pn.a._bmu
                    field_1784: number;
                    // 783 obf: bootstrap.pn.a._zk
                    field_2349: number;
                    // 783 obf: bootstrap.pn.a._dtb
                    field_2308: number;
                    // 783 obf: bootstrap.pn.a._dtc
                    angle: number;
                    // 783 obf: bootstrap.pn.a._fon
                    field_2564: boolean;
                    // 783 obf: bootstrap.pn.a._mto
                    field_2625: boolean;
                    // 783 obf: bootstrap.pn.a._fnd
                    field_2570: boolean;
                    // 783 obf: bootstrap.pn.a._dta
                    field_2307: LocType | null;
                    // 783 obf: bootstrap.pn.a._fnc
                    field_2569: unknown;
                } = var6![var7];
                if (var8.field_2307 === undefined || var8.field_2307 === null) {
                    var8.field_2307 = arg1.method_2019(Js5ConfigGroup_.field_1121.field_634, var8.field_2349);
                    if (var8.field_2307 === undefined || var8.field_2307 === null) {
                        var4 = false;
                    }
                }
            }
        }
        if (!var4) {
            return false;
        }
        for (let var9 = 0; var9 < this.field_3457.length; var9++) {
            const var10 = this.field_3457[var9];
            const var11 = this.field_3456![var10.x * MapConstants.field_1594 + var10.field_1784];
            if (var11 === null || var11 === undefined) {
                continue;
            }
            var10.field_2569 = (var11.field_2307 as LocType).method_3138();
        }
        this.field_3456 = null;
        this.field_3457.length = 0;
        for (let var12 = 0; var12 < this.field_3455.length; var12++) {
            const var13:
                | {
                      // 783 obf: bootstrap.pn.a.level
                      level: number;
                      // 783 obf: bootstrap.pn.a.x
                      x: number;
                      // 783 obf: bootstrap.pn.a._bmu
                      field_1784: number;
                      // 783 obf: bootstrap.pn.a._zk
                      field_2349: number;
                      // 783 obf: bootstrap.pn.a._dtb
                      field_2308: number;
                      // 783 obf: bootstrap.pn.a._dtc
                      angle: number;
                      // 783 obf: bootstrap.pn.a._fon
                      field_2564: boolean;
                      // 783 obf: bootstrap.pn.a._mto
                      field_2625: boolean;
                      // 783 obf: bootstrap.pn.a._fnd
                      field_2570: boolean;
                      // 783 obf: bootstrap.pn.a._dta
                      field_2307: LocType | null;
                      // 783 obf: bootstrap.pn.a._fnc
                      field_2569: unknown;
                  }[]
                | null = this.field_3455[var12];
            for (let var14 = 0; var14 < var13!.length; var14++) {
                const var15: {
                    // 783 obf: bootstrap.pn.a.level
                    level: number;
                    // 783 obf: bootstrap.pn.a.x
                    x: number;
                    // 783 obf: bootstrap.pn.a._bmu
                    field_1784: number;
                    // 783 obf: bootstrap.pn.a._zk
                    field_2349: number;
                    // 783 obf: bootstrap.pn.a._dtb
                    field_2308: number;
                    // 783 obf: bootstrap.pn.a._dtc
                    angle: number;
                    // 783 obf: bootstrap.pn.a._fon
                    field_2564: boolean;
                    // 783 obf: bootstrap.pn.a._mto
                    field_2625: boolean;
                    // 783 obf: bootstrap.pn.a._fnd
                    field_2570: boolean;
                    // 783 obf: bootstrap.pn.a._dta
                    field_2307: LocType | null;
                    // 783 obf: bootstrap.pn.a._fnc
                    field_2569: unknown;
                } = var13![var14];
                const var16 = this.squareX * MapConstants.field_1597 + var15.x;
                const var17 = this.squareZ * MapConstants.field_1597 + var15.field_1784;
                (var15 as typeof var15 & { field_1663: unknown }).field_1663 = var15.field_2307!.method_2096(
                    arg2,
                    var15.level,
                    var16,
                    var17,
                    var15.angle
                );
            }
        }
        if (this.compositeMap === undefined) {
            this.field_2612 = this.field_3455[0];
            for (let var18 = 0; var18 < this.field_2612!.length; var18++) {
                const var19: {
                    // 783 obf: bootstrap.pn.a.level
                    level: number;
                    // 783 obf: bootstrap.pn.a.x
                    x: number;
                    // 783 obf: bootstrap.pn.a._bmu
                    field_1784: number;
                    // 783 obf: bootstrap.pn.a._zk
                    field_2349: number;
                    // 783 obf: bootstrap.pn.a._dtb
                    field_2308: number;
                    // 783 obf: bootstrap.pn.a._dtc
                    angle: number;
                    // 783 obf: bootstrap.pn.a._fon
                    field_2564: boolean;
                    // 783 obf: bootstrap.pn.a._mto
                    field_2625: boolean;
                    // 783 obf: bootstrap.pn.a._fnd
                    field_2570: boolean;
                    // 783 obf: bootstrap.pn.a._dta
                    field_2307: LocType | null;
                    // 783 obf: bootstrap.pn.a._fnc
                    field_2569: unknown;
                } = this.field_2612![var18];
                if (arg2.method_1670(this.squareX * MapConstants.field_1597 + var19.x, this.squareZ * MapConstants.field_1597 + var19.field_1784)) {
                    var19.level--;
                }
            }
        } else {
            this.field_2612 = new Array<{
                // 783 obf: bootstrap.pn.a.level
                level: number;
                // 783 obf: bootstrap.pn.a.x
                x: number;
                // 783 obf: bootstrap.pn.a._bmu
                field_1784: number;
                // 783 obf: bootstrap.pn.a._zk
                field_2349: number;
                // 783 obf: bootstrap.pn.a._dtb
                field_2308: number;
                // 783 obf: bootstrap.pn.a._dtc
                angle: number;
                // 783 obf: bootstrap.pn.a._fon
                field_2564: boolean;
                // 783 obf: bootstrap.pn.a._mto
                field_2625: boolean;
                // 783 obf: bootstrap.pn.a._fnd
                field_2570: boolean;
                // 783 obf: bootstrap.pn.a._dta
                field_2307: LocType | null;
                // 783 obf: bootstrap.pn.a._fnc
                field_2569: unknown;
            }>(0);
            for (let var20 = 0; var20 < MapConstants.field_373; var20++) {
                for (let var21 = 0; var21 < MapConstants.field_1584; var21++) {
                    for (let var22 = 0; var22 < MapConstants.field_1584; var22++) {
                        const var23 = this.compositeMap.clientCompositeZones[var20][var21][var22];
                        if (var23 !== undefined) {
                            const var24 = (var23.zoneX % MapConstants.field_1584) * MapConstants.field_1585;
                            const var25 = var24 + (MapConstants.field_1585 - 1);
                            const var26 = (var23.zoneZ % MapConstants.field_1584) * MapConstants.field_1585;
                            const var27 = var26 + (MapConstants.field_1585 - 1);
                            const var28:
                                | {
                                      // 783 obf: bootstrap.pn.a.level
                                      level: number;
                                      // 783 obf: bootstrap.pn.a.x
                                      x: number;
                                      // 783 obf: bootstrap.pn.a._bmu
                                      field_1784: number;
                                      // 783 obf: bootstrap.pn.a._zk
                                      field_2349: number;
                                      // 783 obf: bootstrap.pn.a._dtb
                                      field_2308: number;
                                      // 783 obf: bootstrap.pn.a._dtc
                                      angle: number;
                                      // 783 obf: bootstrap.pn.a._fon
                                      field_2564: boolean;
                                      // 783 obf: bootstrap.pn.a._mto
                                      field_2625: boolean;
                                      // 783 obf: bootstrap.pn.a._fnd
                                      field_2570: boolean;
                                      // 783 obf: bootstrap.pn.a._dta
                                      field_2307: LocType | null;
                                      // 783 obf: bootstrap.pn.a._fnc
                                      field_2569: unknown;
                                  }[]
                                | null = this.field_3455[var23.squareIndex];
                            for (let var29 = 0; var29 < var28!.length; var29++) {
                                const var30: {
                                    // 783 obf: bootstrap.pn.a.level
                                    level: number;
                                    // 783 obf: bootstrap.pn.a.x
                                    x: number;
                                    // 783 obf: bootstrap.pn.a._bmu
                                    field_1784: number;
                                    // 783 obf: bootstrap.pn.a._zk
                                    field_2349: number;
                                    // 783 obf: bootstrap.pn.a._dtb
                                    field_2308: number;
                                    // 783 obf: bootstrap.pn.a._dtc
                                    angle: number;
                                    // 783 obf: bootstrap.pn.a._fon
                                    field_2564: boolean;
                                    // 783 obf: bootstrap.pn.a._mto
                                    field_2625: boolean;
                                    // 783 obf: bootstrap.pn.a._fnd
                                    field_2570: boolean;
                                    // 783 obf: bootstrap.pn.a._dta
                                    field_2307: LocType | null;
                                    // 783 obf: bootstrap.pn.a._fnc
                                    field_2569: unknown;
                                } = var28![var29];
                                if (var30.level === var23.level && var30.x >= var24 && var30.x <= var25 && var30.field_1784 >= var26 && var30.field_1784 <= var27) {
                                    const var31 = var30.x % MapConstants.field_1585;
                                    const var32 = var30.field_1784 % MapConstants.field_1585;
                                    const var33 = RegionRotate.method_3133(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.field_2307!.method_1965(0),
                                        var30.field_2307!.method_1966(0),
                                        var30.angle
                                    );
                                    const var34 = RegionRotate.method_3134(
                                        var31,
                                        var32,
                                        var23.zoneAngle,
                                        var30.field_2307!.method_1965(0),
                                        var30.field_2307!.method_1966(0),
                                        var30.angle
                                    );
                                    const var35 = var21 * MapConstants.field_1585 + var33;
                                    const var36 = var22 * MapConstants.field_1585 + var34;
                                    let var37 = var20;
                                    if (arg2.method_1670(this.squareX * MapConstants.field_1597 + var35, this.squareZ * MapConstants.field_1597 + var36)) {
                                        var37--;
                                    }
                                    (this.field_2612.push as ((arg0: unknown) => number) & typeof this.field_2612.push)({
                                        level: var37,
                                        x: var35,
                                        field_1784: var36,
                                        field_2349: var30.field_2349,
                                        field_2308: var30.field_2308,
                                        angle: (var30.angle + var23.zoneAngle) & 3,
                                        field_2564: var30.field_2564,
                                        field_2625: var30.field_2625,
                                        field_1663: (var30 as typeof var30 & { field_1663: unknown }).field_1663,
                                        field_2307: var30.field_2307,
                                        field_2569: var30.field_2569,
                                        field_2570: var30.field_2570
                                    });
                                }
                            }
                        }
                    }
                }
            }
        }
        this.field_3455 = null;
        return true;
    }

    // 783 obf: bootstrap.pn._it
    method_68(): void {
        this.field_2612 = null;
        this.field_3455 = null;
    }

    // 783 obf: bootstrap.pn._mtq
    method_3136(
        arg0: {
            // 783 obf: bootstrap._ssf
            method_582: (arg0: unknown, arg1: number, arg2: number) => boolean;

            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: LinkMap,
        arg2: number,
        arg3: number
    ):
        | {
              // 783 obf: bootstrap.pn.a.level
              level: number;
              // 783 obf: bootstrap.pn.a.x
              x: number;
              // 783 obf: bootstrap.pn.a._bmu
              field_1784: number;
              // 783 obf: bootstrap.pn.a._zk
              field_2349: number;
              // 783 obf: bootstrap.pn.a._dtb
              field_2308: number;
              // 783 obf: bootstrap.pn.a._dtc
              angle: number;
              // 783 obf: bootstrap.pn.a._fon
              field_2564: boolean;
              // 783 obf: bootstrap.pn.a._mto
              field_2625: boolean;
              // 783 obf: bootstrap.pn.a._fnd
              field_2570: boolean;
              // 783 obf: bootstrap.pn.a._dta
              field_2307: LocType | null;
              // 783 obf: bootstrap.pn.a._fnc
              field_2569: unknown;
          }[]
        | null {
        const var1 = arg2 | (arg3 << 7);
        let var2 = true;
        if (arg0.method_582(Js5Archive.field_995, var1, MapFileType.field_3307) === false) {
            var2 = false;
        }
        if (arg0.method_582(Js5Archive.field_995, var1, MapFileType.field_3308) === false) {
            var2 = false;
        }
        if (!var2) {
            return null;
        } else {
            const var3 = new Array<{
                // 783 obf: bootstrap.pn.a.level
                level: number;
                // 783 obf: bootstrap.pn.a.x
                x: number;
                // 783 obf: bootstrap.pn.a._bmu
                field_1784: number;
                // 783 obf: bootstrap.pn.a._zk
                field_2349: number;
                // 783 obf: bootstrap.pn.a._dtb
                field_2308: number;
                // 783 obf: bootstrap.pn.a._dtc
                angle: number;
                // 783 obf: bootstrap.pn.a._fon
                field_2564: boolean;
                // 783 obf: bootstrap.pn.a._mto
                field_2625: boolean;
                // 783 obf: bootstrap.pn.a._fnd
                field_2570: boolean;
                // 783 obf: bootstrap.pn.a._dta
                field_2307: LocType | null;
                // 783 obf: bootstrap.pn.a._fnc
                field_2569: unknown;
            }>(0);
            this.method_3137(arg0, arg1, var1, MapFileType.field_3307, var3, false);
            this.method_3137(arg0, arg1, var1, MapFileType.field_3308, var3, true);
            return var3;
        }
    }

    // 783 obf: bootstrap.pn._mts
    method_3137(
        arg0: {
            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: {
            // 783 obf: bootstrap.pn.a.level
            level: number;
            // 783 obf: bootstrap.pn.a.x
            x: number;
            // 783 obf: bootstrap.pn.a._bmu
            field_1784: number;
            // 783 obf: bootstrap.pn.a._zk
            field_2349: number;
            // 783 obf: bootstrap.pn.a._dtb
            field_2308: number;
            // 783 obf: bootstrap.pn.a._dtc
            angle: number;
            // 783 obf: bootstrap.pn.a._fon
            field_2564: boolean;
            // 783 obf: bootstrap.pn.a._mto
            field_2625: boolean;
            // 783 obf: bootstrap.pn.a._fnd
            field_2570: boolean;
            // 783 obf: bootstrap.pn.a._dta
            field_2307: LocType | null;
            // 783 obf: bootstrap.pn.a._fnc
            field_2569: unknown;
        }[],
        arg5: boolean
    ): undefined {
        const var1 = arg0.getFile(Js5Archive.field_995, arg2, arg3, Js5FetchPriority.COPY);
        if (var1 === undefined) {
            return;
        }
        let var2 = -1;
        while (true) {
            let var3 = 0;
            let var4 = var1.method_473();
            while (var4 === 32767) {
                var3 += var4;
                var4 = var1.method_473();
            }
            var3 += var4;
            if (var3 === 0) {
                break;
            }
            var2 += var3;
            let var5 = 0;
            while (true) {
                const var6 = var1.method_473();
                if (var6 === 0) {
                    break;
                }
                var5 += var6 - 1;
                const var7 = var5 & 63;
                const var8 = (var5 >> 6) & 63;
                const var9 = var5 >> 12;
                const var10 = var1.g1();
                const var11 = var10 >> 2;
                const var12 = new method_4683(
                    var9,
                    var8,
                    var7,
                    var2,
                    var11,
                    var10 & 3,
                    var11 === LocShape.field_2538,
                    !arg5,
                    var11 === LocShape.field_2545
                );
                arg4.push(var12);
                if (LocShape.isWall(var11)) {
                    this.field_3456![var8 * MapConstants.field_1594 + var7] = var12;
                }
                if (LocShape.isWallDecorOffset(var11) || var12.field_2570) {
                    this.field_3457.push(var12);
                }
                if (var11 === LocShape.field_2538) {
                    arg4.push(new method_4683(var9, var8, var7, var2, var11, (var10 + 1) & 3, false, !arg5, false));
                } else if (var11 === LocShape.field_2545) {
                    arg4.push(new method_4683(var9, var8, var7, var2, var11, (var10 + 2) & 3, false, !arg5, false));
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

// 783 obf: bootstrap.pn.a
method_4683 = function initializeLocationLoaderAInstance(
    this: {
        // 783 obf: bootstrap.pn.a.level
        level: number;
        // 783 obf: bootstrap.pn.a.x
        x: number;
        // 783 obf: bootstrap.pn.a._bmu
        field_1784: number;
        // 783 obf: bootstrap.pn.a._zk
        field_2349: number;
        // 783 obf: bootstrap.pn.a._dtb
        field_2308: number;
        // 783 obf: bootstrap.pn.a._dtc
        angle: number;
        // 783 obf: bootstrap.pn.a._fon
        field_2564: boolean;
        // 783 obf: bootstrap.pn.a._mto
        field_2625: boolean;
        // 783 obf: bootstrap.pn.a._fnd
        field_2570: boolean;
        // 783 obf: bootstrap.pn.a._dta
        field_2307: LocType | null;
        // 783 obf: bootstrap.pn.a._fnc
        field_2569: unknown;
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
    this.field_1784 = arg2;
    this.field_2349 = arg3;
    this.field_2308 = arg4;
    this.angle = arg5;
    this.field_2564 = arg6;
    this.field_2625 = arg7;
    this.field_2570 = arg8;
    this.field_2307 = null;
    this.field_2569 = undefined;
} as {
    // 783 obf: bootstrap.pn.a.<init>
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
        // 783 obf: bootstrap.pn.a.level
        level: number;
        // 783 obf: bootstrap.pn.a.x
        x: number;
        // 783 obf: bootstrap.pn.a._bmu
        field_1784: number;
        // 783 obf: bootstrap.pn.a._zk
        field_2349: number;
        // 783 obf: bootstrap.pn.a._dtb
        field_2308: number;
        // 783 obf: bootstrap.pn.a._dtc
        angle: number;
        // 783 obf: bootstrap.pn.a._fon
        field_2564: boolean;
        // 783 obf: bootstrap.pn.a._mto
        field_2625: boolean;
        // 783 obf: bootstrap.pn.a._fnd
        field_2570: boolean;
        // 783 obf: bootstrap.pn.a._dta
        field_2307: LocType | null;
        // 783 obf: bootstrap.pn.a._fnc
        field_2569: unknown;
    };

    // 783 obf: bootstrap.pn.a.<init>
    (
        this: {
            // 783 obf: bootstrap.pn.a.level
            level: number;
            // 783 obf: bootstrap.pn.a.x
            x: number;
            // 783 obf: bootstrap.pn.a._bmu
            field_1784: number;
            // 783 obf: bootstrap.pn.a._zk
            field_2349: number;
            // 783 obf: bootstrap.pn.a._dtb
            field_2308: number;
            // 783 obf: bootstrap.pn.a._dtc
            angle: number;
            // 783 obf: bootstrap.pn.a._fon
            field_2564: boolean;
            // 783 obf: bootstrap.pn.a._mto
            field_2625: boolean;
            // 783 obf: bootstrap.pn.a._fnd
            field_2570: boolean;
            // 783 obf: bootstrap.pn.a._dta
            field_2307: LocType | null;
            // 783 obf: bootstrap.pn.a._fnc
            field_2569: unknown;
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
    // 783 obf: bootstrap.pn.a.prototype
    prototype: object;
};
