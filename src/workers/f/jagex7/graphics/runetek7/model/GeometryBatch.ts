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

// 854 obf: f.dwa.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 854 obf: f.dwa.m
let method_6341: (
    arg0: {
        // 854 obf: f._fyy
        batchGroupId: number | undefined;
    },
    arg1: {
        // 854 obf: f._fyy
        batchGroupId: number | undefined;
    }
) => number;

// 854 obf: f.dwa.d
let field_8313: number;

// 854 obf: f.dwa.g
const field_8314 = new Float32Array(3);
// 854 obf: f.dwa.k
const field_8315 = new Float32Array(4);
// 854 obf: f.dwa.l
const field_8316 = new EffectList();
// 854 obf: f.dwa.c
const field_8317 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_8313 = 0; field_8313 < 12; field_8313++) {
    field_8317[field_8313] = AnimationConstants.boneMatrixBuffer[field_8313];
}
// 854 obf: f.dwa.b
const field_8318 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_8313 = 0; field_8313 < 4; field_8313++) {
    field_8318[field_8313] = AnimationConstants.field_7339[field_8313];
}
// 854 obf: f.dwa.a
let field_8319 = 0;
field_8319 += 12;
field_8319 += 4;
field_8319 += 4;
field_8319 += 4;
field_8319 += 8;
field_8319 += 8;
field_8319 += 4;
field_8319 += 1;
field_8319 += 2;
field_8319 += 1;
// 854 obf: f.dwa
export class GeometryBatch {
    // 854 obf: f.dwa._cab
    faceCount: number;
    // 854 obf: f.dwa._sot
    private field_7694: number[] | undefined;
    // 854 obf: f.dwa._xux
    field_7669: number;
    // 854 obf: f.dwa._sov
    private field_7695:
        | {
              field_7673: number | undefined;
              field_7674: unknown;
              field_7675: number;
              field_7676: number;
              field_7677: number;
              field_7668: number;
              textureVertexV: number;
              field_7678: number;
              field_7679: number;
              field_7680: number;
              field_7681: number;
              field_7682: number;
              field_7683: number;
              field_7684: number;
              field_7685: number;
              field_7686: number;
              field_7687: number;
              field_7688: number | undefined;
              field_7689: number;
              specularFactor: number;
          }[][]
        | undefined;
    // 854 obf: f.dwa._fyj
    field_7621: number;
    // 854 obf: f.dwa._fyl
    field_7622: number[];
    // 854 obf: f.dwa._sow
    field_7696: Int32Array | undefined;
    // 854 obf: f.dwa._xvc
    field_7670: number;
    // 854 obf: f.dwa._xvd
    field_7671: number[];
    // 854 obf: f.dwa._cvg
    alphaMode!: number;
    // 854 obf: f.dwa._dbg
    field_7564!: number;
    // 854 obf: f.dwa._dbe
    blendMode!: number;
    // 854 obf: f.dwa._xvf
    field_7672!: boolean;
    // 854 obf: f.dwa._dak
    field_7556!: boolean;
    // 854 obf: f.dwa._daj
    field_7555!: boolean;
    // 854 obf: f.dwa._boc
    arrayBufferData: ArrayBuffer | undefined;
    // 854 obf: f.dwa._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 854 obf: f.dwa._boe
    field_7609!: number;
    // 854 obf: f.dwa._fyv
    indexBufferData: ArrayBuffer | undefined;
    // 854 obf: f.dwa._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 854 obf: f.dwa._fyx
    field_7629!: number;
    // 854 obf: f.dwa._cai
    field_7610!: Record<string, unknown>;
    // 854 obf: f.dwa._hva
    field_7636: { field_7690: GeometryBatch; batchGroupId: number | undefined }[] | undefined;
    // 854 obf: f.dwa._fyd
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 854 obf: f.dwa._fys
    field_7627!: number;
    // 854 obf: f.dwa._fyt
    field_7628!: number;

