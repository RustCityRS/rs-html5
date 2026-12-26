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

// 780 obf: e.dwa.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 780 obf: e.dwa.m
let method_6091: (
    arg0: {
        // 780 obf: e._fvc
        batchGroupId: number | undefined;
    },
    arg1: {
        // 780 obf: e._fvc
        batchGroupId: number | undefined;
    }
) => number;

// 780 obf: e.dwa.d
let field_7969: number;

// 780 obf: e.dwa.g
const field_7970 = new Float32Array(3);
// 780 obf: e.dwa.k
const field_7971 = new Float32Array(4);
// 780 obf: e.dwa.l
const field_7972 = new EffectList();
// 780 obf: e.dwa.c
const field_7973 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_7969 = 0; field_7969 < 12; field_7969++) {
    field_7973[field_7969] = AnimationConstants.boneMatrixBuffer[field_7969];
}
// 780 obf: e.dwa.b
const field_7974 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_7969 = 0; field_7969 < 4; field_7969++) {
    field_7974[field_7969] = AnimationConstants.field_6996[field_7969];
}
// 780 obf: e.dwa.a
let field_7975 = 0;
field_7975 += 12;
field_7975 += 4;
field_7975 += 4;
field_7975 += 4;
field_7975 += 8;
field_7975 += 8;
field_7975 += 4;
field_7975 += 1;
field_7975 += 2;
field_7975 += 1;
// 780 obf: e.dwa
export class GeometryBatch {
    // 780 obf: e.dwa._cab
    faceCount: number;
    // 780 obf: e.dwa._sot
    private field_7352: number[] | undefined;
    // 780 obf: e.dwa._wan
    field_7327: number;
    // 780 obf: e.dwa._sov
    private field_7353:
        | {
              field_7331: number | undefined;
              field_7332: unknown;
              field_7333: number;
              field_7334: number;
              field_7335: number;
              field_7326: number;
              textureVertexV: number;
              field_7336: number;
              field_7337: number;
              field_7338: number;
              field_7339: number;
              field_7340: number;
              field_7341: number;
              field_7342: number;
              field_7343: number;
              field_7344: number;
              field_7345: number;
              field_7346: number | undefined;
              field_7347: number;
              specularFactor: number;
          }[][]
        | undefined;
    // 780 obf: e.dwa._ful
    field_7278: number;
    // 780 obf: e.dwa._fum
    field_7279: number[];
    // 780 obf: e.dwa._sow
    field_7354: Int32Array | undefined;
    // 780 obf: e.dwa._war
    field_7328: number;
    // 780 obf: e.dwa._wat
    field_7329: number[];
    // 780 obf: e.dwa._ctl
    alphaMode!: number;
    // 780 obf: e.dwa._czz
    field_7222!: number;
    // 780 obf: e.dwa._czy
    blendMode!: number;
    // 780 obf: e.dwa._wau
    field_7330!: boolean;
    // 780 obf: e.dwa._czg
    field_7214!: boolean;
    // 780 obf: e.dwa._czf
    field_7213!: boolean;
    // 780 obf: e.dwa._bny
    arrayBufferData: ArrayBuffer | undefined;
    // 780 obf: e.dwa._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 780 obf: e.dwa._boa
    field_7266!: number;
    // 780 obf: e.dwa._fuy
    indexBufferData: ArrayBuffer | undefined;
    // 780 obf: e.dwa._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 780 obf: e.dwa._fva
    field_7286!: number;
    // 780 obf: e.dwa._cai
    field_7267!: Record<string, unknown>;
    // 780 obf: e.dwa._hva
    field_7293: { field_7348: GeometryBatch; batchGroupId: number | undefined }[] | undefined;
    // 780 obf: e.dwa._fui
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 780 obf: e.dwa._fuv
    field_7284!: number;
    // 780 obf: e.dwa._fuw
    field_7285!: number;

