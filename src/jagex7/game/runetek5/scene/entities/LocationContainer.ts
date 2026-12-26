import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { CombinedLocation } from './CombinedLocation';

import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { PointLightConstants } from '../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../math/primitives/AABB';
import { CoordFine } from '../../../shared/movement/CoordFine';
import { AssetJobResult } from '../../assetbuilder/AssetJobResult';
import { LocationAssetPriority } from '../../assetbuilder/LocationAssetPriority';
import { BuildCombinedLocationMain } from '../../assetbuilder/jobs/buildcombinedlocation/BuildCombinedLocationMain';
import { SoundSystem } from '../../audio/SoundSystem';
import { LocIndoorsOverride } from '../../config/loctype/LocIndoorsOverride';
import { LocShape } from '../../config/loctype/LocShape';
import { LODLevel } from '../../lod/LODLevel';
import { BuildMode } from '../BuildMode';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { LinkMapConstants } from '../LinkMapConstants';
import { Location } from './Location';

// 858 obf: bootstrap.bft.a
type LocationContainerAInstance = LocationContainerAInstanceImpl;

// 858 obf: bootstrap.bft.o
const field_3738: number[] = [];
for (const var1 in LODLevel) {
    const var2 = (LODLevel as typeof LODLevel & Record<string, unknown>)[var1];
    if (typeof var2 === 'number' && var2 !== LODLevel.NONE) {
        field_3738.push(var2);
    }
}
field_3738.sort((arg0: number, arg1: number): number => {
    return arg1 - arg0;
});

