import type { Packet } from '../../../../../bytepacking/Packet';
import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 858 obf: bootstrap.bk.d
const field_3687 = {};
// 858 obf: bootstrap.bk.c
const field_3688 = quat4.create();
// 858 obf: bootstrap.bk.b
const field_3689 = vec3.create();
// 858 obf: bootstrap.bk.a
const field_3690 = new Float32Array([0, 1, 0]);

// 858 obf: bootstrap.bk
export class BuildCombinedLocationWorker {
    // 858 obf: bootstrap.bk._xdc
    field_1273!: {
        field_1257: boolean;
        field_1258: unknown;
        field_1121: unknown;
        field_1114: unknown;
        field_1259: number[];
        level: number;
        field_1124: number;
        field_1103: number;
        active: unknown;
        bgsound: number;
        field_1233: number;
        field_1234: number;
        field_1235: number;
        field_1236: unknown;
        field_1237: unknown;
        field_1238: unknown;
        field_1239: unknown;
        field_1240: unknown;
        field_1241: unknown;
        field_1242: unknown;
        field_1243: unknown;
        field_1244: unknown;
        field_1245: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_1246: unknown;
        field_1247: unknown;
        field_1248: unknown;
        field_1249: unknown;
    }[];
    // 858 obf: bootstrap.bk._xes
    field_1274!: ModelRT7[];
    // 858 obf: bootstrap.bk._ftf
    field_1105: number;
    // 858 obf: bootstrap.bk.name
    name!: string;

    // 858 obf: bootstrap.bk.<init>
    constructor(arg0: Packet) {
        this.field_1105 = LODLevel.NONE;
        this.method_1275(arg0);
    }