    // 854 obf: f.dwa.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 854 obf: f._cab
            faceCount: number;
            // 854 obf: f._xux
            field_7669: number;
            // 854 obf: f._fyj
            field_7621: number;
            // 854 obf: f._fyl
            field_7622: number[];
            // 854 obf: f._xvc
            field_7670: number;
            // 854 obf: f._xvd
            field_7671: number[];
            // 854 obf: f._cvg
            alphaMode: number;
            // 854 obf: f._dbg
            field_7564: number;
            // 854 obf: f._dbe
            blendMode: number;
            // 854 obf: f._xvf
            field_7672: boolean;
            // 854 obf: f._dak
            field_7556: boolean;
            // 854 obf: f._daj
            field_7555: boolean;
            // 854 obf: f._boc
            arrayBufferData: ArrayBuffer;
            // 854 obf: f._boe
            field_7609: number;
            // 854 obf: f._fyv
            indexBufferData: ArrayBuffer;
            // 854 obf: f._fyx
            field_7629: number;
            // 854 obf: f._fyd
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ) {
        this.faceCount = 0;
        this.field_7694 = new Array<number>(0);
        this.field_7669 = 0;
        this.field_7695 = new Array<
            {
                field_7673: number | undefined;
                field_7674: unknown;
                field_7675: number;
                field_7676: number;
                field_7677: number;
                field_7668: number;
                textureVertexV: number;
                field_7678: number;
                field_7679: number;
                field_7680: number;
                field_7681: number;
                field_7682: number;
                field_7683: number;
                field_7684: number;
                field_7685: number;
                field_7686: number;
                field_7687: number;
                field_7688: number | undefined;
                field_7689: number;
                specularFactor: number;
            }[]
        >(0);
        this.field_7621 = 1;
        this.field_7622 = new Array<number>(0);
        this.field_7696 = undefined;
        this.field_7670 = 1;
        this.field_7671 = new Array<number>(0);

        this.field_7610 = {};
        this.field_7636 = undefined;
        this.batchRanges = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 854 obf: f.dwa._bg
    init(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 854 obf: f._cab
            faceCount: number;
            // 854 obf: f._xux
            field_7669: number;
            // 854 obf: f._fyj
            field_7621: number;
            // 854 obf: f._fyl
            field_7622: number[];
            // 854 obf: f._xvc
            field_7670: number;
            // 854 obf: f._xvd
            field_7671: number[];
            // 854 obf: f._cvg
            alphaMode: number;
            // 854 obf: f._dbg
            field_7564: number;
            // 854 obf: f._dbe
            blendMode: number;
            // 854 obf: f._xvf
            field_7672: boolean;
            // 854 obf: f._dak
            field_7556: boolean;
            // 854 obf: f._daj
            field_7555: boolean;
            // 854 obf: f._boc
            arrayBufferData: ArrayBuffer;
            // 854 obf: f._boe
            field_7609: number;
            // 854 obf: f._fyv
            indexBufferData: ArrayBuffer;
            // 854 obf: f._fyx
            field_7629: number;
            // 854 obf: f._fyd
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
            this.field_7564 = arg0.method_5755();
            this.blendMode = arg0.getBlendMode();
            this.field_7672 = arg0.method_5752() > 0;
            this.field_7556 = arg0.method_5772();
            this.field_7555 = arg0.method_5771();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_7564 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.field_7672 = false;
            this.field_7556 = false;
            this.field_7555 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_7669 = arg4.field_7669;
            this.field_7621 = arg4.field_7621;
            this.field_7622 = arg4.field_7622;
            this.field_7670 = arg4.field_7670;
            this.field_7671 = arg4.field_7671;
            this.alphaMode = arg4.alphaMode;
            this.field_7564 = arg4.field_7564;
            this.blendMode = arg4.blendMode;
            this.field_7672 = arg4.field_7672;
            this.field_7556 = arg4.field_7556;
            this.field_7555 = arg4.field_7555;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_7609 = arg4.field_7609;
            this.indexBufferData = arg4.indexBufferData;
            this.field_7629 = arg4.field_7629;
            this.batchRanges = arg4.batchRanges;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.g2();
            this.field_7669 = arg6.g2();
            this.field_7621 = arg6.g2();
            this.field_7622 = [];
            for (let var1 = 0; var1 < this.field_7621 - 1; var1++) {
                this.field_7622[arg6.g2()] = arg6.g2();
            }
            this.field_7670 = arg6.g2();
            this.field_7671 = [];
            for (let var2 = 0; var2 < this.field_7670 - 1; var2++) {
                this.field_7671[arg6.g2()] = arg6.g2();
            }
            this.alphaMode = arg6.g1();
            this.field_7564 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_7627 = arg6.g1();
            this.field_7628 = arg6.g1();
            this.field_7672 = arg6.g1() === 1;
            this.field_7556 = arg6.g1() === 1;
            this.field_7555 = arg6.g1() === 1;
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
            this.field_7564 = arg3.method_5755();
            this.blendMode = arg3.getBlendMode();
            this.field_7672 = arg3.method_5912();
            this.field_7556 = arg3.method_5772();
            this.field_7555 = arg3.method_5771();
            this.field_7636 = new Array(0);
            this._internal_hwb(arg3, arg5);
        } else {
            throw new Error('2220 ');
        }
    }

    // 854 obf: f.dwa._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 854 obf: f.dwa._spd
    method_5910(arg0: number): number {
        return this.field_7694![arg0];
    }

    // 854 obf: f.dwa._spf
    method_5911(): number {
        return this.field_7669;
    }

    // 854 obf: f.dwa._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 854 obf: f.dwa._dvu
    method_5755(): number {
        return this.field_7564;
    }

    // 854 obf: f.dwa._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 854 obf: f.dwa._spg
    method_5912(): boolean {
        return this.field_7672;
    }

    // 854 obf: f.dwa._rqt
    method_5772(): boolean {
        return this.field_7556;
    }

    // 854 obf: f.dwa._rqs
    method_5771(): boolean {
        return this.field_7555;
    }

    // 854 obf: f.dwa._hvy
    method_5837(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 854 obf: f.dwa._internal_hwa
    _internal_hwa(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 854 obf: f.dwa._internal_hwb
    _internal_hwb(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.getFaceCount();
        this.field_7669 += arg0.method_5911();
        this.field_7636!.push({
            field_7690: arg0,
            batchGroupId: arg1
        });
    }

    // 854 obf: f.dwa._rv
    serialize(
        arg0: boolean,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_7669: number;
        field_7621: number;
        field_7622: number[];
        field_7670: number;
        field_7671: number[];
        alphaMode: number;
        field_7564: number;
        blendMode: number;
        field_7672: boolean;
        field_7556: boolean;
        field_7555: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_7609: number;
        indexBufferData: ArrayBuffer | undefined;
        field_7629: number;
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
            field_7669: this.field_7669,
            field_7621: this.field_7621,
            field_7622: this.field_7622,
            field_7670: this.field_7670,
            field_7671: this.field_7671,
            alphaMode: this.alphaMode,
            field_7564: this.field_7564,
            blendMode: this.blendMode,
            field_7672: this.field_7672,
            field_7556: this.field_7556,
            field_7555: this.field_7555,
            arrayBufferData: var1,
            field_7609: this.field_7609,
            indexBufferData: var2,
            field_7629: this.field_7629,
            batchRanges: this.batchRanges
        };
    }

    // 854 obf: f.dwa._dsf
    serializeToPacket(arg0: {
        // 854 obf: f._lhi
        p2: (arg0: number) => void;

        // 854 obf: f._lhh
        p1: (arg0: number) => void;

        // 854 obf: f._loz
        p4: (arg0: number) => void;

        // 854 obf: f._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.faceCount);
        arg0.p2(this.field_7669);
        arg0.p2(this.field_7621);
        for (let var1 = 0; var1 < this.field_7622.length; var1++) {
            if (this.field_7622[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_7622[var1]);
            }
        }
        arg0.p2(this.field_7670);
        for (let var2 = 0; var2 < this.field_7671.length; var2++) {
            if (this.field_7671[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_7671[var2]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_7564);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_7627);
        arg0.p1(this.field_7628);
        arg0.p1(this.field_7672 ? 1 : 0);
        arg0.p1(this.field_7556 ? 1 : 0);
        arg0.p1(this.field_7555 ? 1 : 0);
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

    // 854 obf: f.dwa._hwe
    method_5838(): boolean {
        if (this.field_7621 > 1 || this.field_7670 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: f.dwa._internal_hwg
    _internal_hwg(): number {
        return this.field_7609 + this.field_7629;
    }

    // 854 obf: f.dwa._hwi
    method_5839(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_7672 !== arg0.method_5912()) {
            return false;
        }
        if (this.field_7556 !== arg0.method_5772()) {
            return false;
        }
        if (this.field_7555 !== arg0.method_5771()) {
            return false;
        }
        if ((this.faceCount + arg0.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_7564 !== arg0.method_5755()) {
            return false;
        }
        return true;
    }

    // 854 obf: f.dwa._internal_hwj
    _internal_hwj(): void {
        this.field_7636!.sort(method_6341);
        this.arrayBufferData = new ArrayBuffer(this.field_7669 * field_8319);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_7636!.length; var7++) {
            const var8 = this.field_7636![var7].field_7690;
            const var9 = this.field_7636![var7].batchGroupId;
            const buffer = var8._internal_hwa();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_8319;
            if (var9 !== undefined && (var7 === 0 || this.field_7636![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_7636!.length - 1 || this.field_7636![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_5837();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_7621 = 1;
        this.field_7622 = [];
        this.field_7670 = 1;
        this.field_7671 = [];
        this.field_7636 = undefined;
    }

    // 854 obf: f.dwa._spj
    method_5913(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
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
            if (this.field_7672 !== arg1.method_5752() > 0) {
                return false;
            }
            if (this.field_7556 !== arg1.method_5772()) {
                return false;
            }
            if (this.field_7555 !== arg1.method_5771()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_7564 !== arg1.method_5755()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_7622[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_7622[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_7622[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_7621 + var1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7671[arg3] === undefined && this.field_7670 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_7694!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_7622[arg2[0]] === undefined) {
                this.field_7622[arg2[0]] = this.field_7621++;
            }
            if (arg2[1] !== undefined && this.field_7622[arg2[1]] === undefined) {
                this.field_7622[arg2[1]] = this.field_7621++;
            }
            if (arg2[2] !== undefined && this.field_7622[arg2[2]] === undefined) {
                this.field_7622[arg2[2]] = this.field_7621++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7671[arg3] === undefined) {
                this.field_7671[arg3] = this.field_7670++;
            }
        }
        return true;
    }

    // 854 obf: f.dwa._spl
    method_5914(arg0: {
        // 854 obf: f._gmu
        method_5901: () => unknown;

        // 854 obf: f._pii
        method_5908: (arg0: unknown) => number;
    }): void {
        if (arg0.method_5901()) {
            this.field_7694!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_5908(arg0_2) - arg0.method_5908(arg1);
            });
        }
    }

    // 854 obf: f.dwa._spn
    method_5915(
        arg0: {
            // 854 obf: f._gms
            method_5900: (arg0: number) => number | undefined;

            // 854 obf: f._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: f._gmq
            method_5899: (arg0: number) => boolean;

            // 854 obf: f._gmo
            method_5897: (arg0: number, arg1: Material | undefined) => number;

            // 854 obf: f._gmp
            method_5898: (arg0: number) => boolean;

            // 854 obf: f._glz
            method_5893: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 854 obf: f._gmb
            method_5894: (arg0: number, arg1: Float32Array) => void;

            // 854 obf: f._bib
            method_5830: (arg0: number) => number;

            // 854 obf: f._glx
            method_5892: (arg0: number, arg1: number) => number;

            // 854 obf: f._glq
            method_5889: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_7693: Float32Array; count: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_7694!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_7694!.length; var7++) {
            const var8 = this.field_7694![var7];
            const var9 = arg0.method_5900(var8);
            const var10 = arg0.getFaceMaterial(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.getMaterial(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_5745();
                    var12 = var3.method_5746();
                    if (arg3 !== undefined) {
                        if (var3.method_5762()) {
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
                        if (var3.method_5763()) {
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

            if (arg0.method_5899(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_5897(var8, var3);
            }
            const var17 = arg0.method_5898(var8);
            arg1[var8] = arg0.method_5893(var8);
            arg0.method_5894(var8, var6);
            const var18 = arg0.method_5830(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.getRepeatS() === TextureWrapMode.CLAMP || var3.getRepeatS() === TextureWrapMode.field_7574 ? 1 : 0;
                var21 = var3.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                var20 = var3.getRepeatT() === TextureWrapMode.CLAMP || var3.getRepeatT() === TextureWrapMode.field_7574 ? 1 : 0;
                var22 = var3.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                var23 = var3.method_5752();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_5892(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_7693: vec3.create(arg1[var8] as number[] | Float32Array<ArrayBufferLike> | undefined),
                        count: 1
                    };
                } else {
                    vec3.add(arg2[var25].field_7693, arg1[var8] as number[] | Float32Array<ArrayBufferLike>);
                    arg2[var25].count++;
                }
                const var26 = arg0.method_5889(var25);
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
                let var31 = this.field_7695![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_7695![var25] = var31 = new Array<{
                        // 854 obf: f._spq
                        field_7673: number | undefined;
                        // 854 obf: f._sps
                        field_7674: unknown;
                        // 854 obf: f._spu
                        field_7675: number;
                        // 854 obf: f._bcp
                        field_7676: number;
                        // 854 obf: f._spv
                        field_7677: number;
                        // 854 obf: f._gmc
                        field_7668: number;
                        // 854 obf: f._jni
                        textureVertexV: number;
                        // 854 obf: f._spw
                        field_7678: number;
                        // 854 obf: f._spx
                        field_7679: number;
                        // 854 obf: f._spz
                        field_7680: number;
                        // 854 obf: f._sqa
                        field_7681: number;
                        // 854 obf: f._sqb
                        field_7682: number;
                        // 854 obf: f._sqc
                        field_7683: number;
                        // 854 obf: f._sqd
                        field_7684: number;
                        // 854 obf: f._sqf
                        field_7685: number;
                        // 854 obf: f._sqg
                        field_7686: number;
                        // 854 obf: f._sqi
                        field_7687: number;
                        // 854 obf: f._sqk
                        field_7688: number | undefined;
                        // 854 obf: f._sql
                        field_7689: number;
                        // 854 obf: f._feb
                        specularFactor: number;
                    }>(0);
                    var30 = this.field_7669++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_7674 === var9 && var34.field_7675 === var10 && var34.field_7678 === var19 && var34.field_7679 === var20 && var34.field_7680 === var21 && var34.field_7681 === var22 && var34.field_7668 === var27 && var34.textureVertexV === var28 && var34.field_7676 === var2 && var34.field_7677 === var18 && var34.field_7688 === var29 && var34.field_7689 === var26 && var34.specularFactor === var23) {
                            var30 = var34.field_7673;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_7669++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_7673: var30,
                        field_7674: var9,
                        field_7675: var10,
                        field_7676: var2,
                        field_7677: var18,
                        field_7668: var27,
                        textureVertexV: var28,
                        field_7678: var19,
                        field_7679: var20,
                        field_7680: var21,
                        field_7681: var22,
                        field_7682: var13,
                        field_7683: var14,
                        field_7684: var15,
                        field_7685: var1,
                        field_7686: var11,
                        field_7687: var12,
                        field_7688: var29,
                        field_7689: var26,
                        specularFactor: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 854 obf: f.dwa._hwm
    method_5841(
        arg0: {
            // 854 obf: f._gll
            method_5886: (arg0: number) => number;

            // 854 obf: f._gln
            method_5887: (arg0: number) => number;

            // 854 obf: f._glp
            method_5888: (arg0: number) => number;

            // 854 obf: f._bhz
            method_5829: (arg0: number) => number;
        },
        arg1: { field_7693: unknown }[],
        arg2: unknown[],
        arg3: number[],
        arg4: number[]
    ): void;
    method_5841(
        this: GeometryBatch,
        arg0: {
            // 854 obf: f._gll
            method_5886: (arg0: number) => number;

            // 854 obf: f._gln
            method_5887: (arg0: number) => number;

            // 854 obf: f._glp
            method_5888: (arg0: number) => number;

            // 854 obf: f._bhz
            method_5829: (arg0: number) => number;
        },
        arg1: { field_7693: number[] }[],
        arg2: number[][],
        arg3: number[],
        arg4: number[]
    ): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_7669 * field_8319);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_7695!.length; var7++) {
            const var8 = this.field_7695![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_7673! * field_8319;
                let var12 = var11 / 4;
                const var13 = arg0.method_5886(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_5887(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_5888(var7);
                var3[var12++] = var15;

                if (var10.field_7688! > -1) {
                    var1 = arg2[var10.field_7688!];
                } else {
                    var1 = arg1[var7].field_7693;
                }
                this.method_5916(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.specularFactor;
                var11 = 4 * var12++;

                if (var10.field_7676 !== undefined) {
                    var2 = var10.field_7676;
                } else {
                    var2 = var10.field_7689;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.field_7668;
                var3[var12++] = var10.textureVertexV;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_7682;
                var4[var16++] = var10.field_7685;
                let var17 = var10.field_7686 * 8192;
                var17 += 32768;
                let var18 = var10.field_7687 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_7678;
                var6[var11++] = var10.field_7679;
                var6[var11++] = var10.field_7680;
                var6[var11++] = var10.field_7681;
                var6[var11++] = var10.field_7683;
                if (arg0.method_5829(var7) !== undefined) {
                    var6[var11++] = this.field_7622[arg0.method_5829(var7)];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_7677 !== undefined) {
                    var6[var11++] = this.field_7671[var10.field_7677];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_8319 !== 0) {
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
        this.field_7694 = undefined;
        this.field_7695 = undefined;
    }

    // 854 obf: f.dwa._sqm
    method_5916(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 854 obf: f.dwa._ccj
    uploadState(arg0: {
        // 854 obf: f.gl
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
        this.field_7609 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_7629 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 854 obf: f.dwa._kb
    destroy(arg0?: {
        // 854 obf: f._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 854 obf: f.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7610) {
                    var1.deleteVertexArrayOES(this.field_7610[var2]);
                }
                this.field_7610 = {};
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

    // 854 obf: f.dwa.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = field_8319 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7669; var3++) {
            field_8314[0] = var2[var3 * var1 + 0];
            field_8314[1] = var2[var3 * var1 + 1];
            field_8314[2] = var2[var3 * var1 + 2];
            mat4_.multiplyVec3(arg0, field_8314);
            var2[var3 * var1 + 0] = field_8314[0];
            var2[var3 * var1 + 1] = field_8314[1];
            var2[var3 * var1 + 2] = field_8314[2];
        }
    }

    // 854 obf: f.dwa.translate
    translate(arg0: number[]): void {
        const var1 = field_8319 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7669; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 854 obf: f.dwa.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        const var1 = field_8319 / 4;
        const var2 = field_8319 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_7669; var5++) {
            field_8314[0] = var3[var5 * var1 + 0];
            field_8314[1] = var3[var5 * var1 + 1];
            field_8314[2] = var3[var5 * var1 + 2];
            quat4.multiplyVec3(arg0, field_8314);
            var3[var5 * var1 + 0] = field_8314[0];
            var3[var5 * var1 + 1] = field_8314[1];
            var3[var5 * var1 + 2] = field_8314[2];
            if (arg1) {
                field_8314[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_8314[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_8314[2] = 0;
                const var6 = vec3.dot(field_8314, field_8314);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_8314[0] *= var7;
                field_8314[1] *= var7;
                field_8314[2] = 1 - var6 / 2;
                quat4.multiplyVec3(arg0, field_8314);
                this.method_5916(var4, var5 * var2 + 6, field_8314[0], field_8314[1], field_8314[2]);
            }
        }
    }

    // 854 obf: f.dwa._fzz
    zoneAngle(arg0: number, arg1: unknown): void {
        const var1 = field_8319 / 4;
        const var2 = field_8319 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_7669; var5++) {
            field_8314[0] = var3[var5 * var1 + 0];
            field_8314[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_8314[2];
                var3[var5 * var1 + 2] = -field_8314[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_8314[0];
                var3[var5 * var1 + 2] = -field_8314[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_8314[2];
                var3[var5 * var1 + 2] = field_8314[0];
            }

            if (arg1) {
                field_8314[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_8314[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_8314[2] = 0;
                const var6 = vec3.dot(field_8314, field_8314);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_8314[0] *= var7;
                field_8314[1] *= var7;
                field_8314[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_8314[2];
                    field_8314[2] = -field_8314[0];
                    field_8314[0] = var8;
                } else if (arg0 == 2) {
                    field_8314[0] = -field_8314[0];
                    field_8314[2] = -field_8314[2];
                } else if (arg0 == 3) {
                    const var9 = -field_8314[2];
                    field_8314[2] = field_8314[0];
                    field_8314[0] = var9;
                }

                this.method_5916(var4, var5 * var2 + 6, field_8314[0], field_8314[1], field_8314[2]);
            }
        }
    }

    // 854 obf: f.dwa._hwp
    method_5842(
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
    method_5842(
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
        const var1 = field_8319 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7669; var3++) {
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

    // 854 obf: f.dwa._hwr
    method_5843(arg0: {
        // 854 obf: f._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 854 obf: f._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_8319 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_7669; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_8319 + 44] === 1;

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

    // 854 obf: f.dwa._cdp
    gatherDrawCommands(
        arg0: {
            // 854 obf: f._gyx
            method_5909: () => number;
            // 854 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 854 obf: f.id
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
            // 854 obf: f._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: GeometryBatch,
        arg0: {
            // 854 obf: f._gyx
            method_5909: () => number;
            // 854 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 854 obf: f.id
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
            // 854 obf: f._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_8316.reset();
        arg4.copyState(field_8316);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_7508;
        if ((field_8316.isEnabled(EffectType.field_7198) || field_8316.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_8316.isEnabled(EffectType.DISTANCE_FOG) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.isModifiesAlpha()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_7509;
        }
        if (this.field_7555 || !arg2.method_5676()) {
            field_8316.disable(EffectType.field_7188);
            field_8316.disable(EffectType.field_7189);
            field_8316.disable(EffectType.SPECULAR_LIGHTING);
            field_8316.disable(EffectType.POINT_LIGHTING);
            field_8316.disable(EffectType.SHADOW_MAP);
            field_8316.enable(EffectType.field_7190);
        }
        if ((field_8316.isEnabled(EffectType.field_7198) || field_8316.isEnabled(EffectType.TEXTURE_ATLAS)) && field_8316.isDisabled(EffectType.field_7204) && field_8316.isDisabled(EffectType.field_7199)) {
            if (this.field_7672 === true) {
                if (field_8316.isEnabled(EffectType.field_7189)) {
                    field_8316.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_8316.enable(EffectType.field_7208);
                }
            }
            if (this.field_7556) {
                if (arg2.isEffectEnabled(EffectId.field_7401)) {
                    field_8316.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_8316.enable(EffectType.field_7208);
                }
            }
        }
        const var3 = this.field_7564;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_8316.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_8316.enable(EffectType.field_7207);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_8316);
        const var5 = var4.getEffectList();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_7419, method_6342);
        const var7 = EffectManager.getEffectState();
        const var8 = (var7 as typeof var7 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var9 = (var8 as { method_5651: () => unknown }).method_5651();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_5909();
        }
        (var6 as { _internal_fem: boolean })._internal_fem = var1;
        (var6 as { field_7501: number }).field_7501 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_7381: unknown }).field_7381 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_7690: GeometryBatch }).field_7690 = this;
        (var6 as { pointLightEffect: unknown }).pointLightEffect = var8;
        (var6 as { field_7631: unknown }).field_7631 = var9;
        (var6 as { field_7604: unknown }).field_7604 = var4;
        (var6 as { field_7691: boolean }).field_7691 = var1;
        (var6 as { field_7384: unknown }).field_7384 = arg1;
        (var6 as { priority: number }).priority = var2;
        (
            var6 as {
                viewTransforms: {
                    // 854 obf: f._rxz
                    method_5676: () => unknown;

                    // 854 obf: f._ryh
                    isEffectEnabled: (arg0: number) => unknown;
                };
            }
        ).viewTransforms = arg2;
        (
            var6 as {
                field_7380: {
                    // 854 obf: f.id
                    id: number;
                };
            }
        ).field_7380 = arg3;
        (var6 as { field_7564: number }).field_7564 = var3;
        (var6 as { field_7390: unknown }).field_7390 = arg5;
        (var6 as { field_7598: unknown }).field_7598 = arg6;
        (var6 as { field_7599: unknown }).field_7599 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_7600: number[] }).field_7600 = arg9;
        (var6 as { field_7692: unknown }).field_7692 = arg10;
        (
            var6 as {
                field_7632: {
                    // 854 obf: f._rm
                    isModifiesAlpha: () => boolean;
                };
            }
        ).field_7632 = arg11;
        (var6 as { field_7633: unknown }).field_7633 = arg12;
        return var6;
    }

    // 854 obf: f.dwa._cdt
    method_5816(
        arg0: {
            // 854 obf: f.gl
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

            // 854 obf: f._dkc
            setBlendState: (arg0: boolean) => void;

            // 854 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 854 obf: f._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 854 obf: f._dkx
            getViewportSize: () => unknown;
            // 854 obf: f._szw
            polygonMode: unknown;

            // 854 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 854 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: {
            // 854 obf: f._rxz
            method_5676: () => boolean;

            // 854 obf: f._ryh
            isEffectEnabled: (arg0: number) => boolean;

            // 854 obf: f._rxy
            method_5626: (arg0: {
                // 854 obf: f._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 854 obf: f._ryi
            method_5682: (
                arg0: number,
                arg1: {
                    // 854 obf: f._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 854 obf: f._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5646: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg2: {
            // 854 obf: f.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 854 obf: f._pes
            method_5804: (
                arg0: {
                    // 854 obf: f._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 854 obf: f._nky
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
        field_8316.reset();
        arg3.copyState(field_8316);
        let var1 = false;
        if ((field_8316.isEnabled(EffectType.field_7198) || field_8316.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_8316.isEnabled(EffectType.DISTANCE_FOG) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.isModifiesAlpha()))) {
            var1 = true;
        }
        if (this.field_7555 || !arg1.method_5676()) {
            field_8316.disable(EffectType.field_7188);
            field_8316.disable(EffectType.field_7189);
            field_8316.disable(EffectType.SPECULAR_LIGHTING);
            field_8316.disable(EffectType.POINT_LIGHTING);
            field_8316.disable(EffectType.SHADOW_MAP);
            field_8316.enable(EffectType.field_7190);
        }
        if ((field_8316.isEnabled(EffectType.field_7198) || field_8316.isEnabled(EffectType.TEXTURE_ATLAS)) && field_8316.isDisabled(EffectType.field_7199) && field_8316.isDisabled(EffectType.field_7204)) {
            if (this.field_7672 === true) {
                if (field_8316.isEnabled(EffectType.field_7189)) {
                    field_8316.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_8316.enable(EffectType.field_7208);
                }
            }
            if (this.field_7556) {
                if (arg1.isEffectEnabled(EffectId.field_7401)) {
                    field_8316.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_8316.enable(EffectType.field_7208);
                }
            }
        }
        const var2 = this.field_7564;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_8316.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_8316.enable(EffectType.field_7207);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_8316);
        const var4 = var3.getEffectList();
        const var5 = var4.method_5460(field_8316);
        (
            this.method_5817 as ((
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
                typeof this.method_5817
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 854 obf: f.dwa._sqq
    method_5917(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_7622.length; var2++) {
            if (this.field_7622[var2] !== undefined) {
                var1++;
            }
        }
        this.field_7696 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_7622.length; var4++) {
            if (this.field_7622[var4] == undefined) {
                continue;
            }
            this.field_7696[var3++] = var4;
            this.field_7696[var3++] = this.field_7622[var4];
        }
        (this.field_7622 as number[] & { field_7696: Int32Array<ArrayBufferLike> }).field_7696 = this.field_7696;
    }

    // 854 obf: f.dwa._sqs
    method_5918(
        arg0: {
            // 854 obf: f._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 854 obf: f._rxy
            method_5626: (arg0: {
                // 854 obf: f._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 854 obf: f._ryi
            method_5682: (
                arg0: number,
                arg1: {
                    // 854 obf: f._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 854 obf: f._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5646: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType._internal_nv)) {
        } else if (arg1.isEnabled(EffectType.field_7204)) {
        } else if (arg1.isEnabled(EffectType.field_7199)) {
        } else {
            if ((!arg1.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg1.isEnabled(EffectType.field_7188)) || arg1.isEnabled(EffectType.field_7189)) {
                arg2.method_5626(arg0);
            }
            if (arg1.isEnabled(EffectType.POINT_LIGHTING)) {
                arg2.method_5682(EffectId.POINTLIGHT, arg0);
            }
            if (arg1.isEnabled(EffectType.SHADOW_MAP)) {
                const var1 = arg2.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg0.setUniform(ShaderElement.uSunlightViewMatrix, var1.geSuntLightViewMatrix());
                var1.method_5646(arg0);
            }
            if (arg1.isEnabled(EffectType.DISTANCE_FOG)) {
                arg2.method_5682(EffectId.field_7400, arg0);
            }
            if (arg1.isEnabled(EffectType.field_7191)) {
                arg2.method_5682(EffectId.field_7404, arg0);
            }
            if (arg1.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg2.method_5682(EffectId.LIGHT_SCATTERING, arg0);
            }
            if (arg1.isEnabled(EffectType.field_7192)) {
                arg2.method_5682(EffectId.field_7192, arg0);
            }
            if (arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                arg2.method_5682(EffectId.field_7401, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_7195)) {
            arg0.setUniform(ShaderElement.field_7261, ReflectionManager.method_5702());
        }
    }

    // 854 obf: f.dwa._squ
    method_5919(
        arg0: {
            // 854 obf: f._nky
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
        if (arg1.isEnabled(EffectType._internal_nv) || (!arg1.isEnabled(EffectType.field_7204) && !arg1.isEnabled(EffectType.field_7199) && (arg1.isEnabled(EffectType.field_7188) || arg1.isEnabled(EffectType.field_7189) || arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            arg0.setUniform(ShaderElement.field_7216, arg4);
        }
        if (arg1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0_2: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(arg2 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, arg0);
            arg0.setUniform(ShaderElement.field_7225, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_7198)) {
            if (arg6 !== undefined) {
                arg0.setUniform(ShaderElement.field_7273, arg6);
            } else {
                arg0.setUniform(ShaderElement.field_7273, field_8315);
            }
        }
    }

    // 854 obf: f.dwa._sqw
    method_5920(
        arg0: {
            // 854 obf: f._nky
            setUniform: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 854 obf: f._rh
            method_5832: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 854 obf: f._ri
            method_5833: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_7193)) {
            if (this.field_7622 !== undefined && this.field_7696 === undefined) {
                this.method_5917();
            }
            if (this.field_7621 > 1) {
                arg2.method_5832(this.field_7622, -1, field_8317);
            }
            arg0.setUniform(ShaderElement.uBoneTransforms, field_8317);
            if (arg1.isEnabled(EffectType.field_7198)) {
                if (this.field_7670 > 1) {
                    arg2.method_5833(this.field_7671, field_8318);
                }
                arg0.setUniform(ShaderElement.uLabelDeltas, field_8318);
            }
        }
    }

    // 854 obf: f.dwa._sqy
    method_5921(
        arg0: {
            // 854 obf: f._nky
            setUniform: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.ALPHA_ENABLED)) {
            arg0.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 854 obf: f.dwa._cdu
    method_5817(
        arg0: {
            // 854 obf: f._nkh
            getAttributeLocation: (arg0: number) => number;

            // 854 obf: f._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 854 obf: f.gl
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

            // 854 obf: f._dkc
            setBlendState: (arg0: boolean) => void;

            // 854 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 854 obf: f._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 854 obf: f._dkx
            getViewportSize: () => unknown;
            // 854 obf: f._szw
            polygonMode: unknown;

            // 854 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 854 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg3: {
            // 854 obf: f._rxy
            method_5626: (arg0: {
                // 854 obf: f._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 854 obf: f._ryi
            method_5682: (
                arg0: number,
                arg1: {
                    // 854 obf: f._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 854 obf: f._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5646: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 854 obf: f.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 854 obf: f._pes
            method_5804: (
                arg0: {
                    // 854 obf: f._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 854 obf: f._nky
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
        let var3 = this.field_7610[String(arg5)];
        (ShaderManager.bindShader as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_7610[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.incrementEnabledVAttAttrCount();
                var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (arg5.isEnabled(EffectType._internal_nv)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7303.id));
                } else if (arg5.isEnabled(EffectType.field_7204)) {
                } else if (arg5.isEnabled(EffectType.field_7199)) {
                } else if (arg5.isEnabled(EffectType.field_7188) || arg5.isEnabled(EffectType.field_7189) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7303.id));
                    if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        arg2.incrementEnabledVAttAttrCount();
                        var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7319.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_7198)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7304.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7308.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7318.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_7193)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7305.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_8319, 0);
            if (arg5.isEnabled(EffectType.field_7193)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7305.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_8319,
                    44
                );
            }
            if (arg5.isEnabled(EffectType._internal_nv)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7303.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_8319,
                    12
                );
            } else if (arg5.isEnabled(EffectType.field_7204)) {
            } else if (arg5.isEnabled(EffectType.field_7199)) {
            } else if (arg5.isEnabled(EffectType.field_7188) || arg5.isEnabled(EffectType.field_7189) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7303.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_8319,
                    12
                );
                if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_7319.id), 1, var1.FLOAT, false, field_8319, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_7198)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7304.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    true,
                    field_8319,
                    20
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_7308.id), 2, var1.FLOAT, false, field_8319, 24);
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                    4,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_8319,
                    32
                );
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7318.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_8319,
                    40
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_7193)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7305.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_8319,
                    44
                );
            }
        }
        arg7.method_5804(arg0, arg5);
        this.method_5918(arg0, arg5, arg3, arg2.getViewportSize());
        this.method_5919(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_5920(arg0, arg5, arg13);
        this.method_5921(arg0, arg5, arg6);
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

// 854 obf: f.dwa.m
method_6341 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 854 obf: f.dwa.h
class GeometryBatchHInstanceImpl {
    // 854 obf: f.dwa.h._sph
    field_7690:
        | {
              method_5817: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_5516: () => void } | undefined,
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
    // 854 obf: f.dwa.h._cco
    pointLightEffect: { method_5653: (arg0: undefined) => void } | undefined;
    // 854 obf: f.dwa.h._hws
    field_7631: undefined;
    // 854 obf: f.dwa.h._cdc
    field_7604: undefined;
    // 854 obf: f.dwa.h._sqn
    field_7691: undefined;
    // 854 obf: f.dwa.h._bi
    field_7384: { method_5516: () => void } | undefined;
    // 854 obf: f.dwa.h._hwu
    viewTransforms: undefined;
    // 854 obf: f.dwa.h._ewv
    field_7380: undefined;
    // 854 obf: f.dwa.h._dbg
    field_7564: undefined;
    // 854 obf: f.dwa.h._ccr
    field_7390: undefined;
    // 854 obf: f.dwa.h._cct
    field_7598: undefined;
    // 854 obf: f.dwa.h._ccu
    field_7599: undefined;
    // 854 obf: f.dwa.h._boa
    textureAtlasesInfo: undefined;
    // 854 obf: f.dwa.h._ccw
    field_7600: undefined;
    // 854 obf: f.dwa.h._sqo
    field_7692: undefined;
    // 854 obf: f.dwa.h._hoh
    field_7632: undefined;
    // 854 obf: f.dwa.h._hwv
    field_7633: undefined;
    // 854 obf: f.dfu._ccl
    shaderTypeID: unknown;
    // 854 obf: f.dfu._cdr
    drawEyeDepth!: number;
    // 854 obf: f.dfu._ewx
    field_7381: unknown;
    // 854 obf: f.dfu._internal_fem
    _internal_fem!: boolean;
    // 854 obf: f.dfu._fen
    field_7501!: number;
    // 854 obf: f.dfu._internal_fep
    _internal_fep!: boolean;

    // 854 obf: f.dwa.h.<init>
    constructor() {
        (BrowserRuntime.method_5451 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_7690 = undefined;
        this.pointLightEffect = undefined;
        this.field_7631 = undefined;
        this.field_7604 = undefined;
        this.field_7691 = undefined;
        this.field_7384 = undefined;
        this.viewTransforms = undefined;
        this.field_7380 = undefined;
        this.field_7564 = undefined;
        this.field_7390 = undefined;
        this.field_7598 = undefined;
        this.field_7599 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_7600 = undefined;
        this.field_7692 = undefined;
        this.field_7632 = undefined;
        this.field_7633 = undefined;
    }

    // 854 obf: f.dwa.h._cdf
    execute(): void {
        this.pointLightEffect!.method_5653(this.field_7631);
        this.field_7690!.method_5817(
            this.field_7604,
            this.field_7691,
            this.field_7384,
            this.viewTransforms,
            this.field_7380,
            this.field_7381,
            this.field_7564,
            this.field_7390,
            this.field_7598,
            this.field_7599,
            this.textureAtlasesInfo,
            this.field_7600,
            this.field_7692,
            this.field_7632,
            this.field_7633
        );
        this.field_7384!.method_5516();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_7150', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 854 obf: f.dwa.e
const method_6342 = () => {
    return new GeometryBatchHInstanceImpl();
};