// 858 obf: bootstrap.bft.j
const method_3456 = (arg0: number) => {
    const selector = arg0;
    if (selector === LODLevel.WORLDMAP_MIN || selector === LODLevel.MIN) {
        return LocationAssetPriority.LOCATION_MIN;
    } else if (selector === LODLevel.LOW) {
        return LocationAssetPriority.LOCATION_LOW;
    } else if (selector === LODLevel.WORLDMAP_MEDIUM || selector === LODLevel.MEDIUM) {
        return LocationAssetPriority.LOCATION_MEDIUM;
    } else if (selector === LODLevel.WORLDMAP_HIGH || selector === LODLevel.HIGH || selector === LODLevel.MAX) {
        return LocationAssetPriority.LOCATION_HIGH;
    } else {
        throw new Error('1155 ' + arg0);
    }
};
// 858 obf: bootstrap.bft.n
const field_3739 = 0;
// 858 obf: bootstrap.bft.t
const field_3740 = 1;
// 858 obf: bootstrap.bft.b
const field_3741 = 2;
// 858 obf: bootstrap.bft.h
const field_3742 = 3;
// 858 obf: bootstrap.bft.i
let field_3743 = 0;
// 858 obf: bootstrap.bft.s
const field_3744 = 1;
// 858 obf: bootstrap.bft.m
const field_3745 = 3;
// 858 obf: bootstrap.bft.d
const field_3746 = CoordFine();
// 858 obf: bootstrap.bft.g
const field_3747 = new Array<unknown>(PointLightConstants.MAX_MODEL_POINTLIGHTS);
// 858 obf: bootstrap.bft.k
const field_3748 = new Float32Array(3);
// 858 obf: bootstrap.bft.c
const field_3749 = quat4.create();
// 858 obf: bootstrap.bft
export class LocationContainer {
    // 858 obf: bootstrap.bft._cvc
    squareX: number | undefined;
    // 858 obf: bootstrap.bft._cvd
    squareZ: number | undefined;
    // 858 obf: bootstrap.bft._itg
    tileX$1: number | undefined;
    // 858 obf: bootstrap.bft._ith
    tileZ$1: number | undefined;
    // 858 obf: bootstrap.bft._itj
    field_1327: number | undefined;
    // 858 obf: bootstrap.bft._itk
    field_1328: number | undefined;
    // 858 obf: bootstrap.bft._itl
    field_1260:
        | {
              config: {
                  method_1264: () => unknown;
                  getLocWidth: (arg0: unknown) => number;
                  getLocLength: (arg0: unknown) => number;
                  method_1267: (
                      arg0: { getTileLink: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                      arg1: unknown,
                      arg2: number,
                      arg3: number,
                      arg4: unknown
                  ) => unknown;
                  method_1310: () => number;
                  method_1311: () => number;
              };
              level: unknown;
              x: number;
              z: number;
              angle: unknown;
              field_1230: number;
              field_1126: unknown;
              shape: number;
          }[]
        | undefined;
    // 858 obf: bootstrap.bft._itn
    field_1329: {
        level: unknown;
        field_1126: unknown;
        shape: number;
        angle: unknown;
        field_1215: unknown;
        field_1275: unknown;
        x: number;
        z: number;
        field_1103: unknown;
        field_1219: unknown;
        field_1220: unknown;
    }[];
    locationSounds: { position: Float32Array; level: unknown; update: (arg0: LocationContainer, arg1: number, arg2: unknown) => void }[];
    // 858 obf: bootstrap.bft._boh
    waterPatches: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null;
    // 858 obf: bootstrap.bft._ito
    field_1330: unknown[];
    // 858 obf: bootstrap.bft._itq
    field_1331: Location[];
    // 858 obf: bootstrap.bft._itr
    field_1332: Location[];
    // 858 obf: bootstrap.bft._itt
    field_1333: unknown[];
    // 858 obf: bootstrap.bft._itv
    field_1334: {
        getNode: () => unknown;
        method_1260: () => number;
        destroy: () => void;
        build: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: { method_1312: (arg0: unknown) => unknown; method_1313: (arg0: unknown) => unknown },
            arg5: unknown
        ) => void;
        method_1096: () => number;
        isHidden: () => unknown;
        unhide: () => void;
    }[];
    // 858 obf: bootstrap.bft._itx
    field_1335!: {
        field_1260: LocationContainerAInstance[];
        field_1326: undefined;
        field_1324: number;
        field_1325: null;
        field_1277: null;
    }[];
    // 858 obf: bootstrap.bft._iud
    field_1336: number;
    // 858 obf: bootstrap.td._fts
    getNode!: typeof Entity.prototype.getNode;
    // 858 obf: bootstrap.td._ftt
    getParent!: typeof Entity.prototype.getParent;
    // 858 obf: bootstrap.td._ftv
    setParent!: typeof Entity.prototype.setParent;
    // 858 obf: bootstrap.td._ftx
    getEntityType!: typeof Entity.prototype.getEntityType;
    // 858 obf: bootstrap.td._ftz
    getLevel!: typeof Entity.prototype.getLevel;
    // 858 obf: bootstrap.td._fub
    setLevel!: typeof Entity.prototype.setLevel;
    // 858 obf: bootstrap.td._fuc
    method_1094!: typeof Entity.prototype.method_1094;
    // 858 obf: bootstrap.td._fud
    method_1095!: typeof Entity.prototype.method_1095;
    // 858 obf: bootstrap.td._fuf
    getWorld!: typeof Entity.prototype.getWorld;
    // 858 obf: bootstrap.td._fug
    setWorld!: typeof Entity.prototype.setWorld;
    // 858 obf: bootstrap.td._fuh
    method_1096!: typeof Entity.prototype.method_1096;
    // 858 obf: bootstrap.td._fui
    method_1097!: typeof Entity.prototype.method_1097;
    // 858 obf: bootstrap.td._fuj
    getLOD!: typeof Entity.prototype.getLOD;
    // 858 obf: bootstrap.td._fuk
    method_1098!: typeof Entity.prototype.method_1098;
    // 858 obf: bootstrap.td._ful
    method_1099!: typeof Entity.prototype.method_1099;
    // 858 obf: bootstrap.td._fun
    method_1100!: typeof Entity.prototype.method_1100;
    // 858 obf: bootstrap.td._fup
    getAABB!: typeof Entity.prototype.getAABB;
    // 858 obf: bootstrap.td._fuq
    setAABB!: typeof Entity.prototype.setAABB;
    // 858 obf: bootstrap.td._fus
    method_920!: typeof Entity.prototype.method_920;
    // 858 obf: bootstrap.td._fuu
    method_1101!: typeof Entity.prototype.method_1101;
    // 858 obf: bootstrap.td._fuw
    method_1102!: typeof Entity.prototype.method_1102;
    // 858 obf: bootstrap.td._fux
    method_1103!: typeof Entity.prototype.method_1103;
    // 858 obf: bootstrap.td._fuz
    method_1104!: typeof Entity.prototype.method_1104;
    // 858 obf: bootstrap.td._fva
    method_1105!: typeof Entity.prototype.method_1105;
    // 858 obf: bootstrap.td._bdo
    getPosition!: typeof Entity.prototype.getPosition;
    // 858 obf: bootstrap.td.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 858 obf: bootstrap.td._fvc
    getDrawSortMode!: typeof Entity.prototype.getDrawSortMode;
    // 858 obf: bootstrap.td._fve
    method_1106!: typeof Entity.prototype.method_1106;
    // 858 obf: bootstrap.td._it
    method_1107!: typeof Entity.prototype.method_1107;
    // 858 obf: bootstrap.td._ir
    method_806!: typeof Entity.prototype.method_806;
    // 858 obf: bootstrap.td._fvf
    method_1108!: typeof Entity.prototype.method_1108;
    // 858 obf: bootstrap.td._fvh
    method_1109!: typeof Entity.prototype.method_1109;
    // 858 obf: bootstrap.td._fvj
    method_1110!: typeof Entity.prototype.method_1110;
    // 858 obf: bootstrap.td._fvk
    method_1111!: typeof Entity.prototype.method_1111;
    // 858 obf: bootstrap.td._fvm
    method_1112!: typeof Entity.prototype.method_1112;
    // 858 obf: bootstrap.td._fvo
    method_1113!: typeof Entity.prototype.method_1113;
    // 858 obf: bootstrap.td._fvp
    method_1114!: typeof Entity.prototype.method_1114;
    // 858 obf: bootstrap.td._fvq
    method_1115!: typeof Entity.prototype.method_1115;
    // 858 obf: bootstrap.td._fvr
    method_1116!: typeof Entity.prototype.method_1116;
    // 858 obf: bootstrap.td._fvt
    method_1117!: typeof Entity.prototype.method_1117;
    // 858 obf: bootstrap.td._fvx
    method_1118!: typeof Entity.prototype.method_1118;
    // 858 obf: bootstrap.td._fvy
    method_1119!: typeof Entity.prototype.method_1119;
    // 858 obf: bootstrap.td._fvz
    method_1120!: typeof Entity.prototype.method_1120;
    // 858 obf: bootstrap.td._fwb
    method_1121!: typeof Entity.prototype.method_1121;
    // 858 obf: bootstrap.td._fwc
    getOverlayHeight!: typeof Entity.prototype.getOverlayHeight;
    // 858 obf: bootstrap.td._fwd
    method_1123!: typeof Entity.prototype.method_1123;
    // 858 obf: bootstrap.td._fwf
    method_1124!: typeof Entity.prototype.method_1124;
    // 858 obf: bootstrap.td._fwh
    method_1093!: typeof Entity.prototype.method_1093;
    // 858 obf: bootstrap.td._fwi
    method_1092!: typeof Entity.prototype.method_1092;
    // 858 obf: bootstrap.td.node
    node!: {
        getAABB: () => { getHeight: () => number };
        setAABB: (arg0: unknown) => void;
        getTranslation: (arg0: unknown) => void;
        getWorldTranslation: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 858 obf: bootstrap.td.parent
    parent!: { method_1100: unknown } | null;
    // 858 obf: bootstrap.td._fta
    entityType!: number;
    // 858 obf: bootstrap.td._ftb
    field_1099!: number;
    // 858 obf: bootstrap.td._ftd
    field_1100: { field_1101: unknown; field_1102: unknown }[] | undefined;
    // 858 obf: bootstrap.td.level
    level!: number;
    // 858 obf: bootstrap.td._fsd
    field_1103: unknown;
    // 858 obf: bootstrap.td._clq
    world!: {
        method_1125: () => { isLinkBelow: (arg0: number, arg1: number) => boolean };
        getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 858 obf: bootstrap.td._fte
    field_1104!: number;
    // 858 obf: bootstrap.td._ftf
    field_1105!: number;
    // 858 obf: bootstrap.td._ftg
    field_1106!: boolean;
    // 858 obf: bootstrap.td._fti
    field_1107: unknown;
    // 858 obf: bootstrap.td._ftk
    field_1108!: boolean;
    // 858 obf: bootstrap.td._ftm
    field_1109!: number;
    // 858 obf: bootstrap.td._fvg
    field_1110: unknown;
    // 858 obf: bootstrap.td._fto
    field_1111!: boolean;
    // 858 obf: bootstrap.td._ftq
    field_1112!: boolean;
    // 858 obf: bootstrap.td._ftr
    field_1113!: boolean;

    // 858 obf: bootstrap.bft.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: number,
        arg9: typeof LocationContainer.prototype.field_1260,
        arg10: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null
    ) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.tileX$1 = undefined;
        this.tileZ$1 = undefined;
        this.field_1327 = undefined;
        this.field_1328 = undefined;
        this.field_1260 = undefined;
        this.field_1329 = new Array<{
            level: unknown;
            field_1126: unknown;
            shape: number;
            angle: unknown;
            field_1215: unknown;
            field_1275: unknown;
            x: number;
            z: number;
            field_1103: unknown;
            field_1219: unknown;
            field_1220: unknown;
        }>(0);
        this.locationSounds = [];
        this.waterPatches = null;
        this.field_1330 = new Array<unknown>(0);
        this.field_1331 = new Array<Location>(0);
        this.field_1332 = new Array<Location>(0);
        this.field_1333 = new Array<unknown>(0);
        this.field_1334 = new Array<{
            // 858 obf: bootstrap._fts
            getNode: () => unknown;

            // 858 obf: bootstrap._fsn
            method_1260: () => number;

            // 858 obf: bootstrap._iv
            destroy: () => void;

            // 858 obf: bootstrap._hw
            build: (
                arg0: unknown,
                arg1: unknown,
                arg2: unknown,
                arg3: unknown,
                arg4: {
                    // 858 obf: bootstrap._jjp
                    method_1312: (arg0: number) => unknown;

                    // 858 obf: bootstrap._jjr
                    method_1313: (arg0: BuildCombinedLocationMain | undefined) => void;
                },
                arg5: unknown
            ) => void;

            // 858 obf: bootstrap._fuh
            method_1096: () => number;

            // 858 obf: bootstrap._cal
            isHidden: () => unknown;

            // 858 obf: bootstrap._dug
            unhide: () => void;
        }>(0);
        (this.field_1335 as
            | { field_1260: LocationContainerAInstance[]; field_1326: undefined; field_1324: number; field_1325: null; field_1277: null }[]
            | Record<
                  number,
                  {
                      field_1260: LocationContainerAInstance[];
                      field_1326: undefined;
                      field_1324: number;
                      field_1325: null;
                      field_1277: null;
                  }
              >) = {};
        for (let var1 = 0; var1 < field_3738.length; var1++) {
            this.field_1335[field_3738[var1]] = {
                field_1260: new Array<LocationContainerAInstance>(0),
                field_1326: undefined,
                field_1324: field_3739,
                field_1325: null,
                field_1277: null
            };
        }
        this.field_1336 = LODLevel.NONE;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined || arg10 === undefined) {
            throw new Error('1156 ');
        }

        BrowserRuntime.method_15(this, Entity, arg0, arg1, arg2, EntityType.LOCATIONCONTAINER, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.tileX$1 = arg5;
        this.tileZ$1 = arg6;
        this.field_1327 = arg7;
        this.field_1328 = arg8;
        this.field_1260 = arg9;
        this.waterPatches = arg10;
        this.setAABB(
            AABB(
                new Float32Array([0, 0, 0]),
                new Float32Array([
                    (this.field_1327 - this.tileX$1 + 1) * MapConstants.FINE_PER_TILE,
                    MapConstants.FINE_PER_SQUARE,
                    (this.field_1328 - this.tileZ$1 + 1) * MapConstants.FINE_PER_TILE
                ])
            )
        );
        this.method_1319();
    }

    // 858 obf: bootstrap._jf
    method_1122(): undefined;
    method_1122(this: LocationContainer): undefined {
        if (!this.locationSounds.length) {
            return;
        }
        this.method_1124();
        const now = performance.now();
        const heights = (this.getWorld() as { getHeightMap: () => unknown }).getHeightMap();
        for (let index = 0; index < this.locationSounds.length; index++) {
            const sound = this.locationSounds[index];
            const position = sound.position;
            position[1] = (heights as { method_1126: (arg0: unknown, arg1: number, arg2: number, arg3: boolean) => number }).method_1126(
                sound.level,
                position[0],
                position[2],
                true
            );
            sound.update(this, index, now);
        }
    }

