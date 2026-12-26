import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';
import type { Model } from '../../runetek5/model/Model';
import type { ViewTransforms } from '../../view/ViewTransforms';

import type { class_55 } from '../../../unidentified/class_55';
import type { AnimationFrameRT7 } from '../animation/AnimationFrameRT7';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { class_130 } from '../../../unidentified/class_130';
import { class_104 } from '../../../unidentified/class_104';
import { AnimationConstants } from '../animation/AnimationConstants';
import { AlphaMode } from '../constants/AlphaMode';
import { EffectId } from '../effects/EffectId';
import { EffectList } from '../effects/EffectList';
import { EffectManager } from '../effects/EffectManager';
import { EffectType } from '../effects/EffectType';
import { MaterialManager } from '../materials/MaterialManager';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { TextureAtlasManager } from '../materials/textures/TextureAtlasManager';
import { TextureManager } from '../materials/textures/TextureManager';
import { ReflectionManager } from '../reflection/ReflectionManager';
import { DrawCommand } from '../renderer/DrawCommand';
import { DrawCommandPool } from '../renderer/DrawCommandPool';
import { DrawCommandPriority } from '../renderer/DrawCommandPriority';
import { DrawCommandType } from '../renderer/DrawCommandType';

// 831 obf: bootstrap.eb.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 831 obf: bootstrap.eb.n
let method_4407: (
    arg0: {
        // 831 obf: bootstrap._gbl
        batchGroupId: number | undefined;
    },
    arg1: {
        // 831 obf: bootstrap._gbl
        batchGroupId: number | undefined;
    }
) => number;

// Candidate method: _gbx = serializeToPacket
// Candidate method: _it = gatherDrawCommands

// 831 obf: bootstrap.eb.d
let field_4935: number;

// 831 obf: bootstrap.eb.g
const field_4936 = new Float32Array(3);
// 831 obf: bootstrap.eb.k
const field_4937 = new Float32Array(4);
// 831 obf: bootstrap.eb.m
const field_4938 = new EffectList();
// 831 obf: bootstrap.eb.b
const field_4939 = new Float32Array(AnimationConstants.field_946 * 12);
for (field_4935 = 0; field_4935 < 12; field_4935++) {
    field_4939[field_4935] = AnimationConstants.boneMatrixBuffer[field_4935];
}
// 831 obf: bootstrap.eb.a
const field_4940 = new Float32Array(AnimationConstants.field_947 * 4);
for (field_4935 = 0; field_4935 < 4; field_4935++) {
    field_4940[field_4935] = AnimationConstants.field_950[field_4935];
}
// 831 obf: bootstrap.eb.c
let field_4941 = 0;
field_4941 += 12;
field_4941 += 4;
field_4941 += 4;
field_4941 += 4;
field_4941 += 8;
field_4941 += 8;
field_4941 += 4;
field_4941 += 1;
field_4941 += 2;
field_4941 += 1;
// 831 obf: bootstrap.eb
export class GeometryBatch {
    // 831 obf: bootstrap.eb._bor
    faceCount: number;
    // 831 obf: bootstrap.eb._xqw
    private field_1437: number[] | undefined;
    // 831 obf: bootstrap.eb._xqy
    field_1409: number;
    // 831 obf: bootstrap.eb._xra
    private field_1438:
        | {
              field_1413: number | undefined;
              field_1414: unknown;
              field_1415: number;
              field_1416: number;
              field_1417: number;
              u: number;
              textureVertexV: number;
              field_1418: number;
              field_1419: number;
              field_1420: number;
              field_1421: number;
              field_1422: number;
              field_1423: number;
              field_1424: number;
              field_1425: number;
              field_1426: number;
              field_1427: number;
              field_1428: number | undefined;
              field_1429: number;
              specularFactor: number;
          }[][]
        | undefined;
    // 831 obf: bootstrap.eb._gaz
    field_1338: number;
    // 831 obf: bootstrap.eb._gba
    field_1339: number[];
    // 831 obf: bootstrap.eb._xrc
    field_1135: Int32Array | undefined;
    // 831 obf: bootstrap.eb._xre
    field_1410: number;
    // 831 obf: bootstrap.eb._xrg
    field_1411: number[];
    // 831 obf: bootstrap.eb._cvj
    alphaMode!: number;
    // 831 obf: bootstrap.eb._dcb
    field_1212!: number;
    // 831 obf: bootstrap.eb._dbz
    blendMode!: number;
    // 831 obf: bootstrap.eb._xri
    field_1412!: boolean;
    // 831 obf: bootstrap.eb._dbi
    field_1201!: boolean;
    // 831 obf: bootstrap.eb._dbh
    field_1200!: boolean;
    // 831 obf: bootstrap.eb._bou
    arrayBufferData: ArrayBuffer | undefined;
    // 831 obf: bootstrap.eb._box
    arrayBufferId: WebGLBuffer | null | undefined;
    // 831 obf: bootstrap.eb._bov
    field_1346!: number;
    // 831 obf: bootstrap.eb._gbi
    indexBufferData: ArrayBuffer | undefined;
    // 831 obf: bootstrap.eb._gch
    indexBufferId: WebGLBuffer | null | undefined;
    // 831 obf: bootstrap.eb._gbk
    field_1347!: number;
    // 831 obf: bootstrap.eb._boy
    field_1359!: Record<string, unknown>;
    // 831 obf: bootstrap.eb._gav
    field_1358: { field_1430: GeometryBatch; batchGroupId: number | undefined }[] | undefined;
    // 831 obf: bootstrap.eb._gaw
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 831 obf: bootstrap.eb._gbg
    field_1344!: number;
    // 831 obf: bootstrap.eb._gbh
    field_1345!: number;