    // 780 obf: e.dwa.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 780 obf: e._cab
            faceCount: number;
            // 780 obf: e._wan
            field_7327: number;
            // 780 obf: e._ful
            field_7278: number;
            // 780 obf: e._fum
            field_7279: number[];
            // 780 obf: e._war
            field_7328: number;
            // 780 obf: e._wat
            field_7329: number[];
            // 780 obf: e._ctl
            alphaMode: number;
            // 780 obf: e._czz
            field_7222: number;
            // 780 obf: e._czy
            blendMode: number;
            // 780 obf: e._wau
            field_7330: boolean;
            // 780 obf: e._czg
            field_7214: boolean;
            // 780 obf: e._czf
            field_7213: boolean;
            // 780 obf: e._bny
            arrayBufferData: ArrayBuffer;
            // 780 obf: e._boa
            field_7266: number;
            // 780 obf: e._fuy
            indexBufferData: ArrayBuffer;
            // 780 obf: e._fva
            field_7286: number;
            // 780 obf: e._fui
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ) {
        this.faceCount = 0;
        this.field_7352 = new Array<number>(0);
        this.field_7327 = 0;
        this.field_7353 = new Array<
            {
                field_7331: number | undefined;
                field_7332: unknown;
                field_7333: number;
                field_7334: number;
                field_7335: number;
                field_7326: number;
                textureVertexV: number;
                field_7336: number;
                field_7337: number;
                field_7338: number;
                field_7339: number;
                field_7340: number;
                field_7341: number;
                field_7342: number;
                field_7343: number;
                field_7344: number;
                field_7345: number;
                field_7346: number | undefined;
                field_7347: number;
                specularFactor: number;
            }[]
        >(0);
        this.field_7278 = 1;
        this.field_7279 = new Array<number>(0);
        this.field_7354 = undefined;
        this.field_7328 = 1;
        this.field_7329 = new Array<number>(0);

        this.field_7267 = {};
        this.field_7293 = undefined;
        this.batchRanges = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 780 obf: e.dwa._bg
    init(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 780 obf: e._cab
            faceCount: number;
            // 780 obf: e._wan
            field_7327: number;
            // 780 obf: e._ful
            field_7278: number;
            // 780 obf: e._fum
            field_7279: number[];
            // 780 obf: e._war
            field_7328: number;
            // 780 obf: e._wat
            field_7329: number[];
            // 780 obf: e._ctl
            alphaMode: number;
            // 780 obf: e._czz
            field_7222: number;
            // 780 obf: e._czy
            blendMode: number;
            // 780 obf: e._wau
            field_7330: boolean;
            // 780 obf: e._czg
            field_7214: boolean;
            // 780 obf: e._czf
            field_7213: boolean;
            // 780 obf: e._bny
            arrayBufferData: ArrayBuffer;
            // 780 obf: e._boa
            field_7266: number;
            // 780 obf: e._fuy
            indexBufferData: ArrayBuffer;
            // 780 obf: e._fva
            field_7286: number;
            // 780 obf: e._fui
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
            this.field_7222 = arg0.method_5502();
            this.blendMode = arg0.getBlendMode();
            this.field_7330 = arg0.method_5499() > 0;
            this.field_7214 = arg0.method_5519();
            this.field_7213 = arg0.method_5518();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_7222 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.field_7330 = false;
            this.field_7214 = false;
            this.field_7213 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_7327 = arg4.field_7327;
            this.field_7278 = arg4.field_7278;
            this.field_7279 = arg4.field_7279;
            this.field_7328 = arg4.field_7328;
            this.field_7329 = arg4.field_7329;
            this.alphaMode = arg4.alphaMode;
            this.field_7222 = arg4.field_7222;
            this.blendMode = arg4.blendMode;
            this.field_7330 = arg4.field_7330;
            this.field_7214 = arg4.field_7214;
            this.field_7213 = arg4.field_7213;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_7266 = arg4.field_7266;
            this.indexBufferData = arg4.indexBufferData;
            this.field_7286 = arg4.field_7286;
            this.batchRanges = arg4.batchRanges;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.g2();
            this.field_7327 = arg6.g2();
            this.field_7278 = arg6.g2();
            this.field_7279 = [];
            for (let var1 = 0; var1 < this.field_7278 - 1; var1++) {
                this.field_7279[arg6.g2()] = arg6.g2();
            }
            this.field_7328 = arg6.g2();
            this.field_7329 = [];
            for (let var2 = 0; var2 < this.field_7328 - 1; var2++) {
                this.field_7329[arg6.g2()] = arg6.g2();
            }
            this.alphaMode = arg6.g1();
            this.field_7222 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_7284 = arg6.g1();
            this.field_7285 = arg6.g1();
            this.field_7330 = arg6.g1() === 1;
            this.field_7214 = arg6.g1() === 1;
            this.field_7213 = arg6.g1() === 1;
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
            this.field_7222 = arg3.method_5502();
            this.blendMode = arg3.getBlendMode();
            this.field_7330 = arg3.method_5663();
            this.field_7214 = arg3.method_5519();
            this.field_7213 = arg3.method_5518();
            this.field_7293 = new Array(0);
            this.method_5586(arg3, arg5);
        } else {
            throw new Error('2220 ');
        }
    }

    // 780 obf: e.dwa._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 780 obf: e.dwa._spd
    method_5661(arg0: number): number {
        return this.field_7352![arg0];
    }

    // 780 obf: e.dwa._spf
    method_5662(): number {
        return this.field_7327;
    }

    // 780 obf: e.dwa._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 780 obf: e.dwa._dvu
    method_5502(): number {
        return this.field_7222;
    }

    // 780 obf: e.dwa._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 780 obf: e.dwa._spg
    method_5663(): boolean {
        return this.field_7330;
    }

    // 780 obf: e.dwa._rqt
    method_5519(): boolean {
        return this.field_7214;
    }

    // 780 obf: e.dwa._rqs
    method_5518(): boolean {
        return this.field_7213;
    }

    // 780 obf: e.dwa._hvy
    method_5584(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 780 obf: e.dwa._hwa
    method_5585(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 780 obf: e.dwa._hwb
    method_5586(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.getFaceCount();
        this.field_7327 += arg0.method_5662();
        this.field_7293!.push({
            field_7348: arg0,
            batchGroupId: arg1
        });
    }

    // 780 obf: e.dwa._rv
    serialize(
        arg0: boolean,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_7327: number;
        field_7278: number;
        field_7279: number[];
        field_7328: number;
        field_7329: number[];
        alphaMode: number;
        field_7222: number;
        blendMode: number;
        field_7330: boolean;
        field_7214: boolean;
        field_7213: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_7266: number;
        indexBufferData: ArrayBuffer | undefined;
        field_7286: number;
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
            field_7327: this.field_7327,
            field_7278: this.field_7278,
            field_7279: this.field_7279,
            field_7328: this.field_7328,
            field_7329: this.field_7329,
            alphaMode: this.alphaMode,
            field_7222: this.field_7222,
            blendMode: this.blendMode,
            field_7330: this.field_7330,
            field_7214: this.field_7214,
            field_7213: this.field_7213,
            arrayBufferData: var1,
            field_7266: this.field_7266,
            indexBufferData: var2,
            field_7286: this.field_7286,
            batchRanges: this.batchRanges
        };
    }

    // 780 obf: e.dwa._dsf
    serializeToPacket(arg0: {
        // 780 obf: e._lhi
        p2: (arg0: number) => void;

        // 780 obf: e._lhh
        p1: (arg0: number) => void;

        // 780 obf: e._loz
        p4: (arg0: number) => void;

        // 780 obf: e._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.faceCount);
        arg0.p2(this.field_7327);
        arg0.p2(this.field_7278);
        for (let var1 = 0; var1 < this.field_7279.length; var1++) {
            if (this.field_7279[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_7279[var1]);
            }
        }
        arg0.p2(this.field_7328);
        for (let var2 = 0; var2 < this.field_7329.length; var2++) {
            if (this.field_7329[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_7329[var2]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_7222);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_7284);
        arg0.p1(this.field_7285);
        arg0.p1(this.field_7330 ? 1 : 0);
        arg0.p1(this.field_7214 ? 1 : 0);
        arg0.p1(this.field_7213 ? 1 : 0);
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

    // 780 obf: e.dwa._hwe
    method_5587(): boolean {
        if (this.field_7278 > 1 || this.field_7328 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: e.dwa._hwg
    method_5588(): number {
        return this.field_7266 + this.field_7286;
    }

    // 780 obf: e.dwa._hwi
    method_5589(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_7330 !== arg0.method_5663()) {
            return false;
        }
        if (this.field_7214 !== arg0.method_5519()) {
            return false;
        }
        if (this.field_7213 !== arg0.method_5518()) {
            return false;
        }
        if ((this.faceCount + arg0.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_7222 !== arg0.method_5502()) {
            return false;
        }
        return true;
    }

    // 780 obf: e.dwa._hwj
    method_5590(): void {
        this.field_7293!.sort(method_6091);
        this.arrayBufferData = new ArrayBuffer(this.field_7327 * field_7975);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_7293!.length; var7++) {
            const var8 = this.field_7293![var7].field_7348;
            const var9 = this.field_7293![var7].batchGroupId;
            const buffer = var8.method_5585();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_7975;
            if (var9 !== undefined && (var7 === 0 || this.field_7293![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_7293!.length - 1 || this.field_7293![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_5584();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_7278 = 1;
        this.field_7279 = [];
        this.field_7328 = 1;
        this.field_7329 = [];
        this.field_7293 = undefined;
    }

    // 780 obf: e.dwa._spj
    method_5664(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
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
            if (this.field_7330 !== arg1.method_5499() > 0) {
                return false;
            }
            if (this.field_7214 !== arg1.method_5519()) {
                return false;
            }
            if (this.field_7213 !== arg1.method_5518()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_7222 !== arg1.method_5502()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_7279[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_7279[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_7279[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_7278 + var1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7329[arg3] === undefined && this.field_7328 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_7352!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_7279[arg2[0]] === undefined) {
                this.field_7279[arg2[0]] = this.field_7278++;
            }
            if (arg2[1] !== undefined && this.field_7279[arg2[1]] === undefined) {
                this.field_7279[arg2[1]] = this.field_7278++;
            }
            if (arg2[2] !== undefined && this.field_7279[arg2[2]] === undefined) {
                this.field_7279[arg2[2]] = this.field_7278++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7329[arg3] === undefined) {
                this.field_7329[arg3] = this.field_7328++;
            }
        }
        return true;
    }

    // 780 obf: e.dwa._spl
    method_5665(arg0: {
        // 780 obf: e._gmu
        method_5652: () => unknown;

        // 780 obf: e._pii
        method_5659: (arg0: unknown) => number;
    }): void {
        if (arg0.method_5652()) {
            this.field_7352!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_5659(arg0_2) - arg0.method_5659(arg1);
            });
        }
    }

    // 780 obf: e.dwa._spn
    method_5666(
        arg0: {
            // 780 obf: e._gms
            method_5651: (arg0: number) => number | undefined;

            // 780 obf: e._gmg
            getFaceMaterial: (arg0: number) => number;

            // 780 obf: e._gmq
            method_5650: (arg0: number) => boolean;

            // 780 obf: e._gmo
            method_5648: (arg0: number, arg1: Material | undefined) => number;

            // 780 obf: e._gmp
            method_5649: (arg0: number) => boolean;

            // 780 obf: e._glz
            method_5644: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 780 obf: e._gmb
            method_5645: (arg0: number, arg1: Float32Array) => void;

            // 780 obf: e._bib
            method_5577: (arg0: number) => number;

            // 780 obf: e._glx
            method_5643: (arg0: number, arg1: number) => number;

            // 780 obf: e._glq
            method_5640: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_7351: Float32Array; count: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_7352!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_7352!.length; var7++) {
            const var8 = this.field_7352![var7];
            const var9 = arg0.method_5651(var8);
            const var10 = arg0.getFaceMaterial(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.getMaterial(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_5492();
                    var12 = var3.method_5493();
                    if (arg3 !== undefined) {
                        if (var3.method_5509()) {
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
                        if (var3.method_5510()) {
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

            if (arg0.method_5650(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_5648(var8, var3);
            }
            const var17 = arg0.method_5649(var8);
            arg1[var8] = arg0.method_5644(var8);
            arg0.method_5645(var8, var6);
            const var18 = arg0.method_5577(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.getRepeatS() === TextureWrapMode.CLAMP || var3.getRepeatS() === TextureWrapMode.field_7232 ? 1 : 0;
                var21 = var3.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                var20 = var3.getRepeatT() === TextureWrapMode.CLAMP || var3.getRepeatT() === TextureWrapMode.field_7232 ? 1 : 0;
                var22 = var3.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                var23 = var3.method_5499();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_5643(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_7351: vec3.create(arg1[var8] as number[] | Float32Array<ArrayBufferLike> | undefined),
                        count: 1
                    };
                } else {
                    vec3.add(arg2[var25].field_7351, arg1[var8] as number[] | Float32Array<ArrayBufferLike>);
                    arg2[var25].count++;
                }
                const var26 = arg0.method_5640(var25);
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
                let var31 = this.field_7353![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_7353![var25] = var31 = new Array<{
                        // 780 obf: e._spq
                        field_7331: number | undefined;
                        // 780 obf: e._sps
                        field_7332: unknown;
                        // 780 obf: e._spu
                        field_7333: number;
                        // 780 obf: e._bcr
                        field_7334: number;
                        // 780 obf: e._spv
                        field_7335: number;
                        // 780 obf: e._gmc
                        field_7326: number;
                        // 780 obf: e._gmd
                        textureVertexV: number;
                        // 780 obf: e._spw
                        field_7336: number;
                        // 780 obf: e._spx
                        field_7337: number;
                        // 780 obf: e._spz
                        field_7338: number;
                        // 780 obf: e._sqa
                        field_7339: number;
                        // 780 obf: e._sqb
                        field_7340: number;
                        // 780 obf: e._sqc
                        field_7341: number;
                        // 780 obf: e._sqd
                        field_7342: number;
                        // 780 obf: e._sqf
                        field_7343: number;
                        // 780 obf: e._sqg
                        field_7344: number;
                        // 780 obf: e._sqi
                        field_7345: number;
                        // 780 obf: e._sqk
                        field_7346: number | undefined;
                        // 780 obf: e._sql
                        field_7347: number;
                        // 780 obf: e._fbk
                        specularFactor: number;
                    }>(0);
                    var30 = this.field_7327++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_7332 === var9 && var34.field_7333 === var10 && var34.field_7336 === var19 && var34.field_7337 === var20 && var34.field_7338 === var21 && var34.field_7339 === var22 && var34.field_7326 === var27 && var34.textureVertexV === var28 && var34.field_7334 === var2 && var34.field_7335 === var18 && var34.field_7346 === var29 && var34.field_7347 === var26 && var34.specularFactor === var23) {
                            var30 = var34.field_7331;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_7327++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_7331: var30,
                        field_7332: var9,
                        field_7333: var10,
                        field_7334: var2,
                        field_7335: var18,
                        field_7326: var27,
                        textureVertexV: var28,
                        field_7336: var19,
                        field_7337: var20,
                        field_7338: var21,
                        field_7339: var22,
                        field_7340: var13,
                        field_7341: var14,
                        field_7342: var15,
                        field_7343: var1,
                        field_7344: var11,
                        field_7345: var12,
                        field_7346: var29,
                        field_7347: var26,
                        specularFactor: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 780 obf: e.dwa._hwm
    method_5592(
        arg0: {
            // 780 obf: e._gll
            method_5637: (arg0: number) => number;

            // 780 obf: e._gln
            method_5638: (arg0: number) => number;

            // 780 obf: e._glp
            method_5639: (arg0: number) => number;

            // 780 obf: e._bhz
            method_5576: (arg0: number) => number;
        },
        arg1: { field_7351: unknown }[],
        arg2: unknown[],
        arg3: number[],
        arg4: number[]
    ): void;
    method_5592(
        this: GeometryBatch,
        arg0: {
            // 780 obf: e._gll
            method_5637: (arg0: number) => number;

            // 780 obf: e._gln
            method_5638: (arg0: number) => number;

            // 780 obf: e._glp
            method_5639: (arg0: number) => number;

            // 780 obf: e._bhz
            method_5576: (arg0: number) => number;
        },
        arg1: { field_7351: number[] }[],
        arg2: number[][],
        arg3: number[],
        arg4: number[]
    ): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_7327 * field_7975);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_7353!.length; var7++) {
            const var8 = this.field_7353![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_7331! * field_7975;
                let var12 = var11 / 4;
                const var13 = arg0.method_5637(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_5638(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_5639(var7);
                var3[var12++] = var15;

                if (var10.field_7346! > -1) {
                    var1 = arg2[var10.field_7346!];
                } else {
                    var1 = arg1[var7].field_7351;
                }
                this.method_5667(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.specularFactor;
                var11 = 4 * var12++;

                if (var10.field_7334 !== undefined) {
                    var2 = var10.field_7334;
                } else {
                    var2 = var10.field_7347;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.field_7326;
                var3[var12++] = var10.textureVertexV;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_7340;
                var4[var16++] = var10.field_7343;
                let var17 = var10.field_7344 * 8192;
                var17 += 32768;
                let var18 = var10.field_7345 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_7336;
                var6[var11++] = var10.field_7337;
                var6[var11++] = var10.field_7338;
                var6[var11++] = var10.field_7339;
                var6[var11++] = var10.field_7341;
                if (arg0.method_5576(var7) !== undefined) {
                    var6[var11++] = this.field_7279[arg0.method_5576(var7)];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_7335 !== undefined) {
                    var6[var11++] = this.field_7329[var10.field_7335];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_7975 !== 0) {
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
        this.field_7352 = undefined;
        this.field_7353 = undefined;
    }

    // 780 obf: e.dwa._sqm
    method_5667(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 780 obf: e.dwa._ccj
    uploadState(arg0: {
        // 780 obf: e.gl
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
        this.field_7266 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_7286 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 780 obf: e.dwa._kb
    destroy(arg0?: {
        // 780 obf: e._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 780 obf: e.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7267) {
                    var1.deleteVertexArrayOES(this.field_7267[var2]);
                }
                this.field_7267 = {};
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

    // 780 obf: e.dwa.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = field_7975 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7327; var3++) {
            field_7970[0] = var2[var3 * var1 + 0];
            field_7970[1] = var2[var3 * var1 + 1];
            field_7970[2] = var2[var3 * var1 + 2];
            mat4_.multiplyVec3(arg0, field_7970);
            var2[var3 * var1 + 0] = field_7970[0];
            var2[var3 * var1 + 1] = field_7970[1];
            var2[var3 * var1 + 2] = field_7970[2];
        }
    }

    // 780 obf: e.dwa.translate
    translate(arg0: number[]): void {
        const var1 = field_7975 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7327; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 780 obf: e.dwa.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        const var1 = field_7975 / 4;
        const var2 = field_7975 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_7327; var5++) {
            field_7970[0] = var3[var5 * var1 + 0];
            field_7970[1] = var3[var5 * var1 + 1];
            field_7970[2] = var3[var5 * var1 + 2];
            quat4.multiplyVec3(arg0, field_7970);
            var3[var5 * var1 + 0] = field_7970[0];
            var3[var5 * var1 + 1] = field_7970[1];
            var3[var5 * var1 + 2] = field_7970[2];
            if (arg1) {
                field_7970[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_7970[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_7970[2] = 0;
                const var6 = vec3.dot(field_7970, field_7970);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_7970[0] *= var7;
                field_7970[1] *= var7;
                field_7970[2] = 1 - var6 / 2;
                quat4.multiplyVec3(arg0, field_7970);
                this.method_5667(var4, var5 * var2 + 6, field_7970[0], field_7970[1], field_7970[2]);
            }
        }
    }

    // 780 obf: e.dwa._hsz
    zoneAngle(arg0: number, arg1: unknown): void {
        const var1 = field_7975 / 4;
        const var2 = field_7975 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_7327; var5++) {
            field_7970[0] = var3[var5 * var1 + 0];
            field_7970[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_7970[2];
                var3[var5 * var1 + 2] = -field_7970[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_7970[0];
                var3[var5 * var1 + 2] = -field_7970[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_7970[2];
                var3[var5 * var1 + 2] = field_7970[0];
            }

            if (arg1) {
                field_7970[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_7970[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_7970[2] = 0;
                const var6 = vec3.dot(field_7970, field_7970);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_7970[0] *= var7;
                field_7970[1] *= var7;
                field_7970[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_7970[2];
                    field_7970[2] = -field_7970[0];
                    field_7970[0] = var8;
                } else if (arg0 == 2) {
                    field_7970[0] = -field_7970[0];
                    field_7970[2] = -field_7970[2];
                } else if (arg0 == 3) {
                    const var9 = -field_7970[2];
                    field_7970[2] = field_7970[0];
                    field_7970[0] = var9;
                }

                this.method_5667(var4, var5 * var2 + 6, field_7970[0], field_7970[1], field_7970[2]);
            }
        }
    }

    // 780 obf: e.dwa._hwp
    method_5593(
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
    method_5593(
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
        const var1 = field_7975 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7327; var3++) {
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

    // 780 obf: e.dwa._hwr
    method_5594(arg0: {
        // 780 obf: e._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 780 obf: e._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_7975 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_7327; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_7975 + 44] === 1;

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

    // 780 obf: e.dwa._cdp
    gatherDrawCommands(
        arg0: {
            // 780 obf: e._gyx
            method_5660: () => number;
            // 780 obf: e._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 780 obf: e.id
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
            // 780 obf: e._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: GeometryBatch,
        arg0: {
            // 780 obf: e._gyx
            method_5660: () => number;
            // 780 obf: e._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 780 obf: e.id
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
            // 780 obf: e._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_7972.reset();
        arg4.copyState(field_7972);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_7166;
        if ((field_7972.isEnabled(EffectType.field_6855) || field_7972.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_7972.isEnabled(EffectType.DISTANCE_FOG) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.isModifiesAlpha()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_7167;
        }
        if (this.field_7213 || !arg2.method_5424()) {
            field_7972.disable(EffectType.field_6844);
            field_7972.disable(EffectType.field_6845);
            field_7972.disable(EffectType.SPECULAR_LIGHTING);
            field_7972.disable(EffectType.POINT_LIGHTING);
            field_7972.disable(EffectType.SHADOW_MAP);
            field_7972.enable(EffectType.field_6846);
        }
        if ((field_7972.isEnabled(EffectType.field_6855) || field_7972.isEnabled(EffectType.TEXTURE_ATLAS)) && field_7972.isDisabled(EffectType.field_6861) && field_7972.isDisabled(EffectType.field_6856)) {
            if (this.field_7330 === true) {
                if (field_7972.isEnabled(EffectType.field_6845)) {
                    field_7972.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_7972.enable(EffectType.field_6865);
                }
            }
            if (this.field_7214) {
                if (arg2.isEffectEnabled(EffectId.field_7057)) {
                    field_7972.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_7972.enable(EffectType.field_6865);
                }
            }
        }
        const var3 = this.field_7222;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_7972.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_7972.enable(EffectType.field_6864);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_7972);
        const var5 = var4.getEffectList();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_7076, method_6092);
        const var7 = EffectManager.getEffectState();
        const var8 = (var7 as typeof var7 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var9 = (var8 as { method_5399: () => unknown }).method_5399();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_5660();
        }
        (var6 as { field_7157: boolean }).field_7157 = var1;
        (var6 as { field_7158: number }).field_7158 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_7037: unknown }).field_7037 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_7348: GeometryBatch }).field_7348 = this;
        (var6 as { pointLightEffect: unknown }).pointLightEffect = var8;
        (var6 as { field_7288: unknown }).field_7288 = var9;
        (var6 as { field_7261: unknown }).field_7261 = var4;
        (var6 as { field_7349: boolean }).field_7349 = var1;
        (var6 as { field_7040: unknown }).field_7040 = arg1;
        (var6 as { priority: number }).priority = var2;
        (
            var6 as {
                viewTransforms: {
                    // 780 obf: e._rxz
                    method_5424: () => unknown;

                    // 780 obf: e._ryh
                    isEffectEnabled: (arg0: number) => unknown;
                };
            }
        ).viewTransforms = arg2;
        (
            var6 as {
                field_7036: {
                    // 780 obf: e.id
                    id: number;
                };
            }
        ).field_7036 = arg3;
        (var6 as { field_7222: number }).field_7222 = var3;
        (var6 as { field_7046: unknown }).field_7046 = arg5;
        (var6 as { field_7255: unknown }).field_7255 = arg6;
        (var6 as { field_7256: unknown }).field_7256 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_7257: number[] }).field_7257 = arg9;
        (var6 as { field_7350: unknown }).field_7350 = arg10;
        (
            var6 as {
                field_7289: {
                    // 780 obf: e._rm
                    isModifiesAlpha: () => boolean;
                };
            }
        ).field_7289 = arg11;
        (var6 as { field_7290: unknown }).field_7290 = arg12;
        return var6;
    }

    // 780 obf: e.dwa._cdt
    method_5563(
        arg0: {
            // 780 obf: e.gl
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

            // 780 obf: e._dkc
            setBlendState: (arg0: boolean) => void;

            // 780 obf: e._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 780 obf: e._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 780 obf: e._dkx
            getViewportSize: () => unknown;
            // 780 obf: e._szw
            polygonMode: unknown;

            // 780 obf: e._dln
            incrementActiveBatchesCount: () => void;

            // 780 obf: e._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: {
            // 780 obf: e._rxz
            method_5424: () => boolean;

            // 780 obf: e._ryh
            isEffectEnabled: (arg0: number) => boolean;

            // 780 obf: e._rxy
            method_5373: (arg0: {
                // 780 obf: e._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 780 obf: e._ryi
            method_5430: (
                arg0: number,
                arg1: {
                    // 780 obf: e._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 780 obf: e._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5394: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg2: {
            // 780 obf: e.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 780 obf: e._pes
            method_5551: (
                arg0: {
                    // 780 obf: e._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 780 obf: e._nky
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
        field_7972.reset();
        arg3.copyState(field_7972);
        let var1 = false;
        if ((field_7972.isEnabled(EffectType.field_6855) || field_7972.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_7972.isEnabled(EffectType.DISTANCE_FOG) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.isModifiesAlpha()))) {
            var1 = true;
        }
        if (this.field_7213 || !arg1.method_5424()) {
            field_7972.disable(EffectType.field_6844);
            field_7972.disable(EffectType.field_6845);
            field_7972.disable(EffectType.SPECULAR_LIGHTING);
            field_7972.disable(EffectType.POINT_LIGHTING);
            field_7972.disable(EffectType.SHADOW_MAP);
            field_7972.enable(EffectType.field_6846);
        }
        if ((field_7972.isEnabled(EffectType.field_6855) || field_7972.isEnabled(EffectType.TEXTURE_ATLAS)) && field_7972.isDisabled(EffectType.field_6856) && field_7972.isDisabled(EffectType.field_6861)) {
            if (this.field_7330 === true) {
                if (field_7972.isEnabled(EffectType.field_6845)) {
                    field_7972.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_7972.enable(EffectType.field_6865);
                }
            }
            if (this.field_7214) {
                if (arg1.isEffectEnabled(EffectId.field_7057)) {
                    field_7972.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_7972.enable(EffectType.field_6865);
                }
            }
        }
        const var2 = this.field_7222;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_7972.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_7972.enable(EffectType.field_6864);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_7972);
        const var4 = var3.getEffectList();
        const var5 = var4.method_5207(field_7972);
        (
            this.method_5564 as ((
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
                typeof this.method_5564
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 780 obf: e.dwa._sqq
    method_5668(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_7279.length; var2++) {
            if (this.field_7279[var2] !== undefined) {
                var1++;
            }
        }
        this.field_7354 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_7279.length; var4++) {
            if (this.field_7279[var4] == undefined) {
                continue;
            }
            this.field_7354[var3++] = var4;
            this.field_7354[var3++] = this.field_7279[var4];
        }
        (this.field_7279 as number[] & { field_7354: Int32Array<ArrayBufferLike> }).field_7354 = this.field_7354;
    }

    // 780 obf: e.dwa._sqs
    method_5669(
        arg0: {
            // 780 obf: e._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 780 obf: e._rxy
            method_5373: (arg0: {
                // 780 obf: e._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 780 obf: e._ryi
            method_5430: (
                arg0: number,
                arg1: {
                    // 780 obf: e._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 780 obf: e._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5394: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_6847)) {
        } else if (arg1.isEnabled(EffectType.field_6861)) {
        } else if (arg1.isEnabled(EffectType.field_6856)) {
        } else {
            if ((!arg1.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg1.isEnabled(EffectType.field_6844)) || arg1.isEnabled(EffectType.field_6845)) {
                arg2.method_5373(arg0);
            }
            if (arg1.isEnabled(EffectType.POINT_LIGHTING)) {
                arg2.method_5430(EffectId.POINTLIGHT, arg0);
            }
            if (arg1.isEnabled(EffectType.SHADOW_MAP)) {
                const var1 = arg2.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg0.setUniform(ShaderElement.uSunlightViewMatrix, var1.geSuntLightViewMatrix());
                var1.method_5394(arg0);
            }
            if (arg1.isEnabled(EffectType.DISTANCE_FOG)) {
                arg2.method_5430(EffectId.field_7056, arg0);
            }
            if (arg1.isEnabled(EffectType.field_6848)) {
                arg2.method_5430(EffectId.field_7060, arg0);
            }
            if (arg1.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg2.method_5430(EffectId.LIGHT_SCATTERING, arg0);
            }
            if (arg1.isEnabled(EffectType.field_6849)) {
                arg2.method_5430(EffectId.field_6849, arg0);
            }
            if (arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                arg2.method_5430(EffectId.field_7057, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_6852)) {
            arg0.setUniform(ShaderElement.field_6919, ReflectionManager.method_5450());
        }
    }

    // 780 obf: e.dwa._squ
    method_5670(
        arg0: {
            // 780 obf: e._nky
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
        if (arg1.isEnabled(EffectType.field_6847) || (!arg1.isEnabled(EffectType.field_6861) && !arg1.isEnabled(EffectType.field_6856) && (arg1.isEnabled(EffectType.field_6844) || arg1.isEnabled(EffectType.field_6845) || arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            arg0.setUniform(ShaderElement.field_6873, arg4);
        }
        if (arg1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0_2: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(arg2 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, arg0);
            arg0.setUniform(ShaderElement.field_6883, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_6855)) {
            if (arg6 !== undefined) {
                arg0.setUniform(ShaderElement.field_6931, arg6);
            } else {
                arg0.setUniform(ShaderElement.field_6931, field_7971);
            }
        }
    }

    // 780 obf: e.dwa._sqw
    method_5671(
        arg0: {
            // 780 obf: e._nky
            setUniform: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 780 obf: e._rh
            method_5579: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 780 obf: e._ri
            method_5580: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_6850)) {
            if (this.field_7279 !== undefined && this.field_7354 === undefined) {
                this.method_5668();
            }
            if (this.field_7278 > 1) {
                arg2.method_5579(this.field_7279, -1, field_7973);
            }
            arg0.setUniform(ShaderElement.uBoneTransforms, field_7973);
            if (arg1.isEnabled(EffectType.field_6855)) {
                if (this.field_7328 > 1) {
                    arg2.method_5580(this.field_7329, field_7974);
                }
                arg0.setUniform(ShaderElement.uLabelDeltas, field_7974);
            }
        }
    }

    // 780 obf: e.dwa._sqy
    method_5672(
        arg0: {
            // 780 obf: e._nky
            setUniform: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.ALPHA_ENABLED)) {
            arg0.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 780 obf: e.dwa._cdu
    method_5564(
        arg0: {
            // 780 obf: e._nkh
            getAttributeLocation: (arg0: number) => number;

            // 780 obf: e._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 780 obf: e.gl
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

            // 780 obf: e._dkc
            setBlendState: (arg0: boolean) => void;

            // 780 obf: e._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 780 obf: e._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 780 obf: e._dkx
            getViewportSize: () => unknown;
            // 780 obf: e._szw
            polygonMode: unknown;

            // 780 obf: e._dln
            incrementActiveBatchesCount: () => void;

            // 780 obf: e._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg3: {
            // 780 obf: e._rxy
            method_5373: (arg0: {
                // 780 obf: e._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 780 obf: e._ryi
            method_5430: (
                arg0: number,
                arg1: {
                    // 780 obf: e._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 780 obf: e._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5394: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 780 obf: e.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 780 obf: e._pes
            method_5551: (
                arg0: {
                    // 780 obf: e._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 780 obf: e._nky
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
        let var3 = this.field_7267[String(arg5)];
        (ShaderManager.bindShader as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_7267[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.incrementEnabledVAttAttrCount();
                var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (arg5.isEnabled(EffectType.field_6847)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6961.id));
                } else if (arg5.isEnabled(EffectType.field_6861)) {
                } else if (arg5.isEnabled(EffectType.field_6856)) {
                } else if (arg5.isEnabled(EffectType.field_6844) || arg5.isEnabled(EffectType.field_6845) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6961.id));
                    if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        arg2.incrementEnabledVAttAttrCount();
                        var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6977.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_6855)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6962.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6966.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6976.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_6850)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6963.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_7975, 0);
            if (arg5.isEnabled(EffectType.field_6850)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6963.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_7975,
                    44
                );
            }
            if (arg5.isEnabled(EffectType.field_6847)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6961.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_7975,
                    12
                );
            } else if (arg5.isEnabled(EffectType.field_6861)) {
            } else if (arg5.isEnabled(EffectType.field_6856)) {
            } else if (arg5.isEnabled(EffectType.field_6844) || arg5.isEnabled(EffectType.field_6845) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6961.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_7975,
                    12
                );
                if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_6977.id), 1, var1.FLOAT, false, field_7975, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_6855)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6962.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    true,
                    field_7975,
                    20
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_6966.id), 2, var1.FLOAT, false, field_7975, 24);
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                    4,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_7975,
                    32
                );
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6976.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_7975,
                    40
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_6850)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6963.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_7975,
                    44
                );
            }
        }
        arg7.method_5551(arg0, arg5);
        this.method_5669(arg0, arg5, arg3, arg2.getViewportSize());
        this.method_5670(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_5671(arg0, arg5, arg13);
        this.method_5672(arg0, arg5, arg6);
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

// 780 obf: e.dwa.m
method_6091 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 780 obf: e.dwa.h
class GeometryBatchHInstanceImpl {
    // 780 obf: e.dwa.h._sph
    field_7348:
        | {
              method_5564: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_5264: () => void } | undefined,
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
    // 780 obf: e.dwa.h._cco
    pointLightEffect: { method_5401: (arg0: undefined) => void } | undefined;
    // 780 obf: e.dwa.h._hws
    field_7288: undefined;
    // 780 obf: e.dwa.h._cdc
    field_7261: undefined;
    // 780 obf: e.dwa.h._sqn
    field_7349: undefined;
    // 780 obf: e.dwa.h._bi
    field_7040: { method_5264: () => void } | undefined;
    // 780 obf: e.dwa.h._hwu
    viewTransforms: undefined;
    // 780 obf: e.dwa.h._ewv
    field_7036: undefined;
    // 780 obf: e.dwa.h._czz
    field_7222: undefined;
    // 780 obf: e.dwa.h._ccr
    field_7046: undefined;
    // 780 obf: e.dwa.h._cct
    field_7255: undefined;
    // 780 obf: e.dwa.h._ccu
    field_7256: undefined;
    // 780 obf: e.dwa.h._bnw
    textureAtlasesInfo: undefined;
    // 780 obf: e.dwa.h._ccw
    field_7257: undefined;
    // 780 obf: e.dwa.h._sqo
    field_7350: undefined;
    // 780 obf: e.dwa.h._hoh
    field_7289: undefined;
    // 780 obf: e.dwa.h._hwv
    field_7290: undefined;
    // 780 obf: e.dfu._ccl
    shaderTypeID: unknown;
    // 780 obf: e.dfu._cdr
    drawEyeDepth!: number;
    // 780 obf: e.dfu._ewx
    field_7037: unknown;
    // 780 obf: e.dfu._fem
    field_7157!: boolean;
    // 780 obf: e.dfu._fen
    field_7158!: number;
    // 780 obf: e.dfu._fep
    field_7159!: boolean;

    // 780 obf: e.dwa.h.<init>
    constructor() {
        (BrowserRuntime.method_5198 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_7348 = undefined;
        this.pointLightEffect = undefined;
        this.field_7288 = undefined;
        this.field_7261 = undefined;
        this.field_7349 = undefined;
        this.field_7040 = undefined;
        this.viewTransforms = undefined;
        this.field_7036 = undefined;
        this.field_7222 = undefined;
        this.field_7046 = undefined;
        this.field_7255 = undefined;
        this.field_7256 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_7257 = undefined;
        this.field_7350 = undefined;
        this.field_7289 = undefined;
        this.field_7290 = undefined;
    }

    // 780 obf: e.dwa.h._cdf
    execute(): void {
        this.pointLightEffect!.method_5401(this.field_7288);
        this.field_7348!.method_5564(
            this.field_7261,
            this.field_7349,
            this.field_7040,
            this.viewTransforms,
            this.field_7036,
            this.field_7037,
            this.field_7222,
            this.field_7046,
            this.field_7255,
            this.field_7256,
            this.textureAtlasesInfo,
            this.field_7257,
            this.field_7350,
            this.field_7289,
            this.field_7290
        );
        this.field_7040!.method_5264();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6804', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 780 obf: e.dwa.e
const method_6092 = () => {
    return new GeometryBatchHInstanceImpl();
};
