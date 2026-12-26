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

// 831 obf: f.erd.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 831 obf: f.erd.m
let method_7178: (
    arg0: {
        // 831 obf: f._dsb
        field_8950: number | undefined;
    },
    arg1: {
        // 831 obf: f._dsb
        field_8950: number | undefined;
    }
) => number;

// 831 obf: f.erd.d
let field_9666: number;

// 831 obf: f.erd.g
const field_9667 = new Float32Array(3);
// 831 obf: f.erd.k
const field_9668 = new Float32Array(4);
// 831 obf: f.erd.l
const field_9669 = new EffectList();
// 831 obf: f.erd.c
const field_9670 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_9666 = 0; field_9666 < 12; field_9666++) {
    field_9670[field_9666] = AnimationConstants.boneMatrixBuffer[field_9666];
}
// 831 obf: f.erd.b
const field_9671 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_9666 = 0; field_9666 < 4; field_9666++) {
    field_9671[field_9666] = AnimationConstants.field_8866[field_9666];
}
// 831 obf: f.erd.a
let field_9672 = 0;
field_9672 += 12;
field_9672 += 4;
field_9672 += 4;
field_9672 += 4;
field_9672 += 8;
field_9672 += 8;
field_9672 += 4;
field_9672 += 1;
field_9672 += 2;
field_9672 += 1;
// 831 obf: f.erd
export class GeometryBatch {
    // 831 obf: f.erd._cab
    faceCount: number;
    // 831 obf: f.erd._sot
    private field_9076: number[] | undefined;
    // 831 obf: f.erd._sou
    field_9036: number;
    // 831 obf: f.erd._sov
    private field_9077:
        | {
              field_9047: number | undefined;
              field_9048: unknown;
              field_9049: number;
              field_9027: number;
              field_9050: number;
              field_9051: number;
              v: number;
              field_9052: number;
              field_9053: number;
              field_9054: number;
              field_9055: number;
              field_9056: number;
              field_9057: number;
              field_9058: number;
              field_9059: number;
              field_9060: number;
              field_9061: number;
              field_9062: number | undefined;
              field_9063: number;
              field_9064: number;
          }[][]
        | undefined;
    // 831 obf: f.erd._hvf
    field_9037: number;
    // 831 obf: f.erd._hvh
    field_9038: number[];
    // 831 obf: f.erd._sow
    field_9078: Int32Array | undefined;
    // 831 obf: f.erd._soy
    field_9039: number;
    // 831 obf: f.erd._spa
    field_9040: number[];
    // 831 obf: f.erd._dcd
    alphaMode!: number;
    // 831 obf: f.erd._dtm
    field_8600!: number;
    // 831 obf: f.erd._dbz
    blendMode!: number;
    // 831 obf: f.erd._spc
    field_9041!: boolean;
    // 831 obf: f.erd._dsr
    field_8591!: boolean;
    // 831 obf: f.erd._dsp
    field_8590!: boolean;
    // 831 obf: f.erd._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 831 obf: f.erd._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 831 obf: f.erd._caf
    field_9042!: number;
    // 831 obf: f.erd._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 831 obf: f.erd._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 831 obf: f.erd._hvr
    field_9043!: number;
    // 831 obf: f.erd._cai
    field_9079!: Record<string, unknown>;
    // 831 obf: f.erd._hva
    field_9080: { field_9065: GeometryBatch; field_8950: number | undefined }[] | undefined;
    // 831 obf: f.erd._hvb
    field_9044: { field_8950: number; field_9045: number; field_9046: number }[] | undefined;
    // 831 obf: f.erd._hvn
    field_9081!: number;
    // 831 obf: f.erd._hvo
    field_9082!: number;