    // 858 obf: bootstrap.bft._iue
    method_1284(): number | undefined {
        return this.tileX$1;
    }

    // 858 obf: bootstrap.bft._iuf
    method_1285(): number | undefined {
        return this.tileZ$1;
    }

    // 858 obf: bootstrap.bft._iuh
    method_1317(): number {
        return (this.field_1327! - this.tileX$1!) * MapConstants.FINE_PER_TILE;
    }

    // 858 obf: bootstrap.bft._iui
    method_1318(): boolean {
        return this.field_1336 === LODLevel.MAX;
    }

    // 858 obf: bootstrap.bft._iuk
    method_1319(): void {
        const var1 = (this.getWorld() as { method_1125: () => unknown }).method_1125();
        for (let var2 = 0; var2 < this.field_1260!.length; var2++) {
            const var3 = this.field_1260![var2];
            if (!this.method_1320(var3)) {
                continue;
            }
            if (var3.config.method_1264()) {
                (this.field_1329.push as ((arg0: typeof var3) => number) & typeof this.field_1329.push)(var3);
                continue;
            }
            const sound = (
                SoundSystem.locationSound as ((arg0: unknown, arg1: unknown) => ReturnType<typeof SoundSystem.locationSound>) &
                    typeof SoundSystem.locationSound
            )(var3.config, var3.level);
            if (sound) {
                const tileX = this.squareX! * MapConstants.TILES_PER_SQUARE + var3.x;
                const tileZ = this.squareZ! * MapConstants.TILES_PER_SQUARE + var3.z;
                (sound as { position: Float32Array<ArrayBuffer> }).position = new Float32Array([
                    (tileX + var3.config.getLocWidth(var3.angle) / 2) * MapConstants.FINE_PER_TILE,
                    0,
                    (tileZ + var3.config.getLocLength(var3.angle) / 2) * MapConstants.FINE_PER_TILE
                ]);
                (this.locationSounds.push as ((arg0: typeof sound) => number) & typeof this.locationSounds.push)(sound);
            }
            const var4 = (this.method_1321 as ((arg0: typeof var3, arg1: typeof var1) => number) & typeof this.method_1321)(var3, var1);
            var3.field_1230 = var4;
            const var5 = new LocationContainerAInstanceImpl(
                var3,
                (
                    var3.config.method_1267 as ((
                        arg0: typeof var1,
                        arg1: unknown,
                        arg2: number,
                        arg3: number,
                        arg4: unknown
                    ) => ReturnType<typeof var3.config.method_1267>) &
                        typeof var3.config.method_1267
                )(
                    var1,
                    var3.level,
                    this.squareX! * MapConstants.TILES_PER_SQUARE + var3.x,
                    this.squareZ! * MapConstants.TILES_PER_SQUARE + var3.z,
                    var3.angle
                )
            );
            this.field_1335[var4].field_1260.push(var5);
        }
        this.field_1260 = undefined;
    }

