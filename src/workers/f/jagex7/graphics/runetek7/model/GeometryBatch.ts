import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { AssetTransferBuffer } from '../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';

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

// 789 obf: f.erd.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 789 obf: f.erd.m
let method_7047: (
    arg0: {
        // 789 obf: f._dsb
        field_8678: number | undefined;
    },
    arg1: {
        // 789 obf: f._dsb
        field_8678: number | undefined;
    }
) => number;

// 789 obf: f.erd.d
let field_9394: number;

// 789 obf: f.erd.g
const field_9395 = new Float32Array(3);
// 789 obf: f.erd.k
const field_9396 = new Float32Array(4);
// 789 obf: f.erd.l
const field_9397 = new EffectList();
// 789 obf: f.erd.c
const field_9398 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_9394 = 0; field_9394 < 12; field_9394++) {
    field_9398[field_9394] = AnimationConstants.boneMatrixBuffer[field_9394];
}
// 789 obf: f.erd.b
const field_9399 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_9394 = 0; field_9394 < 4; field_9394++) {
    field_9399[field_9394] = AnimationConstants.field_8596[field_9394];
}
// 789 obf: f.erd.a
let field_9400 = 0;
field_9400 += 12;
field_9400 += 4;
field_9400 += 4;
field_9400 += 4;
field_9400 += 8;
field_9400 += 8;
field_9400 += 4;
field_9400 += 1;
field_9400 += 2;
field_9400 += 1;
// 789 obf: f.erd
export class GeometryBatch {
    // 789 obf: f.erd._cab
    faceCount: number;
    // 789 obf: f.erd._sot
    private field_8804: number[] | undefined;
    // 789 obf: f.erd._sou
    field_8764: number;
    // 789 obf: f.erd._sov
    private field_8805:
        | {
              field_8775: number | undefined;
              field_8776: unknown;
              field_8777: number;
              field_8755: number;
              field_8778: number;
              field_8779: number;
              v: number;
              field_8780: number;
              field_8781: number;
              field_8782: number;
              field_8783: number;
              field_8784: number;
              field_8785: number;
              field_8786: number;
              field_8787: number;
              field_8788: number;
              field_8789: number;
              field_8790: number | undefined;
              field_8791: number;
              field_8792: number;
          }[][]
        | undefined;
    // 789 obf: f.erd._hvf
    field_8765: number;
    // 789 obf: f.erd._hvh
    field_8766: number[];
    // 789 obf: f.erd._sow
    field_8806: Int32Array | undefined;
    // 789 obf: f.erd._soy
    field_8767: number;
    // 789 obf: f.erd._spa
    field_8768: number[];
    // 789 obf: f.erd._dcd
    alphaMode!: number;
    // 789 obf: f.erd._dtm
    field_8329!: number;
    // 789 obf: f.erd._dbf
    blendMode!: number;
    // 789 obf: f.erd._spc
    field_8769!: boolean;
    // 789 obf: f.erd._dsr
    field_8320!: boolean;
    // 789 obf: f.erd._dsp
    field_8319!: boolean;
    // 789 obf: f.erd._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 789 obf: f.erd._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 789 obf: f.erd._caf
    field_8770!: number;
    // 789 obf: f.erd._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 789 obf: f.erd._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 789 obf: f.erd._hvr
    field_8771!: number;
    // 789 obf: f.erd._cai
    field_8807!: Record<string, unknown>;
    // 789 obf: f.erd._hva
    field_8808: { field_8793: GeometryBatch; field_8678: number | undefined }[] | undefined;
    // 789 obf: f.erd._hvb
    field_8772: { field_8678: number; field_8773: number; field_8774: number }[] | undefined;
    // 789 obf: f.erd._hvn
    field_8809!: number;
    // 789 obf: f.erd._hvo
    field_8810!: number;