    // 831 obf: f.erd.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 831 obf: f._cab
            faceCount: number;
            // 831 obf: f._sou
            field_9036: number;
            // 831 obf: f._hvf
            field_9037: number;
            // 831 obf: f._hvh
            field_9038: number[];
            // 831 obf: f._soy
            field_9039: number;
            // 831 obf: f._spa
            field_9040: number[];
            // 831 obf: f._dcd
            alphaMode: number;
            // 831 obf: f._dtm
            field_8600: number;
            // 831 obf: f._dbz
            blendMode: number;
            // 831 obf: f._spc
            field_9041: boolean;
            // 831 obf: f._dsr
            field_8591: boolean;
            // 831 obf: f._dsp
            field_8590: boolean;
            // 831 obf: f._cad
            arrayBufferData: ArrayBuffer;
            // 831 obf: f._caf
            field_9042: number;
            // 831 obf: f._hvq
            indexBufferData: ArrayBuffer;
            // 831 obf: f._hvr
            field_9043: number;
            // 831 obf: f._hvb
            field_9044: { field_8950: number; field_9045: number; field_9046: number }[];
        },
        arg5?: number,
        arg6?: AssetTransferBuffer
    ) {
        this.faceCount = 0;
        this.field_9076 = new Array<number>(0);
        this.field_9036 = 0;
        this.field_9077 = new Array<
            {
                field_9047: number | undefined;
                field_9048: unknown;
                field_9049: number;
                field_9027: number;
                field_9050: number;
                field_9051: number;
                v: number;
                field_9052: number;
                field_9053: number;
                field_9054: number;
                field_9055: number;
                field_9056: number;
                field_9057: number;
                field_9058: number;
                field_9059: number;
                field_9060: number;
                field_9061: number;
                field_9062: number | undefined;
                field_9063: number;
                field_9064: number;
            }[]
        >(0);
        this.field_9037 = 1;
        this.field_9038 = new Array<number>(0);
        this.field_9078 = undefined;
        this.field_9039 = 1;
        this.field_9040 = new Array<number>(0);

        this.field_9079 = {};
        this.field_9080 = undefined;
        this.field_9044 = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 831 obf: f.erd._bg
    init(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 831 obf: f._cab
            faceCount: number;
            // 831 obf: f._sou
            field_9036: number;
            // 831 obf: f._hvf
            field_9037: number;
            // 831 obf: f._hvh
            field_9038: number[];
            // 831 obf: f._soy
            field_9039: number;
            // 831 obf: f._spa
            field_9040: number[];
            // 831 obf: f._dcd
            alphaMode: number;
            // 831 obf: f._dtm
            field_8600: number;
            // 831 obf: f._dbz
            blendMode: number;
            // 831 obf: f._spc
            field_9041: boolean;
            // 831 obf: f._dsr
            field_8591: boolean;
            // 831 obf: f._dsp
            field_8590: boolean;
            // 831 obf: f._cad
            arrayBufferData: ArrayBuffer;
            // 831 obf: f._caf
            field_9042: number;
            // 831 obf: f._hvq
            indexBufferData: ArrayBuffer;
            // 831 obf: f._hvr
            field_9043: number;
            // 831 obf: f._hvb
            field_9044: { field_8950: number; field_9045: number; field_9046: number }[];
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
            this.field_8600 = arg0.method_6427();
            this.blendMode = arg0.getBlendMode();
            this.field_9041 = arg0.method_6421() > 0;
            this.field_8591 = arg0.method_6690();
            this.field_8590 = arg0.method_6689();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_8600 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.field_9041 = false;
            this.field_8591 = false;
            this.field_8590 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_9036 = arg4.field_9036;
            this.field_9037 = arg4.field_9037;
            this.field_9038 = arg4.field_9038;
            this.field_9039 = arg4.field_9039;
            this.field_9040 = arg4.field_9040;
            this.alphaMode = arg4.alphaMode;
            this.field_8600 = arg4.field_8600;
            this.blendMode = arg4.blendMode;
            this.field_9041 = arg4.field_9041;
            this.field_8591 = arg4.field_8591;
            this.field_8590 = arg4.field_8590;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_9042 = arg4.field_9042;
            this.indexBufferData = arg4.indexBufferData;
            this.field_9043 = arg4.field_9043;
            this.field_9044 = arg4.field_9044;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.g2();
            this.field_9036 = arg6.g2();
            this.field_9037 = arg6.g2();
            this.field_9038 = [];
            for (let var1 = 0; var1 < this.field_9037 - 1; var1++) {
                this.field_9038[arg6.g2()] = arg6.g2();
            }
            this.field_9039 = arg6.g2();
            this.field_9040 = [];
            for (let var2 = 0; var2 < this.field_9039 - 1; var2++) {
                this.field_9040[arg6.g2()] = arg6.g2();
            }
            this.alphaMode = arg6.g1();
            this.field_8600 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_9081 = arg6.g1();
            this.field_9082 = arg6.g1();
            this.field_9041 = arg6.g1() === 1;
            this.field_8591 = arg6.g1() === 1;
            this.field_8590 = arg6.g1() === 1;
            const var3 = arg6.g2();
            if (var3 > 0) {
                this.field_9044 = new Array<{ field_8950: number; field_9045: number; field_9046: number }>(var3);
                for (let var4 = 0; var4 < this.field_9044.length; var4++) {
                    this.field_9044[var4] = {
                        field_8950: arg6.g4(),
                        field_9045: arg6.g4(),
                        field_9046: arg6.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.getAlphaMode();
            this.field_8600 = arg3.method_6427();
            this.blendMode = arg3.getBlendMode();
            this.field_9041 = arg3.method_6806();
            this.field_8591 = arg3.method_6690();
            this.field_8590 = arg3.method_6689();
            this.field_9080 = new Array(0);
            this.method_6809(arg3, arg5);
        } else {
            throw new Error('2944 ');
        }
    }

    // 831 obf: f.erd._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 831 obf: f.erd._spd
    method_6804(arg0: number): number {
        return this.field_9076![arg0];
    }

    // 831 obf: f.erd._spf
    method_6805(): number {
        return this.field_9036;
    }

    // 831 obf: f.erd._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 831 obf: f.erd._dvu
    method_6427(): number {
        return this.field_8600;
    }

    // 831 obf: f.erd._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 831 obf: f.erd._spg
    method_6806(): boolean {
        return this.field_9041;
    }

    // 831 obf: f.erd._rqt
    method_6690(): boolean {
        return this.field_8591;
    }

    // 831 obf: f.erd._rqs
    method_6689(): boolean {
        return this.field_8590;
    }

    // 831 obf: f.erd._hvy
    method_6807(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 831 obf: f.erd._hwa
    method_6808(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 831 obf: f.erd._hwb
    method_6809(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.getFaceCount();
        this.field_9036 += arg0.method_6805();
        this.field_9080!.push({
            field_9065: arg0,
            field_8950: arg1
        });
    }

    // 831 obf: f.erd._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_9036: number;
        field_9037: number;
        field_9038: number[];
        field_9039: number;
        field_9040: number[];
        alphaMode: number;
        field_8600: number;
        blendMode: number;
        field_9041: boolean;
        field_8591: boolean;
        field_8590: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_9042: number;
        indexBufferData: ArrayBuffer | undefined;
        field_9043: number;
        field_9044: { field_8950: number; field_9045: number; field_9046: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            faceCount: this.faceCount,
            field_9036: this.field_9036,
            field_9037: this.field_9037,
            field_9038: this.field_9038,
            field_9039: this.field_9039,
            field_9040: this.field_9040,
            alphaMode: this.alphaMode,
            field_8600: this.field_8600,
            blendMode: this.blendMode,
            field_9041: this.field_9041,
            field_8591: this.field_8591,
            field_8590: this.field_8590,
            arrayBufferData: var1,
            field_9042: this.field_9042,
            indexBufferData: var2,
            field_9043: this.field_9043,
            field_9044: this.field_9044
        };
    }

    // 831 obf: f.erd._dsf
    serializeToPacket(arg0: {
        // 831 obf: f._lhi
        p2: (arg0: number) => void;

        // 831 obf: f._lhh
        p1: (arg0: number) => void;

        // 831 obf: f._loz
        p4: (arg0: number) => void;

        // 831 obf: f._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.faceCount);
        arg0.p2(this.field_9036);
        arg0.p2(this.field_9037);
        for (let var1 = 0; var1 < this.field_9038.length; var1++) {
            if (this.field_9038[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_9038[var1]);
            }
        }
        arg0.p2(this.field_9039);
        for (let var2 = 0; var2 < this.field_9040.length; var2++) {
            if (this.field_9040[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_9040[var2]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_8600);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_9081);
        arg0.p1(this.field_9082);
        arg0.p1(this.field_9041 ? 1 : 0);
        arg0.p1(this.field_8591 ? 1 : 0);
        arg0.p1(this.field_8590 ? 1 : 0);
        if (this.field_9044 !== undefined) {
            arg0.p2(this.field_9044.length);
            for (let var3 = 0; var3 < this.field_9044.length; var3++) {
                arg0.p4(this.field_9044[var3].field_8950);
                arg0.p4(this.field_9044[var3].field_9045);
                arg0.p4(this.field_9044[var3].field_9046);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 831 obf: f.erd._hwe
    method_6810(): boolean {
        if (this.field_9037 > 1 || this.field_9039 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: f.erd._hwg
    method_6811(): number {
        return this.field_9042 + this.field_9043;
    }

    // 831 obf: f.erd._hwi
    method_6812(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_9041 !== arg0.method_6806()) {
            return false;
        }
        if (this.field_8591 !== arg0.method_6690()) {
            return false;
        }
        if (this.field_8590 !== arg0.method_6689()) {
            return false;
        }
        if ((this.faceCount + arg0.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_8600 !== arg0.method_6427()) {
            return false;
        }
        return true;
    }

    // 831 obf: f.erd._hwj
    method_6813(): void {
        this.field_9080!.sort(method_7178);
        this.arrayBufferData = new ArrayBuffer(this.field_9036 * field_9672);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_9080!.length; var7++) {
            const var8 = this.field_9080![var7].field_9065;
            const var9 = this.field_9080![var7].field_8950;
            const buffer = var8.method_6808();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_9672;
            if (var9 !== undefined && (var7 === 0 || this.field_9080![var7 - 1].field_8950 !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_9080!.length - 1 || this.field_9080![var7 + 1].field_8950 !== var9)) {
                if (this.field_9044 === undefined) {
                    this.field_9044 = new Array<{ field_8950: number; field_9045: number; field_9046: number }>(0);
                }
                this.field_9044.push({
                    field_8950: var9,
                    field_9045: var5,
                    field_9046: var4
                });
            }
            const buffer2 = var8.method_6807();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_9037 = 1;
        this.field_9038 = [];
        this.field_9039 = 1;
        this.field_9040 = [];
        this.field_9080 = undefined;
    }

    // 831 obf: f.erd._spj
    method_6814(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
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
            if (this.field_9041 !== arg1.method_6421() > 0) {
                return false;
            }
            if (this.field_8591 !== arg1.method_6690()) {
                return false;
            }
            if (this.field_8590 !== arg1.method_6689()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_8600 !== arg1.method_6427()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_9038[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_9038[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_9038[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_9037 + var1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_9040[arg3] === undefined && this.field_9039 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_9076!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_9038[arg2[0]] === undefined) {
                this.field_9038[arg2[0]] = this.field_9037++;
            }
            if (arg2[1] !== undefined && this.field_9038[arg2[1]] === undefined) {
                this.field_9038[arg2[1]] = this.field_9037++;
            }
            if (arg2[2] !== undefined && this.field_9038[arg2[2]] === undefined) {
                this.field_9038[arg2[2]] = this.field_9037++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_9040[arg3] === undefined) {
                this.field_9040[arg3] = this.field_9039++;
            }
        }
        return true;
    }

    // 831 obf: f.erd._spl
    method_6815(arg0: {
        // 831 obf: f._gmu
        method_6786: () => unknown;

        // 831 obf: f._pii
        method_6787: (arg0: unknown) => number;
    }): void {
        if (arg0.method_6786()) {
            this.field_9076!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_6787(arg0_2) - arg0.method_6787(arg1);
            });
        }
    }

    // 831 obf: f.erd._spn
    method_6816(
        arg0: {
            // 831 obf: f._gms
            method_6788: (arg0: number) => number | undefined;

            // 831 obf: f._gmg
            getFaceMaterial: (arg0: number) => number;

            // 831 obf: f._gmq
            method_6789: (arg0: number) => boolean;

            // 831 obf: f._gmo
            method_6790: (arg0: number, arg1: Material | undefined) => number;

            // 831 obf: f._gmp
            method_6791: (arg0: number) => boolean;

            // 831 obf: f._glz
            method_6792: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 831 obf: f._gmb
            method_6793: (arg0: number, arg1: Float32Array) => void;

            // 831 obf: f._bib
            method_6780: (arg0: number) => number;

            // 831 obf: f._glx
            method_6794: (arg0: number, arg1: number) => number;

            // 831 obf: f._glq
            method_6795: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_9075: Float32Array; count: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_9076!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_9076!.length; var7++) {
            const var8 = this.field_9076![var7];
            const var9 = arg0.method_6788(var8);
            const var10 = arg0.getFaceMaterial(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.getMaterial(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_6414();
                    var12 = var3.method_6415();
                    if (arg3 !== undefined) {
                        if (var3.method_6434()) {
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
                        if (var3.method_6435()) {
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

            if (arg0.method_6789(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_6790(var8, var3);
            }
            const var17 = arg0.method_6791(var8);
            arg1[var8] = arg0.method_6792(var8);
            arg0.method_6793(var8, var6);
            const var18 = arg0.method_6780(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.getRepeatS() === TextureWrapMode.CLAMP || var3.getRepeatS() === TextureWrapMode.field_8779 ? 1 : 0;
                var21 = var3.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                var20 = var3.getRepeatT() === TextureWrapMode.CLAMP || var3.getRepeatT() === TextureWrapMode.field_8779 ? 1 : 0;
                var22 = var3.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                var23 = var3.method_6421();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_6794(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_9075: vec3.create(arg1[var8] as number[] | Float32Array<ArrayBufferLike> | undefined),
                        count: 1
                    };
                } else {
                    vec3.add(arg2[var25].field_9075, arg1[var8] as number[] | Float32Array<ArrayBufferLike>);
                    arg2[var25].count++;
                }
                const var26 = arg0.method_6795(var25);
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
                let var31 = this.field_9077![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_9077![var25] = var31 = new Array<{
                        // 831 obf: f._spq
                        field_9047: number | undefined;
                        // 831 obf: f._sps
                        field_9048: unknown;
                        // 831 obf: f._spu
                        field_9049: number;
                        // 831 obf: f._bii
                        field_9027: number;
                        // 831 obf: f._spv
                        field_9050: number;
                        // 831 obf: f._gmc
                        field_9051: number;
                        // 831 obf: f._gmd
                        v: number;
                        // 831 obf: f._spw
                        field_9052: number;
                        // 831 obf: f._spx
                        field_9053: number;
                        // 831 obf: f._spz
                        field_9054: number;
                        // 831 obf: f._sqa
                        field_9055: number;
                        // 831 obf: f._sqb
                        field_9056: number;
                        // 831 obf: f._sqc
                        field_9057: number;
                        // 831 obf: f._sqd
                        field_9058: number;
                        // 831 obf: f._sqf
                        field_9059: number;
                        // 831 obf: f._sqg
                        field_9060: number;
                        // 831 obf: f._sqi
                        field_9061: number;
                        // 831 obf: f._sqk
                        field_9062: number | undefined;
                        // 831 obf: f._sql
                        field_9063: number;
                        // 831 obf: f._hlt
                        field_9064: number;
                    }>(0);
                    var30 = this.field_9036++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_9048 === var9 && var34.field_9049 === var10 && var34.field_9052 === var19 && var34.field_9053 === var20 && var34.field_9054 === var21 && var34.field_9055 === var22 && var34.field_9051 === var27 && var34.v === var28 && var34.field_9027 === var2 && var34.field_9050 === var18 && var34.field_9062 === var29 && var34.field_9063 === var26 && var34.field_9064 === var23) {
                            var30 = var34.field_9047;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_9036++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_9047: var30,
                        field_9048: var9,
                        field_9049: var10,
                        field_9027: var2,
                        field_9050: var18,
                        field_9051: var27,
                        v: var28,
                        field_9052: var19,
                        field_9053: var20,
                        field_9054: var21,
                        field_9055: var22,
                        field_9056: var13,
                        field_9057: var14,
                        field_9058: var15,
                        field_9059: var1,
                        field_9060: var11,
                        field_9061: var12,
                        field_9062: var29,
                        field_9063: var26,
                        field_9064: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 831 obf: f.erd._hwm
    method_6817(
        arg0: {
            // 831 obf: f._gll
            method_6796: (arg0: number) => number;

            // 831 obf: f._gln
            method_6797: (arg0: number) => number;

            // 831 obf: f._glp
            method_6798: (arg0: number) => number;

            // 831 obf: f._bhz
            method_6779: (arg0: number) => number;
        },
        arg1: { field_9075: unknown }[],
        arg2: unknown[],
        arg3: number[],
        arg4: number[]
    ): void;
    method_6817(
        this: GeometryBatch,
        arg0: {
            // 831 obf: f._gll
            method_6796: (arg0: number) => number;

            // 831 obf: f._gln
            method_6797: (arg0: number) => number;

            // 831 obf: f._glp
            method_6798: (arg0: number) => number;

            // 831 obf: f._bhz
            method_6779: (arg0: number) => number;
        },
        arg1: { field_9075: number[] }[],
        arg2: number[][],
        arg3: number[],
        arg4: number[]
    ): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_9036 * field_9672);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_9077!.length; var7++) {
            const var8 = this.field_9077![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_9047! * field_9672;
                let var12 = var11 / 4;
                const var13 = arg0.method_6796(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_6797(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_6798(var7);
                var3[var12++] = var15;

                if (var10.field_9062! > -1) {
                    var1 = arg2[var10.field_9062!];
                } else {
                    var1 = arg1[var7].field_9075;
                }
                this.method_6818(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.field_9064;
                var11 = 4 * var12++;

                if (var10.field_9027 !== undefined) {
                    var2 = var10.field_9027;
                } else {
                    var2 = var10.field_9063;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.field_9051;
                var3[var12++] = var10.v;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_9056;
                var4[var16++] = var10.field_9059;
                let var17 = var10.field_9060 * 8192;
                var17 += 32768;
                let var18 = var10.field_9061 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_9052;
                var6[var11++] = var10.field_9053;
                var6[var11++] = var10.field_9054;
                var6[var11++] = var10.field_9055;
                var6[var11++] = var10.field_9057;
                if (arg0.method_6779(var7) !== undefined) {
                    var6[var11++] = this.field_9038[arg0.method_6779(var7)];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_9050 !== undefined) {
                    var6[var11++] = this.field_9040[var10.field_9050];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_9672 !== 0) {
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
        this.field_9076 = undefined;
        this.field_9077 = undefined;
    }

    // 831 obf: f.erd._sqm
    method_6818(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 831 obf: f.erd._ccj
    uploadState(arg0: {
        // 831 obf: f.gl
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
        this.field_9042 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_9043 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 831 obf: f.erd._kb
    destroy(arg0?: {
        // 831 obf: f._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 831 obf: f.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_9079) {
                    var1.deleteVertexArrayOES(this.field_9079[var2]);
                }
                this.field_9079 = {};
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

    // 831 obf: f.erd.transform
    transform(arg0: number[] | Float32Array | undefined): void {
        const var1 = field_9672 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_9036; var3++) {
            field_9667[0] = var2[var3 * var1 + 0];
            field_9667[1] = var2[var3 * var1 + 1];
            field_9667[2] = var2[var3 * var1 + 2];
            mat4_.multiplyVec3(arg0 as number[] | Float32Array<ArrayBufferLike>, field_9667);
            var2[var3 * var1 + 0] = field_9667[0];
            var2[var3 * var1 + 1] = field_9667[1];
            var2[var3 * var1 + 2] = field_9667[2];
        }
    }

    // 831 obf: f.erd.translate
    translate(arg0: number[]): void {
        const var1 = field_9672 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_9036; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 831 obf: f.erd.rotate
    rotate(arg0: number[] | Float32Array, arg1: boolean): void {
        const var1 = field_9672 / 4;
        const var2 = field_9672 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_9036; var5++) {
            field_9667[0] = var3[var5 * var1 + 0];
            field_9667[1] = var3[var5 * var1 + 1];
            field_9667[2] = var3[var5 * var1 + 2];
            quat4.multiplyVec3(arg0, field_9667);
            var3[var5 * var1 + 0] = field_9667[0];
            var3[var5 * var1 + 1] = field_9667[1];
            var3[var5 * var1 + 2] = field_9667[2];
            if (arg1) {
                field_9667[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_9667[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_9667[2] = 0;
                const var6 = vec3.dot(field_9667, field_9667);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_9667[0] *= var7;
                field_9667[1] *= var7;
                field_9667[2] = 1 - var6 / 2;
                quat4.multiplyVec3(arg0, field_9667);
                this.method_6818(var4, var5 * var2 + 6, field_9667[0], field_9667[1], field_9667[2]);
            }
        }
    }

    // 831 obf: f.erd._dsg
    zoneAngle(arg0: number, arg1: boolean): void {
        const var1 = field_9672 / 4;
        const var2 = field_9672 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_9036; var5++) {
            field_9667[0] = var3[var5 * var1 + 0];
            field_9667[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_9667[2];
                var3[var5 * var1 + 2] = -field_9667[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_9667[0];
                var3[var5 * var1 + 2] = -field_9667[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_9667[2];
                var3[var5 * var1 + 2] = field_9667[0];
            }

            if (arg1) {
                field_9667[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_9667[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_9667[2] = 0;
                const var6 = vec3.dot(field_9667, field_9667);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_9667[0] *= var7;
                field_9667[1] *= var7;
                field_9667[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_9667[2];
                    field_9667[2] = -field_9667[0];
                    field_9667[0] = var8;
                } else if (arg0 == 2) {
                    field_9667[0] = -field_9667[0];
                    field_9667[2] = -field_9667[2];
                } else if (arg0 == 3) {
                    const var9 = -field_9667[2];
                    field_9667[2] = field_9667[0];
                    field_9667[0] = var9;
                }

                this.method_6818(var4, var5 * var2 + 6, field_9667[0], field_9667[1], field_9667[2]);
            }
        }
    }

    // 831 obf: f.erd._hwp
    method_6819(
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
    method_6819(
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
        const var1 = field_9672 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_9036; var3++) {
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

    // 831 obf: f.erd._hwr
    method_6820(arg0: {
        // 831 obf: f._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 831 obf: f._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_9672 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_9036; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_9672 + 44] === 1;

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

    // 831 obf: f.erd._cdp
    gatherDrawCommands(
        arg0: {
            // 831 obf: f._gyx
            method_6799: () => number;
            // 831 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 831 obf: f.id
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
            // 831 obf: f._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: GeometryBatch,
        arg0: {
            // 831 obf: f._gyx
            method_6799: () => number;
            // 831 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 831 obf: f.id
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
            // 831 obf: f._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_9669.reset();
        arg4.copyState(field_9669);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_8912;
        if ((field_9669.isEnabled(EffectType.field_8728) || field_9669.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_9669.isEnabled(EffectType.DISTANCE_FOG) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.isModifiesAlpha()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_8913;
        }
        if (this.field_8590 || !arg2.method_6655()) {
            field_9669.disable(EffectType.field_8717);
            field_9669.disable(EffectType.field_8718);
            field_9669.disable(EffectType.SPECULAR_LIGHTING);
            field_9669.disable(EffectType.POINT_LIGHTING);
            field_9669.disable(EffectType.SHADOW_MAP);
            field_9669.enable(EffectType.field_8719);
        }
        if ((field_9669.isEnabled(EffectType.field_8728) || field_9669.isEnabled(EffectType.TEXTURE_ATLAS)) && field_9669.isDisabled(EffectType.field_8734) && field_9669.isDisabled(EffectType.field_8729)) {
            if (this.field_9041 === true) {
                if (field_9669.isEnabled(EffectType.field_8718)) {
                    field_9669.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_9669.enable(EffectType.field_8738);
                }
            }
            if (this.field_8591) {
                if (arg2.isEffectEnabled(EffectId.field_8765)) {
                    field_9669.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_9669.enable(EffectType.field_8738);
                }
            }
        }
        const var3 = this.field_8600;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_9669.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_9669.enable(EffectType.field_8737);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_9669);
        const var5 = var4.getEffectList();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_8780, method_7179);
        const var7 = EffectManager.getEffectState();
        const var8 = var7!.getEffect(EffectId.POINTLIGHT);
        const var9 = var8.method_6628();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_6799();
        }
        (var6 as { field_8744: boolean }).field_8744 = var1;
        (var6 as { field_8745: number }).field_8745 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_8743: unknown }).field_8743 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_9065: GeometryBatch }).field_9065 = this;
        (var6 as { pointLightEffect: unknown }).pointLightEffect = var8;
        (var6 as { field_9066: unknown }).field_9066 = var9;
        (var6 as { field_9067: unknown }).field_9067 = var4;
        (var6 as { field_9068: boolean }).field_9068 = var1;
        (var6 as { field_8768: unknown }).field_8768 = arg1;
        (var6 as { priority: number }).priority = var2;
        (
            var6 as {
                viewTransforms: {
                    // 831 obf: f._rxz
                    method_6655: () => unknown;

                    // 831 obf: f._ryh
                    isEffectEnabled: (arg0: number) => unknown;
                };
            }
        ).viewTransforms = arg2;
        (
            var6 as {
                field_8906: {
                    // 831 obf: f.id
                    id: number;
                };
            }
        ).field_8906 = arg3;
        (var6 as { field_8600: number }).field_8600 = var3;
        (var6 as { field_8861: unknown }).field_8861 = arg5;
        (var6 as { field_9069: unknown }).field_9069 = arg6;
        (var6 as { field_9070: unknown }).field_9070 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_9071: number[] }).field_9071 = arg9;
        (var6 as { field_9072: unknown }).field_9072 = arg10;
        (
            var6 as {
                field_9073: {
                    // 831 obf: f._rm
                    isModifiesAlpha: () => boolean;
                };
            }
        ).field_9073 = arg11;
        (var6 as { field_9074: unknown }).field_9074 = arg12;
        return var6;
    }

    // 831 obf: f.erd._cdt
    method_6821(
        arg0: {
            // 831 obf: f.gl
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

            // 831 obf: f._dkc
            setBlendState: (arg0: boolean) => void;

            // 831 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 831 obf: f._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 831 obf: f._dkx
            getViewportSize: () => unknown;
            // 831 obf: f._szw
            polygonMode: unknown;

            // 831 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 831 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: {
            // 831 obf: f._rxz
            method_6655: () => boolean;

            // 831 obf: f._ryh
            isEffectEnabled: (arg0: number) => boolean;

            // 831 obf: f._rxy
            method_6588: (arg0: {
                // 831 obf: f._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 831 obf: f._ryi
            method_6661: (
                arg0: number,
                arg1: {
                    // 831 obf: f._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 831 obf: f._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6610: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg2: {
            // 831 obf: f.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 831 obf: f._pes
            method_6800: (
                arg0: {
                    // 831 obf: f._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 831 obf: f._nky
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
            // 831 obf: f._rm
            isModifiesAlpha: () => boolean;

            // 831 obf: f._rh
            method_6801: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 831 obf: f._ri
            method_6802: (arg0: number[], arg1: Float32Array) => void;
        },
        arg11: number[]
    ): boolean {
        field_9669.reset();
        arg3.copyState(field_9669);
        let var1 = false;
        if ((field_9669.isEnabled(EffectType.field_8728) || field_9669.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_9669.isEnabled(EffectType.DISTANCE_FOG) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.isModifiesAlpha()))) {
            var1 = true;
        }
        if (this.field_8590 || !arg1.method_6655()) {
            field_9669.disable(EffectType.field_8717);
            field_9669.disable(EffectType.field_8718);
            field_9669.disable(EffectType.SPECULAR_LIGHTING);
            field_9669.disable(EffectType.POINT_LIGHTING);
            field_9669.disable(EffectType.SHADOW_MAP);
            field_9669.enable(EffectType.field_8719);
        }
        if ((field_9669.isEnabled(EffectType.field_8728) || field_9669.isEnabled(EffectType.TEXTURE_ATLAS)) && field_9669.isDisabled(EffectType.field_8729) && field_9669.isDisabled(EffectType.field_8734)) {
            if (this.field_9041 === true) {
                if (field_9669.isEnabled(EffectType.field_8718)) {
                    field_9669.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_9669.enable(EffectType.field_8738);
                }
            }
            if (this.field_8591) {
                if (arg1.isEffectEnabled(EffectId.field_8765)) {
                    field_9669.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_9669.enable(EffectType.field_8738);
                }
            }
        }
        const var2 = this.field_8600;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_9669.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_9669.enable(EffectType.field_8737);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_9669);
        const var4 = var3.getEffectList();
        const var5 = var4.method_6453(field_9669);
        (
            this.method_6803 as ((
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
                typeof this.method_6803
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 831 obf: f.erd._sqq
    method_6822(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_9038.length; var2++) {
            if (this.field_9038[var2] !== undefined) {
                var1++;
            }
        }
        this.field_9078 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_9038.length; var4++) {
            if (this.field_9038[var4] == undefined) {
                continue;
            }
            this.field_9078[var3++] = var4;
            this.field_9078[var3++] = this.field_9038[var4];
        }
        (this.field_9038 as number[] & { field_9078: Int32Array<ArrayBufferLike> }).field_9078 = this.field_9078;
    }

    // 831 obf: f.erd._sqs
    method_6823(
        arg0: {
            // 831 obf: f._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 831 obf: f._rxy
            method_6588: (arg0: {
                // 831 obf: f._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 831 obf: f._ryi
            method_6661: (
                arg0: number,
                arg1: {
                    // 831 obf: f._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 831 obf: f._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6610: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_8720)) {
        } else if (arg1.isEnabled(EffectType.field_8734)) {
        } else if (arg1.isEnabled(EffectType.field_8729)) {
        } else {
            if ((!arg1.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg1.isEnabled(EffectType.field_8717)) || arg1.isEnabled(EffectType.field_8718)) {
                arg2.method_6588(arg0);
            }
            if (arg1.isEnabled(EffectType.POINT_LIGHTING)) {
                arg2.method_6661(EffectId.POINTLIGHT, arg0);
            }
            if (arg1.isEnabled(EffectType.SHADOW_MAP)) {
                const var1 = arg2.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg0.setUniform(ShaderElement.uSunlightViewMatrix, var1.geSuntLightViewMatrix());
                var1.method_6610(arg0);
            }
            if (arg1.isEnabled(EffectType.DISTANCE_FOG)) {
                arg2.method_6661(EffectId.field_8785, arg0);
            }
            if (arg1.isEnabled(EffectType.field_8721)) {
                arg2.method_6661(EffectId.field_8788, arg0);
            }
            if (arg1.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg2.method_6661(EffectId.LIGHT_SCATTERING, arg0);
            }
            if (arg1.isEnabled(EffectType.field_8722)) {
                arg2.method_6661(EffectId.field_8722, arg0);
            }
            if (arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                arg2.method_6661(EffectId.field_8765, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_8725)) {
            arg0.setUniform(ShaderElement.field_8657, ReflectionManager.method_6704());
        }
    }

    // 831 obf: f.erd._squ
    method_6824(
        arg0: {
            // 831 obf: f._nky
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
        if (arg1.isEnabled(EffectType.field_8720) || (!arg1.isEnabled(EffectType.field_8734) && !arg1.isEnabled(EffectType.field_8729) && (arg1.isEnabled(EffectType.field_8717) || arg1.isEnabled(EffectType.field_8718) || arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            arg0.setUniform(ShaderElement.field_8611, arg4);
        }
        if (arg1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0_2: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(arg2 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, arg0);
            arg0.setUniform(ShaderElement.field_8621, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_8728)) {
            if (arg6 !== undefined) {
                arg0.setUniform(ShaderElement.field_8669, arg6);
            } else {
                arg0.setUniform(ShaderElement.field_8669, field_9668);
            }
        }
    }

    // 831 obf: f.erd._sqw
    method_6825(
        arg0: {
            // 831 obf: f._nky
            setUniform: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 831 obf: f._rh
            method_6801: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 831 obf: f._ri
            method_6802: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_8723)) {
            if (this.field_9038 !== undefined && this.field_9078 === undefined) {
                this.method_6822();
            }
            if (this.field_9037 > 1) {
                arg2.method_6801(this.field_9038, -1, field_9670);
            }
            arg0.setUniform(ShaderElement.uBoneTransforms, field_9670);
            if (arg1.isEnabled(EffectType.field_8728)) {
                if (this.field_9039 > 1) {
                    arg2.method_6802(this.field_9040, field_9671);
                }
                arg0.setUniform(ShaderElement.uLabelDeltas, field_9671);
            }
        }
    }

    // 831 obf: f.erd._sqy
    method_6826(
        arg0: {
            // 831 obf: f._nky
            setUniform: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.ALPHA_ENABLED)) {
            arg0.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 831 obf: f.erd._cdu
    method_6803(
        arg0: {
            // 831 obf: f._nkh
            getAttributeLocation: (arg0: number) => number;

            // 831 obf: f._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 831 obf: f.gl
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

            // 831 obf: f._dkc
            setBlendState: (arg0: boolean) => void;

            // 831 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 831 obf: f._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 831 obf: f._dkx
            getViewportSize: () => unknown;
            // 831 obf: f._szw
            polygonMode: unknown;

            // 831 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 831 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg3: {
            // 831 obf: f._rxy
            method_6588: (arg0: {
                // 831 obf: f._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 831 obf: f._ryi
            method_6661: (
                arg0: number,
                arg1: {
                    // 831 obf: f._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 831 obf: f._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6610: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 831 obf: f.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 831 obf: f._pes
            method_6800: (
                arg0: {
                    // 831 obf: f._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 831 obf: f._nky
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
            // 831 obf: f._rh
            method_6801: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 831 obf: f._ri
            method_6802: (arg0: number[], arg1: Float32Array) => void;
        },
        arg14?: number[]
    ): void {
        const var1 = arg2.gl;
        arg2.setBlendState(arg1);
        const var2 = arg2.getOESVaoExt();
        let var3 = this.field_9079[String(arg5)];
        (ShaderManager.bindShader as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_9079[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.incrementEnabledVAttAttrCount();
                var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (arg5.isEnabled(EffectType.field_8720)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8699.id));
                } else if (arg5.isEnabled(EffectType.field_8734)) {
                } else if (arg5.isEnabled(EffectType.field_8729)) {
                } else if (arg5.isEnabled(EffectType.field_8717) || arg5.isEnabled(EffectType.field_8718) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8699.id));
                    if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        arg2.incrementEnabledVAttAttrCount();
                        var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8715.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_8728)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8700.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8704.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8714.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_8723)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8701.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_9672, 0);
            if (arg5.isEnabled(EffectType.field_8723)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8701.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9672,
                    44
                );
            }
            if (arg5.isEnabled(EffectType.field_8720)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8699.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9672,
                    12
                );
            } else if (arg5.isEnabled(EffectType.field_8734)) {
            } else if (arg5.isEnabled(EffectType.field_8729)) {
            } else if (arg5.isEnabled(EffectType.field_8717) || arg5.isEnabled(EffectType.field_8718) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8699.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9672,
                    12
                );
                if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_8715.id), 1, var1.FLOAT, false, field_9672, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_8728)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8700.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    true,
                    field_9672,
                    20
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_8704.id), 2, var1.FLOAT, false, field_9672, 24);
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                    4,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9672,
                    32
                );
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8714.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9672,
                    40
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_8723)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8701.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9672,
                    44
                );
            }
        }
        arg7.method_6800(arg0, arg5);
        this.method_6823(arg0, arg5, arg3, arg2.getViewportSize());
        this.method_6824(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_6825(arg0, arg5, arg13);
        this.method_6826(arg0, arg5, arg6);
        if (arg14 !== undefined && this.field_9044 !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.field_9044.length; var6++) {
                const var7 = this.field_9044[var6];
                const var8 = arg14[var7.field_8950] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.polygonMode, var7.field_9045 - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.field_9045 - var4) / 3);
                    }
                    var4 = var7.field_9046;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.field_9044.length - 1) {
                        var1.drawElements(arg2.polygonMode, var7.field_9046 - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.field_9046 - var4) / 3);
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

// 831 obf: f.erd.m
method_7178 = (arg0, arg1): number => {
    if (arg0.field_8950 === undefined) {
        return -1;
    }
    if (arg1.field_8950 === undefined) {
        return 1;
    }
    return arg0.field_8950 - arg1.field_8950;
};
// 831 obf: f.erd.h
class GeometryBatchHInstanceImpl {
    // 831 obf: f.erd.h._sph
    field_9065:
        | {
              method_6803: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_6552: () => void } | undefined,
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
    // 831 obf: f.erd.h._cco
    pointLightEffect: { method_6630: (arg0: undefined) => void } | undefined;
    // 831 obf: f.erd.h._hws
    field_9066: undefined;
    // 831 obf: f.erd.h._cdc
    field_9067: undefined;
    // 831 obf: f.erd.h._sqn
    field_9068: undefined;
    // 831 obf: f.erd.h._bi
    field_8768: { method_6552: () => void } | undefined;
    // 831 obf: f.erd.h._hwu
    viewTransforms: undefined;
    // 831 obf: f.erd.h._ewv
    field_8906: undefined;
    // 831 obf: f.erd.h._dtm
    field_8600: undefined;
    // 831 obf: f.erd.h._ccr
    field_8861: undefined;
    // 831 obf: f.erd.h._cct
    field_9069: undefined;
    // 831 obf: f.erd.h._ccu
    field_9070: undefined;
    // 831 obf: f.erd.h._cac
    textureAtlasesInfo: undefined;
    // 831 obf: f.erd.h._ccw
    field_9071: undefined;
    // 831 obf: f.erd.h._sqo
    field_9072: undefined;
    // 831 obf: f.erd.h._hoh
    field_9073: undefined;
    // 831 obf: f.erd.h._hwv
    field_9074: undefined;
    // 831 obf: f.enc._ccl
    shaderTypeID: unknown;
    // 831 obf: f.enc._cdr
    drawEyeDepth!: number;
    // 831 obf: f.enc._ewx
    field_8743: unknown;
    // 831 obf: f.enc._fem
    field_8744!: boolean;
    // 831 obf: f.enc._fen
    field_8745!: number;
    // 831 obf: f.enc._fep
    field_8746!: boolean;

    // 831 obf: f.erd.h.<init>
    constructor() {
        (BrowserRuntime.method_6394 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_9065 = undefined;
        this.pointLightEffect = undefined;
        this.field_9066 = undefined;
        this.field_9067 = undefined;
        this.field_9068 = undefined;
        this.field_8768 = undefined;
        this.viewTransforms = undefined;
        this.field_8906 = undefined;
        this.field_8600 = undefined;
        this.field_8861 = undefined;
        this.field_9069 = undefined;
        this.field_9070 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_9071 = undefined;
        this.field_9072 = undefined;
        this.field_9073 = undefined;
        this.field_9074 = undefined;
    }

    // 831 obf: f.erd.h._cdf
    execute(): void {
        this.pointLightEffect!.method_6630(this.field_9066);
        this.field_9065!.method_6803(
            this.field_9067,
            this.field_9068,
            this.field_8768,
            this.viewTransforms,
            this.field_8906,
            this.field_8743,
            this.field_8600,
            this.field_8861,
            this.field_9069,
            this.field_9070,
            this.textureAtlasesInfo,
            this.field_9071,
            this.field_9072,
            this.field_9073,
            this.field_9074
        );
        this.field_8768!.method_6552();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8549', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 831 obf: f.erd.e
const method_7179 = () => {
    return new GeometryBatchHInstanceImpl();
};