    // 858 obf: bootstrap.bft._iul
    method_1320(arg0?: {
        // 858 obf: bootstrap.x
        x: number;
        // 858 obf: bootstrap._bnu
        z: number;
        // 858 obf: bootstrap._dtt
        config: {
            method_1264: () => unknown;
            getLocWidth: (arg0: unknown) => number;
            getLocLength: (arg0: unknown) => number;
            method_1267: (
                arg0: { getTileLink: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                arg1: unknown,
                arg2: number,
                arg3: number,
                arg4: unknown
            ) => unknown;
            method_1310: () => number;
            method_1311: () => number;
        };
        // 858 obf: bootstrap._zw
        field_1126: unknown;
    }): boolean {
        if (arg0 === undefined) {
            return false;
        }
        if (arg0.x < this.tileX$1! || arg0.x > this.field_1327!) {
            return false;
        }
        if (arg0.z < this.tileZ$1! || arg0.z > this.field_1328!) {
            return false;
        }
        if (arg0.config === null) {
            throw new Error('1157 ' + arg0.field_1126 + '1157 ' + this.squareX + '1157 ' + this.squareZ);
        }
        return true;
    }

    // 858 obf: bootstrap.bft._ium
    method_1321(
        arg0: {
            // 858 obf: bootstrap._dtt
            config: {
                getLocWidth: (arg0: unknown) => number;
                getLocLength: (arg0: unknown) => number;
                method_1310: () => number;
                method_1311: () => number;
            };
            // 858 obf: bootstrap._dtv
            angle: unknown;
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap._bnu
            z: number;
            // 858 obf: bootstrap.level
            level: unknown;
            // 858 obf: bootstrap._dtu
            shape: number;
        },
        arg1: {
            // 858 obf: bootstrap._hei
            getTileLink: (arg0: unknown, arg1: number, arg2: number) => number;
        }
    ): number {
        const var1 = arg0.config.getLocWidth(arg0.angle);
        const var2 = arg0.config.getLocLength(arg0.angle);
        let var3 = true;
        let var4 = arg0.x - 1;
        if (var4 < 0) {
            var4 = 0;
        }
        let var5 = arg0.x + var1 + 1;
        if (var5 >= MapConstants.TILES_PER_SQUARE) {
            var5 = MapConstants.TILES_PER_SQUARE - 1;
        }
        let var6 = arg0.z - 1;
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg0.z + var2 + 1;
        if (var7 >= MapConstants.TILES_PER_SQUARE) {
            var7 = MapConstants.TILES_PER_SQUARE - 1;
        }
        _iuo: for (let var8 = var4; var8 < var5; var8++) {
            for (let var9 = var6; var9 < var7; var9++) {
                const var10 = arg1.getTileLink(
                    arg0.level,
                    this.squareX! * MapConstants.TILES_PER_SQUARE + var8,
                    this.squareZ! * MapConstants.TILES_PER_SQUARE + var9
                );
                if (var10 !== -1 && (var10 & LinkMapConstants.REMOVE_ROOFS) === 0) {
                    var3 = false;
                    break _iuo;
                }
            }
        }
        return this.getLODForDistance(arg0, var3);
    }

    // 858 obf: bootstrap.bft._hw
    build(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 858 obf: bootstrap._jjp
            method_1312: (arg0: number) => unknown;

            // 858 obf: bootstrap._jjr
            method_1313: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg6: unknown,
        arg7: unknown
    ): undefined {
        const var1 = this.method_1096();
        const var2 = this.getLOD();
        for (let var3 = 0; var3 < field_3738.length; var3++) {
            const var4 = field_3738[var3];
            if (var2 <= var4) {
                if (!this.method_1326(arg1, arg4, arg5, this.field_1335[var4], method_3456(var4), var4)) {
                    return;
                }
            } else if (!arg7) {
                this.method_1327(this.field_1335[var4], var4);
                if (this.field_1336 < var4) {
                    this.field_1336 = var4;
                }
            }
        }
        let var5 = true;
        if (var2 === LODLevel.MAX) {
            if (!this.method_1322(arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_1324(this.field_1332, arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_1324(this.field_1333 as Location[], arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
        }
        if (!this.method_1323(arg1, arg2, arg3, arg4, arg5, arg6)) {
            var5 = false;
        }
        if (var5) {
            this.method_1097(var2);
            this.field_1336 = var2;
            for (let var6 = 0; var6 < field_3738.length; var6++) {
                const var7 = field_3738[var6];
                this.method_1325(arg0, this.field_1335[var7], var7, var2);
            }
            const var8 = this.getNode();
            const var9 = this.getWorld();
            if (var2 === LODLevel.MAX) {
                for (let var10 = 0; var10 < this.field_1334.length; var10++) {
                    const var11 = this.field_1334[var10].getNode() as {
                        // 858 obf: bootstrap._gxg
                        hasParent: () => unknown;

                        // 858 obf: bootstrap._doy
                        visibilityTest2: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 858 obf: bootstrap._gxj
                        removeFromParent: () => void;
                    };
                    if (!var11.hasParent()) {
                        (
                            var8 as {
                                addChild: (arg0: {
                                    // 858 obf: bootstrap._gxg
                                    hasParent: () => unknown;

                                    // 858 obf: bootstrap._doy
                                    visibilityTest2: (arg0: unknown, arg1: unknown, arg2: number) => void;

                                    // 858 obf: bootstrap._gxj
                                    removeFromParent: () => void;
                                }) => void;
                            }
                        ).addChild(var11);
                        var11.visibilityTest2(arg0, (var9 as { getFrustum: () => unknown }).getFrustum(), 0);
                    }
                }
            } else {
                for (let var12 = 0; var12 < this.field_1334.length; var12++) {
                    const var13 = this.field_1334[var12].getNode() as {
                        // 858 obf: bootstrap._gxg
                        hasParent: () => unknown;

                        // 858 obf: bootstrap._doy
                        visibilityTest2: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 858 obf: bootstrap._gxj
                        removeFromParent: () => void;
                    };
                    if (var13.hasParent()) {
                        var13.removeFromParent();
                    }
                }
            }
            (this.getNode() as { unionAABBWithChildren: (arg0: boolean) => void }).unionAABBWithChildren(true);
        }
    }

    // 858 obf: bootstrap.bft._iuu
    method_1322(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 858 obf: bootstrap._jjp
            method_1312: (arg0: number) => unknown;

            // 858 obf: bootstrap._jjr
            method_1313: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < this.field_1334.length; var2++) {
            const var3 = this.field_1334[var2];
            var3.build(
                arg0,
                arg1,
                arg2,
                arg3,
                arg4 as { method_1312: (arg0: unknown) => unknown; method_1313: (arg0: unknown) => unknown },
                arg5
            );
            if (var3.method_1096() !== LODLevel.MAX) {
                var1 = false;
            }
        }
        return var1;
    }

    // 858 obf: bootstrap.bft._iuv
    method_1323(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 858 obf: bootstrap._jjp
            method_1312: (arg0: number) => unknown;

            // 858 obf: bootstrap._jjr
            method_1313: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean;
    method_1323(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 858 obf: bootstrap._jjp
            method_1312: (arg0: number) => unknown;

            // 858 obf: bootstrap._jjr
            method_1313: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        if (this.field_1331.length === 0 && this.field_1329.length > 0) {
            for (let var1 = 0; var1 < this.field_1329.length; var1++) {
                const var2 = this.field_1329[var1];
                const var3 = new GraphNode();
                const var4 = new (
                    Location as (new (
                        arg0: typeof var3,
                        arg1: LocationContainer,
                        arg2: unknown,
                        arg3: number,
                        arg4: unknown,
                        arg5: number,
                        arg6: unknown,
                        arg7: unknown,
                        arg8: boolean,
                        arg9: number,
                        arg10: number,
                        arg11: number,
                        arg12: number,
                        arg13: unknown,
                        arg14: undefined,
                        arg15: unknown,
                        arg16: unknown
                    ) => Location) &
                        typeof Location
                )(
                    var3,
                    this,
                    this.getWorld(),
                    var2.level as number,
                    var2.field_1126,
                    var2.shape,
                    var2.angle,
                    var2.field_1215,
                    !var2.field_1275,
                    this.squareX! * MapConstants.TILES_PER_SQUARE + var2.x,
                    this.squareZ! * MapConstants.TILES_PER_SQUARE + var2.z,
                    var2.x - this.tileX$1!,
                    var2.z - this.tileZ$1!,
                    var2.field_1103,
                    undefined,
                    var2.field_1219,
                    var2.field_1220
                );
                var3.setEntity(var4);
                this.field_1331.push(var4);
                (this.getNode() as { addChild: (arg0: GraphNode) => void }).addChild(var3);
                var4.method_1098(LODLevel.MAX);
            }
        }
        return this.method_1324(this.field_1331, arg0, arg1, arg2, arg3, arg4, arg5);
    }

    // 858 obf: bootstrap.bft._iux
    method_1324(arg0: Location[], arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0[var2];
            (
                var3.build as ((
                    arg0: typeof arg1,
                    arg1_2: typeof arg2,
                    arg2_2: typeof arg3,
                    arg3_2: typeof arg4,
                    arg4_2: typeof arg5,
                    arg5_2: typeof arg6
                ) => ReturnType<typeof var3.build>) &
                    typeof var3.build
            )(arg1, arg2, arg3, arg4, arg5, arg6);
            if (var3.method_1096() !== LODLevel.MAX) {
                var1 = false;
            }
        }
        return var1;
    }

    // 858 obf: bootstrap.bft._iuy
    getLODForDistance(
        arg0: {
            // 858 obf: bootstrap._dtt
            config: {
                method_1310: () => number;
                method_1311: () => number;
                getLocWidth: (arg0: number) => number;
                getLocLength: (arg0: number) => number;
            };
            // 858 obf: bootstrap._dtu
            shape: number;
        },
        arg1: boolean
    ): number {
        let var1: number;
        const var2 = arg0.config.method_1310();
        const var3 = arg0.config.method_1311();
        const var4 = arg0.shape;
        if (var2 !== -1) {
            var1 = var2;
        } else if (var3 === LocIndoorsOverride.INDOORS) {
            var1 = LODLevel.MAX;
        } else if (LocShape.isWall(var4)) {
            var1 = LODLevel.LOW;
        } else if (arg1 && var3 !== LocIndoorsOverride.OUTDOORS) {
            var1 = LODLevel.MAX;
        } else if (LocShape.isWallDecor(var4)) {
            var1 = LODLevel.MAX;
        } else if (LocShape.isRoofEdge(var4) || LocShape.isRoof(var4)) {
            var1 = LODLevel.LOW;
        } else if (var4 === LocShape.GROUNDDECOR) {
            var1 = LODLevel.MAX;
        } else {
            const var5 = arg0.config.getLocWidth(0) * arg0.config.getLocLength(0);
            if (var5 === 1) {
                var1 = LODLevel.HIGH;
            } else if (Number(var5 >= 2) & Number(var5 <= 4)) {
                var1 = LODLevel.MEDIUM;
            } else {
                var1 = LODLevel.LOW;
            }
        }

        if (var1 === LODLevel.LOW) {
            var1 = LODLevel.MEDIUM;
        }
        if (var1 === LODLevel.HIGH) {
            var1 = LODLevel.MAX;
        }
        return var1;
    }

    // 858 obf: bootstrap.bft._iva
    method_1325(
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._iuc
            field_1277: CombinedLocation[] | null;
        },
        arg2: number,
        arg3: number
    ): void {
        if (arg1.field_1277 !== null) {
            for (let var1 = 0; var1 < arg1.field_1277.length; var1++) {
                arg1.field_1277[var1].method_1097(arg3);
            }
            if (arg3 === LODLevel.MAX) {
                for (let var2 = 0; var2 < arg1.field_1277.length; var2++) {
                    arg1.field_1277[var2].method_1147();
                }
            } else {
                for (let var3 = 0; var3 < arg1.field_1277.length; var3++) {
                    arg1.field_1277[var3].method_1148();
                }
            }
        }
    }

    // 858 obf: bootstrap.bft._ivb
    method_1326(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 858 obf: bootstrap._jjp
            method_1312: (arg0: number) => unknown;

            // 858 obf: bootstrap._jjr
            method_1313: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 858 obf: bootstrap._itl
            field_1260: LocationContainerAInstance[];
            // 858 obf: bootstrap._iuc
            field_1277: unknown;
            // 858 obf: bootstrap._itz
            field_1324: number;
            // 858 obf: bootstrap._iub
            field_1325: null | undefined;
            // 858 obf: bootstrap._ity
            field_1326?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean;
    method_1326(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 858 obf: bootstrap._jjp
            method_1312: (arg0: number) => unknown;

            // 858 obf: bootstrap._jjr
            method_1313: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 858 obf: bootstrap._itl
            field_1260: LocationContainerAInstance[];
            // 858 obf: bootstrap._iuc
            field_1277: unknown;
            // 858 obf: bootstrap._itz
            field_1324: number;
            // 858 obf: bootstrap._iub
            field_1325: null | undefined;
            // 858 obf: bootstrap._ity
            field_1326?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean {
        let var1: {
            // 858 obf: bootstrap._iuc
            field_1277: unknown;
            // 858 obf: bootstrap._nsi
            field_1278: unknown[];
        };

        if (arg3.field_1260.length === 0) {
            return true;
        }
        const var2 = this.getWorld();
        if (arg3.field_1277 === null) {
            if ((this.getWorld() as { method_1340: () => unknown }).method_1340() === BuildMode.NORMAL) {
                const var3: {
                    // 858 obf: bootstrap._isg
                    method_1314: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 858 obf: bootstrap._ish
                    method_1315: (arg0: string) => void;

                    // 858 obf: bootstrap._isc
                    method_1316: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_1341: () => {
                            // 858 obf: bootstrap._isg
                            method_1314: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 858 obf: bootstrap._ish
                            method_1315: (arg0: string) => void;

                            // 858 obf: bootstrap._isc
                            method_1316: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_1341();
                const var4 = 'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.tileX$1 + '_' + this.tileZ$1;
                if (arg3.field_1324 === field_3739 && field_3743 < field_3745) {
                    field_3743++;
                    var3.method_1314(
                        var4,
                        (arg0: unknown, arg1: unknown): void => {
                            arg3.field_1325 = arg1 as null | undefined;
                            arg3.field_1324 = field_3742;
                            field_3743--;
                        },
                        (arg0?: unknown): void => {
                            arg3.field_1325 = undefined;
                            arg3.field_1324 = field_3741;
                            field_3743--;
                        }
                    );
                    arg3.field_1324 = field_3740;
                }
                if (arg3.field_1325 === null) {
                    return false;
                }
                if (arg3.field_1324 === field_3742) {
                    try {
                        arg3.field_1326 = new (
                            BuildCombinedLocationMain as (new (
                                arg0_2: number,
                                arg1: number,
                                arg2: typeof arg0,
                                arg3: LocationContainer,
                                arg4: LocationContainerAInstance[],
                                arg5: number | undefined,
                                arg6: number | undefined,
                                arg7: boolean
                            ) => BuildCombinedLocationMain) &
                                typeof BuildCombinedLocationMain
                        )(arg4, arg5, arg0, this, arg3.field_1260, this.squareX, this.squareZ, false);
                        var1 = (
                            arg3.field_1326.method_1160 as ((
                                arg0: undefined
                            ) => ReturnType<typeof BuildCombinedLocationMain.prototype.method_1160>) &
                                typeof arg3.field_1326.method_1160
                        )(arg3.field_1325);
                        arg3.field_1326.method_1164(AssetJobResult.field_1136, var1);
                    } catch ($ex) {
                        arg3.field_1326 = undefined;
                        arg3.field_1325 = undefined;
                        arg3.field_1324 = field_3741;
                        var3.method_1315(var4);
                    }
                }
            }
            if (arg3.field_1326 === undefined) {
                const var5 = arg4;
                const var6 = (var2 as { getHeightMap: () => unknown }).getHeightMap();
                const var7 = (var2 as { method_1125: () => unknown }).method_1125();
                let var8 = true;
                let var9 = true;
                _ivc: for (let var10 = 0; var10 < arg3.field_1260.length; var10++) {
                    const var11: LocationContainerAInstance = arg3.field_1260[var10];
                    const var12 = var11.field_1281;
                    if (var11.field_1282 === null) {
                        const var13 = (
                            var12 as {
                                config: {
                                    method_1268: (
                                        arg0: {
                                            // 858 obf: bootstrap._jjp
                                            method_1312: (arg0: number) => unknown;

                                            // 858 obf: bootstrap._jjr
                                            method_1313: (arg0: BuildCombinedLocationMain | undefined) => void;
                                        },
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: unknown,
                                        arg6: boolean
                                    ) => unknown;
                                };
                            }
                        ).config.method_1268(
                            arg2,
                            var5,
                            (var12 as { shape: unknown }).shape,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_1215: unknown }).field_1215,
                            undefined,
                            false
                        );
                        if (var13 !== null) {
                            (var11.field_1282 as { renderModel: { decRefCount: () => void } } | {} | null | undefined) = var13;
                            if (var13 !== undefined) {
                                (var13 as typeof var13 & { renderModel: { incRefCount: () => void } }).renderModel.incRefCount();
                                var11.field_1337 = (
                                    var13 as typeof var13 & { renderModel: { getAABB: () => { getMaxPoint: () => number[] } } }
                                ).renderModel
                                    .getAABB()
                                    .getMaxPoint()[1];
                            }
                        } else {
                            var8 = false;
                        }
                    }
                    if (!arg2.method_1312(var5)) {
                        continue;
                    }
                    const var14 = this.squareX! * MapConstants.TILES_PER_SQUARE + (var12 as { x: number }).x;
                    const var15 = this.squareZ! * MapConstants.TILES_PER_SQUARE + (var12 as { z: number }).z;
                    let var16 = (var12 as { level: unknown }).level;
                    if ((var7 as { isLinkBelow: (arg0: number, arg1: number) => unknown }).isLinkBelow(var14, var15)) {
                        (var16 as number)++;
                    }
                    if (var11.height === undefined) {
                        const var17 = (
                            var12 as {
                                config: {
                                    method_1266: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: unknown,
                                        arg6: unknown
                                    ) => unknown;
                                };
                            }
                        ).config.method_1266(
                            (var12 as { config: unknown }).config,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_1275: unknown }).field_1275
                        );
                        if (var17 !== -1) {
                            var11.height = var17 as number | undefined;
                        } else {
                            var9 = false;
                        }
                    }
                    const var18 = (var12 as { config: { getHillChangeMode: () => unknown } }).config.getHillChangeMode();
                    if (var11.field_1216 === undefined) {
                        if (var18 === HillChange.FLOOR_SKEW || var18 === HillChange.TREE_SKEW || var18 === HillChange.ROTATE$1) {
                            var11.field_1216 = (
                                var12 as {
                                    config: {
                                        method_1269: (
                                            arg0: unknown,
                                            arg1: number | undefined,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: unknown,
                                            arg5: unknown,
                                            arg6: unknown,
                                            arg7: unknown
                                        ) => unknown;
                                    };
                                }
                            ).config.method_1269(
                                (var12 as { config: unknown }).config,
                                var11.height,
                                var6,
                                var16,
                                var14,
                                var15,
                                (var12 as { angle: unknown }).angle,
                                (var12 as { field_1275: unknown }).field_1275
                            ) as boolean | undefined;
                        } else {
                            var11.field_1216 = false;
                        }
                    }
                    if (var11.contourHeights === undefined && var11.field_1216 === false && var18 !== HillChange.field_396) {
                        var11.contourHeights = (
                            var12 as {
                                config: {
                                    method_1270: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: unknown,
                                        arg6: unknown
                                    ) => unknown;
                                };
                            }
                        ).config.method_1270(
                            (var12 as { config: unknown }).config,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_1275: unknown }).field_1275
                        );
                        if (var11.contourHeights === undefined) {
                            var9 = false;
                        }
                    }
                }
                if (!var8 || !var9) {
                    return false;
                }
                if (!arg2.method_1312(arg4)) {
                    return false;
                }
                arg3.field_1326 = new (
                    BuildCombinedLocationMain as (new (
                        arg0_2: number,
                        arg1: number,
                        arg2: typeof arg0,
                        arg3: LocationContainer,
                        arg4: LocationContainerAInstance[],
                        arg5: number | undefined,
                        arg6: number | undefined,
                        arg7: boolean
                    ) => BuildCombinedLocationMain) &
                        typeof BuildCombinedLocationMain
                )(
                    arg4,
                    arg5,
                    arg0,
                    this,
                    arg3.field_1260,
                    this.squareX,
                    this.squareZ,
                    (this.getWorld() as { method_1340: () => unknown }).method_1340() === BuildMode.NORMAL
                );
                arg2.method_1313(arg3.field_1326);
                if (arg3.field_1326.method_587()) {
                    arg3.field_1326 = undefined;
                    return false;
                }
            }
            if (!arg3.field_1326.method_587()) {
                return false;
            }
            if (!arg3.field_1326.method_1158()) {
                arg3.field_1326 = undefined;
                return false;
            }
            const var19 = arg3.field_1326.method_1286();
            if (var19 !== undefined) {
                const var20: {
                    // 858 obf: bootstrap._isg
                    method_1314: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 858 obf: bootstrap._ish
                    method_1315: (arg0: string) => void;

                    // 858 obf: bootstrap._isc
                    method_1316: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_1341: () => {
                            // 858 obf: bootstrap._isg
                            method_1314: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 858 obf: bootstrap._ish
                            method_1315: (arg0: string) => void;

                            // 858 obf: bootstrap._isc
                            method_1316: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_1341();
                var20.method_1316(
                    'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.tileX$1 + '_' + this.tileZ$1,
                    var19.getData()
                );
            }
            var1 = arg3.field_1326.method_1157() as {
                // 858 obf: bootstrap._iuc
                field_1277: unknown;
                // 858 obf: bootstrap._nsi
                field_1278: unknown[];
            };
            arg3.field_1277 = var1.field_1277;
            for (let var21 = 0; var21 < var1.field_1278.length; var21++) {
                this.field_1334.push(
                    var1.field_1278[var21] as {
                        getNode: () => unknown;
                        method_1260: () => number;
                        destroy: () => void;
                        build: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown,
                            arg4: { method_1312: (arg0: unknown) => unknown; method_1313: (arg0: unknown) => unknown },
                            arg5: unknown
                        ) => void;
                        method_1096: () => number;
                        isHidden: () => unknown;
                        unhide: () => void;
                    }
                );
            }
            arg3.field_1326 = undefined;
            for (let var22 = 0; var22 < arg3.field_1260.length; var22++) {
                const var23: LocationContainerAInstance = arg3.field_1260[var22];
                var23.method_1339();
            }
            arg3.field_1325 = undefined;
        }
        return true;
    }

