import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { Packet } from '../../../bytepacking/Packet';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';

import type { AnimationFrameRT7 } from '../animation/AnimationFrameRT7';
import type { Material } from '../materials/Material';
import { mat4_ } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { TextureWrapMode } from '../../graphicutils/textureatlas/TextureWrapMode';
import { AnimationConstants } from '../animation/AnimationConstants';
import { AlphaMode } from '../constants/AlphaMode';
import { BlendMode } from '../constants/BlendMode';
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

// 783 obf: e.dwa.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 783 obf: e.dwa.m
let method_6118: (
    arg0: {
        // 783 obf: e._fup
        batchGroupId: number | undefined;
    },
    arg1: {
        // 783 obf: e._fup
        batchGroupId: number | undefined;
    }
) => number;

// 783 obf: e.dwa.d
let field_7997: number;

// 783 obf: e.dwa.g
const field_7998 = new Float32Array(3);
// 783 obf: e.dwa.k
const field_7999 = new Float32Array(4);
// 783 obf: e.dwa.l
const field_8000 = new EffectList();
// 783 obf: e.dwa.c
const field_8001 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_7997 = 0; field_7997 < 12; field_7997++) {
    field_8001[field_7997] = AnimationConstants.boneMatrixBuffer[field_7997];
}
// 783 obf: e.dwa.b
const field_8002 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_7997 = 0; field_7997 < 4; field_7997++) {
    field_8002[field_7997] = AnimationConstants.field_7025[field_7997];
}
// 783 obf: e.dwa.a
let field_8003 = 0;
field_8003 += 12;
field_8003 += 4;
field_8003 += 4;
field_8003 += 4;
field_8003 += 8;
field_8003 += 8;
field_8003 += 4;
field_8003 += 1;
field_8003 += 2;
field_8003 += 1;
// 783 obf: e.dwa
export class GeometryBatch {
    // 783 obf: e.dwa._cab
    faceCount: number;
    // 783 obf: e.dwa._sot
    private field_7382: number[] | undefined;
    // 783 obf: e.dwa._wbg
    field_7357: number;
    // 783 obf: e.dwa._sov
    private field_7383:
        | {
              field_7361: number | undefined;
              field_7362: unknown;
              field_7363: number;
              field_7364: number;
              field_7365: number;
              field_7356: number;
              textureVertexV: number;
              field_7366: number;
              field_7367: number;
              field_7368: number;
              field_7369: number;
              field_7370: number;
              field_7371: number;
              field_7372: number;
              field_7373: number;
              field_7374: number;
              field_7375: number;
              field_7376: number | undefined;
              field_7377: number;
              specularFactor: number;
          }[][]
        | undefined;
    // 783 obf: e.dwa._fua
    field_7309: number;
    // 783 obf: e.dwa._fub
    field_7310: number[];
    // 783 obf: e.dwa._sow
    field_7384: Int32Array | undefined;
    // 783 obf: e.dwa._wbl
    field_7358: number;
    // 783 obf: e.dwa._wbm
    field_7359: number[];
    // 783 obf: e.dwa._cte
    alphaMode!: number;
    // 783 obf: e.dwa._czv
    field_7252!: number;
    // 783 obf: e.dwa._czt
    blendMode!: number;
    // 783 obf: e.dwa._wbo
    field_7360!: boolean;
    // 783 obf: e.dwa._czc
    field_7244!: boolean;
    // 783 obf: e.dwa._czb
    field_7243!: boolean;
    // 783 obf: e.dwa._bnn
    arrayBufferData: ArrayBuffer | undefined;
    // 783 obf: e.dwa._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 783 obf: e.dwa._bno
    field_7297!: number;
    // 783 obf: e.dwa._fum
    indexBufferData: ArrayBuffer | undefined;
    // 783 obf: e.dwa._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 783 obf: e.dwa._fuo
    field_7317!: number;
    // 783 obf: e.dwa._cai
    field_7298!: Record<string, unknown>;
    // 783 obf: e.dwa._hva
    field_7324: { field_7378: GeometryBatch; batchGroupId: number | undefined }[] | undefined;
    // 783 obf: e.dwa._ftx
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 783 obf: e.dwa._fuj
    field_7315!: number;
    // 783 obf: e.dwa._ful
    field_7316!: number;