    // 789 obf: f.erd.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 789 obf: f._cab
            faceCount: number;
            // 789 obf: f._sou
            field_8764: number;
            // 789 obf: f._hvf
            field_8765: number;
            // 789 obf: f._hvh
            field_8766: number[];
            // 789 obf: f._soy
            field_8767: number;
            // 789 obf: f._spa
            field_8768: number[];
            // 789 obf: f._dcd
            alphaMode: number;
            // 789 obf: f._dtm
            field_8329: number;
            // 789 obf: f._dbf
            blendMode: number;
            // 789 obf: f._spc
            field_8769: boolean;
            // 789 obf: f._dsr
            field_8320: boolean;
            // 789 obf: f._dsp
            field_8319: boolean;
            // 789 obf: f._cad
            arrayBufferData: ArrayBuffer;
            // 789 obf: f._caf
            field_8770: number;
            // 789 obf: f._hvq
            indexBufferData: ArrayBuffer;
            // 789 obf: f._hvr
            field_8771: number;
            // 789 obf: f._hvb
            field_8772: { field_8678: number; field_8773: number; field_8774: number }[];
        },
        arg5?: number,
        arg6?: AssetTransferBuffer
    ) {
        this.faceCount = 0;
        this.field_8804 = new Array<number>(0);
        this.field_8764 = 0;
        this.field_8805 = new Array<
            {
                field_8775: number | undefined;
                field_8776: unknown;
                field_8777: number;
                field_8755: number;
                field_8778: number;
                field_8779: number;
                v: number;
                field_8780: number;
                field_8781: number;
                field_8782: number;
                field_8783: number;
                field_8784: number;
                field_8785: number;
                field_8786: number;
                field_8787: number;
                field_8788: number;
                field_8789: number;
                field_8790: number | undefined;
                field_8791: number;
                field_8792: number;
            }[]
        >(0);
        this.field_8765 = 1;
        this.field_8766 = new Array<number>(0);
        this.field_8806 = undefined;
        this.field_8767 = 1;
        this.field_8768 = new Array<number>(0);

        this.field_8807 = {};
        this.field_8808 = undefined;
        this.field_8772 = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 789 obf: f.erd._bg
    init(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 789 obf: f._cab
            faceCount: number;
            // 789 obf: f._sou
            field_8764: number;
            // 789 obf: f._hvf
            field_8765: number;
            // 789 obf: f._hvh
            field_8766: number[];
            // 789 obf: f._soy
            field_8767: number;
            // 789 obf: f._spa
            field_8768: number[];
            // 789 obf: f._dcd
            alphaMode: number;
            // 789 obf: f._dtm
            field_8329: number;
            // 789 obf: f._dbf
            blendMode: number;
            // 789 obf: f._spc
            field_8769: boolean;
            // 789 obf: f._dsr
            field_8320: boolean;
            // 789 obf: f._dsp
            field_8319: boolean;
            // 789 obf: f._cad
            arrayBufferData: ArrayBuffer;
            // 789 obf: f._caf
            field_8770: number;
            // 789 obf: f._hvq
            indexBufferData: ArrayBuffer;
            // 789 obf: f._hvr
            field_8771: number;
            // 789 obf: f._hvb
            field_8772: { field_8678: number; field_8773: number; field_8774: number }[];
        },
        arg5?: number,
        arg6?: AssetTransferBuffer
    ): void {
        if (arg0 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            } else {
                this.alphaMode = arg0.getAlphaMode();
            }
            this.field_8329 = arg0.method_6295();
            this.blendMode = arg0.getBlendMode();
            this.field_8769 = arg0.method_6289() > 0;
            this.field_8320 = arg0.method_6559();
            this.field_8319 = arg0.method_6558();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_8329 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.field_8769 = false;
            this.field_8320 = false;
            this.field_8319 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_8764 = arg4.field_8764;
            this.field_8765 = arg4.field_8765;
            this.field_8766 = arg4.field_8766;
            this.field_8767 = arg4.field_8767;
            this.field_8768 = arg4.field_8768;
            this.alphaMode = arg4.alphaMode;
            this.field_8329 = arg4.field_8329;
            this.blendMode = arg4.blendMode;
            this.field_8769 = arg4.field_8769;
            this.field_8320 = arg4.field_8320;
            this.field_8319 = arg4.field_8319;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_8770 = arg4.field_8770;
            this.indexBufferData = arg4.indexBufferData;
            this.field_8771 = arg4.field_8771;
            this.field_8772 = arg4.field_8772;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.g2();
            this.field_8764 = arg6.g2();
            this.field_8765 = arg6.g2();
            this.field_8766 = [];
            for (let var1 = 0; var1 < this.field_8765 - 1; var1++) {
                this.field_8766[arg6.g2()] = arg6.g2();
            }
            this.field_8767 = arg6.g2();
            this.field_8768 = [];
            for (let var2 = 0; var2 < this.field_8767 - 1; var2++) {
                this.field_8768[arg6.g2()] = arg6.g2();
            }
            this.alphaMode = arg6.g1();
            this.field_8329 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_8809 = arg6.g1();
            this.field_8810 = arg6.g1();
            this.field_8769 = arg6.g1() === 1;
            this.field_8320 = arg6.g1() === 1;
            this.field_8319 = arg6.g1() === 1;
            const var3 = arg6.g2();
            if (var3 > 0) {
                this.field_8772 = new Array<{ field_8678: number; field_8773: number; field_8774: number }>(var3);
                for (let var4 = 0; var4 < this.field_8772.length; var4++) {
                    this.field_8772[var4] = {
                        field_8678: arg6.g4(),
                        field_8773: arg6.g4(),
                        field_8774: arg6.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.getAlphaMode();
            this.field_8329 = arg3.method_6295();
            this.blendMode = arg3.getBlendMode();
            this.field_8769 = arg3.method_6675();
            this.field_8320 = arg3.method_6559();
            this.field_8319 = arg3.method_6558();
            this.field_8808 = new Array(0);
            this.method_6678(arg3, arg5);
        } else {
            throw new Error('2944 ');
        }
    }

    // 789 obf: f.erd._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 789 obf: f.erd._spd
    method_6673(arg0: number): number {
        return this.field_8804![arg0];
    }

    // 789 obf: f.erd._spf
    method_6674(): number {
        return this.field_8764;
    }

    // 789 obf: f.erd._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 789 obf: f.erd._dvu
    method_6295(): number {
        return this.field_8329;
    }

    // 789 obf: f.erd._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 789 obf: f.erd._spg
    method_6675(): boolean {
        return this.field_8769;
    }

    // 789 obf: f.erd._rqt
    method_6559(): boolean {
        return this.field_8320;
    }

    // 789 obf: f.erd._rqs
    method_6558(): boolean {
        return this.field_8319;
    }

    // 789 obf: f.erd._hvy
    method_6676(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 789 obf: f.erd._hwa
    method_6677(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 789 obf: f.erd._hwb
    method_6678(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.getFaceCount();
        this.field_8764 += arg0.method_6674();
        this.field_8808!.push({
            field_8793: arg0,
            field_8678: arg1
        });
    }

    // 789 obf: f.erd._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_8764: number;
        field_8765: number;
        field_8766: number[];
        field_8767: number;
        field_8768: number[];
        alphaMode: number;
        field_8329: number;
        blendMode: number;
        field_8769: boolean;
        field_8320: boolean;
        field_8319: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_8770: number;
        indexBufferData: ArrayBuffer | undefined;
        field_8771: number;
        field_8772: { field_8678: number; field_8773: number; field_8774: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            faceCount: this.faceCount,
            field_8764: this.field_8764,
            field_8765: this.field_8765,
            field_8766: this.field_8766,
            field_8767: this.field_8767,
            field_8768: this.field_8768,
            alphaMode: this.alphaMode,
            field_8329: this.field_8329,
            blendMode: this.blendMode,
            field_8769: this.field_8769,
            field_8320: this.field_8320,
            field_8319: this.field_8319,
            arrayBufferData: var1,
            field_8770: this.field_8770,
            indexBufferData: var2,
            field_8771: this.field_8771,
            field_8772: this.field_8772
        };
    }

    // 789 obf: f.erd._dsf
    serializeToPacket(arg0: {
        // 789 obf: f._lhi
        p2: (arg0: number) => void;

        // 789 obf: f._lhh
        p1: (arg0: number) => void;

        // 789 obf: f._loz
        p4: (arg0: number) => void;

        // 789 obf: f._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.faceCount);
        arg0.p2(this.field_8764);
        arg0.p2(this.field_8765);
        for (let var1 = 0; var1 < this.field_8766.length; var1++) {
            if (this.field_8766[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_8766[var1]);
            }
        }
        arg0.p2(this.field_8767);
        for (let var2 = 0; var2 < this.field_8768.length; var2++) {
            if (this.field_8768[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_8768[var2]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_8329);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_8809);
        arg0.p1(this.field_8810);
        arg0.p1(this.field_8769 ? 1 : 0);
        arg0.p1(this.field_8320 ? 1 : 0);
        arg0.p1(this.field_8319 ? 1 : 0);
        if (this.field_8772 !== undefined) {
            arg0.p2(this.field_8772.length);
            for (let var3 = 0; var3 < this.field_8772.length; var3++) {
                arg0.p4(this.field_8772[var3].field_8678);
                arg0.p4(this.field_8772[var3].field_8773);
                arg0.p4(this.field_8772[var3].field_8774);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 789 obf: f.erd._hwe
    method_6679(): boolean {
        if (this.field_8765 > 1 || this.field_8767 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: f.erd._hwg
    method_6680(): number {
        return this.field_8770 + this.field_8771;
    }

    // 789 obf: f.erd._hwi
    method_6681(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_8769 !== arg0.method_6675()) {
            return false;
        }
        if (this.field_8320 !== arg0.method_6559()) {
            return false;
        }
        if (this.field_8319 !== arg0.method_6558()) {
            return false;
        }
        if ((this.faceCount + arg0.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_8329 !== arg0.method_6295()) {
            return false;
        }
        return true;
    }

    // 789 obf: f.erd._hwj
    method_6682(): void {
        this.field_8808!.sort(method_7047);
        this.arrayBufferData = new ArrayBuffer(this.field_8764 * field_9400);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_8808!.length; var7++) {
            const var8 = this.field_8808![var7].field_8793;
            const var9 = this.field_8808![var7].field_8678;
            const buffer = var8.method_6677();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_9400;
            if (var9 !== undefined && (var7 === 0 || this.field_8808![var7 - 1].field_8678 !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_8808!.length - 1 || this.field_8808![var7 + 1].field_8678 !== var9)) {
                if (this.field_8772 === undefined) {
                    this.field_8772 = new Array<{ field_8678: number; field_8773: number; field_8774: number }>(0);
                }
                this.field_8772.push({
                    field_8678: var9,
                    field_8773: var5,
                    field_8774: var4
                });
            }
            const buffer2 = var8.method_6676();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_8765 = 1;
        this.field_8766 = [];
        this.field_8767 = 1;
        this.field_8768 = [];
        this.field_8808 = undefined;
    }

    // 789 obf: f.erd._spj
    method_6683(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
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
            if (this.field_8769 !== arg1.method_6289() > 0) {
                return false;
            }
            if (this.field_8320 !== arg1.method_6559()) {
                return false;
            }
            if (this.field_8319 !== arg1.method_6558()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_8329 !== arg1.method_6295()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_8766[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_8766[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_8766[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_8765 + var1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_8768[arg3] === undefined && this.field_8767 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_8804!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_8766[arg2[0]] === undefined) {
                this.field_8766[arg2[0]] = this.field_8765++;
            }
            if (arg2[1] !== undefined && this.field_8766[arg2[1]] === undefined) {
                this.field_8766[arg2[1]] = this.field_8765++;
            }
            if (arg2[2] !== undefined && this.field_8766[arg2[2]] === undefined) {
                this.field_8766[arg2[2]] = this.field_8765++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_8768[arg3] === undefined) {
                this.field_8768[arg3] = this.field_8767++;
            }
        }
        return true;
    }

    // 789 obf: f.erd._spl
    method_6684(arg0: {
        // 789 obf: f._gmu
        method_6655: () => unknown;

        // 789 obf: f._pii
        method_6656: (arg0: unknown) => number;
    }): void {
        if (arg0.method_6655()) {
            this.field_8804!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_6656(arg0_2) - arg0.method_6656(arg1);
            });
        }
    }

    // 789 obf: f.erd._spn
    method_6685(
        arg0: {
            // 789 obf: f._gms
            method_6657: (arg0: number) => number | undefined;

            // 789 obf: f._gmg
            getFaceMaterial: (arg0: number) => number;

            // 789 obf: f._gmq
            method_6658: (arg0: number) => boolean;

            // 789 obf: f._gmo
            method_6659: (arg0: number, arg1: Material | undefined) => number;

            // 789 obf: f._gmp
            method_6660: (arg0: number) => boolean;

            // 789 obf: f._glz
            method_6661: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 789 obf: f._gmb
            method_6662: (arg0: number, arg1: Float32Array) => void;

            // 789 obf: f._bib
            method_6649: (arg0: number) => number;

            // 789 obf: f._glx
            method_6663: (arg0: number, arg1: number) => number;

            // 789 obf: f._glq
            method_6664: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_8803: Float32Array; count: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_8804!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_8804!.length; var7++) {
            const var8 = this.field_8804![var7];
            const var9 = arg0.method_6657(var8);
            const var10 = arg0.getFaceMaterial(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.getMaterial(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_6282();
                    var12 = var3.method_6283();
                    if (arg3 !== undefined) {
                        if (var3.method_6302()) {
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
                        if (var3.method_6303()) {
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

            if (arg0.method_6658(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_6659(var8, var3);
            }
            const var17 = arg0.method_6660(var8);
            arg1[var8] = arg0.method_6661(var8);
            arg0.method_6662(var8, var6);
            const var18 = arg0.method_6649(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.getRepeatS() === TextureWrapMode.CLAMP || var3.getRepeatS() === TextureWrapMode.field_8509 ? 1 : 0;
                var21 = var3.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                var20 = var3.getRepeatT() === TextureWrapMode.CLAMP || var3.getRepeatT() === TextureWrapMode.field_8509 ? 1 : 0;
                var22 = var3.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                var23 = var3.method_6289();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_6663(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_8803: vec3.create(arg1[var8] as number[] | Float32Array<ArrayBufferLike> | undefined),
                        count: 1
                    };
                } else {
                    vec3.add(arg2[var25].field_8803, arg1[var8] as number[] | Float32Array<ArrayBufferLike>);
                    arg2[var25].count++;
                }
                const var26 = arg0.method_6664(var25);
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
                let var31 = this.field_8805![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_8805![var25] = var31 = new Array<{
                        // 789 obf: f._spq
                        field_8775: number | undefined;
                        // 789 obf: f._sps
                        field_8776: unknown;
                        // 789 obf: f._spu
                        field_8777: number;
                        // 789 obf: f._bii
                        field_8755: number;
                        // 789 obf: f._spv
                        field_8778: number;
                        // 789 obf: f._gmc
                        field_8779: number;
                        // 789 obf: f._gmd
                        v: number;
                        // 789 obf: f._spw
                        field_8780: number;
                        // 789 obf: f._spx
                        field_8781: number;
                        // 789 obf: f._spz
                        field_8782: number;
                        // 789 obf: f._sqa
                        field_8783: number;
                        // 789 obf: f._sqb
                        field_8784: number;
                        // 789 obf: f._sqc
                        field_8785: number;
                        // 789 obf: f._sqd
                        field_8786: number;
                        // 789 obf: f._sqf
                        field_8787: number;
                        // 789 obf: f._sqg
                        field_8788: number;
                        // 789 obf: f._sqi
                        field_8789: number;
                        // 789 obf: f._sqk
                        field_8790: number | undefined;
                        // 789 obf: f._sql
                        field_8791: number;
                        // 789 obf: f._hlt
                        field_8792: number;
                    }>(0);
                    var30 = this.field_8764++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_8776 === var9 && var34.field_8777 === var10 && var34.field_8780 === var19 && var34.field_8781 === var20 && var34.field_8782 === var21 && var34.field_8783 === var22 && var34.field_8779 === var27 && var34.v === var28 && var34.field_8755 === var2 && var34.field_8778 === var18 && var34.field_8790 === var29 && var34.field_8791 === var26 && var34.field_8792 === var23) {
                            var30 = var34.field_8775;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_8764++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_8775: var30,
                        field_8776: var9,
                        field_8777: var10,
                        field_8755: var2,
                        field_8778: var18,
                        field_8779: var27,
                        v: var28,
                        field_8780: var19,
                        field_8781: var20,
                        field_8782: var21,
                        field_8783: var22,
                        field_8784: var13,
                        field_8785: var14,
                        field_8786: var15,
                        field_8787: var1,
                        field_8788: var11,
                        field_8789: var12,
                        field_8790: var29,
                        field_8791: var26,
                        field_8792: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 789 obf: f.erd._hwm
    method_6686(
        arg0: {
            // 789 obf: f._gll
            method_6665: (arg0: number) => number;

            // 789 obf: f._gln
            method_6666: (arg0: number) => number;

            // 789 obf: f._glp
            method_6667: (arg0: number) => number;

            // 789 obf: f._bhz
            method_6648: (arg0: number) => number;
        },
        arg1: { field_8803: unknown }[],
        arg2: unknown[],
        arg3: number[],
        arg4: number[]
    ): void;
    method_6686(
        this: GeometryBatch,
        arg0: {
            // 789 obf: f._gll
            method_6665: (arg0: number) => number;

            // 789 obf: f._gln
            method_6666: (arg0: number) => number;

            // 789 obf: f._glp
            method_6667: (arg0: number) => number;

            // 789 obf: f._bhz
            method_6648: (arg0: number) => number;
        },
        arg1: { field_8803: number[] }[],
        arg2: number[][],
        arg3: number[],
        arg4: number[]
    ): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_8764 * field_9400);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_8805!.length; var7++) {
            const var8 = this.field_8805![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_8775! * field_9400;
                let var12 = var11 / 4;
                const var13 = arg0.method_6665(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_6666(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_6667(var7);
                var3[var12++] = var15;

                if (var10.field_8790! > -1) {
                    var1 = arg2[var10.field_8790!];
                } else {
                    var1 = arg1[var7].field_8803;
                }
                this.method_6687(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.field_8792;
                var11 = 4 * var12++;

                if (var10.field_8755 !== undefined) {
                    var2 = var10.field_8755;
                } else {
                    var2 = var10.field_8791;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.field_8779;
                var3[var12++] = var10.v;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_8784;
                var4[var16++] = var10.field_8787;
                let var17 = var10.field_8788 * 8192;
                var17 += 32768;
                let var18 = var10.field_8789 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_8780;
                var6[var11++] = var10.field_8781;
                var6[var11++] = var10.field_8782;
                var6[var11++] = var10.field_8783;
                var6[var11++] = var10.field_8785;
                if (arg0.method_6648(var7) !== undefined) {
                    var6[var11++] = this.field_8766[arg0.method_6648(var7)];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_8778 !== undefined) {
                    var6[var11++] = this.field_8768[var10.field_8778];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_9400 !== 0) {
                    throw new Error('2945 ');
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
        this.field_8804 = undefined;
        this.field_8805 = undefined;
    }

    // 789 obf: f.erd._sqm
    method_6687(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 789 obf: f.erd._ccj
    uploadState(arg0: {
        // 789 obf: f.gl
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
        this.field_8770 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_8771 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 789 obf: f.erd._kb
    destroy(arg0?: {
        // 789 obf: f._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 789 obf: f.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_8807) {
                    var1.deleteVertexArrayOES(this.field_8807[var2]);
                }
                this.field_8807 = {};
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

    // 789 obf: f.erd.transform
    transform(arg0: number[] | Float32Array | undefined): void {
        const var1 = field_9400 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8764; var3++) {
            field_9395[0] = var2[var3 * var1 + 0];
            field_9395[1] = var2[var3 * var1 + 1];
            field_9395[2] = var2[var3 * var1 + 2];
            mat4_.multiplyVec3(arg0 as number[] | Float32Array<ArrayBufferLike>, field_9395);
            var2[var3 * var1 + 0] = field_9395[0];
            var2[var3 * var1 + 1] = field_9395[1];
            var2[var3 * var1 + 2] = field_9395[2];
        }
    }

    // 789 obf: f.erd.translate
    translate(arg0: number[]): void {
        const var1 = field_9400 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8764; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 789 obf: f.erd.rotate
    rotate(arg0: number[] | Float32Array, arg1: boolean): void {
        const var1 = field_9400 / 4;
        const var2 = field_9400 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_8764; var5++) {
            field_9395[0] = var3[var5 * var1 + 0];
            field_9395[1] = var3[var5 * var1 + 1];
            field_9395[2] = var3[var5 * var1 + 2];
            quat4.multiplyVec3(arg0, field_9395);
            var3[var5 * var1 + 0] = field_9395[0];
            var3[var5 * var1 + 1] = field_9395[1];
            var3[var5 * var1 + 2] = field_9395[2];
            if (arg1) {
                field_9395[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_9395[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_9395[2] = 0;
                const var6 = vec3.dot(field_9395, field_9395);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_9395[0] *= var7;
                field_9395[1] *= var7;
                field_9395[2] = 1 - var6 / 2;
                quat4.multiplyVec3(arg0, field_9395);
                this.method_6687(var4, var5 * var2 + 6, field_9395[0], field_9395[1], field_9395[2]);
            }
        }
    }

    // 789 obf: f.erd._dsg
    zoneAngle(arg0: number, arg1: boolean): void {
        const var1 = field_9400 / 4;
        const var2 = field_9400 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_8764; var5++) {
            field_9395[0] = var3[var5 * var1 + 0];
            field_9395[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_9395[2];
                var3[var5 * var1 + 2] = -field_9395[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_9395[0];
                var3[var5 * var1 + 2] = -field_9395[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_9395[2];
                var3[var5 * var1 + 2] = field_9395[0];
            }

            if (arg1) {
                field_9395[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_9395[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_9395[2] = 0;
                const var6 = vec3.dot(field_9395, field_9395);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_9395[0] *= var7;
                field_9395[1] *= var7;
                field_9395[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_9395[2];
                    field_9395[2] = -field_9395[0];
                    field_9395[0] = var8;
                } else if (arg0 == 2) {
                    field_9395[0] = -field_9395[0];
                    field_9395[2] = -field_9395[2];
                } else if (arg0 == 3) {
                    const var9 = -field_9395[2];
                    field_9395[2] = field_9395[0];
                    field_9395[0] = var9;
                }

                this.method_6687(var4, var5 * var2 + 6, field_9395[0], field_9395[1], field_9395[2]);
            }
        }
    }

    // 789 obf: f.erd._hwp
    method_6688(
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
    method_6688(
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
        const var1 = field_9400 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8764; var3++) {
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

    // 789 obf: f.erd._hwr
    method_6689(arg0: {
        // 789 obf: f._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 789 obf: f._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_9400 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_8764; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_9400 + 44] === 1;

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

    // 789 obf: f.erd._cdp
    gatherDrawCommands(
        arg0: {
            // 789 obf: f._gyx
            method_6668: () => number;
            // 789 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 789 obf: f.id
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
            // 789 obf: f._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: GeometryBatch,
        arg0: {
            // 789 obf: f._gyx
            method_6668: () => number;
            // 789 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 789 obf: f.id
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
            // 789 obf: f._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_9397.reset();
        arg4.copyState(field_9397);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_8642;
        if ((field_9397.isEnabled(EffectType.field_8456) || field_9397.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_9397.isEnabled(EffectType.DISTANCE_FOG) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.isModifiesAlpha()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_8643;
        }
        if (this.field_8319 || !arg2.method_6523()) {
            field_9397.disable(EffectType.field_8445);
            field_9397.disable(EffectType.field_8446);
            field_9397.disable(EffectType.SPECULAR_LIGHTING);
            field_9397.disable(EffectType.POINT_LIGHTING);
            field_9397.disable(EffectType.SHADOW_MAP);
            field_9397.enable(EffectType.field_8447);
        }
        if ((field_9397.isEnabled(EffectType.field_8456) || field_9397.isEnabled(EffectType.TEXTURE_ATLAS)) && field_9397.isDisabled(EffectType.field_8462) && field_9397.isDisabled(EffectType.field_8457)) {
            if (this.field_8769 === true) {
                if (field_9397.isEnabled(EffectType.field_8446)) {
                    field_9397.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_9397.enable(EffectType.field_8466);
                }
            }
            if (this.field_8320) {
                if (arg2.isEffectEnabled(EffectId.field_8493)) {
                    field_9397.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_9397.enable(EffectType.field_8466);
                }
            }
        }
        const var3 = this.field_8329;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_9397.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_9397.enable(EffectType.field_8465);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_9397);
        const var5 = var4.getEffectList();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_8510, method_7048);
        const var7 = EffectManager.getEffectState();
        const var8 = var7!.getEffect(EffectId.POINTLIGHT);
        const var9 = var8.method_6496();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_6668();
        }
        (var6 as { field_8472: boolean }).field_8472 = var1;
        (var6 as { field_8473: number }).field_8473 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_8471: unknown }).field_8471 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_8793: GeometryBatch }).field_8793 = this;
        (var6 as { pointLightEffect: unknown }).pointLightEffect = var8;
        (var6 as { field_8794: unknown }).field_8794 = var9;
        (var6 as { field_8795: unknown }).field_8795 = var4;
        (var6 as { field_8796: boolean }).field_8796 = var1;
        (var6 as { field_8498: unknown }).field_8498 = arg1;
        (var6 as { priority: number }).priority = var2;
        (
            var6 as {
                viewTransforms: {
                    // 789 obf: f._rxz
                    method_6523: () => unknown;

                    // 789 obf: f._ryh
                    isEffectEnabled: (arg0: number) => unknown;
                };
            }
        ).viewTransforms = arg2;
        (
            var6 as {
                field_8636: {
                    // 789 obf: f.id
                    id: number;
                };
            }
        ).field_8636 = arg3;
        (var6 as { field_8329: number }).field_8329 = var3;
        (var6 as { field_8591: unknown }).field_8591 = arg5;
        (var6 as { field_8797: unknown }).field_8797 = arg6;
        (var6 as { field_8798: unknown }).field_8798 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_8799: number[] }).field_8799 = arg9;
        (var6 as { field_8800: unknown }).field_8800 = arg10;
        (
            var6 as {
                field_8801: {
                    // 789 obf: f._rm
                    isModifiesAlpha: () => boolean;
                };
            }
        ).field_8801 = arg11;
        (var6 as { field_8802: unknown }).field_8802 = arg12;
        return var6;
    }

    // 789 obf: f.erd._cdt
    method_6690(
        arg0: {
            // 789 obf: f.gl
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

            // 789 obf: f._dkc
            setBlendState: (arg0: boolean) => void;

            // 789 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 789 obf: f._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 789 obf: f._dkx
            getViewportSize: () => unknown;
            // 789 obf: f._szw
            polygonMode: unknown;

            // 789 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 789 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: {
            // 789 obf: f._rxz
            method_6523: () => boolean;

            // 789 obf: f._ryh
            isEffectEnabled: (arg0: number) => boolean;

            // 789 obf: f._rxy
            method_6456: (arg0: {
                // 789 obf: f._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 789 obf: f._ryi
            method_6529: (
                arg0: number,
                arg1: {
                    // 789 obf: f._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 789 obf: f._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6478: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg2: {
            // 789 obf: f.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 789 obf: f._pes
            method_6669: (
                arg0: {
                    // 789 obf: f._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 789 obf: f._nky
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
        arg10: {
            // 789 obf: f._rm
            isModifiesAlpha: () => boolean;

            // 789 obf: f._rh
            method_6670: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 789 obf: f._ri
            method_6671: (arg0: number[], arg1: Float32Array) => void;
        },
        arg11: number[]
    ): boolean {
        field_9397.reset();
        arg3.copyState(field_9397);
        let var1 = false;
        if ((field_9397.isEnabled(EffectType.field_8456) || field_9397.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_9397.isEnabled(EffectType.DISTANCE_FOG) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.isModifiesAlpha()))) {
            var1 = true;
        }
        if (this.field_8319 || !arg1.method_6523()) {
            field_9397.disable(EffectType.field_8445);
            field_9397.disable(EffectType.field_8446);
            field_9397.disable(EffectType.SPECULAR_LIGHTING);
            field_9397.disable(EffectType.POINT_LIGHTING);
            field_9397.disable(EffectType.SHADOW_MAP);
            field_9397.enable(EffectType.field_8447);
        }
        if ((field_9397.isEnabled(EffectType.field_8456) || field_9397.isEnabled(EffectType.TEXTURE_ATLAS)) && field_9397.isDisabled(EffectType.field_8457) && field_9397.isDisabled(EffectType.field_8462)) {
            if (this.field_8769 === true) {
                if (field_9397.isEnabled(EffectType.field_8446)) {
                    field_9397.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_9397.enable(EffectType.field_8466);
                }
            }
            if (this.field_8320) {
                if (arg1.isEffectEnabled(EffectId.field_8493)) {
                    field_9397.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_9397.enable(EffectType.field_8466);
                }
            }
        }
        const var2 = this.field_8329;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_9397.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_9397.enable(EffectType.field_8465);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_9397);
        const var4 = var3.getEffectList();
        const var5 = var4.method_6321(field_9397);
        (
            this.method_6672 as ((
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
                typeof this.method_6672
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 789 obf: f.erd._sqq
    method_6691(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_8766.length; var2++) {
            if (this.field_8766[var2] !== undefined) {
                var1++;
            }
        }
        this.field_8806 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_8766.length; var4++) {
            if (this.field_8766[var4] == undefined) {
                continue;
            }
            this.field_8806[var3++] = var4;
            this.field_8806[var3++] = this.field_8766[var4];
        }
        (this.field_8766 as number[] & { field_8806: Int32Array<ArrayBufferLike> }).field_8806 = this.field_8806;
    }

    // 789 obf: f.erd._sqs
    method_6692(
        arg0: {
            // 789 obf: f._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 789 obf: f._rxy
            method_6456: (arg0: {
                // 789 obf: f._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 789 obf: f._ryi
            method_6529: (
                arg0: number,
                arg1: {
                    // 789 obf: f._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 789 obf: f._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6478: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_8448)) {
        } else if (arg1.isEnabled(EffectType.field_8462)) {
        } else if (arg1.isEnabled(EffectType.field_8457)) {
        } else {
            if ((!arg1.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg1.isEnabled(EffectType.field_8445)) || arg1.isEnabled(EffectType.field_8446)) {
                arg2.method_6456(arg0);
            }
            if (arg1.isEnabled(EffectType.POINT_LIGHTING)) {
                arg2.method_6529(EffectId.POINTLIGHT, arg0);
            }
            if (arg1.isEnabled(EffectType.SHADOW_MAP)) {
                const var1 = arg2.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg0.setUniform(ShaderElement.uSunlightViewMatrix, var1.geSuntLightViewMatrix());
                var1.method_6478(arg0);
            }
            if (arg1.isEnabled(EffectType.DISTANCE_FOG)) {
                arg2.method_6529(EffectId.field_8515, arg0);
            }
            if (arg1.isEnabled(EffectType.field_8449)) {
                arg2.method_6529(EffectId.field_8518, arg0);
            }
            if (arg1.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg2.method_6529(EffectId.LIGHT_SCATTERING, arg0);
            }
            if (arg1.isEnabled(EffectType.field_8450)) {
                arg2.method_6529(EffectId.field_8450, arg0);
            }
            if (arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                arg2.method_6529(EffectId.field_8493, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_8453)) {
            arg0.setUniform(ShaderElement.field_8385, ReflectionManager.method_6573());
        }
    }

    // 789 obf: f.erd._squ
    method_6693(
        arg0: {
            // 789 obf: f._nky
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
        if (arg1.isEnabled(EffectType.field_8448) || (!arg1.isEnabled(EffectType.field_8462) && !arg1.isEnabled(EffectType.field_8457) && (arg1.isEnabled(EffectType.field_8445) || arg1.isEnabled(EffectType.field_8446) || arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            arg0.setUniform(ShaderElement.field_8340, arg4);
        }
        if (arg1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0_2: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(arg2 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, arg0);
            arg0.setUniform(ShaderElement.field_8350, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_8456)) {
            if (arg6 !== undefined) {
                arg0.setUniform(ShaderElement.field_8397, arg6);
            } else {
                arg0.setUniform(ShaderElement.field_8397, field_9396);
            }
        }
    }

    // 789 obf: f.erd._sqw
    method_6694(
        arg0: {
            // 789 obf: f._nky
            setUniform: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 789 obf: f._rh
            method_6670: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 789 obf: f._ri
            method_6671: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_8451)) {
            if (this.field_8766 !== undefined && this.field_8806 === undefined) {
                this.method_6691();
            }
            if (this.field_8765 > 1) {
                arg2.method_6670(this.field_8766, -1, field_9398);
            }
            arg0.setUniform(ShaderElement.uBoneTransforms, field_9398);
            if (arg1.isEnabled(EffectType.field_8456)) {
                if (this.field_8767 > 1) {
                    arg2.method_6671(this.field_8768, field_9399);
                }
                arg0.setUniform(ShaderElement.uLabelDeltas, field_9399);
            }
        }
    }

    // 789 obf: f.erd._sqy
    method_6695(
        arg0: {
            // 789 obf: f._nky
            setUniform: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.ALPHA_ENABLED)) {
            arg0.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 789 obf: f.erd._cdu
    method_6672(
        arg0: {
            // 789 obf: f._nkh
            getAttributeLocation: (arg0: number) => number;

            // 789 obf: f._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 789 obf: f.gl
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

            // 789 obf: f._dkc
            setBlendState: (arg0: boolean) => void;

            // 789 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 789 obf: f._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 789 obf: f._dkx
            getViewportSize: () => unknown;
            // 789 obf: f._szw
            polygonMode: unknown;

            // 789 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 789 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg3: {
            // 789 obf: f._rxy
            method_6456: (arg0: {
                // 789 obf: f._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 789 obf: f._ryi
            method_6529: (
                arg0: number,
                arg1: {
                    // 789 obf: f._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 789 obf: f._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6478: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 789 obf: f.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 789 obf: f._pes
            method_6669: (
                arg0: {
                    // 789 obf: f._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 789 obf: f._nky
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
        arg13: {
            // 789 obf: f._rh
            method_6670: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 789 obf: f._ri
            method_6671: (arg0: number[], arg1: Float32Array) => void;
        },
        arg14?: number[]
    ): void {
        const var1 = arg2.gl;
        arg2.setBlendState(arg1);
        const var2 = arg2.getOESVaoExt();
        let var3 = this.field_8807[String(arg5)];
        (ShaderManager.bindShader as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_8807[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.incrementEnabledVAttAttrCount();
                var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (arg5.isEnabled(EffectType.field_8448)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8427.id));
                } else if (arg5.isEnabled(EffectType.field_8462)) {
                } else if (arg5.isEnabled(EffectType.field_8457)) {
                } else if (arg5.isEnabled(EffectType.field_8445) || arg5.isEnabled(EffectType.field_8446) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8427.id));
                    if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        arg2.incrementEnabledVAttAttrCount();
                        var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8443.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_8456)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8428.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8432.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8442.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_8451)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8429.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_9400, 0);
            if (arg5.isEnabled(EffectType.field_8451)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8429.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9400,
                    44
                );
            }
            if (arg5.isEnabled(EffectType.field_8448)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8427.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9400,
                    12
                );
            } else if (arg5.isEnabled(EffectType.field_8462)) {
            } else if (arg5.isEnabled(EffectType.field_8457)) {
            } else if (arg5.isEnabled(EffectType.field_8445) || arg5.isEnabled(EffectType.field_8446) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8427.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9400,
                    12
                );
                if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_8443.id), 1, var1.FLOAT, false, field_9400, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_8456)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8428.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    true,
                    field_9400,
                    20
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_8432.id), 2, var1.FLOAT, false, field_9400, 24);
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                    4,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9400,
                    32
                );
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8442.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9400,
                    40
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_8451)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8429.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9400,
                    44
                );
            }
        }
        arg7.method_6669(arg0, arg5);
        this.method_6692(arg0, arg5, arg3, arg2.getViewportSize());
        this.method_6693(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_6694(arg0, arg5, arg13);
        this.method_6695(arg0, arg5, arg6);
        if (arg14 !== undefined && this.field_8772 !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.field_8772.length; var6++) {
                const var7 = this.field_8772[var6];
                const var8 = arg14[var7.field_8678] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.polygonMode, var7.field_8773 - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.field_8773 - var4) / 3);
                    }
                    var4 = var7.field_8774;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.field_8772.length - 1) {
                        var1.drawElements(arg2.polygonMode, var7.field_8774 - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.field_8774 - var4) / 3);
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

// 789 obf: f.erd.m
method_7047 = (arg0, arg1): number => {
    if (arg0.field_8678 === undefined) {
        return -1;
    }
    if (arg1.field_8678 === undefined) {
        return 1;
    }
    return arg0.field_8678 - arg1.field_8678;
};
// 789 obf: f.erd.h
class GeometryBatchHInstanceImpl {
    // 789 obf: f.erd.h._sph
    field_8793:
        | {
              method_6672: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_6420: () => void } | undefined,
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
    // 789 obf: f.erd.h._cco
    pointLightEffect: { method_6498: (arg0: undefined) => void } | undefined;
    // 789 obf: f.erd.h._hws
    field_8794: undefined;
    // 789 obf: f.erd.h._cdc
    field_8795: undefined;
    // 789 obf: f.erd.h._sqn
    field_8796: undefined;
    // 789 obf: f.erd.h._bi
    field_8498: { method_6420: () => void } | undefined;
    // 789 obf: f.erd.h._hwu
    viewTransforms: undefined;
    // 789 obf: f.erd.h._ewv
    field_8636: undefined;
    // 789 obf: f.erd.h._dtm
    field_8329: undefined;
    // 789 obf: f.erd.h._ccr
    field_8591: undefined;
    // 789 obf: f.erd.h._cct
    field_8797: undefined;
    // 789 obf: f.erd.h._ccu
    field_8798: undefined;
    // 789 obf: f.erd.h._cac
    textureAtlasesInfo: undefined;
    // 789 obf: f.erd.h._ccw
    field_8799: undefined;
    // 789 obf: f.erd.h._sqo
    field_8800: undefined;
    // 789 obf: f.erd.h._hoh
    field_8801: undefined;
    // 789 obf: f.erd.h._hwv
    field_8802: undefined;
    // 789 obf: f.enc._ccl
    shaderTypeID: unknown;
    // 789 obf: f.enc._cdr
    drawEyeDepth!: number;
    // 789 obf: f.enc._ewx
    field_8471: unknown;
    // 789 obf: f.enc._fem
    field_8472!: boolean;
    // 789 obf: f.enc._fen
    field_8473!: number;
    // 789 obf: f.enc._fep
    field_8474!: boolean;

    // 789 obf: f.erd.h.<init>
    constructor() {
        (BrowserRuntime.method_6262 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_8793 = undefined;
        this.pointLightEffect = undefined;
        this.field_8794 = undefined;
        this.field_8795 = undefined;
        this.field_8796 = undefined;
        this.field_8498 = undefined;
        this.viewTransforms = undefined;
        this.field_8636 = undefined;
        this.field_8329 = undefined;
        this.field_8591 = undefined;
        this.field_8797 = undefined;
        this.field_8798 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_8799 = undefined;
        this.field_8800 = undefined;
        this.field_8801 = undefined;
        this.field_8802 = undefined;
    }

    // 789 obf: f.erd.h._cdf
    execute(): void {
        this.pointLightEffect!.method_6498(this.field_8794);
        this.field_8793!.method_6672(
            this.field_8795,
            this.field_8796,
            this.field_8498,
            this.viewTransforms,
            this.field_8636,
            this.field_8471,
            this.field_8329,
            this.field_8591,
            this.field_8797,
            this.field_8798,
            this.textureAtlasesInfo,
            this.field_8799,
            this.field_8800,
            this.field_8801,
            this.field_8802
        );
        this.field_8498!.method_6420();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8278', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 789 obf: f.erd.e
const method_7048 = () => {
    return new GeometryBatchHInstanceImpl();
};