    // 858 obf: bootstrap.bft._iv
    destroy(): void {
        for (let var1 = field_3738.length - 1; var1 >= 0; var1--) {
            this.method_1327(this.field_1335[field_3738[var1]], var1);
        }
        this.method_1328(this.field_1331);
        this.method_1328(this.field_1332);
        this.method_1328(this.field_1333 as Location[]);
        this.method_1123();
        this.method_1097(LODLevel.NONE);
        this.field_1336 = LODLevel.NONE;
    }

    // 858 obf: bootstrap.bft._ivd
    method_1327(
        arg0: {
            // 858 obf: bootstrap._iuc
            field_1277: { destroy: () => void; getNode: () => unknown }[] | null;
            // 858 obf: bootstrap._ity
            field_1326?: { cancel: () => void } | undefined;
            // 858 obf: bootstrap._iub
            field_1325: null;
            // 858 obf: bootstrap._itz
            field_1324: number;
        },
        arg1: number
    ): void {
        if (arg0.field_1277 !== null) {
            for (let var1 = 0; var1 < arg0.field_1277.length; var1++) {
                const var2 = arg0.field_1277[var1];
                var2.destroy();
                (this.getNode() as { removeChild: (arg0: unknown) => void }).removeChild(var2.getNode());
            }
            arg0.field_1277 = null;
        }
        for (let var3 = 0; var3 < this.field_1334.length; var3++) {
            if (this.field_1334[var3].method_1260() === arg1) {
                this.field_1334[var3].destroy();
                this.field_1334.splice(var3, 1);
                var3--;
            }
        }
        if (arg0.field_1326 !== undefined) {
            arg0.field_1326.cancel();
            arg0.field_1326 = undefined;
        }
        arg0.field_1325 = null;
        arg0.field_1324 = field_3739;
    }