    // 831 obf: bootstrap.eb.<init>
    constructor(
        arg0?: class_55,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 831 obf: bootstrap._bor
            faceCount: number;
            // 831 obf: bootstrap._xqy
            field_1409: number;
            // 831 obf: bootstrap._gaz
            field_1338: number;
            // 831 obf: bootstrap._gba
            field_1339: number[];
            // 831 obf: bootstrap._xre
            field_1410: number;
            // 831 obf: bootstrap._xrg
            field_1411: number[];
            // 831 obf: bootstrap._cvj
            alphaMode: number;
            // 831 obf: bootstrap._dcb
            field_1212: number;
            // 831 obf: bootstrap._dbz
            blendMode: number;
            // 831 obf: bootstrap._xri
            field_1412: boolean;
            // 831 obf: bootstrap._dbi
            field_1201: boolean;
            // 831 obf: bootstrap._dbh
            field_1200: boolean;
            // 831 obf: bootstrap._bou
            arrayBufferData: ArrayBuffer;
            // 831 obf: bootstrap._bov
            field_1346: number;
            // 831 obf: bootstrap._gbi
            indexBufferData: ArrayBuffer;
            // 831 obf: bootstrap._gbk
            field_1347: number;
            // 831 obf: bootstrap._gaw
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ) {
        this.faceCount = 0;
        this.field_1437 = new Array<number>(0);
        this.field_1409 = 0;
        this.field_1438 = new Array<
            {
                field_1413: number | undefined;
                field_1414: unknown;
                field_1415: number;
                field_1416: number;
                field_1417: number;
                u: number;
                textureVertexV: number;
                field_1418: number;
                field_1419: number;
                field_1420: number;
                field_1421: number;
                field_1422: number;
                field_1423: number;
                field_1424: number;
                field_1425: number;
                field_1426: number;
                field_1427: number;
                field_1428: number | undefined;
                field_1429: number;
                specularFactor: number;
            }[]
        >(0);
        this.field_1338 = 1;
        this.field_1339 = new Array<number>(0);
        this.field_1135 = undefined;
        this.field_1410 = 1;
        this.field_1411 = new Array<number>(0);

        this.field_1359 = {};
        this.field_1358 = undefined;
        this.batchRanges = undefined;
        this.method_21(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 831 obf: bootstrap.eb._bg
    method_21(
        arg0?: class_55,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 831 obf: bootstrap._bor
            faceCount: number;
            // 831 obf: bootstrap._xqy
            field_1409: number;
            // 831 obf: bootstrap._gaz
            field_1338: number;
            // 831 obf: bootstrap._gba
            field_1339: number[];
            // 831 obf: bootstrap._xre
            field_1410: number;
            // 831 obf: bootstrap._xrg
            field_1411: number[];
            // 831 obf: bootstrap._cvj
            alphaMode: number;
            // 831 obf: bootstrap._dcb
            field_1212: number;
            // 831 obf: bootstrap._dbz
            blendMode: number;
            // 831 obf: bootstrap._xri
            field_1412: boolean;
            // 831 obf: bootstrap._dbi
            field_1201: boolean;
            // 831 obf: bootstrap._dbh
            field_1200: boolean;
            // 831 obf: bootstrap._bou
            arrayBufferData: ArrayBuffer;
            // 831 obf: bootstrap._bov
            field_1346: number;
            // 831 obf: bootstrap._gbi
            indexBufferData: ArrayBuffer;
            // 831 obf: bootstrap._gbk
            field_1347: number;
            // 831 obf: bootstrap._gaw
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ): void {
        if (arg0 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            } else {
                this.alphaMode = arg0.method_717();
            }
            this.field_1212 = arg0.method_718();
            this.blendMode = arg0.method_662();
            this.field_1412 = arg0.method_713() > 0;
            this.field_1201 = arg0.method_741();
            this.field_1200 = arg0.method_740();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_1212 = 0;
            this.blendMode = class_104.field_1234;
            this.field_1412 = false;
            this.field_1201 = false;
            this.field_1200 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_1409 = arg4.field_1409;
            this.field_1338 = arg4.field_1338;
            this.field_1339 = arg4.field_1339;
            this.field_1410 = arg4.field_1410;
            this.field_1411 = arg4.field_1411;
            this.alphaMode = arg4.alphaMode;
            this.field_1212 = arg4.field_1212;
            this.blendMode = arg4.blendMode;
            this.field_1412 = arg4.field_1412;
            this.field_1201 = arg4.field_1201;
            this.field_1200 = arg4.field_1200;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_1346 = arg4.field_1346;
            this.indexBufferData = arg4.indexBufferData;
            this.field_1347 = arg4.field_1347;
            this.batchRanges = arg4.batchRanges;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.method_226();
            this.field_1409 = arg6.method_226();
            this.field_1338 = arg6.method_226();
            this.field_1339 = [];
            for (let var1 = 0; var1 < this.field_1338 - 1; var1++) {
                this.field_1339[arg6.method_226()] = arg6.method_226();
            }
            this.field_1410 = arg6.method_226();
            this.field_1411 = [];
            for (let var2 = 0; var2 < this.field_1410 - 1; var2++) {
                this.field_1411[arg6.method_226()] = arg6.method_226();
            }
            this.alphaMode = arg6.g1();
            this.field_1212 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_1344 = arg6.g1();
            this.field_1345 = arg6.g1();
            this.field_1412 = arg6.g1() === 1;
            this.field_1201 = arg6.g1() === 1;
            this.field_1200 = arg6.g1() === 1;
            const var3 = arg6.method_226();
            if (var3 > 0) {
                this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(var3);
                for (let var4 = 0; var4 < this.batchRanges.length; var4++) {
                    this.batchRanges[var4] = {
                        batchGroupId: arg6.g4(),
                        firstVertex: arg6.g4(),
                        batchCount: arg6.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg6.g4());
            arg6.method_244(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.method_244(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.method_717();
            this.field_1212 = arg3.method_718();
            this.blendMode = arg3.method_662();
            this.field_1412 = arg3.method_928();
            this.field_1201 = arg3.method_741();
            this.field_1200 = arg3.method_740();
            this.field_1358 = new Array(0);
            this.method_852(arg3, arg5);
        } else {
            throw new Error('937 ');
        }
    }

    // 831 obf: bootstrap.eb._jrc
    method_305(): number {
        return this.faceCount;
    }

    // 831 obf: bootstrap.eb._xrk
    method_926(arg0: number): number {
        return this.field_1437![arg0];
    }

    // 831 obf: bootstrap.eb._xrl
    method_927(): number {
        return this.field_1409;
    }

    // 831 obf: bootstrap.eb._dga
    method_717(): number {
        return this.alphaMode;
    }

    // 831 obf: bootstrap.eb._dgc
    method_718(): number {
        return this.field_1212;
    }

    // 831 obf: bootstrap.eb._dfz
    method_662(): number {
        return this.blendMode;
    }

    // 831 obf: bootstrap.eb._xrm
    method_928(): boolean {
        return this.field_1412;
    }

    // 831 obf: bootstrap.eb._lhi
    method_741(): boolean {
        return this.field_1201;
    }

    // 831 obf: bootstrap.eb._lhg
    method_740(): boolean {
        return this.field_1200;
    }

    // 831 obf: bootstrap.eb._gbr
    method_850(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 831 obf: bootstrap.eb._gbt
    method_851(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 831 obf: bootstrap.eb._gbu
    method_852(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.method_305();
        this.field_1409 += arg0.method_927();
        this.field_1358!.push({
            field_1430: arg0,
            batchGroupId: arg1
        });
    }

    // 831 obf: bootstrap.eb._bdo
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_1409: number;
        field_1338: number;
        field_1339: number[];
        field_1410: number;
        field_1411: number[];
        alphaMode: number;
        field_1212: number;
        blendMode: number;
        field_1412: boolean;
        field_1201: boolean;
        field_1200: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_1346: number;
        indexBufferData: ArrayBuffer | undefined;
        field_1347: number;
        batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            faceCount: this.faceCount,
            field_1409: this.field_1409,
            field_1338: this.field_1338,
            field_1339: this.field_1339,
            field_1410: this.field_1410,
            field_1411: this.field_1411,
            alphaMode: this.alphaMode,
            field_1212: this.field_1212,
            blendMode: this.blendMode,
            field_1412: this.field_1412,
            field_1201: this.field_1201,
            field_1200: this.field_1200,
            arrayBufferData: var1,
            field_1346: this.field_1346,
            indexBufferData: var2,
            field_1347: this.field_1347,
            batchRanges: this.batchRanges
        };
    }

    // 831 obf: bootstrap.eb._gbx
    method_780(arg0: {
        // 831 obf: bootstrap._gjz
        method_212: (arg0: number) => void;

        // 831 obf: bootstrap._gjx
        method_210: (arg0: number) => void;

        // 831 obf: bootstrap._jfw
        method_214: (arg0: number) => void;

        // 831 obf: bootstrap._jgj
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.method_212(this.faceCount);
        arg0.method_212(this.field_1409);
        arg0.method_212(this.field_1338);
        for (let var1 = 0; var1 < this.field_1339.length; var1++) {
            if (this.field_1339[var1] !== undefined) {
                arg0.method_212(var1);
                arg0.method_212(this.field_1339[var1]);
            }
        }
        arg0.method_212(this.field_1410);
        for (let var2 = 0; var2 < this.field_1411.length; var2++) {
            if (this.field_1411[var2] !== undefined) {
                arg0.method_212(var2);
                arg0.method_212(this.field_1411[var2]);
            }
        }
        arg0.method_210(this.alphaMode);
        arg0.method_210(this.field_1212);
        arg0.method_210(this.blendMode);
        arg0.method_210(this.field_1344);
        arg0.method_210(this.field_1345);
        arg0.method_210(this.field_1412 ? 1 : 0);
        arg0.method_210(this.field_1201 ? 1 : 0);
        arg0.method_210(this.field_1200 ? 1 : 0);
        if (this.batchRanges !== undefined) {
            arg0.method_212(this.batchRanges.length);
            for (let var3 = 0; var3 < this.batchRanges.length; var3++) {
                arg0.method_214(this.batchRanges[var3].batchGroupId);
                arg0.method_214(this.batchRanges[var3].firstVertex);
                arg0.method_214(this.batchRanges[var3].batchCount);
            }
        } else {
            arg0.method_212(0);
        }
        arg0.method_214(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.method_214(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 831 obf: bootstrap.eb._gbz
    method_853(): boolean {
        if (this.field_1338 > 1 || this.field_1410 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: bootstrap.eb._gca
    method_854(): number {
        return this.field_1346 + this.field_1347;
    }

    // 831 obf: bootstrap.eb._gcb
    method_855(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.method_717()) {
            return false;
        }
        if (this.blendMode !== arg0.method_662()) {
            return false;
        }
        if (this.field_1412 !== arg0.method_928()) {
            return false;
        }
        if (this.field_1201 !== arg0.method_741()) {
            return false;
        }
        if (this.field_1200 !== arg0.method_740()) {
            return false;
        }
        if ((this.faceCount + arg0.method_305()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.field_1160 && this.field_1212 !== arg0.method_718()) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.eb._gcc
    method_856(): void {
        this.field_1358!.sort(method_4407);
        this.arrayBufferData = new ArrayBuffer(this.field_1409 * field_4941);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_1358!.length; var7++) {
            const var8 = this.field_1358![var7].field_1430;
            const var9 = this.field_1358![var7].batchGroupId;
            const buffer = var8.method_851();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_4941;
            if (var9 !== undefined && (var7 === 0 || this.field_1358![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_1358!.length - 1 || this.field_1358![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_850();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_1338 = 1;
        this.field_1339 = [];
        this.field_1410 = 1;
        this.field_1411 = [];
        this.field_1358 = undefined;
    }

    // 831 obf: bootstrap.eb._xrq
    method_929(arg0: number, arg1?: class_55, arg2?: number[], arg3?: number, arg4?: number): boolean {
        if (arg4 !== undefined && this.alphaMode !== arg4) {
            return false;
        }
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.method_662()) {
                return false;
            }
            if (arg4 === undefined && this.alphaMode !== arg1.method_717()) {
                return false;
            }
            if (this.field_1412 !== arg1.method_713() > 0) {
                return false;
            }
            if (this.field_1201 !== arg1.method_741()) {
                return false;
            }
            if (this.field_1200 !== arg1.method_740()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.field_1160 && this.field_1212 !== arg1.method_718()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_1339[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_1339[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_1339[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_1338 + var1 > AnimationConstants.field_946) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1411[arg3] === undefined && this.field_1410 + 1 > AnimationConstants.field_947) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_1437!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_1339[arg2[0]] === undefined) {
                this.field_1339[arg2[0]] = this.field_1338++;
            }
            if (arg2[1] !== undefined && this.field_1339[arg2[1]] === undefined) {
                this.field_1339[arg2[1]] = this.field_1338++;
            }
            if (arg2[2] !== undefined && this.field_1339[arg2[2]] === undefined) {
                this.field_1339[arg2[2]] = this.field_1338++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1411[arg3] === undefined) {
                this.field_1411[arg3] = this.field_1410++;
            }
        }
        return true;
    }

    // 831 obf: bootstrap.eb._xrs
    method_930(arg0: {
        // 831 obf: bootstrap._jrl
        method_328: () => unknown;

        // 831 obf: bootstrap._jrn
        method_922: (arg0: unknown) => number;
    }): void {
        if (arg0.method_328()) {
            this.field_1437!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_922(arg0_2) - arg0.method_922(arg1);
            });
        }
    }

    // 831 obf: bootstrap.eb._xrt
    method_931(
        arg0: {
            // 831 obf: bootstrap._jrr
            method_327: (arg0: number) => number | undefined;

            // 831 obf: bootstrap._jsc
            method_321: (arg0: number) => number;

            // 831 obf: bootstrap._jrj
            method_326: (arg0: number) => boolean;

            // 831 obf: bootstrap._jrx
            method_324: (arg0: number, arg1: class_55 | undefined) => number;

            // 831 obf: bootstrap._jrk
            method_325: (arg0: number) => boolean;

            // 831 obf: bootstrap._jrf
            method_318: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 831 obf: bootstrap._jsf
            method_319: (arg0: number, arg1: Float32Array) => void;

            // 831 obf: bootstrap._bcx
            method_329: (arg0: number) => number;

            // 831 obf: bootstrap._jre
            method_317: (arg0: number, arg1: number) => number;

            // 831 obf: bootstrap._jvc
            method_313: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_1435: Float32Array; field_1436: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: class_55 | undefined = undefined;

        const var4 = this.field_1437!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_1437!.length; var7++) {
            const var8 = this.field_1437![var7];
            const var9 = arg0.method_327(var8);
            const var10 = arg0.method_321(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.method_756(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_703();
                    var12 = var3.method_704();
                    if (arg3 !== undefined) {
                        const var16 = var3.method_678();
                        if (var16 !== -1) {
                            if (var3.method_744() && TextureManager.method_435()) {
                                var13 = (
                                    arg3.method_825() as (
                                        { method_771: (arg0: number) => number } | { method_772: (arg0: number) => number }
                                    ) & {
                                        method_771: (arg0: number) => number;
                                    }
                                ).method_771(var16);
                                var1 = (
                                    arg3.method_825() as (
                                        { method_771: (arg0: number) => number } | { method_772: (arg0: number) => number }
                                    ) & {
                                        method_772: (arg0: number) => number;
                                    }
                                ).method_772(var16);
                                var14 = 1;
                            } else {
                                var13 = (
                                    arg3.method_824() as (
                                        { method_771: (arg0: number) => number } | { method_772: (arg0: number) => number }
                                    ) & {
                                        method_771: (arg0: number) => number;
                                    }
                                ).method_771(var16);
                                var1 = (
                                    arg3.method_824() as (
                                        { method_771: (arg0: number) => number } | { method_772: (arg0: number) => number }
                                    ) & {
                                        method_772: (arg0: number) => number;
                                    }
                                ).method_772(var16);
                            }
                        }
                        const var17 = var3.method_681();
                        if (var17 !== -1) {
                            var15 = (
                                arg3.method_824() as (
                                    { method_771: (arg0: number) => number } | { method_772: (arg0: number) => number }
                                ) & {
                                    method_771: (arg0: number) => number;
                                }
                            ).method_771(var17);
                            if (var1 === undefined) {
                                var1 = (
                                    arg3.method_824() as (
                                        { method_771: (arg0: number) => number } | { method_772: (arg0: number) => number }
                                    ) & {
                                        method_772: (arg0: number) => number;
                                    }
                                ).method_772(var17);
                            }
                        }
                    }
                }
            } else {
                var3 = undefined;
            }
            if (var1 === undefined) {
                var1 = 64;
            }
            const var18 = var13 !== 0 || var15 !== 0;

            if (arg0.method_326(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_324(var8, var3);
            }
            const var19 = arg0.method_325(var8);
            arg1[var8] = arg0.method_318(var8);
            arg0.method_319(var8, var6);
            const var20 = arg0.method_329(var8);
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            let var24 = 0;
            let var25 = 0;
            if (var3 !== undefined) {
                var21 = var3.method_719() === class_130.field_929 || var3.method_719() === class_130.field_1158 ? 1 : 0;
                var23 = var3.method_719() === class_130.field_930 ? 1 : 0;
                var22 = var3.method_720() === class_130.field_929 || var3.method_720() === class_130.field_1158 ? 1 : 0;
                var24 = var3.method_720() === class_130.field_930 ? 1 : 0;
                var25 = var3.method_713();
            }
            for (let var26 = 0; var26 < 3; var26++) {
                const var27 = arg0.method_317(var8, var26);
                if (arg2[var27] === undefined) {
                    arg2[var27] = {
                        field_1435: vec3.create(arg1[var8] as number[] | undefined),
                        field_1436: 1
                    };
                } else {
                    (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: unknown) => unknown[]) & typeof vec3.add)(
                        arg2[var27].field_1435,
                        arg1[var8]
                    );
                    arg2[var27].field_1436++;
                }
                const var28 = arg0.method_313(var27);
                let var29 = 0.01;
                let var30 = 0.01;
                if (arg3 !== undefined && var18) {
                    var29 = var6[var26];
                    var30 = var6[var26 + 3];
                }
                let var31: number | undefined = undefined;
                if (var19 === true) {
                    var31 = var8;
                }
                let var32: number | undefined = undefined;
                let var33 = this.field_1438![var27];
                let var34 = false;
                if (var33 === undefined) {
                    this.field_1438![var27] = var33 = new Array<{
                        // 831 obf: bootstrap._xrx
                        field_1413: number | undefined;
                        // 831 obf: bootstrap._xry
                        field_1414: unknown;
                        // 831 obf: bootstrap._xsa
                        field_1415: number;
                        // 831 obf: bootstrap._bdh
                        field_1416: number;
                        // 831 obf: bootstrap._xsb
                        field_1417: number;
                        // 831 obf: bootstrap.u
                        u: number;
                        // 831 obf: bootstrap._jpx
                        textureVertexV: number;
                        // 831 obf: bootstrap._xsc
                        field_1418: number;
                        // 831 obf: bootstrap._xsd
                        field_1419: number;
                        // 831 obf: bootstrap._xsf
                        field_1420: number;
                        // 831 obf: bootstrap._xsg
                        field_1421: number;
                        // 831 obf: bootstrap._xsi
                        field_1422: number;
                        // 831 obf: bootstrap._xsj
                        field_1423: number;
                        // 831 obf: bootstrap._xsl
                        field_1424: number;
                        // 831 obf: bootstrap._xsn
                        field_1425: number;
                        // 831 obf: bootstrap._xso
                        field_1426: number;
                        // 831 obf: bootstrap._xsq
                        field_1427: number;
                        // 831 obf: bootstrap._xss
                        field_1428: number | undefined;
                        // 831 obf: bootstrap._xsu
                        field_1429: number;
                        // 831 obf: bootstrap._fhf
                        specularFactor: number;
                    }>(0);
                    var32 = this.field_1409++;
                } else {
                    for (let var35 = 0; var35 < var33.length; var35++) {
                        const var36 = var33[var35];
                        if (var36.field_1414 === var9 && var36.field_1415 === var10 && var36.field_1418 === var21 && var36.field_1419 === var22 && var36.field_1420 === var23 && var36.field_1421 === var24 && var36.u === var29 && var36.textureVertexV === var30 && var36.field_1416 === var2 && var36.field_1417 === var20 && var36.field_1428 === var31 && var36.field_1429 === var28 && var36.specularFactor === var25) {
                            var32 = var36.field_1413;
                            var34 = true;
                            break;
                        }
                    }
                    if (!var34) {
                        var32 = this.field_1409++;
                    }
                }
                if (!var34) {
                    var33.push({
                        field_1413: var32,
                        field_1414: var9,
                        field_1415: var10,
                        field_1416: var2,
                        field_1417: var20,
                        u: var29,
                        textureVertexV: var30,
                        field_1418: var21,
                        field_1419: var22,
                        field_1420: var23,
                        field_1421: var24,
                        field_1422: var13,
                        field_1423: var14,
                        field_1424: var15,
                        field_1425: var1,
                        field_1426: var11,
                        field_1427: var12,
                        field_1428: var31,
                        field_1429: var28,
                        specularFactor: var25
                    });
                }
                var5[var7 * 3 + var26] = var32!;
            }
        }
    }

    // 831 obf: bootstrap.eb._gcg
    method_858(arg0: Model, arg1: { field_1435: unknown }[], arg2: unknown[], arg3: number[], arg4: number[]): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_1409 * field_4941);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_1438!.length; var7++) {
            const var8 = this.field_1438![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_1413! * field_4941;
                let var12 = var11 / 4;
                const var13 = arg0.method_310(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_311(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_312(var7);
                var3[var12++] = var15;

                if (var10.field_1428! > -1) {
                    var1 = arg2[var10.field_1428!] as number[];
                } else {
                    var1 = arg1[var7].field_1435 as number[];
                }
                this.method_932(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.specularFactor;
                var11 = 4 * var12++;

                if (var10.field_1416 !== undefined) {
                    var2 = var10.field_1416;
                } else {
                    var2 = var10.field_1429;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.u;
                var3[var12++] = var10.textureVertexV;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_1422;
                var4[var16++] = var10.field_1425;
                let var17 = var10.field_1426 * 8192;
                var17 += 32768;
                let var18 = var10.field_1427 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_1418;
                var6[var11++] = var10.field_1419;
                var6[var11++] = var10.field_1420;
                var6[var11++] = var10.field_1421;
                var6[var11++] = var10.field_1423;
                if (arg0.method_315(var7) !== undefined) {
                    var6[var11++] = this.field_1339[arg0.method_315(var7) as number];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_1417 !== undefined) {
                    var6[var11++] = this.field_1411[var10.field_1417];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_4941 !== 0) {
                    throw new Error('938 ');
                }
                if (var13 < arg3[0]) {
                    arg3[0] = var13;
                }
                if (var13 > arg4[0]) {
                    arg4[0] = var13;
                }
                if (var14 < arg3[1]) {
                    arg3[1] = var14;
                }
                if (var14 > arg4[1]) {
                    arg4[1] = var14;
                }
                if (var15 < arg3[2]) {
                    arg3[2] = var15;
                }
                if (var15 > arg4[2]) {
                    arg4[2] = var15;
                }
            }
        }
        var3 = undefined;
        var4 = undefined;
        var5 = undefined;
        var6 = undefined;
        this.field_1437 = undefined;
        this.field_1438 = undefined;
    }

    // 831 obf: bootstrap.eb._xsv
    method_932(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 831 obf: bootstrap.eb._bre
    method_446(arg0: {
        // 831 obf: bootstrap.gl
        gl: {
            createBuffer: () => WebGLBuffer | null;
            bindBuffer: (arg0: unknown, arg1: WebGLBuffer | null | undefined) => void;
            ARRAY_BUFFER: unknown;
            bufferData: (arg0: unknown, arg1: ArrayBuffer | undefined, arg2: unknown) => void;
            DYNAMIC_DRAW: unknown;
            ELEMENT_ARRAY_BUFFER: unknown;
        };
    }): void {
        const var1 = arg0.gl;
        this.arrayBufferId = var1.createBuffer();
        var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
        var1.bufferData(var1.ARRAY_BUFFER, this.arrayBufferData, var1.DYNAMIC_DRAW);
        this.indexBufferId = var1.createBuffer();
        var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        var1.bufferData(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferData, var1.DYNAMIC_DRAW);
        this.field_1346 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_1347 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 831 obf: bootstrap.eb._je
    method_420(arg0?: {
        // 831 obf: bootstrap._mgr
        method_840: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 831 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.method_840();
            if (var1 !== undefined) {
                for (const var2 in this.field_1359) {
                    var1.deleteVertexArrayOES(this.field_1359[var2]);
                }
                this.field_1359 = {};
            }
        }
        if (this.arrayBufferData !== undefined) {
            this.arrayBufferData = undefined;
        }
        if (this.arrayBufferId !== undefined) {
            arg0!.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = undefined;
        }
        if (this.indexBufferData !== undefined) {
            this.indexBufferData = undefined;
        }
        if (this.indexBufferId !== undefined) {
            arg0!.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = undefined;
        }
    }

    // 831 obf: bootstrap.eb.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = field_4941 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1409; var3++) {
            field_4936[0] = var2[var3 * var1 + 0];
            field_4936[1] = var2[var3 * var1 + 1];
            field_4936[2] = var2[var3 * var1 + 2];
            mat4.method_368(arg0, field_4936);
            var2[var3 * var1 + 0] = field_4936[0];
            var2[var3 * var1 + 1] = field_4936[1];
            var2[var3 * var1 + 2] = field_4936[2];
        }
    }

    // 831 obf: bootstrap.eb.translate
    translate(arg0: number[]): void {
        const var1 = field_4941 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1409; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 831 obf: bootstrap.eb.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        const var1 = field_4941 / 4;
        const var2 = field_4941 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_1409; var5++) {
            field_4936[0] = var3[var5 * var1 + 0];
            field_4936[1] = var3[var5 * var1 + 1];
            field_4936[2] = var3[var5 * var1 + 2];
            quat4.method_368(arg0, field_4936);
            var3[var5 * var1 + 0] = field_4936[0];
            var3[var5 * var1 + 1] = field_4936[1];
            var3[var5 * var1 + 2] = field_4936[2];
            if (arg1) {
                field_4936[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_4936[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_4936[2] = 0;
                const var6 = (vec3.method_189 as ((arg0: typeof field_4936, arg1: typeof field_4936) => number) & typeof vec3.method_189)(
                    field_4936,
                    field_4936
                );
                const var7 = Math.sqrt(1 - var6 / 4);
                field_4936[0] *= var7;
                field_4936[1] *= var7;
                field_4936[2] = 1 - var6 / 2;
                quat4.method_368(arg0, field_4936);
                this.method_932(var4, var5 * var2 + 6, field_4936[0], field_4936[1], field_4936[2]);
            }
        }
    }

    // 831 obf: bootstrap.eb._gci
    zoneAngle(arg0: number, arg1: unknown): void {
        const var1 = field_4941 / 4;
        const var2 = field_4941 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_1409; var5++) {
            field_4936[0] = var3[var5 * var1 + 0];
            field_4936[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_4936[2];
                var3[var5 * var1 + 2] = -field_4936[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_4936[0];
                var3[var5 * var1 + 2] = -field_4936[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_4936[2];
                var3[var5 * var1 + 2] = field_4936[0];
            }

            if (arg1) {
                field_4936[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_4936[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_4936[2] = 0;
                const var6 = (vec3.method_189 as ((arg0: typeof field_4936, arg1: typeof field_4936) => number) & typeof vec3.method_189)(
                    field_4936,
                    field_4936
                );
                const var7 = Math.sqrt(1 - var6 / 4);
                field_4936[0] *= var7;
                field_4936[1] *= var7;
                field_4936[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_4936[2];
                    field_4936[2] = -field_4936[0];
                    field_4936[0] = var8;
                } else if (arg0 == 2) {
                    field_4936[0] = -field_4936[0];
                    field_4936[2] = -field_4936[2];
                } else if (arg0 == 3) {
                    const var9 = -field_4936[2];
                    field_4936[2] = field_4936[0];
                    field_4936[0] = var9;
                }

                this.method_932(var4, var5 * var2 + 6, field_4936[0], field_4936[1], field_4936[2]);
            }
        }
    }

    // 831 obf: bootstrap.eb._gcj
    method_859(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown,
            arg5: unknown,
            arg6: number,
            arg7: number,
            arg8: number
        ) => unknown
    ): void {
        const var1 = field_4941 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1409; var3++) {
            var2[var3 * var1 + 1] = arg6(
                arg0,
                arg1,
                arg2,
                arg3,
                arg4,
                arg5,
                var2[var3 * var1 + 0],
                var2[var3 * var1 + 1],
                var2[var3 * var1 + 2]
            ) as number;
        }
    }

    // 831 obf: bootstrap.eb._gck
    method_860(arg0: {
        // 831 obf: bootstrap._qhv
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 831 obf: bootstrap._qhx
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_4941 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_1409; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_4941 + 44] === 1;

            if (var6 === 0) {
                var1 = 0;
            } else if (!var7) {
                var1 = arg0.primaryTextureInfoSlotIDs[var6];
            } else {
                var1 = arg0.secondaryTextureInfoSlotIDs[var6];
            }

            var4[var5 * var2 + 16] = var1;
        }
    }

    // 831 obf: bootstrap.eb._it
    method_569(
        arg0: {
            // 831 obf: bootstrap._qbj
            method_923: () => number;
            // 831 obf: bootstrap._bsk
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg4: EffectList,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: number[],
        arg10: unknown,
        arg11: {
            // 831 obf: bootstrap._blr
            method_651: () => boolean;
        },
        arg12: unknown
    ): unknown;
    method_569(
        this: GeometryBatch,
        arg0: {
            // 831 obf: bootstrap._qbj
            method_923: () => number;
            // 831 obf: bootstrap._bsk
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg4: EffectList,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: number[],
        arg10: unknown,
        arg11: {
            // 831 obf: bootstrap._blr
            method_651: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_4938.method_154();
        arg4.method_387(field_4938);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_1116;
        if ((field_4938.isEnabled(EffectType.field_680) || field_4938.isEnabled(EffectType.field_666)) && (this.alphaMode === AlphaMode.field_1161 || field_4938.isEnabled(EffectType.field_672) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.method_651()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_1117;
        }
        if (this.field_1200 || !arg2.method_594()) {
            field_4938.disable(EffectType.field_661);
            field_4938.disable(EffectType.field_662);
            field_4938.disable(EffectType.field_663);
            field_4938.disable(EffectType.field_664);
            field_4938.disable(EffectType.field_668);
            field_4938.enable(EffectType.field_665);
        }
        if ((field_4938.isEnabled(EffectType.field_680) || field_4938.isEnabled(EffectType.field_666)) && field_4938.method_386(EffectType.field_657) && field_4938.method_386(EffectType.field_681)) {
            if (this.field_1412 === true) {
                if (field_4938.isEnabled(EffectType.field_662)) {
                    field_4938.enable(EffectType.field_663);
                } else {
                    field_4938.enable(EffectType.field_692);
                }
            }
            if (this.field_1201) {
                if (arg2.method_602(EffectId.field_647)) {
                    field_4938.enable(EffectType.field_674);
                } else {
                    field_4938.enable(EffectType.field_692);
                }
            }
        }
        const var3 = this.field_1212;
        if (this.alphaMode === AlphaMode.field_1160) {
            field_4938.enable(EffectType.field_690);
        } else if (var1) {
            field_4938.enable(EffectType.field_691);
        }

        const var4 = ShaderManager.method_394(arg3.id, field_4938);
        const var5 = var4.method_398();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_1052, method_4408);
        const var7 = EffectManager.method_758();
        const var8 = var7!.method_144(EffectId.field_643);
        const var9 = var8.method_503();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_923();
        }
        (var6 as { field_1105: boolean }).field_1105 = var1;
        (var6 as { field_1106: number }).field_1106 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_1023: unknown }).field_1023 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_1430: GeometryBatch }).field_1430 = this;
        (var6 as { field_1350: unknown }).field_1350 = var8;
        (var6 as { field_1351: unknown }).field_1351 = var9;
        (var6 as { field_1431: unknown }).field_1431 = var4;
        (var6 as { field_1432: boolean }).field_1432 = var1;
        (var6 as { field_936: unknown }).field_936 = arg1;
        (var6 as { priority: number }).priority = var2;
        (var6 as { viewTransforms: EffectState }).viewTransforms = arg2;
        (
            var6 as {
                field_1022: {
                    // 831 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_1022 = arg3;
        (var6 as { field_1212: number }).field_1212 = var3;
        (var6 as { field_1015: unknown }).field_1015 = arg5;
        (var6 as { field_1352: unknown }).field_1352 = arg6;
        (var6 as { field_1433: unknown }).field_1433 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_1353: number[] }).field_1353 = arg9;
        (var6 as { field_1434: unknown }).field_1434 = arg10;
        (
            var6 as {
                field_1354: {
                    // 831 obf: bootstrap._blr
                    method_651: () => boolean;
                };
            }
        ).field_1354 = arg11;
        (var6 as { field_1355: unknown }).field_1355 = arg12;
        return var6;
    }

    // 831 obf: bootstrap.eb._bsm
    method_844(
        arg0: typeof RT7Core,
        arg1: EffectState,
        arg2: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg3: EffectList,
        arg4: ViewTransforms,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number[],
        arg9: number,
        arg10: AnimationFrameRT7,
        arg11: number[]
    ): boolean {
        field_4938.method_154();
        arg3.method_387(field_4938);
        let var1 = false;
        if ((field_4938.isEnabled(EffectType.field_680) || field_4938.isEnabled(EffectType.field_666)) && (this.alphaMode === AlphaMode.field_1161 || field_4938.isEnabled(EffectType.field_672) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.method_651()))) {
            var1 = true;
        }
        if (this.field_1200 || !arg1.method_594()) {
            field_4938.disable(EffectType.field_661);
            field_4938.disable(EffectType.field_662);
            field_4938.disable(EffectType.field_663);
            field_4938.disable(EffectType.field_664);
            field_4938.disable(EffectType.field_668);
            field_4938.enable(EffectType.field_665);
        }
        if ((field_4938.isEnabled(EffectType.field_680) || field_4938.isEnabled(EffectType.field_666)) && field_4938.method_386(EffectType.field_681) && field_4938.method_386(EffectType.field_657)) {
            if (this.field_1412 === true) {
                if (field_4938.isEnabled(EffectType.field_662)) {
                    field_4938.enable(EffectType.field_663);
                } else {
                    field_4938.enable(EffectType.field_692);
                }
            }
            if (this.field_1201) {
                if (arg1.method_602(EffectId.field_647)) {
                    field_4938.enable(EffectType.field_674);
                } else {
                    field_4938.enable(EffectType.field_692);
                }
            }
        }
        const var2 = this.field_1212;
        if (this.alphaMode === AlphaMode.field_1160) {
            field_4938.enable(EffectType.field_690);
        } else if (var1) {
            field_4938.enable(EffectType.field_691);
        }

        const var3 = ShaderManager.method_394(arg2.id, field_4938);
        const var4 = var3.method_398();
        const var5 = var4.method_388(field_4938);
        (
            this.method_925 as ((
                arg0_2: typeof var3,
                arg1_2: boolean,
                arg2_2: typeof arg0,
                arg3: typeof arg1,
                arg4_2: typeof arg2,
                arg5_2: unknown,
                arg6_2: number,
                arg7_2: typeof arg4,
                arg8_2: typeof arg5,
                arg9: typeof arg6,
                arg10_2: typeof arg7,
                arg11_2: typeof arg8,
                arg12: number,
                arg13: typeof arg10,
                arg14: typeof arg11
            ) => void) &
                typeof this.method_925
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 831 obf: bootstrap.eb._xsx
    method_933(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_1339.length; var2++) {
            if (this.field_1339[var2] !== undefined) {
                var1++;
            }
        }
        this.field_1135 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_1339.length; var4++) {
            if (this.field_1339[var4] == undefined) {
                continue;
            }
            this.field_1135[var3++] = var4;
            this.field_1135[var3++] = this.field_1339[var4];
        }
        (this.field_1339 as number[] & { field_1135: Int32Array<ArrayBufferLike> }).field_1135 = this.field_1135;
    }

    // 831 obf: bootstrap.eb._xsz
    method_934(
        arg0: {
            // 831 obf: bootstrap._uqh
            method_364: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 831 obf: bootstrap._xgm
            method_566: (arg0: {
                // 831 obf: bootstrap._uqh
                method_364: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 831 obf: bootstrap._xgw
            method_603: (
                arg0: number,
                arg1: {
                    // 831 obf: bootstrap._uqh
                    method_364: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 831 obf: bootstrap._kte
            method_144: (arg0: number) => {
                method_539: () => Float32Array<ArrayBufferLike>;
                method_542: (arg0: { method_364: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_644)) {
        } else if (arg1.isEnabled(EffectType.field_657)) {
        } else if (arg1.isEnabled(EffectType.field_681)) {
        } else {
            if ((!arg1.isEnabled(EffectType.field_674) && arg1.isEnabled(EffectType.field_661)) || arg1.isEnabled(EffectType.field_662)) {
                arg2.method_566(arg0);
            }
            if (arg1.isEnabled(EffectType.field_664)) {
                arg2.method_603(EffectId.field_643, arg0);
            }
            if (arg1.isEnabled(EffectType.field_668)) {
                const var1 = arg2.method_144(EffectId.field_645);
                arg0.method_364(ShaderElement.field_731, var1.method_539());
                var1.method_542(arg0);
            }
            if (arg1.isEnabled(EffectType.field_672)) {
                arg2.method_603(EffectId.field_646, arg0);
            }
            if (arg1.isEnabled(EffectType.field_673)) {
                arg2.method_603(EffectId.field_652, arg0);
            }
            if (arg1.isEnabled(EffectType.field_658)) {
                arg2.method_603(EffectId.field_658, arg0);
            }
            if (arg1.isEnabled(EffectType.field_654)) {
                arg2.method_603(EffectId.field_654, arg0);
            }
            if (arg1.isEnabled(EffectType.field_674)) {
                arg2.method_603(EffectId.field_647, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_677)) {
            arg0.method_364(ShaderElement.field_780, ReflectionManager.method_903());
        }
    }

    // 831 obf: bootstrap.eb._xta
    method_935(
        arg0: {
            // 831 obf: bootstrap._uqh
            method_364: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6?: number[],
        arg7?: unknown
    ): void {
        arg0.method_364(ShaderElement.field_710, arg3);
        if (arg1.isEnabled(EffectType.field_644) || (!arg1.isEnabled(EffectType.field_657) && !arg1.isEnabled(EffectType.field_681) && (arg1.isEnabled(EffectType.field_661) || arg1.isEnabled(EffectType.field_662) || arg1.isEnabled(EffectType.field_674)))) {
            arg0.method_364(ShaderElement.field_711, arg4);
        }
        if (arg1.isEnabled(EffectType.field_666)) {
            (
                TextureAtlasManager.method_823 as ((
                    arg0_2: { method_824: () => unknown; method_825: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.method_823
            )(arg2 as { method_824: () => unknown; method_825: () => unknown }, arg0);
            arg0.method_364(ShaderElement.field_726, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_680)) {
            if (arg6 !== undefined) {
                arg0.method_364(ShaderElement.field_795, arg6);
            } else {
                arg0.method_364(ShaderElement.field_795, field_4937);
            }
        }
    }

    // 831 obf: bootstrap.eb._xtc
    method_936(
        arg0: {
            // 831 obf: bootstrap._uqh
            method_364: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 831 obf: bootstrap._gjf
            method_627: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 831 obf: bootstrap._gjh
            method_649: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_675)) {
            if (this.field_1339 !== undefined && this.field_1135 === undefined) {
                this.method_933();
            }
            if (this.field_1338 > 1) {
                arg2.method_627(this.field_1339, -1, field_4939);
            }
            arg0.method_364(ShaderElement.field_727, field_4939);
            if (arg1.isEnabled(EffectType.field_680)) {
                if (this.field_1410 > 1) {
                    arg2.method_649(this.field_1411, field_4940);
                }
                arg0.method_364(ShaderElement.field_728, field_4940);
            }
        }
    }

    // 831 obf: bootstrap.eb._xtd
    method_937(
        arg0: {
            // 831 obf: bootstrap._uqh
            method_364: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.field_690)) {
            arg0.method_364(ShaderElement.field_784, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 831 obf: bootstrap.eb._bsn
    method_925(
        arg0: {
            // 831 obf: bootstrap._upq
            method_412: (arg0: number) => number;

            // 831 obf: bootstrap._uqh
            method_364: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 831 obf: bootstrap.gl
            gl: {
                enableVertexAttribArray: (arg0: unknown) => void;
                bindBuffer: (arg0: unknown, arg1: WebGLBuffer | null | undefined) => void;
                ARRAY_BUFFER: unknown;
                ELEMENT_ARRAY_BUFFER: unknown;
                vertexAttribPointer: (arg0: unknown, arg1: number, arg2: unknown, arg3: boolean, arg4: number, arg5: number) => void;
                FLOAT: unknown;
                UNSIGNED_BYTE: unknown;
                UNSIGNED_SHORT: unknown;
                drawElements: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
            };

            // 831 obf: bootstrap._mjh
            setBlendState: (arg0: boolean) => void;

            // 831 obf: bootstrap._mgr
            method_840: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 831 obf: bootstrap._mlz
            method_425: () => void;

            // 831 obf: bootstrap._mjo
            method_924: () => unknown;
            // 831 obf: bootstrap._mid
            field_1348: number;

            // 831 obf: bootstrap._mld
            method_841: () => void;

            // 831 obf: bootstrap._mli
            method_842: (arg0: number) => void;
        },
        arg3: {
            // 831 obf: bootstrap._xgm
            method_566: (arg0: {
                // 831 obf: bootstrap._uqh
                method_364: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 831 obf: bootstrap._xgw
            method_603: (
                arg0: number,
                arg1: {
                    // 831 obf: bootstrap._uqh
                    method_364: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 831 obf: bootstrap._kte
            method_144: (arg0: number) => {
                method_539: () => Float32Array<ArrayBufferLike>;
                method_542: (arg0: { method_364: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 831 obf: bootstrap._jmw
            method_861: (
                arg0: {
                    // 831 obf: bootstrap._upq
                    method_412: (arg0: number) => number;

                    // 831 obf: bootstrap._uqh
                    method_364: (arg0: unknown, arg1: unknown) => void;
                },
                arg1: EffectList
            ) => void;
        },
        arg8: unknown,
        arg9: unknown,
        arg10: unknown,
        arg11: number[],
        arg12: number,
        arg13: AnimationFrameRT7,
        arg14?: number[]
    ): void {
        const var1 = arg2.gl;
        arg2.setBlendState(arg1);
        const var2 = arg2.method_840();
        let var3 = this.field_1359[String(arg5)];
        (ShaderManager.method_431 as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.method_431)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_1359[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.method_425();
                var1.enableVertexAttribArray(arg0.method_412(ShaderElement.field_827.id));
                if (arg5.isEnabled(EffectType.field_644)) {
                    arg2.method_425();
                    var1.enableVertexAttribArray(arg0.method_412(ShaderElement.field_828.id));
                } else if (arg5.isEnabled(EffectType.field_657)) {
                } else if (arg5.isEnabled(EffectType.field_681)) {
                } else if (arg5.isEnabled(EffectType.field_661) || arg5.isEnabled(EffectType.field_662) || arg5.isEnabled(EffectType.field_674)) {
                    arg2.method_425();
                    var1.enableVertexAttribArray(arg0.method_412(ShaderElement.field_828.id));
                    if (arg5.isEnabled(EffectType.field_663)) {
                        arg2.method_425();
                        var1.enableVertexAttribArray(arg0.method_412(ShaderElement.field_845.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_680)) {
                    arg2.method_425();
                    var1.enableVertexAttribArray(arg0.method_412(ShaderElement.field_829.id));
                }
                if (arg5.isEnabled(EffectType.field_666)) {
                    arg2.method_425();
                    arg2.method_425();
                    arg2.method_425();
                    var1.enableVertexAttribArray(arg0.method_412(ShaderElement.field_833.id));
                    var1.enableVertexAttribArray(arg0.method_412(ShaderElement.field_834.id));
                    var1.enableVertexAttribArray(arg0.method_412(ShaderElement.field_844.id));
                }
                if (arg5.isEnabled(EffectType.field_667) || arg5.isEnabled(EffectType.field_675)) {
                    arg2.method_425();
                    var1.enableVertexAttribArray(arg0.method_412(ShaderElement.field_830.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.method_412(ShaderElement.field_827.id), 3, var1.FLOAT, false, field_4941, 0);
            if (arg5.isEnabled(EffectType.field_675)) {
                var1.vertexAttribPointer(arg0.method_412(ShaderElement.field_830.id), 4, var1.UNSIGNED_BYTE, false, field_4941, 44);
            }
            if (arg5.isEnabled(EffectType.field_644)) {
                var1.vertexAttribPointer(arg0.method_412(ShaderElement.field_828.id), 2, var1.UNSIGNED_SHORT, false, field_4941, 12);
            } else if (arg5.isEnabled(EffectType.field_657)) {
            } else if (arg5.isEnabled(EffectType.field_681)) {
            } else if (arg5.isEnabled(EffectType.field_661) || arg5.isEnabled(EffectType.field_662) || arg5.isEnabled(EffectType.field_674)) {
                var1.vertexAttribPointer(arg0.method_412(ShaderElement.field_828.id), 2, var1.UNSIGNED_SHORT, false, field_4941, 12);
                if (arg5.isEnabled(EffectType.field_663)) {
                    var1.vertexAttribPointer(arg0.method_412(ShaderElement.field_845.id), 1, var1.FLOAT, false, field_4941, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_680)) {
                var1.vertexAttribPointer(arg0.method_412(ShaderElement.field_829.id), 4, var1.UNSIGNED_BYTE, true, field_4941, 20);
            }
            if (arg5.isEnabled(EffectType.field_666)) {
                var1.vertexAttribPointer(arg0.method_412(ShaderElement.field_833.id), 2, var1.FLOAT, false, field_4941, 24);
                var1.vertexAttribPointer(arg0.method_412(ShaderElement.field_834.id), 4, var1.UNSIGNED_SHORT, false, field_4941, 32);
                var1.vertexAttribPointer(arg0.method_412(ShaderElement.field_844.id), 4, var1.UNSIGNED_BYTE, false, field_4941, 40);
            }
            if (arg5.isEnabled(EffectType.field_667) || arg5.isEnabled(EffectType.field_675)) {
                var1.vertexAttribPointer(arg0.method_412(ShaderElement.field_830.id), 4, var1.UNSIGNED_BYTE, false, field_4941, 44);
            }
        }
        arg7.method_861(arg0, arg5);
        this.method_934(arg0, arg5, arg3, arg2.method_924());
        this.method_935(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_936(arg0, arg5, arg13);
        this.method_937(arg0, arg5, arg6);
        if (arg14 !== undefined && this.batchRanges !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.batchRanges.length; var6++) {
                const var7 = this.batchRanges[var6];
                const var8 = arg14[var7.batchGroupId] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.field_1348, var7.firstVertex - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.method_841();
                        arg2.method_842((var7.firstVertex - var4) / 3);
                    }
                    var4 = var7.batchCount;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.batchRanges.length - 1) {
                        var1.drawElements(arg2.field_1348, var7.batchCount - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.method_841();
                        arg2.method_842((var7.batchCount - var4) / 3);
                    } else {
                        var5++;
                    }
                }
            }
        } else {
            var1.drawElements(arg2.field_1348, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
            arg2.method_841();
            arg2.method_842(this.faceCount);
        }
        if (var2 !== undefined) {
            var2.bindVertexArrayOES(null);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.eb.n
method_4407 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 831 obf: bootstrap.eb.h
class GeometryBatchHInstanceImpl {
    // 831 obf: bootstrap.eb.h._xro
    field_1430:
        | {
              method_925: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_484: () => void } | undefined,
                  arg3: undefined,
                  arg4: undefined,
                  arg5: unknown,
                  arg6: undefined,
                  arg7: undefined,
                  arg8: undefined,
                  arg9: undefined,
                  arg10: undefined,
                  arg11: undefined,
                  arg12: undefined,
                  arg13: undefined,
                  arg14: undefined
              ) => void;
          }
        | undefined;
    // 831 obf: bootstrap.eb.h._brj
    field_1350: { method_505: (arg0: undefined) => void } | undefined;
    // 831 obf: bootstrap.eb.h._gcl
    field_1351: undefined;
    // 831 obf: bootstrap.eb.h._brw
    field_1431: undefined;
    // 831 obf: bootstrap.eb.h._xsw
    field_1432: undefined;
    // 831 obf: bootstrap.eb.h._bh
    field_936: { method_484: () => void } | undefined;
    // 831 obf: bootstrap.eb.h._gcn
    viewTransforms: undefined;
    // 831 obf: bootstrap.eb.h._dxk
    field_1022: undefined;
    // 831 obf: bootstrap.eb.h._dcb
    field_1212: undefined;
    // 831 obf: bootstrap.eb.h._brm
    field_1015: undefined;
    // 831 obf: bootstrap.eb.h._brn
    field_1352: undefined;
    // 831 obf: bootstrap.eb.h._bro
    field_1433: undefined;
    // 831 obf: bootstrap.eb.h._bot
    textureAtlasesInfo: undefined;
    // 831 obf: bootstrap.eb.h._brp
    field_1353: undefined;
    // 831 obf: bootstrap.eb.h._wka
    field_1434: undefined;
    // 831 obf: bootstrap.eb.h._fus
    field_1354: undefined;
    // 831 obf: bootstrap.eb.h._gcp
    field_1355: undefined;
    // 831 obf: bootstrap.bor._brf
    shaderTypeID: unknown;
    // 831 obf: bootstrap.bor._dxl
    field_1023: unknown;
    // 831 obf: bootstrap.bor._bsk
    drawEyeDepth!: number;
    // 831 obf: bootstrap.bor._gcr
    field_1105!: boolean;
    // 831 obf: bootstrap.bor._pah
    field_1106!: number;
    // 831 obf: bootstrap.bor._gct
    field_1107!: boolean;

    // 831 obf: bootstrap.eb.h.<init>
    constructor() {
        (BrowserRuntime.method_36 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_1430 = undefined;
        this.field_1350 = undefined;
        this.field_1351 = undefined;
        this.field_1431 = undefined;
        this.field_1432 = undefined;
        this.field_936 = undefined;
        this.viewTransforms = undefined;
        this.field_1022 = undefined;
        this.field_1212 = undefined;
        this.field_1015 = undefined;
        this.field_1352 = undefined;
        this.field_1433 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_1353 = undefined;
        this.field_1434 = undefined;
        this.field_1354 = undefined;
        this.field_1355 = undefined;
    }

    // 831 obf: bootstrap.eb.h._bcq
    execute(): void {
        this.field_1350!.method_505(this.field_1351);
        this.field_1430!.method_925(
            this.field_1431,
            this.field_1432,
            this.field_936,
            this.viewTransforms,
            this.field_1022,
            this.field_1023,
            this.field_1212,
            this.field_1015,
            this.field_1352,
            this.field_1433,
            this.textureAtlasesInfo,
            this.field_1353,
            this.field_1434,
            this.field_1354,
            this.field_1355
        );
        this.field_936!.method_484();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 831 obf: bootstrap.eb.e
const method_4408 = () => {
    return new GeometryBatchHInstanceImpl();
};
