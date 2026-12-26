import type { AssetTransferBuffer } from '../../AssetTransferBuffer';

import { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { GraphNode } from '../../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../../math/primitives/AABB';
import { CoordFine } from '../../../../shared/movement/CoordFine';
import { LODLevel } from '../../../lod/LODLevel';
import { CombinedLocation } from '../../../scene/entities/CombinedLocation';
import { Location } from '../../../scene/entities/Location';
import { AssetJob2 } from '../../AssetJob2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { WorkerJobType2 } from '../../WorkerJobType2';
import { BuildCombinedLocationWorker } from './BuildCombinedLocationWorker';

// 858 obf: bootstrap.cbv.b
const field_3691 = CoordFine();
// 858 obf: bootstrap.cbv.c
const field_3692 = new Array<{ method_1283: () => number }>(PointLightConstants.MAX_MODEL_POINTLIGHTS);
const BuildCombinedLocationMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2, 'runFirst' | 'serializeForTransfer' | 'method_1159' | 'method_1160'> = AssetJob2;
// 858 obf: bootstrap.cbv
export class BuildCombinedLocationMain extends BuildCombinedLocationMainBase {
    // 858 obf: bootstrap.cbv._ftf
    field_1105: number;
    // 858 obf: bootstrap.cbv._bg
    field_33: unknown;
    // 858 obf: bootstrap.cbv._nqs
    field_1279: {
        getWorld: () => {
            getHeightMap: () => unknown;
            method_1125: () => { isLinkBelow: (arg0: number, arg1: number) => unknown };
            method_1273: (arg0: CoordFine, arg1: { method_1283: unknown }[], arg2: boolean) => number;
        };
        method_1284: () => number;
        method_1285: () => number;
        getNode: () => { addChild: (arg0: GraphNode) => void };
        method_1274: (arg0: Float32Array) => unknown;
    };
    // 858 obf: bootstrap.cbv._nqu
    field_1280: {
        field_1281: {
            config: {
                method_87: () => number;
                getLocWidth: (arg0?: number) => number;
                getLocLength: (arg0?: number) => number;
                method_1134: (arg0: number, arg1: boolean) => boolean;
                method_1272: (arg0: number) => number;
                getOffset: () => unknown[];
                method_1267: (arg0: { isLinkBelow: unknown }, arg1: number, arg2: number, arg3: number, arg4: number) => number;
                getActive: () => boolean;
                method_1287: () => boolean;
                getAnim: () => unknown;
                isShadowed: (arg0: number) => boolean;
                method_1271: () => boolean;
                getHillChangeMode: () => number;
                getHillChangeValue: () => number;
                getBackgroundSound: () => number;
                method_1083: () => number;
                getBackgroundSoundVolume: () => number;
                getBackgroundSoundRange: () => number;
                getBackgroundSoundSize: () => number;
                method_1088: () => number;
                method_1089: () => number;
                method_1090: () => number;
                method_1091: () => number;
                getBackgroundSoundRandom: () => unknown[];
                getBackgroundSoundMinDelay: () => number;
                getBackgroundSoundMaxDelay: () => number;
                method_1082: () => number;
                method_1084: () => number;
                method_1085: () => number;
                method_1086: () => number;
                method_1087: () => number;
            };
            angle: number;
            x: number;
            z: number;
            level: number;
            shape: number;
            field_1275: unknown;
            field_1126: number;
            field_1215: unknown;
            field_1230: number;
            field_1219: number;
            field_1220: unknown;
        };
        field_1282: {
            renderModel: {
                method_542: () => boolean;
                getAABB: () => { getMaxPoint: unknown };
                serializeToPacket: (arg0: {
                    p1: unknown;
                    getPos: unknown;
                    setPos: unknown;
                    p4: unknown;
                    p2: unknown;
                    p3: unknown;
                    pFloat: unknown;
                }) => void;
            };
        };
        height: number;
        field_1216: unknown;
        contourHeights: { floorHeights: number[][]; ceilingHeights: number[][] };
    }[];
    // 858 obf: bootstrap.cbv._cvc
    squareX: number;
    // 858 obf: bootstrap.cbv._cvd
    squareZ: number;
    // 858 obf: bootstrap.cbv._nqw
    field_1283: boolean;
    // 858 obf: bootstrap.cbv._nqy
    field_1284: Packet | undefined;

    // 858 obf: bootstrap.cbv.<init>
    constructor(
        arg0: number,
        arg1: number,
        arg2: unknown,
        arg3: {
            // 858 obf: bootstrap._fuf
            getWorld: () => {
                getHeightMap: () => unknown;
                method_1125: () => { isLinkBelow: (arg0: unknown, arg1: unknown) => unknown };
                method_1273: (arg0: CoordFine, arg1: { method_1283: unknown }[], arg2: boolean) => number;
            };

            // 858 obf: bootstrap._iue
            method_1284: () => number;

            // 858 obf: bootstrap._iuf
            method_1285: () => number;

            // 858 obf: bootstrap._fts
            getNode: () => { addChild: (arg0: GraphNode) => void };

            // 858 obf: bootstrap._iwc
            method_1274: (arg0: unknown) => unknown;
        },
        arg4: {
            field_1281: {
                config: {
                    method_87: () => number;
                    getLocWidth: (arg0?: number) => number;
                    getLocLength: (arg0?: number) => number;
                    method_1134: (arg0: number, arg1: boolean) => boolean;
                    method_1272: (arg0: number) => number;
                    getOffset: () => unknown[];
                    method_1267: (arg0: { isLinkBelow: unknown }, arg1: number, arg2: number, arg3: number, arg4: number) => number;
                    getActive: () => boolean;
                    method_1287: () => boolean;
                    getAnim: () => unknown;
                    isShadowed: (arg0: number) => boolean;
                    method_1271: () => boolean;
                    getHillChangeMode: () => number;
                    getHillChangeValue: () => number;
                    getBackgroundSound: () => number;
                    method_1083: () => number;
                    getBackgroundSoundVolume: () => number;
                    getBackgroundSoundRange: () => number;
                    getBackgroundSoundSize: () => number;
                    method_1088: () => number;
                    method_1089: () => number;
                    method_1090: () => number;
                    method_1091: () => number;
                    getBackgroundSoundRandom: () => unknown[];
                    getBackgroundSoundMinDelay: () => number;
                    getBackgroundSoundMaxDelay: () => number;
                    method_1082: () => number;
                    method_1084: () => number;
                    method_1085: () => number;
                    method_1086: () => number;
                    method_1087: () => number;
                };
                angle: number;
                x: number;
                z: number;
                level: number;
                shape: number;
                field_1275: unknown;
                field_1126: number;
                field_1215: unknown;
                field_1230: number;
                field_1219: number;
                field_1220: unknown;
            };
            field_1282: {
                renderModel: {
                    method_542: () => boolean;
                    getAABB: () => { getMaxPoint: unknown };
                    serializeToPacket: (arg0: {
                        p1: unknown;
                        getPos: unknown;
                        setPos: unknown;
                        p4: unknown;
                        p2: unknown;
                        p3: unknown;
                        pFloat: unknown;
                    }) => void;
                };
            };
            height: number;
            field_1216: unknown;
            contourHeights: { floorHeights: number[][]; ceilingHeights: number[][] };
        }[],
        arg5: number,
        arg6: number,
        arg7: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1424 ');
        }
        super(WorkerJobType2.BUILD_COMBINED_LOCATION, AssetWorkerMessage2.BUILD_COMBINED_LOCATION, arg0);
        this.field_1105 = arg1;
        this.field_33 = arg2;
        this.field_1279 = arg3;
        this.field_1280 = arg4;
        this.squareX = arg5;
        this.squareZ = arg6;
        this.field_1283 = arg7;
        this.field_1284 = undefined;
    }

    // 858 obf: bootstrap.cbv._nra
    method_1286(): Packet | undefined {
        return this.field_1284;
    }

    // 858 obf: bootstrap.cbv._dpv
    runFirst(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 858 obf: bootstrap.cbv._dpw
    serializeForTransfer(arg0: AssetTransferBuffer | Packet): void {
        arg0.p1(this.field_1105);
        let var1 = 0;
        const var2 = {};
        let var3 = 0;
        const var4 = arg0.getPos();
        arg0.setPos(var4 + 2);
        const var5 = this.field_1279.getWorld();
        const var6 = var5.getHeightMap();
        const var7 = var5.method_1125();
        for (let var8 = 0; var8 < this.field_1280.length; var8++) {
            const var9 = this.field_1280[var8];
            const var10 = var9.field_1281;
            if (var9.field_1282 === undefined || var9.field_1282.renderModel === undefined) {
                continue;
            }
            if (var9.field_1282.renderModel.method_542()) {
                continue;
            }
            const var11 = var10.config.getLocWidth(var10.angle) * MapConstants.FINE_PER_TILE;
            const var12 = var10.config.getLocLength(var10.angle) * MapConstants.FINE_PER_TILE;
            const var13 = this.squareX * MapConstants.FINE_PER_SQUARE + var10.x * MapConstants.FINE_PER_TILE + var11 / 2;
            const var14 = this.squareZ * MapConstants.FINE_PER_SQUARE + var10.z * MapConstants.FINE_PER_TILE + var12 / 2;
            const var15 = this.squareX * MapConstants.TILES_PER_SQUARE + var10.x;
            const var16 = this.squareZ * MapConstants.TILES_PER_SQUARE + var10.z;
            let var17 = var10.level;
            if (var7.isLinkBelow(var15, var16)) {
                var17++;
            }
            let var18 = 0;
            if (var10.config.method_1134(var10.shape, !var10.field_1275)) {
                const var19 = var10.config.method_1272(var10.shape);
                var18 = var19 === 0 ? (var9.field_1282.renderModel.getAABB().getMaxPoint as () => number[])()[1] : var19;
            }
            arg0.p4(var10.field_1126);
            arg0.p1(var10.level);
            arg0.p1(var17);
            arg0.p1(var10.x - this.field_1279.method_1284());
            arg0.p1(var10.z - this.field_1279.method_1285());
            const var20 = var10.config.getOffset();
            arg0.p2(
                (var10.x - this.field_1279.method_1284()) * MapConstants.FINE_PER_TILE +
                    var11 / 2 +
                    ((var20 === null ? 0 : var20[0]) as number)
            );
            arg0.p2(var9.height);
            arg0.p2((var20 === null ? 0 : var20[1]) as number);
            arg0.p2(
                (var10.z - this.field_1279.method_1285()) * MapConstants.FINE_PER_TILE +
                    var12 / 2 +
                    ((var20 === null ? 0 : var20[2]) as number)
            );
            arg0.p2(var15);
            arg0.p2(var16);
            arg0.p3(var13);
            arg0.p3(var14);
            arg0.p2(var11);
            arg0.p2(var12);
            arg0.p2(var18);
            arg0.p1(var10.shape);
            arg0.p1(var10.angle);
            arg0.p1(var10.field_1275 ? 1 : 0);
            const var21 = var10.config.method_1267(var7, var10.level, var15, var16, var10.angle);
            arg0.p1(var21 ?? -1);
            arg0.p1(var10.config.getActive() || var10.config.method_1287() ? 1 : 0);
            arg0.p1(var10.config.getAnim() ? 1 : 0);
            arg0.p1(var10.config.isShadowed(var10.shape) ? 1 : 0);
            arg0.p1(var10.field_1215 ? 1 : 0);
            arg0.p1(var10.config.method_1271() ? 1 : 0);
            arg0.p1(var10.field_1230);
            arg0.p1(var10.config.getHillChangeMode());
            arg0.p2(var10.config.getHillChangeValue());
            arg0.p1(var9.field_1216 ? 1 : 0);
            if (var9.contourHeights !== undefined) {
                const var22 = var9.contourHeights;
                if (var22.floorHeights !== undefined) {
                    arg0.p1(1);
                    arg0.p1(var22.floorHeights.length);
                    arg0.p1(var22.floorHeights[0].length);
                    for (let var23 = 0; var23 < var22.floorHeights.length; var23++) {
                        for (let var24 = 0; var24 < var22.floorHeights[0].length; var24++) {
                            arg0.p2(var22.floorHeights[var23][var24]);
                        }
                    }
                } else {
                    arg0.p1(0);
                }
                if (var22.ceilingHeights !== undefined) {
                    arg0.p1(1);
                    arg0.p1(var22.ceilingHeights.length);
                    arg0.p1(var22.ceilingHeights[0].length);
                    for (let var25 = 0; var25 < var22.ceilingHeights.length; var25++) {
                        for (let var26 = 0; var26 < var22.ceilingHeights[0].length; var26++) {
                            arg0.p2(var22.ceilingHeights[var25][var26]);
                        }
                    }
                } else {
                    arg0.p1(0);
                }
            } else {
                arg0.p2(0);
            }
            arg0.p2(var10.field_1219);
            arg0.p1(var10.field_1220 ? 1 : 0);
            field_3691.level = var10.level;
            field_3691.field_851[0] = var13;
            field_3691.field_851[1] = var9.height;
            field_3691.field_851[2] = var14;
            let var27 = var5.method_1273(field_3691, field_3692, false);
            if (var27 === -1) {
                var27 = 0;
            }
            arg0.p1(var27);
            for (let var28 = 0; var28 < var27; var28++) {
                arg0.p2(field_3692[var28].method_1283());
            }
            arg0.p2(var10.config.getLocWidth());
            arg0.p2(var10.config.getLocLength());
            arg0.p2(var10.config.getBackgroundSound());
            arg0.p1(var10.config.method_1083());
            arg0.p2(var10.config.getBackgroundSoundVolume());
            arg0.p2(var10.config.getBackgroundSoundRange());
            arg0.p2(var10.config.getBackgroundSoundSize());
            arg0.p1(var10.config.method_1088());
            arg0.p2(var10.config.method_1089());
            arg0.p2(var10.config.method_1090());
            arg0.pFloat(var10.config.method_1091());
            const var29 = var10.config.getBackgroundSoundRandom();
            if (var29 !== undefined) {
                arg0.p1(var29.length);
                for (let var30 = 0; var30 < var29.length; var30++) {
                    arg0.p2(var29[var30] as number);
                }
                arg0.p3(var10.config.getBackgroundSoundMinDelay());
                arg0.p3(var10.config.getBackgroundSoundMaxDelay());
                arg0.p1(var10.config.method_1082());
                arg0.p1(var10.config.method_1084());
                arg0.p2(var10.config.method_1085());
                arg0.p2(var10.config.method_1086());
                arg0.pFloat(var10.config.method_1087());
            } else {
                arg0.p1(0);
            }
            const var31 = var10.shape | ((var10.field_1215 ? 1 : 0) << 8) | (var10.field_1126 << 9);
            if ((var2 as typeof var2 & unknown[])[var31] === undefined) {
                (
                    var2 as typeof var2 &
                        {
                            method_542: () => unknown;
                            getAABB: () => { getMaxPoint: unknown };
                            serializeToPacket: (arg0: {
                                p1: unknown;
                                getPos: unknown;
                                setPos: unknown;
                                p4: unknown;
                                p2: unknown;
                                p3: unknown;
                                pFloat: unknown;
                            }) => void;
                        }[]
                )[var31] = var9.field_1282.renderModel;
                var3++;
            }
            var1++;
        }
        const var32 = arg0.getPos();
        arg0.setPos(var4);
        arg0.p2(var1);
        arg0.setPos(var32);
        arg0.p2(var3);
        for (const var33 in var2) {
            (arg0.p4 as ((arg0: string) => void) & typeof arg0.p4)(var33);
            (
                var2 as typeof var2 &
                    Record<
                        string,
                        {
                            serializeToPacket: (arg0: {
                                // 858 obf: bootstrap._ggr
                                p1: (arg0: number) => void;

                                // 858 obf: bootstrap._jde
                                getPos: () => number;

                                // 858 obf: bootstrap._jdc
                                setPos: (arg0: number) => void;

                                // 858 obf: bootstrap._jdn
                                p4: (arg0: number) => void;

                                // 858 obf: bootstrap._ggs
                                p2: (arg0: number) => void;

                                // 858 obf: bootstrap._jdl
                                p3: (arg0: number) => void;

                                // 858 obf: bootstrap._jdu
                                pFloat: (arg0: number) => void;
                            }) => void;
                        }
                    >
            )[var33].serializeToPacket(arg0);
        }
    }

    // 858 obf: bootstrap.cbv._dpx
    method_1159(arg0: Packet): BuildCombinedLocationWorker {
        this.serializeForTransfer(arg0);
        arg0.setPos(0);
        return new BuildCombinedLocationWorker(arg0);
    }

    // 858 obf: bootstrap.cbv._dpy
    method_1160(arg0: Packet | undefined, arg1: number): { field_1277: CombinedLocation[]; field_1278: Location[] } {
        let var1: ModelRT7;

        if (this.field_1283) {
            this.field_1284 = new Packet(arg1);
            arg0!.gArrayBuffer(this.field_1284.getData(), 0, arg1);
            arg0 = this.field_1284;
            arg0.setPos(0);
        }

        const var3 = this.field_1279.getWorld();
        const var4 = var3.getHeightMap();
        const var5 = new Array<CombinedLocation>(arg0!.g2());
        for (let var6 = 0; var6 < var5.length; var6++) {
            const var7 = arg0!.g1() === 1;
            const var8 = arg0!.g1() === 1;
            const var9 = arg0!.g1() === 1;
            const var10 = arg0!.g1() === 1;
            const var11 = arg0!.g2();
            const var12: Uint32Array = new Uint32Array(var11);
            for (let var13 = 0; var13 < var11; var13++) {
                var12[var13] = arg0!.g2();
            }
            const var14 = arg0!.g2();
            const var15 = new Array<unknown>(var14);
            for (let var16 = 0; var16 < var14; var16++) {
                const var17 = (var15[var16] = {});
                (var17 as typeof var17 & { field_1250: number }).field_1250 = arg0!.g2();
                const var18: Float32Array = new Float32Array(3);
                var18[0] = arg0!.g3();
                var18[1] = arg0!.g3();
                var18[2] = arg0!.g3();
                (var17 as typeof var17 & { field_1251: Float32Array<ArrayBufferLike> }).field_1251 = var18;
                (var17 as typeof var17 & { field_1236: number }).field_1236 = arg0!.g2();
                (var17 as typeof var17 & { field_1237: number }).field_1237 = arg0!.g2();
                (var17 as typeof var17 & { field_1238: number }).field_1238 = arg0!.g2();
                (var17 as typeof var17 & { field_1239: number }).field_1239 = arg0!.g2();
                (var17 as typeof var17 & { field_1240: number }).field_1240 = arg0!.g2();
                (var17 as typeof var17 & { field_1252: number }).field_1252 = arg0!.g1();
                (var17 as typeof var17 & { field_1253: number }).field_1253 = arg0!.g1();
                (var17 as typeof var17 & { field_1254: number }).field_1254 = arg0!.g2();
                (var17 as typeof var17 & { field_1255: number }).field_1255 = arg0!.g2();
                (var17 as typeof var17 & { field_1256: number }).field_1256 = arg0!.gFloat();
            }
            const var19 = arg0!.g2();
            const var20 = new Array<unknown>(var19);
            for (let var21 = 0; var21 < var19; var21++) {
                const var22 = (var20[var21] = {});
                const var23 = arg0!.g1();
                (var22 as typeof var22 & { bgsound_random: Uint32Array<ArrayBuffer> }).bgsound_random = new Uint32Array(var23);
                for (let var24 = 0; var24 < var23; var24++) {
                    (var22 as typeof var22 & { bgsound_random: number[] }).bgsound_random[var24] = arg0!.g2();
                }
                (var22 as typeof var22 & { bgsound_mindelay: number }).bgsound_mindelay = arg0!.g3();
                (var22 as typeof var22 & { bgsound_maxdelay: number }).bgsound_maxdelay = arg0!.g3();
                const var25: Float32Array = new Float32Array(3);
                var25[0] = arg0!.g3();
                var25[1] = arg0!.g3();
                var25[2] = arg0!.g3();
                (var22 as typeof var22 & { field_1251: Float32Array<ArrayBufferLike> }).field_1251 = var25;
                (var22 as typeof var22 & { field_1236: number }).field_1236 = arg0!.g2();
                (var22 as typeof var22 & { field_1237: number }).field_1237 = arg0!.g2();
                (var22 as typeof var22 & { field_1238: number }).field_1238 = arg0!.g2();
                (var22 as typeof var22 & { field_1239: number }).field_1239 = arg0!.g2();
                (var22 as typeof var22 & { field_1240: number }).field_1240 = arg0!.g2();
                (var22 as typeof var22 & { field_1252: number }).field_1252 = arg0!.g1();
                (var22 as typeof var22 & { field_1253: number }).field_1253 = arg0!.g1();
                (var22 as typeof var22 & { field_1254: number }).field_1254 = arg0!.g2();
                (var22 as typeof var22 & { field_1255: number }).field_1255 = arg0!.g2();
                (var22 as typeof var22 & { field_1256: number }).field_1256 = arg0!.gFloat();
            }
            const var26 = arg0!.g2();
            const var27 = new Array<{ active: unknown; field_1126: number; config: unknown }>(var26);
            for (let var28 = 0; var28 < var26; var28++) {
                const var29 = (var27[var28] = {} as { active: boolean; field_1126: number; config: unknown });
                (var29 as typeof var29 & { field_557: number }).field_557 = arg0!.g4();
                (var29 as typeof var29 & { level: number }).level = arg0!.g1s();
                (var29 as typeof var29 & { field_1124: number }).field_1124 = arg0!.g1();
                (var29 as typeof var29 & { field_1103: number }).field_1103 = arg0!.g1s();
                if ((var29 as typeof var29 & { field_1103: number }).field_1103 === -1) {
                    (var29 as typeof var29 & { field_1103: unknown }).field_1103 = undefined;
                }
                const var30 = arg0!.g2();
                const var31 = arg0!.g2();
                const var32 = arg0!.g2();
                (var29 as typeof var29 & { aabb: unknown }).aabb = AABB({ serialisedPacket: arg0 });
                const var33 = new Float32Array(3);
                var33[0] = arg0!.g2();
                var33[1] = arg0!.g2();
                var33[2] = arg0!.g2();
                (var29 as typeof var29 & { field_1125: Float32Array<ArrayBuffer> }).field_1125 = var33;
                const var34 = arg0!.g1();
                const var35 = arg0!.g1();
                var29.active = arg0!.g1() === 1;
                if (var29.active) {
                    var29.field_1126 = arg0!.g4();
                    (var29 as typeof var29 & { tileX$0: number }).tileX$0 = var31;
                    (var29 as typeof var29 & { tileZ$0: number }).tileZ$0 = var32;
                    (var29 as typeof var29 & { shape: number }).shape = arg0!.g1();
                    (var29 as typeof var29 & { angle: number }).angle = arg0!.g1();
                    (var29 as typeof var29 & { field_1114: boolean }).field_1114 = arg0!.g1() === 1;
                    (var29 as typeof var29 & { field_1115: number }).field_1115 = var30;
                }
                (var29 as typeof var29 & { field_1123: boolean }).field_1123 = arg0!.g1() === 1;
                if (var30 !== 0) {
                    (
                        var4 as {
                            method_1135: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => void;
                        }
                    ).method_1135((var29 as typeof var29 & { field_1124: unknown }).field_1124, var31, var32, var34, var35, var30);
                }
            }
            _nsg: for (let var36 = 0; var36 < var27.length; var36++) {
                const var37 = var27[var36];
                if (var37.active) {
                    const var38 = var37.field_1126;
                    for (let var39 = 0; var39 < this.field_1280.length; var39++) {
                        if (this.field_1280[var39].field_1281.config.method_87() === var38) {
                            var37.config = this.field_1280[var39].field_1281.config;
                            continue _nsg;
                        }
                    }
                }
            }
            const var40 = new GraphNode();
            this.field_1279.getNode().addChild(var40);
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_33,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_1283
            );
            var5[var6] = new (
                CombinedLocation as (new (
                    arg0: unknown,
                    arg1: typeof var40,
                    arg2: unknown,
                    arg3: typeof var3,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: boolean,
                    arg8: typeof var1,
                    arg9: typeof var15,
                    arg10: typeof var20,
                    arg11: unknown,
                    arg12: unknown,
                    arg13: typeof var27
                ) => CombinedLocation) &
                    typeof CombinedLocation
            )(
                this.field_33,
                var40,
                this.field_1279,
                var3,
                var7,
                var8,
                var9,
                var10,
                var1,
                var15,
                var20,
                (var3 as typeof var3 & { method_1288: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_1288(var12),
                this.field_1279.method_1274(var40.getWorldTranslation()),
                var27
            );
            var40.setEntity(var5[var6]);
        }
        const var41 = new Array<Location>(arg0!.g2());

        const var2: {
            // 858 obf: bootstrap.cbv._iuc
            field_1277: CombinedLocation[];
            // 858 obf: bootstrap.cbv._nsi
            field_1278: Location[];
        } = {
            field_1277: var5,
            field_1278: var41
        };

        for (let var42 = 0; var42 < var41.length; var42++) {
            const var43 = arg0!.g1s();
            let var44: number | undefined = arg0!.g1s();
            if (var44 === -1) {
                var44 = undefined;
            }
            const var45 = arg0!.g4();
            const var46 = arg0!.g1() === 1;
            const var47 = arg0!.g1();
            const var48 = arg0!.g1();
            const var49 = arg0!.g1() === 1;
            const var50 = arg0!.g2();
            const var51 = arg0!.g1() === 1;
            const var52 = arg0!.g2();
            const var53 = arg0!.g2();
            const var54 = arg0!.g1();
            const var55 = arg0!.g1();
            const var56: Uint32Array = new Uint32Array(var55);
            for (let var57 = 0; var57 < var55; var57++) {
                var56[var57] = arg0!.g2();
            }
            const var58 = new GraphNode();
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_33,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_1283
            );
            const var59 = (var41[var42] = new Location(
                var58,
                this.field_1279,
                var3,
                var43,
                var45,
                var47,
                var48,
                var49,
                var46,
                var52,
                var53,
                var52 - this.squareX * MapConstants.TILES_PER_SQUARE - this.field_1279.method_1284(),
                var53 - this.squareZ * MapConstants.TILES_PER_SQUARE - this.field_1279.method_1285(),
                var44,
                (var3 as typeof var3 & { method_1288: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_1288(var56),
                var50,
                var51,
                var1
            ));
            var59.method_1098(LODLevel.MAX);
            var59.method_1259(var54);
            var58.setEntity(var59);
        }
        return var2;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