    // 858 obf: bootstrap.bk._nnz
    method_1275(arg0: Packet): void {
        this.field_1105 = arg0.g1();
        const var1 = arg0.g2();
        this.field_1273 = new Array<{
            // 858 obf: bootstrap._xeu
            field_1257: boolean;
            // 858 obf: bootstrap._xdq
            field_1258: unknown;
            // 858 obf: bootstrap._hfw
            field_1121: unknown;
            // 858 obf: bootstrap._dtw
            field_1114: unknown;
            // 858 obf: bootstrap._xdy
            field_1259: number[];
            // 858 obf: bootstrap.level
            level: number;
            // 858 obf: bootstrap._nrz
            field_1124: number;
            // 858 obf: bootstrap._fsd
            field_1103: number;
            // 858 obf: bootstrap._haj
            active: unknown;
            // 858 obf: bootstrap._xea
            bgsound: number;
            // 858 obf: bootstrap._xdn
            field_1233: number;
            // 858 obf: bootstrap._xdi
            field_1234: number;
            // 858 obf: bootstrap._xdp
            field_1235: number;
            // 858 obf: bootstrap._nre
            field_1236: unknown;
            // 858 obf: bootstrap._nrg
            field_1237: unknown;
            // 858 obf: bootstrap._nri
            field_1238: unknown;
            // 858 obf: bootstrap._nrk
            field_1239: unknown;
            // 858 obf: bootstrap._nrm
            field_1240: unknown;
            // 858 obf: bootstrap._xeb
            field_1241: unknown;
            // 858 obf: bootstrap._xed
            field_1242: unknown;
            // 858 obf: bootstrap._xef
            field_1243: unknown;
            // 858 obf: bootstrap._xeh
            field_1244: unknown;
            // 858 obf: bootstrap._xei
            field_1245: unknown;
            // 858 obf: bootstrap._nru
            bgsound_random: { length: number };
            // 858 obf: bootstrap._nrv
            bgsound_mindelay: unknown;
            // 858 obf: bootstrap._nrx
            bgsound_maxdelay: unknown;
            // 858 obf: bootstrap._xek
            field_1246: unknown;
            // 858 obf: bootstrap._xem
            field_1247: unknown;
            // 858 obf: bootstrap._xeo
            field_1248: unknown;
            // 858 obf: bootstrap._xeq
            field_1249: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_1273[var2] = {} as {
                field_1257: boolean;
                field_1258: boolean;
                field_1121: boolean;
                field_1114: boolean;
                field_1259: number[];
                level: number;
                field_1124: number;
                field_1103: number;
                active: boolean;
                bgsound: number;
                field_1233: number;
                field_1234: number;
                field_1235: number;
                field_1236: number;
                field_1237: number;
                field_1238: number;
                field_1239: number;
                field_1240: number;
                field_1241: number;
                field_1242: number;
                field_1243: number;
                field_1244: number;
                field_1245: number;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_1246: number;
                field_1247: number;
                field_1248: number;
                field_1249: number;
            });
            (var3 as typeof var3 & { field_1126: number }).field_1126 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_1124 = arg0.g1();
            (var3 as typeof var3 & { field_1262: number }).field_1262 = arg0.g1();
            (var3 as typeof var3 & { field_1263: number }).field_1263 = arg0.g1();
            (var3 as typeof var3 & { field_1264: number }).field_1264 = arg0.g2s();
            var3.field_1234 = arg0.g2s();
            (var3 as typeof var3 & { field_1265: number }).field_1265 = arg0.g2s();
            (var3 as typeof var3 & { field_1266: number }).field_1266 = arg0.g2s();
            (var3 as typeof var3 & { tileX$0: number }).tileX$0 = arg0.g2();
            (var3 as typeof var3 & { tileZ$0: number }).tileZ$0 = arg0.g2();
            var3.field_1233 = arg0.g3();
            var3.field_1235 = arg0.g3();
            (var3 as typeof var3 & { locationWidth: number }).locationWidth = arg0.g2();
            (var3 as typeof var3 & { locationLength: number }).locationLength = arg0.g2();
            (var3 as typeof var3 & { field_1115: number }).field_1115 = arg0.g2();
            (var3 as typeof var3 & { shape: number }).shape = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_1275: boolean }).field_1275 = arg0.g1() === 1;
            var3.field_1114 = !(var3 as typeof var3 & { field_1275: unknown }).field_1275;
            var3.field_1103 = arg0.g1s();
            if (var3.field_1103 === -1) {
                (var3.field_1103 as number | undefined) = undefined;
            }
            var3.active = arg0.g1() === 1;
            var3.field_1258 = arg0.g1() === 1;
            var3.field_1121 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_1215: boolean }).field_1215 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_1261: boolean }).field_1261 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_1230: number }).field_1230 = arg0.g1();
            (var3 as typeof var3 & { hillChangeMode: number }).hillChangeMode = arg0.g1();
            (var3 as typeof var3 & { hillChangeValue: number }).hillChangeValue = arg0.g2s();
            (var3 as typeof var3 & { field_1216: boolean }).field_1216 = arg0.g1() === 1;
            if (arg0.g1() === 1) {
                (var3 as typeof var3 & { contourHeights: unknown }).contourHeights = {};
                (var3 as typeof var3 & { contourHeights: { floorHeights: Int32Array<ArrayBufferLike>[] } }).contourHeights.floorHeights =
                    new Array<Int32Array>(arg0.g1());
                const var4 = arg0.g1();
                for (
                    let var5 = 0;
                    var5 <
                    (var3 as typeof var3 & { contourHeights: { floorHeights: { length: number } } }).contourHeights.floorHeights.length;
                    var5++
                ) {
                    (var3 as typeof var3 & { contourHeights: { floorHeights: Int32Array<ArrayBuffer>[] } }).contourHeights.floorHeights[
                        var5
                    ] = new Int32Array(var4);
                    for (let var6 = 0; var6 < var4; var6++) {
                        (var3 as typeof var3 & { contourHeights: { floorHeights: number[][] } }).contourHeights.floorHeights[var5][var6] =
                            arg0.g2s();
                    }
                }
            }
            if (arg0.g1() === 1) {
                if ((var3 as typeof var3 & { contourHeights: unknown }).contourHeights === undefined) {
                    (var3 as typeof var3 & { contourHeights: unknown }).contourHeights = {};
                }
                (
                    var3 as typeof var3 & { contourHeights: { ceilingHeights: Int32Array<ArrayBufferLike>[] } }
                ).contourHeights.ceilingHeights = new Array<Int32Array>(arg0.g1());
                const var7 = arg0.g1();
                for (
                    let var8 = 0;
                    var8 <
                    (var3 as typeof var3 & { contourHeights: { ceilingHeights: { length: number } } }).contourHeights.ceilingHeights.length;
                    var8++
                ) {
                    (var3 as typeof var3 & { contourHeights: { ceilingHeights: Int32Array<ArrayBuffer>[] } }).contourHeights.ceilingHeights[
                        var8
                    ] = new Int32Array(var7);
                    for (let var9 = 0; var9 < var7; var9++) {
                        (var3 as typeof var3 & { contourHeights: { ceilingHeights: number[][] } }).contourHeights.ceilingHeights[var8][
                            var9
                        ] = arg0.g2s();
                    }
                }
            }
            (var3 as typeof var3 & { field_1219: number }).field_1219 = arg0.g2();
            (var3 as typeof var3 & { field_1220: boolean }).field_1220 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_1259 = new Array<number>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_1259[var11] = arg0.g2();
                }
            }
            var3.field_1236 = arg0.g2();
            var3.field_1237 = arg0.g2();
            var3.bgsound = arg0.g2();
            var3.field_1241 = arg0.g1();
            var3.field_1238 = arg0.g2();
            var3.field_1239 = arg0.g2();
            var3.field_1240 = arg0.g2();
            var3.field_1242 = arg0.g1();
            var3.field_1243 = arg0.g2();
            var3.field_1244 = arg0.g2();
            var3.field_1245 = arg0.gFloat();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: number[] }).bgsound_random[var13] = arg0.g2();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_1276: number }).field_1276 = arg0.g1();
                var3.field_1246 = arg0.g1();
                var3.field_1247 = arg0.g2();
                var3.field_1248 = arg0.g2();
                var3.field_1249 = arg0.gFloat();
            }
        }
        const var14 = arg0.g2();
        this.field_1274 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_1274[var16] = new ModelRT7(
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0
            );
        }
        {
            this.name = '';
        }
    }

    // 858 obf: bootstrap.bk._ibj
    method_1276(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 858 obf: bootstrap.bk._ibm
    method_1277(arg0?: unknown, arg1?: unknown): void {}

    // 858 obf: bootstrap.bk._pk
    service(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 858 obf: bootstrap.bk._xet
    method_1278(arg0: {
        // 858 obf: bootstrap._dtu
        shape: number;
        // 858 obf: bootstrap._fse
        field_1215: unknown;
        // 858 obf: bootstrap._zw
        field_1126: number;
    }): number {
        return arg0.shape | ((arg0.field_1215 ? 1 : 0) << 8) | (arg0.field_1126 << 9);
    }

    // 858 obf: bootstrap.bk._dpw
    serializeForTransfer(arg0: AssetTransferBuffer): void {
        const var1 = new Array<{
            // 858 obf: bootstrap.level
            level: number;
            // 858 obf: bootstrap._nrz
            field_1124: number;
            // 858 obf: bootstrap._fsd
            field_1103: number;
            // 858 obf: bootstrap._qih
            primaryTextureAtlasID: number;
            // 858 obf: bootstrap._qij
            secondaryTextureAtlasID: number;
            // 858 obf: bootstrap._jtp
            field_1120: unknown;
            // 858 obf: bootstrap._jtr
            field_1119: unknown;
            // 858 obf: bootstrap._hfw
            field_1121: unknown;
            // 858 obf: bootstrap._dtw
            field_1114: unknown;
            // 858 obf: bootstrap._xdy
            field_1259: number[];
            // 858 obf: bootstrap._boj
            faceCount: number;
            // 858 obf: bootstrap._itl
            field_1260: {
                field_1261: unknown;
                level: number;
                field_1262: number;
                field_1263: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_1257: boolean;
                field_1219: number;
                field_1220: unknown;
                field_1216: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_1264: number;
                field_1234: number;
                field_1265: number;
                field_1266: number;
                field_1124: number;
                field_1103: number;
                field_1115: number;
                tileX$0: number;
                tileZ$0: number;
                locationWidth: number;
                locationLength: number;
                active: unknown;
                field_1126: number;
                field_1114: unknown;
            }[];
            // 858 obf: bootstrap._jtt
            field_1267: {
                field_1250: number;
                field_1251: Float32Array;
                field_1236: unknown;
                field_1237: unknown;
                field_1238: unknown;
                field_1239: unknown;
                field_1240: unknown;
                field_1252: unknown;
                field_1253: unknown;
                field_1254: unknown;
                field_1255: unknown;
                field_1256: unknown;
            }[];
            // 858 obf: bootstrap._jtv
            field_1268: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_1251: Float32Array;
                field_1236: unknown;
                field_1237: unknown;
                field_1238: unknown;
                field_1239: unknown;
                field_1240: unknown;
                field_1252: unknown;
                field_1253: unknown;
                field_1254: unknown;
                field_1255: unknown;
                field_1256: unknown;
            }[];
            // 858 obf: bootstrap._xex
            field_1269: number;
            // 858 obf: bootstrap._xey
            field_1270: number;
        }>(0);
        const var2 = new Array<{
            // 858 obf: bootstrap._fsw
            field_1216: boolean;
            // 858 obf: bootstrap._hwc
            hillChangeMode: number;
            // 858 obf: bootstrap._hvv
            contourHeights: unknown;
            // 858 obf: bootstrap._dtv
            angle: number;
            // 858 obf: bootstrap.level
            level: number;
            // 858 obf: bootstrap._fsd
            field_1103: number;
            // 858 obf: bootstrap._zw
            field_1126: number;
            // 858 obf: bootstrap._dtw
            field_1114: unknown;
            // 858 obf: bootstrap._dtu
            shape: number;
            // 858 obf: bootstrap._fse
            field_1215: unknown;
            // 858 obf: bootstrap._fqu
            field_1219: number;
            // 858 obf: bootstrap._fqw
            field_1220: unknown;
            // 858 obf: bootstrap._hxg
            tileX$0: number;
            // 858 obf: bootstrap._hxi
            tileZ$0: number;
            // 858 obf: bootstrap._frn
            field_1230: number;
            // 858 obf: bootstrap._xdy
            field_1259: number[];
        }>(0);
        for (let var3 = 0; var3 < this.field_1273.length; var3++) {
            const var4 = this.field_1273[var3];
            const var5 = (this.method_1278 as ((arg0: typeof var4) => number) & typeof this.method_1278)(var4);
            const var6 = this.field_1274[var5];
            if (var6 === undefined) {
                throw new Error('1784 ');
            }
            const var7 = var6.method_533()!.getPrimaryTextureAtlasID();
            const var8 = var6.method_533()!.getSecondaryTextureAtlasID();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_534();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_522: unknown }).field_522) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_1257 = true;
            if (var4.field_1258) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_1257 = false;
            }
            let var13 = false;
            for (let var14 = 0; var14 < var1.length; var14++) {
                const var15 = var1[var14];
                if (var7 !== -1 && var15.primaryTextureAtlasID !== -1 && var7 !== var15.primaryTextureAtlasID) {
                    continue;
                }
                if (var8 !== -1 && var15.secondaryTextureAtlasID !== -1 && var8 !== var15.secondaryTextureAtlasID) {
                    continue;
                }
                if (var4.field_1121 !== var15.field_1121) {
                    continue;
                }
                if (var4.field_1114 !== var15.field_1114) {
                    continue;
                }
                if (var4.field_1259 !== undefined) {
                    const var16 = new Array<number>(0);
                    _xew: for (let var17 = 0; var17 < var4.field_1259.length; var17++) {
                        if (var15.field_1259 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_1259.length; var18++) {
                                if (var15.field_1259[var18] === var4.field_1259[var17]) {
                                    continue _xew;
                                }
                            }
                        }
                        var16.push(var4.field_1259[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_1259 !== undefined && var16.length > PointLightConstants.MAX_MODEL_POINTLIGHTS - var15.field_1259.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_1259 === undefined) {
                                var15.field_1259 = new Array<number>(1);
                                var15.field_1259[0] = var16[var19];
                            } else {
                                var15.field_1259.push(var16[var19]);
                            }
                        }
                    }
                }
                if ((var9 + var15.faceCount) * 3 > 65535) {
                    continue;
                }
                var15.faceCount += var9;
                if (var15.primaryTextureAtlasID === -1) {
                    var15.primaryTextureAtlasID = var7;
                }
                if (var15.secondaryTextureAtlasID === -1) {
                    var15.secondaryTextureAtlasID = var8;
                }
                (var15.field_1260.push as ((arg0: typeof var4) => number) & typeof var15.field_1260.push)(var4);
                this.method_1279(var4, var15.field_1267, var15.field_1268);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    field_1250: number;
                    field_1251: Float32Array;
                    field_1236: unknown;
                    field_1237: unknown;
                    field_1238: unknown;
                    field_1239: unknown;
                    field_1240: unknown;
                    field_1252: unknown;
                    field_1253: unknown;
                    field_1254: unknown;
                    field_1255: unknown;
                    field_1256: unknown;
                }>(0);
                const var21 = new Array<{
                    // 858 obf: bootstrap._nru
                    bgsound_random: unknown;
                    // 858 obf: bootstrap._nrv
                    bgsound_mindelay: unknown;
                    // 858 obf: bootstrap._nrx
                    bgsound_maxdelay: unknown;
                    // 858 obf: bootstrap._nrc
                    field_1251: Float32Array;
                    // 858 obf: bootstrap._nre
                    field_1236: unknown;
                    // 858 obf: bootstrap._nrg
                    field_1237: unknown;
                    // 858 obf: bootstrap._nri
                    field_1238: unknown;
                    // 858 obf: bootstrap._nrk
                    field_1239: unknown;
                    // 858 obf: bootstrap._nrm
                    field_1240: unknown;
                    // 858 obf: bootstrap._nrn
                    field_1252: unknown;
                    // 858 obf: bootstrap._nro
                    field_1253: unknown;
                    // 858 obf: bootstrap._nrq
                    field_1254: unknown;
                    // 858 obf: bootstrap._nrr
                    field_1255: unknown;
                    // 858 obf: bootstrap._nrs
                    field_1256: unknown;
                }>(0);
                this.method_1279(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_1124: var4.field_1124,
                    field_1103: var4.field_1103,
                    primaryTextureAtlasID: var7,
                    secondaryTextureAtlasID: var8,
                    field_1120: var6.method_547(),
                    field_1119: var6.method_546(),
                    field_1121: var4.field_1121,
                    field_1114: var4.field_1114,
                    field_1259: var4.field_1259,
                    faceCount: var9,
                    field_1260: [var4],
                    field_1267: var20,
                    field_1268: var21,
                    field_1269: var4.active ? 1 : 0,
                    field_1270: var4.field_1257 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_1280(var1, arg0);
        this.method_1281(var2, arg0);
    }

    // 858 obf: bootstrap.bk._xfa
    method_1279(
        arg0: {
            // 858 obf: bootstrap._xea
            bgsound: number;
            // 858 obf: bootstrap._xdn
            field_1233: number;
            // 858 obf: bootstrap._xdi
            field_1234: number;
            // 858 obf: bootstrap._xdp
            field_1235: number;
            // 858 obf: bootstrap._nre
            field_1236: unknown;
            // 858 obf: bootstrap._nrg
            field_1237: unknown;
            // 858 obf: bootstrap._nri
            field_1238: unknown;
            // 858 obf: bootstrap._nrk
            field_1239: unknown;
            // 858 obf: bootstrap._nrm
            field_1240: unknown;
            // 858 obf: bootstrap._xeb
            field_1241: unknown;
            // 858 obf: bootstrap._xed
            field_1242: unknown;
            // 858 obf: bootstrap._xef
            field_1243: unknown;
            // 858 obf: bootstrap._xeh
            field_1244: unknown;
            // 858 obf: bootstrap._xei
            field_1245: unknown;
            // 858 obf: bootstrap._nru
            bgsound_random?: { length: number };
            // 858 obf: bootstrap._nrv
            bgsound_mindelay: unknown;
            // 858 obf: bootstrap._nrx
            bgsound_maxdelay: unknown;
            // 858 obf: bootstrap._xek
            field_1246: unknown;
            // 858 obf: bootstrap._xem
            field_1247: unknown;
            // 858 obf: bootstrap._xeo
            field_1248: unknown;
            // 858 obf: bootstrap._xeq
            field_1249: unknown;
        },
        arg1: {
            field_1250: number;
            field_1251: Float32Array;
            field_1236: unknown;
            field_1237: unknown;
            field_1238: unknown;
            field_1239: unknown;
            field_1240: unknown;
            field_1252: unknown;
            field_1253: unknown;
            field_1254: unknown;
            field_1255: unknown;
            field_1256: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_1251: Float32Array;
            field_1236: unknown;
            field_1237: unknown;
            field_1238: unknown;
            field_1239: unknown;
            field_1240: unknown;
            field_1252: unknown;
            field_1253: unknown;
            field_1254: unknown;
            field_1255: unknown;
            field_1256: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_1233;
            var1[1] = arg0.field_1234;
            var1[2] = arg0.field_1235;
            const var2 = {
                field_1250: arg0.bgsound,
                field_1251: var1,
                field_1236: arg0.field_1236,
                field_1237: arg0.field_1237,
                field_1238: arg0.field_1238,
                field_1239: arg0.field_1239,
                field_1240: arg0.field_1240,
                field_1252: arg0.field_1241,
                field_1253: arg0.field_1242,
                field_1254: arg0.field_1243,
                field_1255: arg0.field_1244,
                field_1256: arg0.field_1245
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_1233;
            var3[1] = arg0.field_1234;
            var3[2] = arg0.field_1235;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_1251: var3,
                field_1236: arg0.field_1236,
                field_1237: arg0.field_1237,
                field_1238: arg0.field_1238,
                field_1239: arg0.field_1239,
                field_1240: arg0.field_1240,
                field_1252: arg0.field_1241,
                field_1253: arg0.field_1246,
                field_1254: arg0.field_1247,
                field_1255: arg0.field_1248,
                field_1256: arg0.field_1249
            };
            arg2.push(var4);
        }
    }

    // 858 obf: bootstrap.bk._xfc
    method_1280(
        arg0: {
            field_1260: {
                field_1261: unknown;
                level: number;
                field_1262: number;
                field_1263: number;
                angle: number;
                shape: number;
                inRemoveRoofArea: unknown;
                field_1257: boolean;
                field_1219: number;
                field_1220: unknown;
                field_1216: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_1264: number;
                field_1234: number;
                field_1265: number;
                field_1266: number;
                field_1124: number;
                field_1103: number;
                field_1115: number;
                tileX$0: number;
                tileZ$0: number;
                locationWidth: number;
                locationLength: number;
                active: unknown;
                field_1126: number;
                field_1114: unknown;
            }[];
            field_1121: unknown;
            field_1114: unknown;
            field_1259: number[];
            field_1267: {
                field_1250: number;
                field_1251: Float32Array;
                field_1236: unknown;
                field_1237: unknown;
                field_1238: unknown;
                field_1239: unknown;
                field_1240: unknown;
                field_1252: unknown;
                field_1253: unknown;
                field_1254: unknown;
                field_1255: unknown;
                field_1256: unknown;
            }[];
            field_1268: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_1251: Float32Array;
                field_1236: unknown;
                field_1237: unknown;
                field_1238: unknown;
                field_1239: unknown;
                field_1240: unknown;
                field_1252: unknown;
                field_1253: unknown;
                field_1254: unknown;
                field_1255: unknown;
                field_1256: unknown;
            }[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos(var1 + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_1260.length);
            const var6 = new Array<{
                // 858 obf: bootstrap._haj
                active: boolean;
                // 858 obf: bootstrap._zw
                field_1126: number;
                // 858 obf: bootstrap._dtu
                shape: number;
                // 858 obf: bootstrap._dtv
                angle: number;
                // 858 obf: bootstrap._dtw
                field_1114: unknown;
                // 858 obf: bootstrap._nsf
                field_1123: boolean;
                // 858 obf: bootstrap._nry
                field_557: number;
                // 858 obf: bootstrap.level
                level: number;
                // 858 obf: bootstrap._nrz
                field_1124: number;
                // 858 obf: bootstrap._fsd
                field_1103: number;
                // 858 obf: bootstrap._dtx
                field_1115: number;
                // 858 obf: bootstrap._hxg
                tileX$0: number;
                // 858 obf: bootstrap._hxi
                tileZ$0: number;
                // 858 obf: bootstrap._gwp
                aabb: {
                    serializeToPacket: (arg0: AssetTransferBuffer) => void;
                };
                // 858 obf: bootstrap._nsd
                field_1125: Float32Array;
                // 858 obf: bootstrap._xfe
                field_1271: number;
                // 858 obf: bootstrap._xfg
                field_1272: number;
            }>(var4.field_1260.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_1260.length; var8++) {
                const var9 = var4.field_1260[var8];
                if (var9.field_1261) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_1274[(this.method_1278 as ((arg0: typeof var9) => number) & typeof this.method_1278)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_1262 << 3) |
                    (var9.field_1263 << 9) |
                    (var9.angle << 15) |
                    (var9.shape << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_1257 ? 1 : 0) << 23);
                const var13 = new (
                    ModelRT7 as (new (
                        arg0: undefined,
                        arg1: undefined,
                        arg2: undefined,
                        arg3: undefined,
                        arg4: typeof var10,
                        arg5: undefined,
                        arg6: undefined,
                        arg7: number
                    ) => ModelRT7) &
                        typeof ModelRT7
                )(undefined, undefined, undefined, undefined, var10, undefined, undefined, var12);
                (
                    LocShape.method_1258 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_3687
                    ) => ReturnType<typeof LocShape.method_1258>) &
                        typeof LocShape.method_1258
                )(var9.shape, var9.angle, var9.field_1219, var9.field_1220 as boolean, field_3687);
                if ((field_3687 as typeof field_3687 & { field_1210: number }).field_1210 !== (var9.angle * Math.PI) / 2) {
                    var13.rotate(
                        quat4.fromAngleAxis(field_3690, (field_3687 as typeof field_3687 & { field_1210: number }).field_1210, field_3688),
                        true
                    );
                } else if (var9.angle !== 0) {
                    var13.zoneAngle(var9.angle, true);
                }

                if (var9.field_1216 === false && var9.hillChangeMode !== HillChange.field_396 && var9.contourHeights !== undefined) {
                    (this.method_1282 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_1282)(
                        var9,
                        var13,
                        0
                    );
                }
                field_3689[0] = var9.field_1264 + (field_3687 as typeof field_3687 & { field_1211: number }).field_1211;
                field_3689[1] = var9.field_1234 + var9.field_1265;
                field_3689[2] = var9.field_1266 + (field_3687 as typeof field_3687 & { field_1212: number }).field_1212;
                var13.translate(field_3689);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 858 obf: bootstrap._haj
                          active: boolean;
                          // 858 obf: bootstrap._zw
                          field_1126: number;
                          // 858 obf: bootstrap._dtu
                          shape: number;
                          // 858 obf: bootstrap._dtv
                          angle: number;
                          // 858 obf: bootstrap._dtw
                          field_1114: unknown;
                          // 858 obf: bootstrap._nsf
                          field_1123: boolean;
                          // 858 obf: bootstrap._nry
                          field_557: number;
                          // 858 obf: bootstrap.level
                          level: number;
                          // 858 obf: bootstrap._nrz
                          field_1124: number;
                          // 858 obf: bootstrap._fsd
                          field_1103: number;
                          // 858 obf: bootstrap._dtx
                          field_1115: number;
                          // 858 obf: bootstrap._hxg
                          tileX$0: number;
                          // 858 obf: bootstrap._hxi
                          tileZ$0: number;
                          // 858 obf: bootstrap._gwp
                          aabb: {
                              serializeToPacket: (arg0: AssetTransferBuffer) => void;
                          };
                          // 858 obf: bootstrap._nsd
                          field_1125: Float32Array;
                          // 858 obf: bootstrap._xfe
                          field_1271: number;
                          // 858 obf: bootstrap._xfg
                          field_1272: number;
                      }
                    | {
                          field_557: number;
                          level: number;
                          field_1124: number;
                          field_1103: number;
                          field_1115: number;
                          tileX$0: number;
                          tileZ$0: number;
                          aabb: {
                              serializeToPacket: (arg0: {
                                  getPos: () => number;
                                  setPos: (arg0: number) => void;
                                  p1: (arg0: number) => void;
                                  p2: (arg0: number) => void;
                                  p3: (arg0: number) => void;
                                  pFloat: (arg0: number) => void;
                                  p4: (arg0: number) => void;
                              }) => void;
                          };
                          field_1125: Float32Array<ArrayBuffer>;
                          field_1271: number;
                          field_1272: number;
                      }) = {
                    field_557: var12,
                    level: var9.level,
                    field_1124: var9.field_1124,
                    field_1103: var9.field_1103,
                    field_1115: var9.field_1115,
                    tileX$0: var9.tileX$0,
                    tileZ$0: var9.tileZ$0,
                    aabb: (
                        var13.getAABB() as {
                            serialize: () => {
                                serializeToPacket: (arg0: {
                                    getPos: () => number;
                                    setPos: (arg0: number) => void;
                                    p1: (arg0: number) => void;
                                    p2: (arg0: number) => void;
                                    p3: (arg0: number) => void;
                                    pFloat: (arg0: number) => void;
                                    p4: (arg0: number) => void;
                                }) => void;
                            };
                        }
                    ).serialize(),
                    field_1125: vec3.create(field_3689),
                    field_1271: var9.locationWidth / MapConstants.FINE_PER_TILE,
                    field_1272: var9.locationLength / MapConstants.FINE_PER_TILE
                };
                if (var9.active) {
                    var6[var8 - var7].active = true;
                    var6[var8 - var7].field_1126 = var9.field_1126;
                    var6[var8 - var7].shape = var9.shape;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_1114 = var9.field_1114;
                }
                if (!var9.field_1257) {
                    var6[var8 - var7].field_1123 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.p1(var14.method_547() ? 1 : 0);
            arg1.p1(var14.method_546() ? 1 : 0);
            arg1.p1(var4.field_1121 ? 1 : 0);
            arg1.p1(var4.field_1114 ? 1 : 0);
            if (var4.field_1259 !== undefined) {
                arg1.p2(var4.field_1259.length);
                for (let var15 = 0; var15 < var4.field_1259.length; var15++) {
                    arg1.p2(var4.field_1259[var15]);
                }
            } else {
                arg1.p2(0);
            }
            arg1.p2(var4.field_1267.length);
            for (let var16 = 0; var16 < var4.field_1267.length; var16++) {
                const var17:
                    | {
                          // 858 obf: bootstrap._nrb
                          field_1250: number;
                          // 858 obf: bootstrap._nrc
                          field_1251: number[];
                          // 858 obf: bootstrap._nre
                          field_1236: number;
                          // 858 obf: bootstrap._nrg
                          field_1237: number;
                          // 858 obf: bootstrap._nri
                          field_1238: number;
                          // 858 obf: bootstrap._nrk
                          field_1239: number;
                          // 858 obf: bootstrap._nrm
                          field_1240: number;
                          // 858 obf: bootstrap._nrn
                          field_1252: number;
                          // 858 obf: bootstrap._nro
                          field_1253: number;
                          // 858 obf: bootstrap._nrq
                          field_1254: number;
                          // 858 obf: bootstrap._nrr
                          field_1255: number;
                          // 858 obf: bootstrap._nrs
                          field_1256: number;
                          // 858 obf: bootstrap._nru
                          bgsound_random: number[];
                          // 858 obf: bootstrap._nrv
                          bgsound_mindelay: number;
                          // 858 obf: bootstrap._nrx
                          bgsound_maxdelay: number;
                      }
                    | {
                          field_1250: number;
                          field_1251: Float32Array;
                          field_1236: unknown;
                          field_1237: unknown;
                          field_1238: unknown;
                          field_1239: unknown;
                          field_1240: unknown;
                          field_1252: unknown;
                          field_1253: unknown;
                          field_1254: unknown;
                          field_1255: unknown;
                          field_1256: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_1251: Float32Array;
                          field_1236: unknown;
                          field_1237: unknown;
                          field_1238: unknown;
                          field_1239: unknown;
                          field_1240: unknown;
                          field_1252: unknown;
                          field_1253: unknown;
                          field_1254: unknown;
                          field_1255: unknown;
                          field_1256: unknown;
                      } = var4.field_1267[var16];
                arg1.p2(var17.field_1250);
                arg1.p3(var17.field_1251[0]);
                arg1.p3(var17.field_1251[1]);
                arg1.p3(var17.field_1251[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_1236);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_1237);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_1238);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_1239);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_1240);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_1252);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var17.field_1253);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_1254);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var17.field_1255);
                arg1.pFloat(var17.field_1256);
            }
            arg1.p2(var4.field_1268.length);
            for (let var18 = 0; var18 < var4.field_1268.length; var18++) {
                const var19:
                    | {
                          // 858 obf: bootstrap._nrb
                          field_1250: number;
                          // 858 obf: bootstrap._nrc
                          field_1251: number[];
                          // 858 obf: bootstrap._nre
                          field_1236: number;
                          // 858 obf: bootstrap._nrg
                          field_1237: number;
                          // 858 obf: bootstrap._nri
                          field_1238: number;
                          // 858 obf: bootstrap._nrk
                          field_1239: number;
                          // 858 obf: bootstrap._nrm
                          field_1240: number;
                          // 858 obf: bootstrap._nrn
                          field_1252: number;
                          // 858 obf: bootstrap._nro
                          field_1253: number;
                          // 858 obf: bootstrap._nrq
                          field_1254: number;
                          // 858 obf: bootstrap._nrr
                          field_1255: number;
                          // 858 obf: bootstrap._nrs
                          field_1256: number;
                          // 858 obf: bootstrap._nru
                          bgsound_random: number[];
                          // 858 obf: bootstrap._nrv
                          bgsound_mindelay: number;
                          // 858 obf: bootstrap._nrx
                          bgsound_maxdelay: number;
                      }
                    | {
                          field_1250: number;
                          field_1251: Float32Array;
                          field_1236: unknown;
                          field_1237: unknown;
                          field_1238: unknown;
                          field_1239: unknown;
                          field_1240: unknown;
                          field_1252: unknown;
                          field_1253: unknown;
                          field_1254: unknown;
                          field_1255: unknown;
                          field_1256: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_1251: Float32Array;
                          field_1236: unknown;
                          field_1237: unknown;
                          field_1238: unknown;
                          field_1239: unknown;
                          field_1240: unknown;
                          field_1252: unknown;
                          field_1253: unknown;
                          field_1254: unknown;
                          field_1255: unknown;
                          field_1256: unknown;
                      } = var4.field_1268[var18];
                arg1.p1((var19.bgsound_random as { length: number }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.p2((var19.bgsound_random as number[])[var20]);
                }
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_mindelay);
                (arg1.p3 as ((arg0: unknown) => void) & typeof arg1.p3)(var19.bgsound_maxdelay);
                arg1.p3(var19.field_1251[0]);
                arg1.p3(var19.field_1251[1]);
                arg1.p3(var19.field_1251[2]);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_1236);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_1237);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_1238);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_1239);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_1240);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_1252);
                (arg1.p1 as ((arg0: unknown) => void) & typeof arg1.p1)(var19.field_1253);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_1254);
                (arg1.p2 as ((arg0: unknown) => void) & typeof arg1.p2)(var19.field_1255);
                arg1.pFloat(var19.field_1256);
            }
            arg1.p2(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.p4(var22.field_557);
                arg1.p1(var22.level);
                arg1.p1(var22.field_1124);
                arg1.p1(var22.field_1103 === undefined ? -1 : var22.field_1103);
                arg1.p2(var22.field_1115);
                arg1.p2(var22.tileX$0);
                arg1.p2(var22.tileZ$0);
                var22.aabb.serializeToPacket(arg1);
                arg1.p2(var22.field_1125[0]);
                arg1.p2(var22.field_1125[1]);
                arg1.p2(var22.field_1125[2]);
                arg1.p1(var22.field_1271);
                arg1.p1(var22.field_1272);
                if (var22.active) {
                    arg1.p1(1);
                    arg1.p4(var22.field_1126);
                    arg1.p1(var22.shape);
                    arg1.p1(var22.angle);
                    arg1.p1(var22.field_1114 ? 1 : 0);
                } else {
                    arg1.p1(0);
                }
                if (var22.field_1123) {
                    arg1.p1(1);
                } else {
                    arg1.p1(0);
                }
            }
            var14.serializeToPacket(arg1);
            var2++;
            for (let var23 = 0; var23 < var5.length; var23++) {
                var5[var23].destroy();
            }
            var14.destroy();
        }
        const var24 = arg1.getPos();
        arg1.setPos(var1);
        arg1.p2(var2);
        arg1.setPos(var24);
    }

    // 858 obf: bootstrap.bk._xfi
    method_1281(
        arg0: {
            field_1216: boolean;
            hillChangeMode: number;
            contourHeights: unknown;
            angle: number;
            level: number;
            field_1103: number;
            field_1126: number;
            field_1114: unknown;
            shape: number;
            field_1215: unknown;
            field_1219: number;
            field_1220: unknown;
            tileX$0: number;
            tileZ$0: number;
            field_1230: number;
            field_1259: number[];
        }[],
        arg1: AssetTransferBuffer
    ): void {
        arg1.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_1274[this.method_1278(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_1216 === false && var2.hillChangeMode !== HillChange.field_396 && var2.contourHeights !== undefined) {
                (this.method_1282 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_1282)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.p1(var2.level);
            arg1.p1(var2.field_1103 === undefined ? -1 : var2.field_1103);
            arg1.p4(var2.field_1126);
            arg1.p1(var2.field_1114 ? 1 : 0);
            arg1.p1(var2.shape);
            arg1.p1(var2.angle);
            arg1.p1(var2.field_1215 ? 1 : 0);
            arg1.p2(var2.field_1219);
            arg1.p1(var2.field_1220 ? 1 : 0);
            arg1.p2(var2.tileX$0);
            arg1.p2(var2.tileZ$0);
            arg1.p1(var2.field_1230);
            if (var2.field_1259 !== undefined) {
                arg1.p1(var2.field_1259.length);
                for (let var4 = 0; var4 < var2.field_1259.length; var4++) {
                    arg1.p2(var2.field_1259[var4]);
                }
            } else {
                arg1.p1(0);
            }
            var3.serializeToPacket(arg1);
            var3.destroy();
        }
    }

    // 858 obf: bootstrap.bk._xfj
    method_1282(
        arg0: {
            // 858 obf: bootstrap._hvz
            locationWidth: number;
            // 858 obf: bootstrap._hwb
            locationLength: number;
            // 858 obf: bootstrap._hvv
            contourHeights: { floorHeights: number[][]; ceilingHeights: number[][] };
            // 858 obf: bootstrap._xdi
            field_1234: number;
            // 858 obf: bootstrap._hwc
            hillChangeMode: number;
            // 858 obf: bootstrap._hwe
            hillChangeValue: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_6543 = (arg0_2: number, arg1: number) => {
            const var1 = arg0.locationWidth;
            const var2 = arg0.locationLength;
            if (arg2 === 1) {
                const var3 = arg0_2;
                arg0_2 = arg1;
                arg1 = -var3;
            } else if (arg2 === 2) {
                arg0_2 = -arg0_2;
                arg1 = -arg1;
            } else if (arg2 === 3) {
                const var4 = arg0_2;
                arg0_2 = -arg1;
                arg1 = var4;
            }

            arg0_2 += var1 / 2;
            if (arg0_2 < 0) {
                arg0_2 = 0;
            } else if (arg0_2 > var1) {
                arg0_2 = var1;
            }

            arg1 += var2 / 2;
            if (arg1 < 0) {
                arg1 = 0;
            } else if (arg1 > var2) {
                arg1 = var2;
            }

            const var5 = 512;
            const var6 = Math.floor(arg0_2 / var5);
            const var7 = Math.floor(arg1 / var5);
            const var8 = arg0_2 & (var5 - 1);
            const var9 = arg1 & (var5 - 1);
            if (var8 === 0 && var9 === 0) {
                return arg0.contourHeights.floorHeights[var6][var7] - arg0.field_1234;
            }

            if (var8 === 0) {
                const var10 = arg0.contourHeights.floorHeights[var6][var7];
                const var11 = arg0.contourHeights.floorHeights[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_1234;
            } else if (var9 === 0) {
                return (
                    (arg0.contourHeights.floorHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.floorHeights[var6 + 1][var7] * var8) /
                        var5 -
                    arg0.field_1234
                );
            } else {
                const var10 =
                    (arg0.contourHeights.floorHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.floorHeights[var6 + 1][var7] * var8) /
                    var5;
                const var11 =
                    (arg0.contourHeights.floorHeights[var6][var7 + 1] * (var5 - var8) +
                        arg0.contourHeights.floorHeights[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_1234;
            }
        };

        const method_6544 = (arg0_2: number, arg1: number) => {
            if (arg0.contourHeights.ceilingHeights === undefined) {
                return undefined;
            }
            const var1 = arg0.locationWidth;
            const var2 = arg0.locationLength;
            if (arg2 === 1) {
                const var3 = arg0_2;
                arg0_2 = arg1;
                arg1 = -var3;
            } else if (arg2 === 2) {
                arg0_2 = -arg0_2;
                arg1 = -arg1;
            } else if (arg2 === 3) {
                const var4 = arg0_2;
                arg0_2 = -arg1;
                arg1 = var4;
            }

            arg0_2 += var1 / 2;
            if (arg0_2 < 0) {
                arg0_2 = 0;
            } else if (arg0_2 > var1) {
                arg0_2 = var1;
            }

            arg1 += var2 / 2;
            if (arg1 < 0) {
                arg1 = 0;
            } else if (arg1 > var2) {
                arg1 = var2;
            }

            const var5 = 512;
            const var6 = Math.floor(arg0_2 / var5);
            const var7 = Math.floor(arg1 / var5);
            const var8 = arg0_2 & (var5 - 1);
            const var9 = arg1 & (var5 - 1);
            if (var8 === 0 && var9 === 0) {
                return arg0.contourHeights.ceilingHeights[var6][var7] - arg0.field_1234;
            }

            if (var8 === 0) {
                const var10 = arg0.contourHeights.ceilingHeights[var6][var7];
                const var11 = arg0.contourHeights.ceilingHeights[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_1234;
            } else if (var9 === 0) {
                return (
                    (arg0.contourHeights.ceilingHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.ceilingHeights[var6 + 1][var7] * var8) /
                        var5 -
                    arg0.field_1234
                );
            } else {
                const var10 =
                    (arg0.contourHeights.ceilingHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.ceilingHeights[var6 + 1][var7] * var8) /
                    var5;
                const var11 =
                    (arg0.contourHeights.ceilingHeights[var6][var7 + 1] * (var5 - var8) +
                        arg0.contourHeights.ceilingHeights[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_1234;
            }
        };
        if (arg0.hillChangeMode === HillChange.ROTATE$1) {
            const var3 = (arg0.hillChangeValue & 255) * 4;
            const var4 = ((arg0.hillChangeValue >> 8) & 255) * 4;
            const var5 = ((arg0.hillChangeValue >> 16) & 255) << 2;
            const var6 = ((arg0.hillChangeValue >> 24) & 255) << 2;
            const var7 = arg1.method_545(var3, var4, var5, var6, method_6543);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_484(arg0.hillChangeMode, arg0.hillChangeValue, method_6543, method_6544 as (arg0: number, arg1: number) => number);
        }
    }

    // 858 obf: bootstrap.bk.tidyup
    tidyup(): void {
        for (const var1 in this.field_1274) {
            const var2 = this.field_1274[var1];
            if (var2 !== undefined) {
                var2.destroy();
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