    // 858 obf: bootstrap.bft._ivf
    method_1328(arg0: Location[]): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            arg0[var1].destroy();
        }
        arg0.length = 0;
    }

    // 858 obf: bootstrap.bft._ivh
    applyAddLocation(arg0: {
        // 858 obf: bootstrap._qbv
        getCustomisation: () => unknown;

        // 858 obf: bootstrap._baf
        getType: () => unknown;

        // 858 obf: bootstrap._qbp
        getTileX: () => number;

        // 858 obf: bootstrap._qbr
        getTileZ: () => number;

        // 858 obf: bootstrap._qbt
        setType: (arg0: number) => void;

        // 858 obf: bootstrap._ftz
        getLevel: () => unknown;

        // 858 obf: bootstrap._fsl
        getShape: () => unknown;

        // 858 obf: bootstrap._fsj
        getAngle: () => unknown;
    }): {} | null;
    applyAddLocation(
        this: LocationContainer,
        arg0: {
            // 858 obf: bootstrap._qbv
            getCustomisation: () => unknown;

            // 858 obf: bootstrap._baf
            getType: () => unknown;

            // 858 obf: bootstrap._qbp
            getTileX: () => number;

            // 858 obf: bootstrap._qbr
            getTileZ: () => number;

            // 858 obf: bootstrap._qbt
            setType: (arg0: number) => void;

            // 858 obf: bootstrap._ftz
            getLevel: () => unknown;

            // 858 obf: bootstrap._fsl
            getShape: () => unknown;

            // 858 obf: bootstrap._fsj
            getAngle: () => unknown;
        }
    ): {} | null {
        if (arg0.getCustomisation() === undefined) {
            const var1 = this.method_1332(arg0);
            if (var1 !== undefined) {
                this.method_1329(arg0, null, false);
                return var1;
            }
        }
        this.method_1329(arg0, null, true);
        const var2 = new GraphNode();
        const var3 = arg0.getType();
        const var4 = arg0.getTileX();
        const var5 = arg0.getTileZ();
        arg0.setType(-1);
        const var6 = new (
            Location as (new (
                arg0_2: typeof var2,
                arg1: LocationContainer,
                arg2: unknown,
                arg3: number,
                arg4: typeof var3,
                arg5: unknown,
                arg6: unknown,
                arg7: boolean,
                arg8: boolean,
                arg9: number,
                arg10: number,
                arg11: number,
                arg12: number,
                arg13: undefined,
                arg14: undefined,
                arg15: undefined,
                arg16: undefined,
                arg17: undefined,
                arg18: typeof arg0,
                arg19: unknown
            ) => Location) &
                typeof Location
        )(
            var2,
            this,
            this.getWorld(),
            arg0.getLevel() as number,
            var3,
            arg0.getShape(),
            arg0.getAngle(),
            arg0.getShape() === LocShape.WALL_L,
            false,
            var4,
            var5,
            (var4 % MapConstants.TILES_PER_SQUARE) - this.tileX$1!,
            (var5 % MapConstants.TILES_PER_SQUARE) - this.tileZ$1!,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            arg0,
            arg0.getCustomisation()
        );
        var2.setEntity(var6);
        this.field_1332.push(var6);
        (this.getNode() as { addChild: (arg0: GraphNode) => void }).addChild(var2);
        var6.method_1098(LODLevel.MAX);
        this.method_1100(1);
        return var6;
    }

    // 858 obf: bootstrap.bft._ivi
    applyRemoveLocation(
        arg0: {
            // 858 obf: bootstrap._baf
            getType: () => number;

            // 858 obf: bootstrap._ftz
            getLevel: () => unknown;

            // 858 obf: bootstrap._qbp
            getTileX: () => unknown;

            // 858 obf: bootstrap._qbr
            getTileZ: () => unknown;

            // 858 obf: bootstrap._fsl
            getShape: () => unknown;
        },
        arg1: unknown
    ): undefined {
        this.method_1329(arg0, arg1, true);
        if (this.method_1329(arg0, arg1, false)) {
            return;
        } else {
            this.method_1330(arg0);
        }
    }

    // 858 obf: bootstrap.bft._ivj
    method_1329(
        arg0: {
            // 858 obf: bootstrap._ftz
            getLevel: () => unknown;

            // 858 obf: bootstrap._qbp
            getTileX: () => unknown;

            // 858 obf: bootstrap._qbr
            getTileZ: () => unknown;

            // 858 obf: bootstrap._fsl
            getShape: () => unknown;
        },
        arg1: unknown,
        arg2: boolean
    ): boolean {
        for (let var1 = 0; var1 < this.field_1332.length; var1++) {
            const var2 = this.field_1332[var1];
            if (var2 !== arg1 && this.doesRequestMatchLocation(arg0, var2)) {
                if (arg2 && !var2.method_1261()) {
                    continue;
                }
                var2.destroy();
                (this.getNode() as { removeChild: (arg0: unknown) => void }).removeChild(var2.getNode());
                this.field_1332.splice(var1, 1);
                return true;
            }
        }
        return false;
    }

    // 858 obf: bootstrap.bft._ivl
    method_1330(arg0: {
        // 858 obf: bootstrap._baf
        getType: () => number;

        // 858 obf: bootstrap._ftz
        getLevel: () => unknown;

        // 858 obf: bootstrap._qbp
        getTileX: () => unknown;

        // 858 obf: bootstrap._qbr
        getTileZ: () => unknown;

        // 858 obf: bootstrap._fsl
        getShape: () => unknown;
    }): boolean {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  getNode: () => unknown;
                  method_1260: () => number;
                  destroy: () => void;
                  build: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_1312: (arg0: unknown) => unknown; method_1313: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1096: () => number;
                  isHidden: () => unknown;
                  unhide: () => void;
              };
        for (let var3 = 0; var3 < this.field_1331.length; var3++) {
            var2 = this.field_1331[var3];
            if (!var2.isHidden() && (var1 === -1 || var1 === var2.getID()) && this.doesRequestMatchLocation(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var4 = 0; var4 < this.field_1333.length; var4++) {
            var2 = this.field_1333[var4] as Location;
            if (!var2.isHidden() && (var1 === -1 || var1 === var2.getID()) && this.doesRequestMatchLocation(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var5 = 0; var5 < this.field_1334.length; var5++) {
            var2 = this.field_1334[var5];
            if (!var2.isHidden() && (var1 === -1 || var1 === (var2 as typeof var2 & { getID: () => number }).getID()) && (this.doesRequestMatchLocation as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.doesRequestMatchLocation)(arg0, var2)) {
                (var2 as typeof var2 & { hide: () => void }).hide();
                return true;
            }
        }
        for (let var6 = field_3738.length - 1; var6 >= 0; var6--) {
            if (this.method_1331(arg0, this.field_1335[field_3738[var6]])) {
                return true;
            }
        }
        return false;
    }

    // 858 obf: bootstrap.bft._ivm
    method_1331(
        arg0: {
            // 858 obf: bootstrap._baf
            getType: () => unknown;

            // 858 obf: bootstrap._ftz
            getLevel: () => unknown;

            // 858 obf: bootstrap._qbp
            getTileX: () => unknown;

            // 858 obf: bootstrap._qbr
            getTileZ: () => unknown;

            // 858 obf: bootstrap._fsl
            getShape: () => unknown;
        },
        arg1: {
            // 858 obf: bootstrap._iuc
            field_1277: { method_1143: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): boolean {
        if (arg1.field_1277 !== null) {
            for (let var1 = 0; var1 < arg1.field_1277.length; var1++) {
                const var2 = arg1.field_1277[var1].method_1143(
                    arg0.getType(),
                    arg0.getLevel(),
                    arg0.getTileX(),
                    arg0.getTileZ(),
                    arg0.getShape()
                );
                if (var2) {
                    return true;
                }
            }
        }
        return false;
    }

    // 858 obf: bootstrap.bft._ivn
    method_1332(arg0: {
        // 858 obf: bootstrap._baf
        getType: () => unknown;

        // 858 obf: bootstrap._ftz
        getLevel: () => unknown;

        // 858 obf: bootstrap._qbp
        getTileX: () => unknown;

        // 858 obf: bootstrap._qbr
        getTileZ: () => unknown;

        // 858 obf: bootstrap._fsl
        getShape: () => unknown;
    }): {} | null | undefined {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  getNode: () => unknown;
                  method_1260: () => number;
                  destroy: () => void;
                  build: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_1312: (arg0: unknown) => unknown; method_1313: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1096: () => number;
                  isHidden: () => unknown;
                  unhide: () => void;
              };
        for (let var3 = 0; var3 < this.field_1331.length; var3++) {
            var2 = this.field_1331[var3];
            if (var2.isHidden() && var1 === var2.getID() && this.doesRequestMatchLocation(arg0, var2)) {
                var2.unhide();
                return var2;
            }
        }
        for (let var4 = 0; var4 < this.field_1333.length; var4++) {
            var2 = this.field_1333[var4] as Location;
            if (var2.isHidden() && var1 === var2.getID() && this.doesRequestMatchLocation(arg0, var2)) {
                var2.unhide();
                return var2;
            }
        }
        for (let var5 = 0; var5 < this.field_1334.length; var5++) {
            var2 = this.field_1334[var5];
            if (var2.isHidden() && var1 === (var2 as typeof var2 & { getID: () => unknown }).getID() && (this.doesRequestMatchLocation as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.doesRequestMatchLocation)(arg0, var2)) {
                var2.unhide();
                return var2;
            }
        }
        for (let var6 = field_3738.length - 1; var6 >= 0; var6--) {
            const var7 = this.method_1333(arg0, this.field_1335[field_3738[var6]]);
            if (var7 !== undefined) {
                return var7;
            }
        }
        return undefined;
    }

    // 858 obf: bootstrap.bft._ivo
    method_1333(
        arg0: {
            // 858 obf: bootstrap._baf
            getType: () => unknown;

            // 858 obf: bootstrap._ftz
            getLevel: () => unknown;

            // 858 obf: bootstrap._qbp
            getTileX: () => unknown;

            // 858 obf: bootstrap._qbr
            getTileZ: () => unknown;

            // 858 obf: bootstrap._fsl
            getShape: () => unknown;
        },
        arg1: {
            // 858 obf: bootstrap._iuc
            field_1277: { method_1144: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): unknown {
        if (arg1.field_1277 !== null) {
            for (let var1 = 0; var1 < arg1.field_1277.length; var1++) {
                const var2 = arg1.field_1277[var1].method_1144(
                    arg0.getType(),
                    arg0.getLevel(),
                    arg0.getTileX(),
                    arg0.getTileZ(),
                    arg0.getShape()
                );
                if (var2) {
                    return var2;
                }
            }
        }
        return undefined;
    }

    // 858 obf: bootstrap.bft._ivq
    doesRequestMatchLocation(
        arg0: {
            // 858 obf: bootstrap._ftz
            getLevel: () => unknown;

            // 858 obf: bootstrap._qbp
            getTileX: () => unknown;

            // 858 obf: bootstrap._qbr
            getTileZ: () => unknown;

            // 858 obf: bootstrap._fsl
            getShape: () => unknown;
        },
        arg1: Location
    ): boolean {
        const var1 = arg1.getCoord();
        return (
            arg0.getLevel() === arg1.getLevel() &&
            arg0.getTileX() === var1.x &&
            arg0.getTileZ() === var1.z &&
            arg0.getShape() === arg1.getShape()
        );
    }

    // 858 obf: bootstrap.bft._ivr
    method_1334(
        arg0: {
            // 858 obf: bootstrap._gwe
            field_851: ArrayLike<number>;
        },
        arg1: {
            // 858 obf: bootstrap._gwe
            field_851: ArrayLike<number>;
        }
    ): void {
        this.method_1335(arg0, arg1);
        for (let var1 = field_3738.length - 1; var1 >= 0; var1--) {
            this.method_1336(arg0, arg1, this.field_1335[field_3738[var1]]);
        }
    }

    // 858 obf: bootstrap.bft._ivt
    method_1335(
        arg0: {
            // 858 obf: bootstrap._gwe
            field_851: ArrayLike<number>;
        },
        arg1: {
            // 858 obf: bootstrap._gwe
            field_851: ArrayLike<number>;
        }
    ): void {
        for (let var1 = 0; var1 < this.field_1332.length; var1++) {
            const var2 = this.field_1332[var1];
            (var2.getNode() as { getTranslation: (arg0: Float32Array<ArrayBuffer>) => void }).getTranslation(field_3748);
            if (field_3748[0] >= arg0.field_851[0] && field_3748[0] <= arg1.field_851[0] && field_3748[2] >= arg0.field_851[2] && field_3748[2] <= arg1.field_851[2]) {
                var2.destroy();
                (this.getNode() as { removeChild: (arg0: unknown) => void }).removeChild(var2.getNode());
                this.field_1332.splice(var1, 1);
                var1--;
            }
        }
        for (let var3 = 0; var3 < this.field_1334.length; var3++) {
            const var4 = this.field_1334[var3];
            if (!var4.isHidden()) {
                continue;
            }
            (var4.getNode() as { getTranslation: (arg0: Float32Array<ArrayBuffer>) => void }).getTranslation(field_3748);
            if (field_3748[0] >= arg0.field_851[0] && field_3748[0] <= arg1.field_851[0] && field_3748[2] >= arg0.field_851[2] && field_3748[2] <= arg1.field_851[2]) {
                var4.unhide();
            }
        }
    }

    // 858 obf: bootstrap.bft._ivv
    method_1336(
        arg0: {
            // 858 obf: bootstrap._gwe
            field_851: ArrayLike<number>;
        },
        arg1: {
            // 858 obf: bootstrap._gwe
            field_851: ArrayLike<number>;
        },
        arg2: {
            // 858 obf: bootstrap._iuc
            field_1277: { method_1145: (arg0: { field_851: unknown }, arg1: { field_851: unknown }) => void }[] | null;
        }
    ): void {
        if (arg2.field_1277 !== null) {
            for (let var1 = 0; var1 < arg2.field_1277.length; var1++) {
                arg2.field_1277[var1].method_1145(arg0, arg1);
            }
        }
    }

    // 858 obf: bootstrap.bft._ivw
    applyAnimateLocation(arg0: {
        // 858 obf: bootstrap._nts
        getSeq: () => unknown;

        // 858 obf: bootstrap._qca
        getDelay: () => number;

        // 858 obf: bootstrap._qbt
        setType: (arg0: unknown) => void;

        // 858 obf: bootstrap._qbv
        getCustomisation: () => unknown;

        // 858 obf: bootstrap._baf
        getType: () => unknown;

        // 858 obf: bootstrap._qbp
        getTileX: () => number;

        // 858 obf: bootstrap._qbr
        getTileZ: () => number;

        // 858 obf: bootstrap._ftz
        getLevel: () => unknown;

        // 858 obf: bootstrap._fsl
        getShape: () => unknown;

        // 858 obf: bootstrap._fsj
        getAngle: () => unknown;
    }): boolean {
        const var1 = this.findRequestLocation(arg0);
        if (var1 === null) {
            return true;
        }
        if (var1.isDynamic()) {
            var1.setAnimation(arg0.getSeq(), arg0.getDelay());
        } else {
            arg0.setType(var1.getID());
            const var2 = this.applyAddLocation(arg0);
            if (!(var2 as { isDynamic: () => unknown }).isDynamic()) {
                throw new Error('1158 ');
            }
            (var2 as { setAnimation: (arg0: unknown, arg1: number) => void }).setAnimation(arg0.getSeq(), arg0.getDelay());
        }
        return true;
    }

    // 858 obf: bootstrap.bft._ivy
    findRequestLocation(arg0: {
        // 858 obf: bootstrap._ftz
        getLevel: () => unknown;

        // 858 obf: bootstrap._qbp
        getTileX: () => unknown;

        // 858 obf: bootstrap._qbr
        getTileZ: () => unknown;

        // 858 obf: bootstrap._fsl
        getShape: () => unknown;
    }): Location | null {
        let var1: Location | null = null;
        var1 = this.findRequestLocationInList(this.field_1331, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.findRequestLocationInList(this.field_1332, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.findRequestLocationInList(this.field_1333 as Location[], arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = (
            this.findRequestLocationInList as ((arg0_2: unknown, arg1: typeof arg0) => Location | null) &
                typeof this.findRequestLocationInList
        )(this.field_1334, arg0);
        if (var1 !== null) {
            return var1;
        }
        for (let var2 = field_3738.length - 1; var2 >= 0; var2--) {
            var1 = this.method_1337(this.field_1335[field_3738[var2]], arg0) as Location | null;
            if (var1 !== null) {
                return var1;
            }
        }
        return null;
    }

    // 858 obf: bootstrap.bft._ivz
    findRequestLocationInList(
        arg0: Location[],
        arg1: {
            // 858 obf: bootstrap._ftz
            getLevel: () => unknown;

            // 858 obf: bootstrap._qbp
            getTileX: () => unknown;

            // 858 obf: bootstrap._qbr
            getTileZ: () => unknown;

            // 858 obf: bootstrap._fsl
            getShape: () => unknown;
        }
    ): Location | null {
        if (arg0 === null) {
            return null;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            if (this.doesRequestMatchLocation(arg1, arg0[var1])) {
                return arg0[var1];
            }
        }
        return null;
    }

    // 858 obf: bootstrap.bft._iwb
    method_1337(
        arg0: {
            // 858 obf: bootstrap._iuc
            field_1277: { method_1146: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown }[] | null;
        },
        arg1: {
            // 858 obf: bootstrap._ftz
            getLevel: () => unknown;

            // 858 obf: bootstrap._qbp
            getTileX: () => unknown;

            // 858 obf: bootstrap._qbr
            getTileZ: () => unknown;

            // 858 obf: bootstrap._fsl
            getShape: () => unknown;
        }
    ): unknown {
        if (arg0.field_1277 !== null) {
            for (let var1 = 0; var1 < arg0.field_1277.length; var1++) {
                const var2 = arg0.field_1277[var1].method_1146(arg1.getLevel(), arg1.getTileX(), arg1.getTileZ(), arg1.getShape());
                if (var2 !== undefined) {
                    return var2;
                }
            }
        }
        return null;
    }

    // 858 obf: bootstrap.bft._iwc
    method_1274(arg0: number[]): { patchOrigin: number[]; rotation: unknown; width: number; length: number } | undefined {
        const var1 = arg0[0] - this.squareX! * MapConstants.FINE_PER_SQUARE;
        const var2 = arg0[2] - this.squareZ! * MapConstants.FINE_PER_SQUARE;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            field_3748[0] = var1 - this.waterPatches![var3].patchOrigin[0];
            field_3748[1] = 0;
            field_3748[2] = var2 - this.waterPatches![var3].patchOrigin[2];
            quat4.multiplyVec3(quat4.conjugate(this.waterPatches![var3].rotation, field_3749), field_3748);
            if (Math.abs(field_3748[0]) > this.waterPatches![var3].width / 2) {
                continue;
            }
            if (Math.abs(field_3748[2]) > this.waterPatches![var3].length / 2) {
                continue;
            }
            return this.waterPatches![var3];
        }
        return undefined;
    }

    // 858 obf: bootstrap.bft._iwd
    method_1338(): void {
        const var1 = (this.getWorld() as { getHeightMap: () => unknown }).getHeightMap();
        for (let var2 = 0; var2 < field_3738.length; var2++) {
            const var3 = this.field_1335[field_3738[var2]];
            if (var3.field_1277 === null) {
                continue;
            }
            for (let var4 = 0; var4 < var3.field_1260.length; var4++) {
                const var5 = var3.field_1260[var4];
                const var6 = var5.field_1281;
                const var7 = this.squareX! * MapConstants.TILES_PER_SQUARE + (var6 as { x: number }).x;
                const var8 = this.squareZ! * MapConstants.TILES_PER_SQUARE + (var6 as { z: number }).z;
                if ((var6 as { config: { method_1134: (arg0: unknown, arg1: boolean) => unknown } }).config.method_1134((var6 as { shape: unknown }).shape, !(var6 as { field_1275: unknown }).field_1275)) {
                    (
                        var1 as {
                            method_1135: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown) => void;
                        }
                    ).method_1135(
                        (var6 as { level: unknown }).level,
                        var7,
                        var8,
                        (var6 as { config: { getLocWidth: (arg0: unknown) => unknown } }).config.getLocWidth(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { config: { getLocLength: (arg0: unknown) => unknown } }).config.getLocLength(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { config: { method_1272: (arg0: unknown) => number } }).config.method_1272(
                            (var6 as { shape: unknown }).shape
                        ) === 0
                            ? var5.field_1337
                            : (var6 as { config: { method_1272: (arg0: unknown) => unknown } }).config.method_1272(
                                  (var6 as { shape: unknown }).shape
                              )
                    );
                }
            }
        }
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 858 obf: bootstrap.bft.a
class LocationContainerAInstanceImpl {
    // 858 obf: bootstrap.bft.a._iup
    readonly field_1281: unknown;
    // 858 obf: bootstrap.bft.a._fsd
    field_1103: unknown;
    // 858 obf: bootstrap.bft.a._iuq
    field_1282: { renderModel: { decRefCount: () => void } } | null;
    // 858 obf: bootstrap.bft.a._iur
    field_1337: number;
    // 858 obf: bootstrap.bft.a.height
    height: number | undefined;
    // 858 obf: bootstrap.bft.a._fsw
    field_1216: boolean | undefined;
    // 858 obf: bootstrap.bft.a._hvv
    contourHeights: unknown;
    // 858 obf: bootstrap.bft.a._frn
    field_1230: number;

    // 858 obf: bootstrap.bft.a.<init>
    constructor(
        arg0: {
            // 858 obf: bootstrap._dtt
            config: {
                method_1264: () => unknown;
                getLocWidth: (arg0: unknown) => number;
                getLocLength: (arg0: unknown) => number;
                method_1267: (
                    arg0: { getTileLink: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_1310: () => number;
                method_1311: () => number;
            };
            // 858 obf: bootstrap.level
            level: unknown;
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap._bnu
            z: number;
            // 858 obf: bootstrap._dtv
            angle: unknown;
            // 858 obf: bootstrap._frn
            field_1230: number;
            // 858 obf: bootstrap._zw
            field_1126: unknown;
            // 858 obf: bootstrap._dtu
            shape: number;
        },
        arg1: unknown
    ) {
        this.field_1281 = arg0;
        this.field_1103 = arg1;
        this.field_1282 = null;
        this.field_1337 = 0;
        this.height = undefined;
        this.field_1216 = undefined;
        this.contourHeights = undefined;
        this.field_1230 = -1;
    }

    // 858 obf: bootstrap.bft.a._iut
    method_1339(): void {
        if (this.field_1282 !== undefined && this.field_1282 !== null) {
            this.field_1282.renderModel.decRefCount();
        }
        this.field_1282 = null;
        this.height = undefined;
        this.field_1216 = undefined;
        this.contourHeights = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