    // 783 obf: e.dwa.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 783 obf: e._cab
            faceCount: number;
            // 783 obf: e._wbg
            field_7357: number;
            // 783 obf: e._fua
            field_7309: number;
            // 783 obf: e._fub
            field_7310: number[];
            // 783 obf: e._wbl
            field_7358: number;
            // 783 obf: e._wbm
            field_7359: number[];
            // 783 obf: e._cte
            alphaMode: number;
            // 783 obf: e._czv
            field_7252: number;
            // 783 obf: e._czt
            blendMode: number;
            // 783 obf: e._wbo
            field_7360: boolean;
            // 783 obf: e._czc
            field_7244: boolean;
            // 783 obf: e._czb
            field_7243: boolean;
            // 783 obf: e._bnn
            arrayBufferData: ArrayBuffer;
            // 783 obf: e._bno
            field_7297: number;
            // 783 obf: e._fum
            indexBufferData: ArrayBuffer;
            // 783 obf: e._fuo
            field_7317: number;
            // 783 obf: e._ftx
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ) {
        this.faceCount = 0;
        this.field_7382 = new Array<number>(0);
        this.field_7357 = 0;
        this.field_7383 = new Array<
            {
                field_7361: number | undefined;
                field_7362: unknown;
                field_7363: number;
                field_7364: number;
                field_7365: number;
                field_7356: number;
                textureVertexV: number;
                field_7366: number;
                field_7367: number;
                field_7368: number;
                field_7369: number;
                field_7370: number;
                field_7371: number;
                field_7372: number;
                field_7373: number;
                field_7374: number;
                field_7375: number;
                field_7376: number | undefined;
                field_7377: number;
                specularFactor: number;
            }[]
        >(0);
        this.field_7309 = 1;
        this.field_7310 = new Array<number>(0);
        this.field_7384 = undefined;
        this.field_7358 = 1;
        this.field_7359 = new Array<number>(0);

        this.field_7298 = {};
        this.field_7324 = undefined;
        this.batchRanges = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 783 obf: e.dwa._bg
    init(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 783 obf: e._cab
            faceCount: number;
            // 783 obf: e._wbg
            field_7357: number;
            // 783 obf: e._fua
            field_7309: number;
            // 783 obf: e._fub
            field_7310: number[];
            // 783 obf: e._wbl
            field_7358: number;
            // 783 obf: e._wbm
            field_7359: number[];
            // 783 obf: e._cte
            alphaMode: number;
            // 783 obf: e._czv
            field_7252: number;
            // 783 obf: e._czt
            blendMode: number;
            // 783 obf: e._wbo
            field_7360: boolean;
            // 783 obf: e._czc
            field_7244: boolean;
            // 783 obf: e._czb
            field_7243: boolean;
            // 783 obf: e._bnn
            arrayBufferData: ArrayBuffer;
            // 783 obf: e._bno
            field_7297: number;
            // 783 obf: e._fum
            indexBufferData: ArrayBuffer;
            // 783 obf: e._fuo
            field_7317: number;
            // 783 obf: e._ftx
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ): void {
        if (arg0 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            } else {
                this.alphaMode = arg0.getAlphaMode();
            }
            this.field_7252 = arg0.method_5530();
            this.blendMode = arg0.getBlendMode();
            this.field_7360 = arg0.method_5527() > 0;
            this.field_7244 = arg0.method_5547();
            this.field_7243 = arg0.method_5546();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_7252 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.field_7360 = false;
            this.field_7244 = false;
            this.field_7243 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_7357 = arg4.field_7357;
            this.field_7309 = arg4.field_7309;
            this.field_7310 = arg4.field_7310;
            this.field_7358 = arg4.field_7358;
            this.field_7359 = arg4.field_7359;
            this.alphaMode = arg4.alphaMode;
            this.field_7252 = arg4.field_7252;
            this.blendMode = arg4.blendMode;
            this.field_7360 = arg4.field_7360;
            this.field_7244 = arg4.field_7244;
            this.field_7243 = arg4.field_7243;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_7297 = arg4.field_7297;
            this.indexBufferData = arg4.indexBufferData;
            this.field_7317 = arg4.field_7317;
            this.batchRanges = arg4.batchRanges;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.g2();
            this.field_7357 = arg6.g2();
            this.field_7309 = arg6.g2();
            this.field_7310 = [];
            for (let var1 = 0; var1 < this.field_7309 - 1; var1++) {
                this.field_7310[arg6.g2()] = arg6.g2();
            }
            this.field_7358 = arg6.g2();
            this.field_7359 = [];
            for (let var2 = 0; var2 < this.field_7358 - 1; var2++) {
                this.field_7359[arg6.g2()] = arg6.g2();
            }
            this.alphaMode = arg6.g1();
            this.field_7252 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_7315 = arg6.g1();
            this.field_7316 = arg6.g1();
            this.field_7360 = arg6.g1() === 1;
            this.field_7244 = arg6.g1() === 1;
            this.field_7243 = arg6.g1() === 1;
            const var3 = arg6.g2();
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
            arg6.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.getAlphaMode();
            this.field_7252 = arg3.method_5530();
            this.blendMode = arg3.getBlendMode();
            this.field_7360 = arg3.method_5691();
            this.field_7244 = arg3.method_5547();
            this.field_7243 = arg3.method_5546();
            this.field_7324 = new Array(0);
            this.method_5614(arg3, arg5);
        } else {
            throw new Error('2220 ');
        }
    }

    // 783 obf: e.dwa._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 783 obf: e.dwa._spd
    method_5689(arg0: number): number {
        return this.field_7382![arg0];
    }

    // 783 obf: e.dwa._spf
    method_5690(): number {
        return this.field_7357;
    }

    // 783 obf: e.dwa._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 783 obf: e.dwa._dvu
    method_5530(): number {
        return this.field_7252;
    }

    // 783 obf: e.dwa._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 783 obf: e.dwa._spg
    method_5691(): boolean {
        return this.field_7360;
    }

    // 783 obf: e.dwa._rqt
    method_5547(): boolean {
        return this.field_7244;
    }

    // 783 obf: e.dwa._rqs
    method_5546(): boolean {
        return this.field_7243;
    }

    // 783 obf: e.dwa._hvy
    method_5612(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 783 obf: e.dwa._hwa
    method_5613(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 783 obf: e.dwa._hwb
    method_5614(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.getFaceCount();
        this.field_7357 += arg0.method_5690();
        this.field_7324!.push({
            field_7378: arg0,
            batchGroupId: arg1
        });
    }

    // 783 obf: e.dwa._rv
    serialize(
        arg0: boolean,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_7357: number;
        field_7309: number;
        field_7310: number[];
        field_7358: number;
        field_7359: number[];
        alphaMode: number;
        field_7252: number;
        blendMode: number;
        field_7360: boolean;
        field_7244: boolean;
        field_7243: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_7297: number;
        indexBufferData: ArrayBuffer | undefined;
        field_7317: number;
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
            field_7357: this.field_7357,
            field_7309: this.field_7309,
            field_7310: this.field_7310,
            field_7358: this.field_7358,
            field_7359: this.field_7359,
            alphaMode: this.alphaMode,
            field_7252: this.field_7252,
            blendMode: this.blendMode,
            field_7360: this.field_7360,
            field_7244: this.field_7244,
            field_7243: this.field_7243,
            arrayBufferData: var1,
            field_7297: this.field_7297,
            indexBufferData: var2,
            field_7317: this.field_7317,
            batchRanges: this.batchRanges
        };
    }

    // 783 obf: e.dwa._dsf
    serializeToPacket(arg0: {
        // 783 obf: e._lhi
        p2: (arg0: number) => void;

        // 783 obf: e._lhh
        p1: (arg0: number) => void;

        // 783 obf: e._loz
        p4: (arg0: number) => void;

        // 783 obf: e._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.faceCount);
        arg0.p2(this.field_7357);
        arg0.p2(this.field_7309);
        for (let var1 = 0; var1 < this.field_7310.length; var1++) {
            if (this.field_7310[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_7310[var1]);
            }
        }
        arg0.p2(this.field_7358);
        for (let var2 = 0; var2 < this.field_7359.length; var2++) {
            if (this.field_7359[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_7359[var2]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_7252);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_7315);
        arg0.p1(this.field_7316);
        arg0.p1(this.field_7360 ? 1 : 0);
        arg0.p1(this.field_7244 ? 1 : 0);
        arg0.p1(this.field_7243 ? 1 : 0);
        if (this.batchRanges !== undefined) {
            arg0.p2(this.batchRanges.length);
            for (let var3 = 0; var3 < this.batchRanges.length; var3++) {
                arg0.p4(this.batchRanges[var3].batchGroupId);
                arg0.p4(this.batchRanges[var3].firstVertex);
                arg0.p4(this.batchRanges[var3].batchCount);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 783 obf: e.dwa._hwe
    method_5615(): boolean {
        if (this.field_7309 > 1 || this.field_7358 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 783 obf: e.dwa._hwg
    method_5616(): number {
        return this.field_7297 + this.field_7317;
    }

    // 783 obf: e.dwa._hwi
    method_5617(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_7360 !== arg0.method_5691()) {
            return false;
        }
        if (this.field_7244 !== arg0.method_5547()) {
            return false;
        }
        if (this.field_7243 !== arg0.method_5546()) {
            return false;
        }
        if ((this.faceCount + arg0.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_7252 !== arg0.method_5530()) {
            return false;
        }
        return true;
    }

    // 783 obf: e.dwa._hwj
    method_5618(): void {
        this.field_7324!.sort(method_6118);
        this.arrayBufferData = new ArrayBuffer(this.field_7357 * field_8003);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_7324!.length; var7++) {
            const var8 = this.field_7324![var7].field_7378;
            const var9 = this.field_7324![var7].batchGroupId;
            const buffer = var8.method_5613();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_8003;
            if (var9 !== undefined && (var7 === 0 || this.field_7324![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_7324!.length - 1 || this.field_7324![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_5612();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_7309 = 1;
        this.field_7310 = [];
        this.field_7358 = 1;
        this.field_7359 = [];
        this.field_7324 = undefined;
    }

    // 783 obf: e.dwa._spj
    method_5692(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
        if (arg4 !== undefined && this.alphaMode !== arg4) {
            return false;
        }
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.getBlendMode()) {
                return false;
            }
            if (arg4 === undefined && this.alphaMode !== arg1.getAlphaMode()) {
                return false;
            }
            if (this.field_7360 !== arg1.method_5527() > 0) {
                return false;
            }
            if (this.field_7244 !== arg1.method_5547()) {
                return false;
            }
            if (this.field_7243 !== arg1.method_5546()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_7252 !== arg1.method_5530()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_7310[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_7310[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_7310[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_7309 + var1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7359[arg3] === undefined && this.field_7358 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_7382!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_7310[arg2[0]] === undefined) {
                this.field_7310[arg2[0]] = this.field_7309++;
            }
            if (arg2[1] !== undefined && this.field_7310[arg2[1]] === undefined) {
                this.field_7310[arg2[1]] = this.field_7309++;
            }
            if (arg2[2] !== undefined && this.field_7310[arg2[2]] === undefined) {
                this.field_7310[arg2[2]] = this.field_7309++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7359[arg3] === undefined) {
                this.field_7359[arg3] = this.field_7358++;
            }
        }
        return true;
    }

    // 783 obf: e.dwa._spl
    method_5693(arg0: {
        // 783 obf: e._gmu
        method_5680: () => unknown;

        // 783 obf: e._pii
        method_5687: (arg0: unknown) => number;
    }): void {
        if (arg0.method_5680()) {
            this.field_7382!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_5687(arg0_2) - arg0.method_5687(arg1);
            });
        }
    }

    // 783 obf: e.dwa._spn
    method_5694(
        arg0: {
            // 783 obf: e._gms
            method_5679: (arg0: number) => number | undefined;

            // 783 obf: e._gmg
            getFaceMaterial: (arg0: number) => number;

            // 783 obf: e._gmq
            method_5678: (arg0: number) => boolean;

            // 783 obf: e._gmo
            method_5676: (arg0: number, arg1: Material | undefined) => number;

            // 783 obf: e._gmp
            method_5677: (arg0: number) => boolean;

            // 783 obf: e._glz
            method_5672: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 783 obf: e._gmb
            method_5673: (arg0: number, arg1: Float32Array) => void;

            // 783 obf: e._bib
            method_5605: (arg0: number) => number;

            // 783 obf: e._glx
            method_5671: (arg0: number, arg1: number) => number;

            // 783 obf: e._glq
            method_5668: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_7381: Float32Array; count: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_7382!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_7382!.length; var7++) {
            const var8 = this.field_7382![var7];
            const var9 = arg0.method_5679(var8);
            const var10 = arg0.getFaceMaterial(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.getMaterial(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_5520();
                    var12 = var3.method_5521();
                    if (arg3 !== undefined) {
                        if (var3.method_5537()) {
                            if (var3.isHdr() && TextureManager.isTextureFloatSupported()) {
                                var13 = (
                                    arg3.getSecondaryTextureAtlas() as (
                                        { getTextureSlotID: (arg0: number) => number } | { getTextureSize: (arg0: number) => number }
                                    ) & { getTextureSlotID: (arg0: number) => number }
                                ).getTextureSlotID(var10);
                                var1 = (
                                    arg3.getSecondaryTextureAtlas() as (
                                        { getTextureSlotID: (arg0: number) => number } | { getTextureSize: (arg0: number) => number }
                                    ) & { getTextureSize: (arg0: number) => number }
                                ).getTextureSize(var10);
                                var14 = 1;
                            } else {
                                var13 = (
                                    arg3.getPrimaryTextureAtlas() as (
                                        { getTextureSlotID: (arg0: number) => number } | { getTextureSize: (arg0: number) => number }
                                    ) & { getTextureSlotID: (arg0: number) => number }
                                ).getTextureSlotID(var10);
                                var1 = (
                                    arg3.getPrimaryTextureAtlas() as (
                                        { getTextureSlotID: (arg0: number) => number } | { getTextureSize: (arg0: number) => number }
                                    ) & { getTextureSize: (arg0: number) => number }
                                ).getTextureSize(var10);
                            }
                        }
                        if (var3.method_5538()) {
                            var15 = (
                                arg3.getPrimaryTextureAtlas() as (
                                    { getTextureSlotID: (arg0: number) => number } | { getTextureSize: (arg0: number) => number }
                                ) & { getTextureSlotID: (arg0: number) => number }
                            ).getTextureSlotID(var10);
                            if (var1 === undefined) {
                                var1 = (
                                    arg3.getPrimaryTextureAtlas() as (
                                        { getTextureSlotID: (arg0: number) => number } | { getTextureSize: (arg0: number) => number }
                                    ) & { getTextureSize: (arg0: number) => number }
                                ).getTextureSize(var10);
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
            const var16 = var13 !== 0 || var15 !== 0;

            if (arg0.method_5678(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_5676(var8, var3);
            }
            const var17 = arg0.method_5677(var8);
            arg1[var8] = arg0.method_5672(var8);
            arg0.method_5673(var8, var6);
            const var18 = arg0.method_5605(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.getRepeatS() === TextureWrapMode.CLAMP || var3.getRepeatS() === TextureWrapMode.field_7262 ? 1 : 0;
                var21 = var3.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                var20 = var3.getRepeatT() === TextureWrapMode.CLAMP || var3.getRepeatT() === TextureWrapMode.field_7262 ? 1 : 0;
                var22 = var3.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                var23 = var3.method_5527();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_5671(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_7381: vec3.create(arg1[var8] as number[] | Float32Array<ArrayBufferLike> | undefined),
                        count: 1
                    };
                } else {
                    vec3.add(arg2[var25].field_7381, arg1[var8] as number[] | Float32Array<ArrayBufferLike>);
                    arg2[var25].count++;
                }
                const var26 = arg0.method_5668(var25);
                let var27 = 0.01;
                let var28 = 0.01;
                if (arg3 !== undefined && var16) {
                    var27 = var6[var24];
                    var28 = var6[var24 + 3];
                }
                let var29: number | undefined = undefined;
                if (var17 === true) {
                    var29 = var8;
                }
                let var30: number | undefined = undefined;
                let var31 = this.field_7383![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_7383![var25] = var31 = new Array<{
                        // 783 obf: e._spq
                        field_7361: number | undefined;
                        // 783 obf: e._sps
                        field_7362: unknown;
                        // 783 obf: e._spu
                        field_7363: number;
                        // 783 obf: e._bch
                        field_7364: number;
                        // 783 obf: e._spv
                        field_7365: number;
                        // 783 obf: e._gmc
                        field_7356: number;
                        // 783 obf: e._gmd
                        textureVertexV: number;
                        // 783 obf: e._spw
                        field_7366: number;
                        // 783 obf: e._spx
                        field_7367: number;
                        // 783 obf: e._spz
                        field_7368: number;
                        // 783 obf: e._sqa
                        field_7369: number;
                        // 783 obf: e._sqb
                        field_7370: number;
                        // 783 obf: e._sqc
                        field_7371: number;
                        // 783 obf: e._sqd
                        field_7372: number;
                        // 783 obf: e._sqf
                        field_7373: number;
                        // 783 obf: e._sqg
                        field_7374: number;
                        // 783 obf: e._sqi
                        field_7375: number;
                        // 783 obf: e._sqk
                        field_7376: number | undefined;
                        // 783 obf: e._sql
                        field_7377: number;
                        // 783 obf: e._fbh
                        specularFactor: number;
                    }>(0);
                    var30 = this.field_7357++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_7362 === var9 && var34.field_7363 === var10 && var34.field_7366 === var19 && var34.field_7367 === var20 && var34.field_7368 === var21 && var34.field_7369 === var22 && var34.field_7356 === var27 && var34.textureVertexV === var28 && var34.field_7364 === var2 && var34.field_7365 === var18 && var34.field_7376 === var29 && var34.field_7377 === var26 && var34.specularFactor === var23) {
                            var30 = var34.field_7361;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_7357++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_7361: var30,
                        field_7362: var9,
                        field_7363: var10,
                        field_7364: var2,
                        field_7365: var18,
                        field_7356: var27,
                        textureVertexV: var28,
                        field_7366: var19,
                        field_7367: var20,
                        field_7368: var21,
                        field_7369: var22,
                        field_7370: var13,
                        field_7371: var14,
                        field_7372: var15,
                        field_7373: var1,
                        field_7374: var11,
                        field_7375: var12,
                        field_7376: var29,
                        field_7377: var26,
                        specularFactor: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 783 obf: e.dwa._hwm
    method_5620(
        arg0: {
            // 783 obf: e._gll
            method_5665: (arg0: number) => number;

            // 783 obf: e._gln
            method_5666: (arg0: number) => number;

            // 783 obf: e._glp
            method_5667: (arg0: number) => number;

            // 783 obf: e._bhz
            method_5604: (arg0: number) => number;
        },
        arg1: { field_7381: unknown }[],
        arg2: unknown[],
        arg3: number[],
        arg4: number[]
    ): void;
    method_5620(
        this: GeometryBatch,
        arg0: {
            // 783 obf: e._gll
            method_5665: (arg0: number) => number;

            // 783 obf: e._gln
            method_5666: (arg0: number) => number;

            // 783 obf: e._glp
            method_5667: (arg0: number) => number;

            // 783 obf: e._bhz
            method_5604: (arg0: number) => number;
        },
        arg1: { field_7381: number[] }[],
        arg2: number[][],
        arg3: number[],
        arg4: number[]
    ): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_7357 * field_8003);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_7383!.length; var7++) {
            const var8 = this.field_7383![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_7361! * field_8003;
                let var12 = var11 / 4;
                const var13 = arg0.method_5665(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_5666(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_5667(var7);
                var3[var12++] = var15;

                if (var10.field_7376! > -1) {
                    var1 = arg2[var10.field_7376!];
                } else {
                    var1 = arg1[var7].field_7381;
                }
                this.method_5695(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.specularFactor;
                var11 = 4 * var12++;

                if (var10.field_7364 !== undefined) {
                    var2 = var10.field_7364;
                } else {
                    var2 = var10.field_7377;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.field_7356;
                var3[var12++] = var10.textureVertexV;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_7370;
                var4[var16++] = var10.field_7373;
                let var17 = var10.field_7374 * 8192;
                var17 += 32768;
                let var18 = var10.field_7375 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_7366;
                var6[var11++] = var10.field_7367;
                var6[var11++] = var10.field_7368;
                var6[var11++] = var10.field_7369;
                var6[var11++] = var10.field_7371;
                if (arg0.method_5604(var7) !== undefined) {
                    var6[var11++] = this.field_7310[arg0.method_5604(var7)];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_7365 !== undefined) {
                    var6[var11++] = this.field_7359[var10.field_7365];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_8003 !== 0) {
                    throw new Error('2221 ');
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
        this.field_7382 = undefined;
        this.field_7383 = undefined;
    }

    // 783 obf: e.dwa._sqm
    method_5695(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 783 obf: e.dwa._ccj
    uploadState(arg0: {
        // 783 obf: e.gl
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
        this.field_7297 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_7317 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 783 obf: e.dwa._kb
    destroy(arg0?: {
        // 783 obf: e._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 783 obf: e.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7298) {
                    var1.deleteVertexArrayOES(this.field_7298[var2]);
                }
                this.field_7298 = {};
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

    // 783 obf: e.dwa.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = field_8003 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7357; var3++) {
            field_7998[0] = var2[var3 * var1 + 0];
            field_7998[1] = var2[var3 * var1 + 1];
            field_7998[2] = var2[var3 * var1 + 2];
            mat4_.multiplyVec3(arg0, field_7998);
            var2[var3 * var1 + 0] = field_7998[0];
            var2[var3 * var1 + 1] = field_7998[1];
            var2[var3 * var1 + 2] = field_7998[2];
        }
    }

    // 783 obf: e.dwa.translate
    translate(arg0: number[]): void {
        const var1 = field_8003 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7357; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 783 obf: e.dwa.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        const var1 = field_8003 / 4;
        const var2 = field_8003 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_7357; var5++) {
            field_7998[0] = var3[var5 * var1 + 0];
            field_7998[1] = var3[var5 * var1 + 1];
            field_7998[2] = var3[var5 * var1 + 2];
            quat4.multiplyVec3(arg0, field_7998);
            var3[var5 * var1 + 0] = field_7998[0];
            var3[var5 * var1 + 1] = field_7998[1];
            var3[var5 * var1 + 2] = field_7998[2];
            if (arg1) {
                field_7998[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_7998[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_7998[2] = 0;
                const var6 = vec3.dot(field_7998, field_7998);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_7998[0] *= var7;
                field_7998[1] *= var7;
                field_7998[2] = 1 - var6 / 2;
                quat4.multiplyVec3(arg0, field_7998);
                this.method_5695(var4, var5 * var2 + 6, field_7998[0], field_7998[1], field_7998[2]);
            }
        }
    }

    // 783 obf: e.dwa._fvr
    zoneAngle(arg0: number, arg1: unknown): void {
        const var1 = field_8003 / 4;
        const var2 = field_8003 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_7357; var5++) {
            field_7998[0] = var3[var5 * var1 + 0];
            field_7998[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_7998[2];
                var3[var5 * var1 + 2] = -field_7998[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_7998[0];
                var3[var5 * var1 + 2] = -field_7998[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_7998[2];
                var3[var5 * var1 + 2] = field_7998[0];
            }

            if (arg1) {
                field_7998[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_7998[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_7998[2] = 0;
                const var6 = vec3.dot(field_7998, field_7998);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_7998[0] *= var7;
                field_7998[1] *= var7;
                field_7998[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_7998[2];
                    field_7998[2] = -field_7998[0];
                    field_7998[0] = var8;
                } else if (arg0 == 2) {
                    field_7998[0] = -field_7998[0];
                    field_7998[2] = -field_7998[2];
                } else if (arg0 == 3) {
                    const var9 = -field_7998[2];
                    field_7998[2] = field_7998[0];
                    field_7998[0] = var9;
                }

                this.method_5695(var4, var5 * var2 + 6, field_7998[0], field_7998[1], field_7998[2]);
            }
        }
    }

    // 783 obf: e.dwa._hwp
    method_5621(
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
    ): void;
    method_5621(
        this: GeometryBatch,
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
        ) => number
    ): void {
        const var1 = field_8003 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7357; var3++) {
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
            );
        }
    }

    // 783 obf: e.dwa._hwr
    method_5622(arg0: {
        // 783 obf: e._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 783 obf: e._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_8003 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_7357; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_8003 + 44] === 1;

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

    // 783 obf: e.dwa._cdp
    gatherDrawCommands(
        arg0: {
            // 783 obf: e._gyx
            method_5688: () => number;
            // 783 obf: e._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 783 obf: e.id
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
            // 783 obf: e._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: GeometryBatch,
        arg0: {
            // 783 obf: e._gyx
            method_5688: () => number;
            // 783 obf: e._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 783 obf: e.id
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
            // 783 obf: e._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_8000.reset();
        arg4.copyState(field_8000);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_7196;
        if ((field_8000.isEnabled(EffectType.field_6882) || field_8000.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_8000.isEnabled(EffectType.DISTANCE_FOG) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.isModifiesAlpha()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_7197;
        }
        if (this.field_7243 || !arg2.method_5453()) {
            field_8000.disable(EffectType.field_6871);
            field_8000.disable(EffectType.field_6872);
            field_8000.disable(EffectType.SPECULAR_LIGHTING);
            field_8000.disable(EffectType.POINT_LIGHTING);
            field_8000.disable(EffectType.SHADOW_MAP);
            field_8000.enable(EffectType.field_6873);
        }
        if ((field_8000.isEnabled(EffectType.field_6882) || field_8000.isEnabled(EffectType.TEXTURE_ATLAS)) && field_8000.isDisabled(EffectType.field_6888) && field_8000.isDisabled(EffectType.field_6883)) {
            if (this.field_7360 === true) {
                if (field_8000.isEnabled(EffectType.field_6872)) {
                    field_8000.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_8000.enable(EffectType.field_6892);
                }
            }
            if (this.field_7244) {
                if (arg2.isEffectEnabled(EffectId.field_7086)) {
                    field_8000.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_8000.enable(EffectType.field_6892);
                }
            }
        }
        const var3 = this.field_7252;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_8000.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_8000.enable(EffectType.field_6891);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_8000);
        const var5 = var4.getEffectList();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_7105, method_6119);
        const var7 = EffectManager.getEffectState();
        const var8 = (var7 as typeof var7 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var9 = (var8 as { method_5428: () => unknown }).method_5428();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_5688();
        }
        (var6 as { field_7187: boolean }).field_7187 = var1;
        (var6 as { field_7188: number }).field_7188 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_7066: unknown }).field_7066 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_7378: GeometryBatch }).field_7378 = this;
        (var6 as { pointLightEffect: unknown }).pointLightEffect = var8;
        (var6 as { field_7319: unknown }).field_7319 = var9;
        (var6 as { field_7292: unknown }).field_7292 = var4;
        (var6 as { field_7379: boolean }).field_7379 = var1;
        (var6 as { field_7069: unknown }).field_7069 = arg1;
        (var6 as { priority: number }).priority = var2;
        (
            var6 as {
                viewTransforms: {
                    // 783 obf: e._rxz
                    method_5453: () => unknown;

                    // 783 obf: e._ryh
                    isEffectEnabled: (arg0: number) => unknown;
                };
            }
        ).viewTransforms = arg2;
        (
            var6 as {
                field_7065: {
                    // 783 obf: e.id
                    id: number;
                };
            }
        ).field_7065 = arg3;
        (var6 as { field_7252: number }).field_7252 = var3;
        (var6 as { field_7075: unknown }).field_7075 = arg5;
        (var6 as { field_7286: unknown }).field_7286 = arg6;
        (var6 as { field_7287: unknown }).field_7287 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_7288: number[] }).field_7288 = arg9;
        (var6 as { field_7380: unknown }).field_7380 = arg10;
        (
            var6 as {
                field_7320: {
                    // 783 obf: e._rm
                    isModifiesAlpha: () => boolean;
                };
            }
        ).field_7320 = arg11;
        (var6 as { field_7321: unknown }).field_7321 = arg12;
        return var6;
    }

    // 783 obf: e.dwa._cdt
    method_5591(
        arg0: {
            // 783 obf: e.gl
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

            // 783 obf: e._dkc
            setBlendState: (arg0: boolean) => void;

            // 783 obf: e._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 783 obf: e._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 783 obf: e._dkx
            getViewportSize: () => unknown;
            // 783 obf: e._szw
            polygonMode: unknown;

            // 783 obf: e._dln
            incrementActiveBatchesCount: () => void;

            // 783 obf: e._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: {
            // 783 obf: e._rxz
            method_5453: () => boolean;

            // 783 obf: e._ryh
            isEffectEnabled: (arg0: number) => boolean;

            // 783 obf: e._rxy
            method_5402: (arg0: {
                // 783 obf: e._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 783 obf: e._ryi
            method_5459: (
                arg0: number,
                arg1: {
                    // 783 obf: e._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 783 obf: e._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5423: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg2: {
            // 783 obf: e.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 783 obf: e._pes
            method_5579: (
                arg0: {
                    // 783 obf: e._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 783 obf: e._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                },
                arg1: EffectList
            ) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: TextureAtlasesInfo | undefined,
        arg8: number[],
        arg9: number,
        arg10: AnimationFrameRT7,
        arg11: number[]
    ): boolean {
        field_8000.reset();
        arg3.copyState(field_8000);
        let var1 = false;
        if ((field_8000.isEnabled(EffectType.field_6882) || field_8000.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_8000.isEnabled(EffectType.DISTANCE_FOG) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.isModifiesAlpha()))) {
            var1 = true;
        }
        if (this.field_7243 || !arg1.method_5453()) {
            field_8000.disable(EffectType.field_6871);
            field_8000.disable(EffectType.field_6872);
            field_8000.disable(EffectType.SPECULAR_LIGHTING);
            field_8000.disable(EffectType.POINT_LIGHTING);
            field_8000.disable(EffectType.SHADOW_MAP);
            field_8000.enable(EffectType.field_6873);
        }
        if ((field_8000.isEnabled(EffectType.field_6882) || field_8000.isEnabled(EffectType.TEXTURE_ATLAS)) && field_8000.isDisabled(EffectType.field_6883) && field_8000.isDisabled(EffectType.field_6888)) {
            if (this.field_7360 === true) {
                if (field_8000.isEnabled(EffectType.field_6872)) {
                    field_8000.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_8000.enable(EffectType.field_6892);
                }
            }
            if (this.field_7244) {
                if (arg1.isEffectEnabled(EffectId.field_7086)) {
                    field_8000.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_8000.enable(EffectType.field_6892);
                }
            }
        }
        const var2 = this.field_7252;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_8000.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_8000.enable(EffectType.field_6891);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_8000);
        const var4 = var3.getEffectList();
        const var5 = var4.method_5237(field_8000);
        (
            this.method_5592 as ((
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
                typeof this.method_5592
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 783 obf: e.dwa._sqq
    method_5696(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_7310.length; var2++) {
            if (this.field_7310[var2] !== undefined) {
                var1++;
            }
        }
        this.field_7384 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_7310.length; var4++) {
            if (this.field_7310[var4] == undefined) {
                continue;
            }
            this.field_7384[var3++] = var4;
            this.field_7384[var3++] = this.field_7310[var4];
        }
        (this.field_7310 as number[] & { field_7384: Int32Array<ArrayBufferLike> }).field_7384 = this.field_7384;
    }

    // 783 obf: e.dwa._sqs
    method_5697(
        arg0: {
            // 783 obf: e._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 783 obf: e._rxy
            method_5402: (arg0: {
                // 783 obf: e._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 783 obf: e._ryi
            method_5459: (
                arg0: number,
                arg1: {
                    // 783 obf: e._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 783 obf: e._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5423: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_6874)) {
        } else if (arg1.isEnabled(EffectType.field_6888)) {
        } else if (arg1.isEnabled(EffectType.field_6883)) {
        } else {
            if ((!arg1.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg1.isEnabled(EffectType.field_6871)) || arg1.isEnabled(EffectType.field_6872)) {
                arg2.method_5402(arg0);
            }
            if (arg1.isEnabled(EffectType.POINT_LIGHTING)) {
                arg2.method_5459(EffectId.POINTLIGHT, arg0);
            }
            if (arg1.isEnabled(EffectType.SHADOW_MAP)) {
                const var1 = arg2.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg0.setUniform(ShaderElement.uSunlightViewMatrix, var1.geSuntLightViewMatrix());
                var1.method_5423(arg0);
            }
            if (arg1.isEnabled(EffectType.DISTANCE_FOG)) {
                arg2.method_5459(EffectId.field_7085, arg0);
            }
            if (arg1.isEnabled(EffectType.field_6875)) {
                arg2.method_5459(EffectId.field_7089, arg0);
            }
            if (arg1.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg2.method_5459(EffectId.LIGHT_SCATTERING, arg0);
            }
            if (arg1.isEnabled(EffectType.field_6876)) {
                arg2.method_5459(EffectId.field_6876, arg0);
            }
            if (arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                arg2.method_5459(EffectId.field_7086, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_6879)) {
            arg0.setUniform(ShaderElement.field_6946, ReflectionManager.method_5478());
        }
    }

    // 783 obf: e.dwa._squ
    method_5698(
        arg0: {
            // 783 obf: e._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: TextureAtlasesInfo | undefined,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6?: number[],
        arg7?: unknown
    ): void {
        arg0.setUniform(ShaderElement.uModelMatrix, arg3);
        if (arg1.isEnabled(EffectType.field_6874) || (!arg1.isEnabled(EffectType.field_6888) && !arg1.isEnabled(EffectType.field_6883) && (arg1.isEnabled(EffectType.field_6871) || arg1.isEnabled(EffectType.field_6872) || arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            arg0.setUniform(ShaderElement.field_6900, arg4);
        }
        if (arg1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0_2: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(arg2 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, arg0);
            arg0.setUniform(ShaderElement.field_6910, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_6882)) {
            if (arg6 !== undefined) {
                arg0.setUniform(ShaderElement.field_6958, arg6);
            } else {
                arg0.setUniform(ShaderElement.field_6958, field_7999);
            }
        }
    }

    // 783 obf: e.dwa._sqw
    method_5699(
        arg0: {
            // 783 obf: e._nky
            setUniform: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 783 obf: e._rh
            method_5607: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 783 obf: e._ri
            method_5608: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_6877)) {
            if (this.field_7310 !== undefined && this.field_7384 === undefined) {
                this.method_5696();
            }
            if (this.field_7309 > 1) {
                arg2.method_5607(this.field_7310, -1, field_8001);
            }
            arg0.setUniform(ShaderElement.uBoneTransforms, field_8001);
            if (arg1.isEnabled(EffectType.field_6882)) {
                if (this.field_7358 > 1) {
                    arg2.method_5608(this.field_7359, field_8002);
                }
                arg0.setUniform(ShaderElement.uLabelDeltas, field_8002);
            }
        }
    }

    // 783 obf: e.dwa._sqy
    method_5700(
        arg0: {
            // 783 obf: e._nky
            setUniform: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.ALPHA_ENABLED)) {
            arg0.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 783 obf: e.dwa._cdu
    method_5592(
        arg0: {
            // 783 obf: e._nkh
            getAttributeLocation: (arg0: number) => number;

            // 783 obf: e._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 783 obf: e.gl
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

            // 783 obf: e._dkc
            setBlendState: (arg0: boolean) => void;

            // 783 obf: e._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 783 obf: e._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 783 obf: e._dkx
            getViewportSize: () => unknown;
            // 783 obf: e._szw
            polygonMode: unknown;

            // 783 obf: e._dln
            incrementActiveBatchesCount: () => void;

            // 783 obf: e._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg3: {
            // 783 obf: e._rxy
            method_5402: (arg0: {
                // 783 obf: e._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 783 obf: e._ryi
            method_5459: (
                arg0: number,
                arg1: {
                    // 783 obf: e._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 783 obf: e._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5423: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 783 obf: e.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 783 obf: e._pes
            method_5579: (
                arg0: {
                    // 783 obf: e._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 783 obf: e._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                },
                arg1: EffectList
            ) => void;
        },
        arg8: unknown,
        arg9: unknown,
        arg10: TextureAtlasesInfo | undefined,
        arg11: number[],
        arg12: number,
        arg13: AnimationFrameRT7,
        arg14?: number[]
    ): void {
        const var1 = arg2.gl;
        arg2.setBlendState(arg1);
        const var2 = arg2.getOESVaoExt();
        let var3 = this.field_7298[String(arg5)];
        (ShaderManager.bindShader as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_7298[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.incrementEnabledVAttAttrCount();
                var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (arg5.isEnabled(EffectType.field_6874)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6988.id));
                } else if (arg5.isEnabled(EffectType.field_6888)) {
                } else if (arg5.isEnabled(EffectType.field_6883)) {
                } else if (arg5.isEnabled(EffectType.field_6871) || arg5.isEnabled(EffectType.field_6872) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6988.id));
                    if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        arg2.incrementEnabledVAttAttrCount();
                        var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7004.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_6882)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6989.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6993.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7003.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_6877)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6990.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_8003, 0);
            if (arg5.isEnabled(EffectType.field_6877)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6990.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_8003,
                    44
                );
            }
            if (arg5.isEnabled(EffectType.field_6874)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6988.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_8003,
                    12
                );
            } else if (arg5.isEnabled(EffectType.field_6888)) {
            } else if (arg5.isEnabled(EffectType.field_6883)) {
            } else if (arg5.isEnabled(EffectType.field_6871) || arg5.isEnabled(EffectType.field_6872) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6988.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_8003,
                    12
                );
                if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_7004.id), 1, var1.FLOAT, false, field_8003, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_6882)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6989.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    true,
                    field_8003,
                    20
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_6993.id), 2, var1.FLOAT, false, field_8003, 24);
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                    4,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_8003,
                    32
                );
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7003.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_8003,
                    40
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_6877)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6990.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_8003,
                    44
                );
            }
        }
        arg7.method_5579(arg0, arg5);
        this.method_5697(arg0, arg5, arg3, arg2.getViewportSize());
        this.method_5698(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_5699(arg0, arg5, arg13);
        this.method_5700(arg0, arg5, arg6);
        if (arg14 !== undefined && this.batchRanges !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.batchRanges.length; var6++) {
                const var7 = this.batchRanges[var6];
                const var8 = arg14[var7.batchGroupId] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.polygonMode, var7.firstVertex - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.firstVertex - var4) / 3);
                    }
                    var4 = var7.batchCount;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.batchRanges.length - 1) {
                        var1.drawElements(arg2.polygonMode, var7.batchCount - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.batchCount - var4) / 3);
                    } else {
                        var5++;
                    }
                }
            }
        } else {
            var1.drawElements(arg2.polygonMode, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
            arg2.incrementActiveBatchesCount();
            arg2.incrementTrianglesCount(this.faceCount);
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

// 783 obf: e.dwa.m
method_6118 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 783 obf: e.dwa.h
class GeometryBatchHInstanceImpl {
    // 783 obf: e.dwa.h._sph
    field_7378:
        | {
              method_5592: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_5294: () => void } | undefined,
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
    // 783 obf: e.dwa.h._cco
    pointLightEffect: { method_5430: (arg0: undefined) => void } | undefined;
    // 783 obf: e.dwa.h._hws
    field_7319: undefined;
    // 783 obf: e.dwa.h._cdc
    field_7292: undefined;
    // 783 obf: e.dwa.h._sqn
    field_7379: undefined;
    // 783 obf: e.dwa.h._bi
    field_7069: { method_5294: () => void } | undefined;
    // 783 obf: e.dwa.h._hwu
    viewTransforms: undefined;
    // 783 obf: e.dwa.h._ewv
    field_7065: undefined;
    // 783 obf: e.dwa.h._czv
    field_7252: undefined;
    // 783 obf: e.dwa.h._ccr
    field_7075: undefined;
    // 783 obf: e.dwa.h._cct
    field_7286: undefined;
    // 783 obf: e.dwa.h._ccu
    field_7287: undefined;
    // 783 obf: e.dwa.h._bnm
    textureAtlasesInfo: undefined;
    // 783 obf: e.dwa.h._ccw
    field_7288: undefined;
    // 783 obf: e.dwa.h._sqo
    field_7380: undefined;
    // 783 obf: e.dwa.h._hoh
    field_7320: undefined;
    // 783 obf: e.dwa.h._hwv
    field_7321: undefined;
    // 783 obf: e.dfu._ccl
    shaderTypeID: unknown;
    // 783 obf: e.dfu._cdr
    drawEyeDepth!: number;
    // 783 obf: e.dfu._ewx
    field_7066: unknown;
    // 783 obf: e.dfu._fem
    field_7187!: boolean;
    // 783 obf: e.dfu._fen
    field_7188!: number;
    // 783 obf: e.dfu._fep
    field_7189!: boolean;

    // 783 obf: e.dwa.h.<init>
    constructor() {
        (BrowserRuntime.method_5228 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_7378 = undefined;
        this.pointLightEffect = undefined;
        this.field_7319 = undefined;
        this.field_7292 = undefined;
        this.field_7379 = undefined;
        this.field_7069 = undefined;
        this.viewTransforms = undefined;
        this.field_7065 = undefined;
        this.field_7252 = undefined;
        this.field_7075 = undefined;
        this.field_7286 = undefined;
        this.field_7287 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_7288 = undefined;
        this.field_7380 = undefined;
        this.field_7320 = undefined;
        this.field_7321 = undefined;
    }

    // 783 obf: e.dwa.h._cdf
    execute(): void {
        this.pointLightEffect!.method_5430(this.field_7319);
        this.field_7378!.method_5592(
            this.field_7292,
            this.field_7379,
            this.field_7069,
            this.viewTransforms,
            this.field_7065,
            this.field_7066,
            this.field_7252,
            this.field_7075,
            this.field_7286,
            this.field_7287,
            this.textureAtlasesInfo,
            this.field_7288,
            this.field_7380,
            this.field_7320,
            this.field_7321
        );
        this.field_7069!.method_5294();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6831', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 783 obf: e.dwa.e
const method_6119 = () => {
    return new GeometryBatchHInstanceImpl();
};
