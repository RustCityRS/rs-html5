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

// 858 obf: g.erd.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 858 obf: g.erd.m
let method_6003: (
    arg0: {
        // 858 obf: g._dsb
        field_7164: number | undefined;
    },
    arg1: {
        // 858 obf: g._dsb
        field_7164: number | undefined;
    }
) => number;

// 858 obf: g.erd.d
let field_7880: number;

// 858 obf: g.erd.g
const field_7881 = new Float32Array(3);
// 858 obf: g.erd.k
const field_7882 = new Float32Array(4);
// 858 obf: g.erd.l
const field_7883 = new EffectList();
// 858 obf: g.erd.c
const field_7884 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_7880 = 0; field_7880 < 12; field_7880++) {
    field_7884[field_7880] = AnimationConstants.boneMatrixBuffer[field_7880];
}
// 858 obf: g.erd.b
const field_7885 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_7880 = 0; field_7880 < 4; field_7880++) {
    field_7885[field_7880] = AnimationConstants.field_7080[field_7880];
}
// 858 obf: g.erd.a
let field_7886 = 0;
field_7886 += 12;
field_7886 += 4;
field_7886 += 4;
field_7886 += 4;
field_7886 += 8;
field_7886 += 8;
field_7886 += 4;
field_7886 += 1;
field_7886 += 2;
field_7886 += 1;
// 858 obf: g.erd
export class GeometryBatch {
    // 858 obf: g.erd._cab
    faceCount: number;
    // 858 obf: g.erd._sot
    private field_7290: number[] | undefined;
    // 858 obf: g.erd._sou
    field_7250: number;
    // 858 obf: g.erd._sov
    private field_7291:
        | {
              field_7261: number | undefined;
              field_7262: unknown;
              field_7263: number;
              field_7241: number;
              field_7264: number;
              field_7265: number;
              v: number;
              field_7266: number;
              field_7267: number;
              field_7268: number;
              field_7269: number;
              field_7270: number;
              field_7271: number;
              field_7272: number;
              field_7273: number;
              field_7274: number;
              field_7275: number;
              field_7276: number | undefined;
              field_7277: number;
              field_7278: number;
          }[][]
        | undefined;
    // 858 obf: g.erd._hvf
    field_7251: number;
    // 858 obf: g.erd._hvh
    field_7252: number[];
    // 858 obf: g.erd._sow
    field_7292: Int32Array | undefined;
    // 858 obf: g.erd._soy
    field_7253: number;
    // 858 obf: g.erd._spa
    field_7254: number[];
    // 858 obf: g.erd._dcd
    alphaMode!: number;
    // 858 obf: g.erd._dtm
    field_6812!: number;
    // 858 obf: g.erd._cyc
    blendMode!: number;
    // 858 obf: g.erd._spc
    field_7255!: boolean;
    // 858 obf: g.erd._dsr
    field_6803!: boolean;
    // 858 obf: g.erd._dsp
    field_6802!: boolean;
    // 858 obf: g.erd._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 858 obf: g.erd._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 858 obf: g.erd._caf
    field_7256!: number;
    // 858 obf: g.erd._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 858 obf: g.erd._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 858 obf: g.erd._hvr
    field_7257!: number;
    // 858 obf: g.erd._cai
    field_7293!: Record<string, unknown>;
    // 858 obf: g.erd._hva
    field_7294: { field_7279: GeometryBatch; field_7164: number | undefined }[] | undefined;
    // 858 obf: g.erd._hvb
    field_7258: { field_7164: number; field_7259: number; field_7260: number }[] | undefined;
    // 858 obf: g.erd._hvn
    field_7295!: number;
    // 858 obf: g.erd._hvo
    field_7296!: number;

    // 858 obf: g.erd.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 858 obf: g._cab
            faceCount: number;
            // 858 obf: g._sou
            field_7250: number;
            // 858 obf: g._hvf
            field_7251: number;
            // 858 obf: g._hvh
            field_7252: number[];
            // 858 obf: g._soy
            field_7253: number;
            // 858 obf: g._spa
            field_7254: number[];
            // 858 obf: g._dcd
            alphaMode: number;
            // 858 obf: g._dtm
            field_6812: number;
            // 858 obf: g._cyc
            blendMode: number;
            // 858 obf: g._spc
            field_7255: boolean;
            // 858 obf: g._dsr
            field_6803: boolean;
            // 858 obf: g._dsp
            field_6802: boolean;
            // 858 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 858 obf: g._caf
            field_7256: number;
            // 858 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 858 obf: g._hvr
            field_7257: number;
            // 858 obf: g._hvb
            field_7258: { field_7164: number; field_7259: number; field_7260: number }[];
        },
        arg5?: number,
        arg6?: AssetTransferBuffer
    ) {
        this.faceCount = 0;
        this.field_7290 = new Array<number>(0);
        this.field_7250 = 0;
        this.field_7291 = new Array<
            {
                field_7261: number | undefined;
                field_7262: unknown;
                field_7263: number;
                field_7241: number;
                field_7264: number;
                field_7265: number;
                v: number;
                field_7266: number;
                field_7267: number;
                field_7268: number;
                field_7269: number;
                field_7270: number;
                field_7271: number;
                field_7272: number;
                field_7273: number;
                field_7274: number;
                field_7275: number;
                field_7276: number | undefined;
                field_7277: number;
                field_7278: number;
            }[]
        >(0);
        this.field_7251 = 1;
        this.field_7252 = new Array<number>(0);
        this.field_7292 = undefined;
        this.field_7253 = 1;
        this.field_7254 = new Array<number>(0);

        this.field_7293 = {};
        this.field_7294 = undefined;
        this.field_7258 = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 858 obf: g.erd._bg
    init(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 858 obf: g._cab
            faceCount: number;
            // 858 obf: g._sou
            field_7250: number;
            // 858 obf: g._hvf
            field_7251: number;
            // 858 obf: g._hvh
            field_7252: number[];
            // 858 obf: g._soy
            field_7253: number;
            // 858 obf: g._spa
            field_7254: number[];
            // 858 obf: g._dcd
            alphaMode: number;
            // 858 obf: g._dtm
            field_6812: number;
            // 858 obf: g._cyc
            blendMode: number;
            // 858 obf: g._spc
            field_7255: boolean;
            // 858 obf: g._dsr
            field_6803: boolean;
            // 858 obf: g._dsp
            field_6802: boolean;
            // 858 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 858 obf: g._caf
            field_7256: number;
            // 858 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 858 obf: g._hvr
            field_7257: number;
            // 858 obf: g._hvb
            field_7258: { field_7164: number; field_7259: number; field_7260: number }[];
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
            this.field_6812 = arg0.method_5251();
            this.blendMode = arg0.getBlendMode();
            this.field_7255 = arg0.method_5245() > 0;
            this.field_6803 = arg0.method_5515();
            this.field_6802 = arg0.method_5514();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_6812 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.field_7255 = false;
            this.field_6803 = false;
            this.field_6802 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_7250 = arg4.field_7250;
            this.field_7251 = arg4.field_7251;
            this.field_7252 = arg4.field_7252;
            this.field_7253 = arg4.field_7253;
            this.field_7254 = arg4.field_7254;
            this.alphaMode = arg4.alphaMode;
            this.field_6812 = arg4.field_6812;
            this.blendMode = arg4.blendMode;
            this.field_7255 = arg4.field_7255;
            this.field_6803 = arg4.field_6803;
            this.field_6802 = arg4.field_6802;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_7256 = arg4.field_7256;
            this.indexBufferData = arg4.indexBufferData;
            this.field_7257 = arg4.field_7257;
            this.field_7258 = arg4.field_7258;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.g2();
            this.field_7250 = arg6.g2();
            this.field_7251 = arg6.g2();
            this.field_7252 = [];
            for (let var1 = 0; var1 < this.field_7251 - 1; var1++) {
                this.field_7252[arg6.g2()] = arg6.g2();
            }
            this.field_7253 = arg6.g2();
            this.field_7254 = [];
            for (let var2 = 0; var2 < this.field_7253 - 1; var2++) {
                this.field_7254[arg6.g2()] = arg6.g2();
            }
            this.alphaMode = arg6.g1();
            this.field_6812 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_7295 = arg6.g1();
            this.field_7296 = arg6.g1();
            this.field_7255 = arg6.g1() === 1;
            this.field_6803 = arg6.g1() === 1;
            this.field_6802 = arg6.g1() === 1;
            const var3 = arg6.g2();
            if (var3 > 0) {
                this.field_7258 = new Array<{ field_7164: number; field_7259: number; field_7260: number }>(var3);
                for (let var4 = 0; var4 < this.field_7258.length; var4++) {
                    this.field_7258[var4] = {
                        field_7164: arg6.g4(),
                        field_7259: arg6.g4(),
                        field_7260: arg6.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.getAlphaMode();
            this.field_6812 = arg3.method_5251();
            this.blendMode = arg3.getBlendMode();
            this.field_7255 = arg3.method_5631();
            this.field_6803 = arg3.method_5515();
            this.field_6802 = arg3.method_5514();
            this.field_7294 = new Array(0);
            this.method_5634(arg3, arg5);
        } else {
            throw new Error('2944 ');
        }
    }

    // 858 obf: g.erd._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 858 obf: g.erd._spd
    method_5629(arg0: number): number {
        return this.field_7290![arg0];
    }

    // 858 obf: g.erd._spf
    method_5630(): number {
        return this.field_7250;
    }

    // 858 obf: g.erd._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 858 obf: g.erd._dvu
    method_5251(): number {
        return this.field_6812;
    }

    // 858 obf: g.erd._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: g.erd._spg
    method_5631(): boolean {
        return this.field_7255;
    }

    // 858 obf: g.erd._rqt
    method_5515(): boolean {
        return this.field_6803;
    }

    // 858 obf: g.erd._rqs
    method_5514(): boolean {
        return this.field_6802;
    }

    // 858 obf: g.erd._hvy
    method_5632(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 858 obf: g.erd._hwa
    method_5633(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 858 obf: g.erd._hwb
    method_5634(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.getFaceCount();
        this.field_7250 += arg0.method_5630();
        this.field_7294!.push({
            field_7279: arg0,
            field_7164: arg1
        });
    }

    // 858 obf: g.erd._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_7250: number;
        field_7251: number;
        field_7252: number[];
        field_7253: number;
        field_7254: number[];
        alphaMode: number;
        field_6812: number;
        blendMode: number;
        field_7255: boolean;
        field_6803: boolean;
        field_6802: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_7256: number;
        indexBufferData: ArrayBuffer | undefined;
        field_7257: number;
        field_7258: { field_7164: number; field_7259: number; field_7260: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            faceCount: this.faceCount,
            field_7250: this.field_7250,
            field_7251: this.field_7251,
            field_7252: this.field_7252,
            field_7253: this.field_7253,
            field_7254: this.field_7254,
            alphaMode: this.alphaMode,
            field_6812: this.field_6812,
            blendMode: this.blendMode,
            field_7255: this.field_7255,
            field_6803: this.field_6803,
            field_6802: this.field_6802,
            arrayBufferData: var1,
            field_7256: this.field_7256,
            indexBufferData: var2,
            field_7257: this.field_7257,
            field_7258: this.field_7258
        };
    }

    // 858 obf: g.erd._dsf
    serializeToPacket(arg0: {
        // 858 obf: g._lhi
        p2: (arg0: number) => void;

        // 858 obf: g._lhh
        p1: (arg0: number) => void;

        // 858 obf: g._loz
        p4: (arg0: number) => void;

        // 858 obf: g._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.faceCount);
        arg0.p2(this.field_7250);
        arg0.p2(this.field_7251);
        for (let var1 = 0; var1 < this.field_7252.length; var1++) {
            if (this.field_7252[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_7252[var1]);
            }
        }
        arg0.p2(this.field_7253);
        for (let var2 = 0; var2 < this.field_7254.length; var2++) {
            if (this.field_7254[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_7254[var2]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_6812);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_7295);
        arg0.p1(this.field_7296);
        arg0.p1(this.field_7255 ? 1 : 0);
        arg0.p1(this.field_6803 ? 1 : 0);
        arg0.p1(this.field_6802 ? 1 : 0);
        if (this.field_7258 !== undefined) {
            arg0.p2(this.field_7258.length);
            for (let var3 = 0; var3 < this.field_7258.length; var3++) {
                arg0.p4(this.field_7258[var3].field_7164);
                arg0.p4(this.field_7258[var3].field_7259);
                arg0.p4(this.field_7258[var3].field_7260);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 858 obf: g.erd._hwe
    method_5635(): boolean {
        if (this.field_7251 > 1 || this.field_7253 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: g.erd._hwg
    method_5636(): number {
        return this.field_7256 + this.field_7257;
    }

    // 858 obf: g.erd._hwi
    method_5637(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_7255 !== arg0.method_5631()) {
            return false;
        }
        if (this.field_6803 !== arg0.method_5515()) {
            return false;
        }
        if (this.field_6802 !== arg0.method_5514()) {
            return false;
        }
        if ((this.faceCount + arg0.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_6812 !== arg0.method_5251()) {
            return false;
        }
        return true;
    }

    // 858 obf: g.erd._hwj
    method_5638(): void {
        this.field_7294!.sort(method_6003);
        this.arrayBufferData = new ArrayBuffer(this.field_7250 * field_7886);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_7294!.length; var7++) {
            const var8 = this.field_7294![var7].field_7279;
            const var9 = this.field_7294![var7].field_7164;
            const buffer = var8.method_5633();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_7886;
            if (var9 !== undefined && (var7 === 0 || this.field_7294![var7 - 1].field_7164 !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_7294!.length - 1 || this.field_7294![var7 + 1].field_7164 !== var9)) {
                if (this.field_7258 === undefined) {
                    this.field_7258 = new Array<{ field_7164: number; field_7259: number; field_7260: number }>(0);
                }
                this.field_7258.push({
                    field_7164: var9,
                    field_7259: var5,
                    field_7260: var4
                });
            }
            const buffer2 = var8.method_5632();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_7251 = 1;
        this.field_7252 = [];
        this.field_7253 = 1;
        this.field_7254 = [];
        this.field_7294 = undefined;
    }

    // 858 obf: g.erd._spj
    method_5639(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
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
            if (this.field_7255 !== arg1.method_5245() > 0) {
                return false;
            }
            if (this.field_6803 !== arg1.method_5515()) {
                return false;
            }
            if (this.field_6802 !== arg1.method_5514()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_6812 !== arg1.method_5251()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_7252[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_7252[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_7252[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_7251 + var1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7254[arg3] === undefined && this.field_7253 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_7290!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_7252[arg2[0]] === undefined) {
                this.field_7252[arg2[0]] = this.field_7251++;
            }
            if (arg2[1] !== undefined && this.field_7252[arg2[1]] === undefined) {
                this.field_7252[arg2[1]] = this.field_7251++;
            }
            if (arg2[2] !== undefined && this.field_7252[arg2[2]] === undefined) {
                this.field_7252[arg2[2]] = this.field_7251++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7254[arg3] === undefined) {
                this.field_7254[arg3] = this.field_7253++;
            }
        }
        return true;
    }

    // 858 obf: g.erd._spl
    method_5640(arg0: {
        // 858 obf: g._gmu
        method_5611: () => unknown;

        // 858 obf: g._pii
        method_5612: (arg0: unknown) => number;
    }): void {
        if (arg0.method_5611()) {
            this.field_7290!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_5612(arg0_2) - arg0.method_5612(arg1);
            });
        }
    }

    // 858 obf: g.erd._spn
    method_5641(
        arg0: {
            // 858 obf: g._gms
            method_5613: (arg0: number) => number | undefined;

            // 858 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 858 obf: g._gmq
            method_5614: (arg0: number) => boolean;

            // 858 obf: g._gmo
            method_5615: (arg0: number, arg1: Material | undefined) => number;

            // 858 obf: g._gmp
            method_5616: (arg0: number) => boolean;

            // 858 obf: g._glz
            method_5617: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 858 obf: g._gmb
            method_5618: (arg0: number, arg1: Float32Array) => void;

            // 858 obf: g._bib
            method_5605: (arg0: number) => number;

            // 858 obf: g._glx
            method_5619: (arg0: number, arg1: number) => number;

            // 858 obf: g._glq
            method_5620: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_7289: Float32Array; count: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_7290!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_7290!.length; var7++) {
            const var8 = this.field_7290![var7];
            const var9 = arg0.method_5613(var8);
            const var10 = arg0.getFaceMaterial(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.getMaterial(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_5238();
                    var12 = var3.method_5239();
                    if (arg3 !== undefined) {
                        if (var3.method_5258()) {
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
                        if (var3.method_5259()) {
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

            if (arg0.method_5614(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_5615(var8, var3);
            }
            const var17 = arg0.method_5616(var8);
            arg1[var8] = arg0.method_5617(var8);
            arg0.method_5618(var8, var6);
            const var18 = arg0.method_5605(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.getRepeatS() === TextureWrapMode.CLAMP || var3.getRepeatS() === TextureWrapMode.field_6993 ? 1 : 0;
                var21 = var3.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                var20 = var3.getRepeatT() === TextureWrapMode.CLAMP || var3.getRepeatT() === TextureWrapMode.field_6993 ? 1 : 0;
                var22 = var3.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                var23 = var3.method_5245();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_5619(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_7289: vec3.create(arg1[var8] as number[] | Float32Array<ArrayBufferLike> | undefined),
                        count: 1
                    };
                } else {
                    vec3.add(arg2[var25].field_7289, arg1[var8] as number[] | Float32Array<ArrayBufferLike>);
                    arg2[var25].count++;
                }
                const var26 = arg0.method_5620(var25);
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
                let var31 = this.field_7291![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_7291![var25] = var31 = new Array<{
                        // 858 obf: g._spq
                        field_7261: number | undefined;
                        // 858 obf: g._sps
                        field_7262: unknown;
                        // 858 obf: g._spu
                        field_7263: number;
                        // 858 obf: g._bii
                        field_7241: number;
                        // 858 obf: g._spv
                        field_7264: number;
                        // 858 obf: g._gmc
                        field_7265: number;
                        // 858 obf: g._gmd
                        v: number;
                        // 858 obf: g._spw
                        field_7266: number;
                        // 858 obf: g._spx
                        field_7267: number;
                        // 858 obf: g._spz
                        field_7268: number;
                        // 858 obf: g._sqa
                        field_7269: number;
                        // 858 obf: g._sqb
                        field_7270: number;
                        // 858 obf: g._sqc
                        field_7271: number;
                        // 858 obf: g._sqd
                        field_7272: number;
                        // 858 obf: g._sqf
                        field_7273: number;
                        // 858 obf: g._sqg
                        field_7274: number;
                        // 858 obf: g._sqi
                        field_7275: number;
                        // 858 obf: g._sqk
                        field_7276: number | undefined;
                        // 858 obf: g._sql
                        field_7277: number;
                        // 858 obf: g._hlt
                        field_7278: number;
                    }>(0);
                    var30 = this.field_7250++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_7262 === var9 && var34.field_7263 === var10 && var34.field_7266 === var19 && var34.field_7267 === var20 && var34.field_7268 === var21 && var34.field_7269 === var22 && var34.field_7265 === var27 && var34.v === var28 && var34.field_7241 === var2 && var34.field_7264 === var18 && var34.field_7276 === var29 && var34.field_7277 === var26 && var34.field_7278 === var23) {
                            var30 = var34.field_7261;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_7250++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_7261: var30,
                        field_7262: var9,
                        field_7263: var10,
                        field_7241: var2,
                        field_7264: var18,
                        field_7265: var27,
                        v: var28,
                        field_7266: var19,
                        field_7267: var20,
                        field_7268: var21,
                        field_7269: var22,
                        field_7270: var13,
                        field_7271: var14,
                        field_7272: var15,
                        field_7273: var1,
                        field_7274: var11,
                        field_7275: var12,
                        field_7276: var29,
                        field_7277: var26,
                        field_7278: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 858 obf: g.erd._hwm
    method_5642(
        arg0: {
            // 858 obf: g._gll
            method_5621: (arg0: number) => number;

            // 858 obf: g._gln
            method_5622: (arg0: number) => number;

            // 858 obf: g._glp
            method_5623: (arg0: number) => number;

            // 858 obf: g._bhz
            method_5604: (arg0: number) => number;
        },
        arg1: { field_7289: unknown }[],
        arg2: unknown[],
        arg3: number[],
        arg4: number[]
    ): void;
    method_5642(
        this: GeometryBatch,
        arg0: {
            // 858 obf: g._gll
            method_5621: (arg0: number) => number;

            // 858 obf: g._gln
            method_5622: (arg0: number) => number;

            // 858 obf: g._glp
            method_5623: (arg0: number) => number;

            // 858 obf: g._bhz
            method_5604: (arg0: number) => number;
        },
        arg1: { field_7289: number[] }[],
        arg2: number[][],
        arg3: number[],
        arg4: number[]
    ): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_7250 * field_7886);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_7291!.length; var7++) {
            const var8 = this.field_7291![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_7261! * field_7886;
                let var12 = var11 / 4;
                const var13 = arg0.method_5621(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_5622(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_5623(var7);
                var3[var12++] = var15;

                if (var10.field_7276! > -1) {
                    var1 = arg2[var10.field_7276!];
                } else {
                    var1 = arg1[var7].field_7289;
                }
                this.method_5643(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.field_7278;
                var11 = 4 * var12++;

                if (var10.field_7241 !== undefined) {
                    var2 = var10.field_7241;
                } else {
                    var2 = var10.field_7277;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.field_7265;
                var3[var12++] = var10.v;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_7270;
                var4[var16++] = var10.field_7273;
                let var17 = var10.field_7274 * 8192;
                var17 += 32768;
                let var18 = var10.field_7275 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_7266;
                var6[var11++] = var10.field_7267;
                var6[var11++] = var10.field_7268;
                var6[var11++] = var10.field_7269;
                var6[var11++] = var10.field_7271;
                if (arg0.method_5604(var7) !== undefined) {
                    var6[var11++] = this.field_7252[arg0.method_5604(var7)];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_7264 !== undefined) {
                    var6[var11++] = this.field_7254[var10.field_7264];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_7886 !== 0) {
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
        this.field_7290 = undefined;
        this.field_7291 = undefined;
    }

    // 858 obf: g.erd._sqm
    method_5643(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 858 obf: g.erd._ccj
    uploadState(arg0: {
        // 858 obf: g.gl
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
        this.field_7256 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_7257 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 858 obf: g.erd._kb
    destroy(arg0?: {
        // 858 obf: g._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 858 obf: g.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7293) {
                    var1.deleteVertexArrayOES(this.field_7293[var2]);
                }
                this.field_7293 = {};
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

    // 858 obf: g.erd.transform
    transform(arg0: number[] | Float32Array | undefined): void {
        const var1 = field_7886 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7250; var3++) {
            field_7881[0] = var2[var3 * var1 + 0];
            field_7881[1] = var2[var3 * var1 + 1];
            field_7881[2] = var2[var3 * var1 + 2];
            mat4_.multiplyVec3(arg0 as number[] | Float32Array<ArrayBufferLike>, field_7881);
            var2[var3 * var1 + 0] = field_7881[0];
            var2[var3 * var1 + 1] = field_7881[1];
            var2[var3 * var1 + 2] = field_7881[2];
        }
    }

    // 858 obf: g.erd.translate
    translate(arg0: number[]): void {
        const var1 = field_7886 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7250; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 858 obf: g.erd.rotate
    rotate(arg0: number[] | Float32Array, arg1: boolean): void {
        const var1 = field_7886 / 4;
        const var2 = field_7886 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_7250; var5++) {
            field_7881[0] = var3[var5 * var1 + 0];
            field_7881[1] = var3[var5 * var1 + 1];
            field_7881[2] = var3[var5 * var1 + 2];
            quat4.multiplyVec3(arg0, field_7881);
            var3[var5 * var1 + 0] = field_7881[0];
            var3[var5 * var1 + 1] = field_7881[1];
            var3[var5 * var1 + 2] = field_7881[2];
            if (arg1) {
                field_7881[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_7881[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_7881[2] = 0;
                const var6 = vec3.dot(field_7881, field_7881);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_7881[0] *= var7;
                field_7881[1] *= var7;
                field_7881[2] = 1 - var6 / 2;
                quat4.multiplyVec3(arg0, field_7881);
                this.method_5643(var4, var5 * var2 + 6, field_7881[0], field_7881[1], field_7881[2]);
            }
        }
    }

    // 858 obf: g.erd._dsg
    zoneAngle(arg0: number, arg1: boolean): void {
        const var1 = field_7886 / 4;
        const var2 = field_7886 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_7250; var5++) {
            field_7881[0] = var3[var5 * var1 + 0];
            field_7881[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_7881[2];
                var3[var5 * var1 + 2] = -field_7881[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_7881[0];
                var3[var5 * var1 + 2] = -field_7881[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_7881[2];
                var3[var5 * var1 + 2] = field_7881[0];
            }

            if (arg1) {
                field_7881[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_7881[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_7881[2] = 0;
                const var6 = vec3.dot(field_7881, field_7881);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_7881[0] *= var7;
                field_7881[1] *= var7;
                field_7881[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_7881[2];
                    field_7881[2] = -field_7881[0];
                    field_7881[0] = var8;
                } else if (arg0 == 2) {
                    field_7881[0] = -field_7881[0];
                    field_7881[2] = -field_7881[2];
                } else if (arg0 == 3) {
                    const var9 = -field_7881[2];
                    field_7881[2] = field_7881[0];
                    field_7881[0] = var9;
                }

                this.method_5643(var4, var5 * var2 + 6, field_7881[0], field_7881[1], field_7881[2]);
            }
        }
    }

    // 858 obf: g.erd._hwp
    method_5644(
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
    method_5644(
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
        const var1 = field_7886 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7250; var3++) {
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

    // 858 obf: g.erd._hwr
    method_5645(arg0: {
        // 858 obf: g._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 858 obf: g._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_7886 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_7250; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_7886 + 44] === 1;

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

    // 858 obf: g.erd._cdp
    gatherDrawCommands(
        arg0: {
            // 858 obf: g._gyx
            method_5624: () => number;
            // 858 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 858 obf: g.id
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
            // 858 obf: g._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: GeometryBatch,
        arg0: {
            // 858 obf: g._gyx
            method_5624: () => number;
            // 858 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 858 obf: g.id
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
            // 858 obf: g._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_7883.reset();
        arg4.copyState(field_7883);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_7126;
        if ((field_7883.isEnabled(EffectType.field_6940) || field_7883.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_7883.isEnabled(EffectType.DISTANCE_FOG) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.isModifiesAlpha()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_7127;
        }
        if (this.field_6802 || !arg2.method_5479()) {
            field_7883.disable(EffectType.field_6929);
            field_7883.disable(EffectType.field_6930);
            field_7883.disable(EffectType.SPECULAR_LIGHTING);
            field_7883.disable(EffectType.POINT_LIGHTING);
            field_7883.disable(EffectType.SHADOW_MAP);
            field_7883.enable(EffectType.field_6931);
        }
        if ((field_7883.isEnabled(EffectType.field_6940) || field_7883.isEnabled(EffectType.TEXTURE_ATLAS)) && field_7883.isDisabled(EffectType.field_6946) && field_7883.isDisabled(EffectType.field_6941)) {
            if (this.field_7255 === true) {
                if (field_7883.isEnabled(EffectType.field_6930)) {
                    field_7883.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_7883.enable(EffectType.field_6950);
                }
            }
            if (this.field_6803) {
                if (arg2.isEffectEnabled(EffectId.field_6977)) {
                    field_7883.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_7883.enable(EffectType.field_6950);
                }
            }
        }
        const var3 = this.field_6812;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_7883.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_7883.enable(EffectType.field_6949);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_7883);
        const var5 = var4.getEffectList();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_6994, method_6004);
        const var7 = EffectManager.getEffectState();
        const var8 = var7!.getEffect(EffectId.POINTLIGHT);
        const var9 = var8.method_5452();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_5624();
        }
        (var6 as { field_6956: boolean }).field_6956 = var1;
        (var6 as { field_6957: number }).field_6957 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_6955: unknown }).field_6955 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_7279: GeometryBatch }).field_7279 = this;
        (var6 as { pointLightEffect: unknown }).pointLightEffect = var8;
        (var6 as { field_7280: unknown }).field_7280 = var9;
        (var6 as { field_7281: unknown }).field_7281 = var4;
        (var6 as { field_7282: boolean }).field_7282 = var1;
        (var6 as { field_6982: unknown }).field_6982 = arg1;
        (var6 as { priority: number }).priority = var2;
        (
            var6 as {
                viewTransforms: {
                    // 858 obf: g._rxz
                    method_5479: () => unknown;

                    // 858 obf: g._ryh
                    isEffectEnabled: (arg0: number) => unknown;
                };
            }
        ).viewTransforms = arg2;
        (
            var6 as {
                field_7120: {
                    // 858 obf: g.id
                    id: number;
                };
            }
        ).field_7120 = arg3;
        (var6 as { field_6812: number }).field_6812 = var3;
        (var6 as { field_7075: unknown }).field_7075 = arg5;
        (var6 as { field_7283: unknown }).field_7283 = arg6;
        (var6 as { field_7284: unknown }).field_7284 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_7285: number[] }).field_7285 = arg9;
        (var6 as { field_7286: unknown }).field_7286 = arg10;
        (
            var6 as {
                field_7287: {
                    // 858 obf: g._rm
                    isModifiesAlpha: () => boolean;
                };
            }
        ).field_7287 = arg11;
        (var6 as { field_7288: unknown }).field_7288 = arg12;
        return var6;
    }

    // 858 obf: g.erd._cdt
    method_5646(
        arg0: {
            // 858 obf: g.gl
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

            // 858 obf: g._dkc
            setBlendState: (arg0: boolean) => void;

            // 858 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 858 obf: g._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 858 obf: g._dkx
            getViewportSize: () => unknown;
            // 858 obf: g._szw
            polygonMode: unknown;

            // 858 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 858 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: {
            // 858 obf: g._rxz
            method_5479: () => boolean;

            // 858 obf: g._ryh
            isEffectEnabled: (arg0: number) => boolean;

            // 858 obf: g._rxy
            method_5412: (arg0: {
                // 858 obf: g._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 858 obf: g._ryi
            method_5485: (
                arg0: number,
                arg1: {
                    // 858 obf: g._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 858 obf: g._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5434: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg2: {
            // 858 obf: g.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 858 obf: g._pes
            method_5625: (
                arg0: {
                    // 858 obf: g._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 858 obf: g._nky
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
            // 858 obf: g._rm
            isModifiesAlpha: () => boolean;

            // 858 obf: g._rh
            method_5626: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 858 obf: g._ri
            method_5627: (arg0: number[], arg1: Float32Array) => void;
        },
        arg11: number[]
    ): boolean {
        field_7883.reset();
        arg3.copyState(field_7883);
        let var1 = false;
        if ((field_7883.isEnabled(EffectType.field_6940) || field_7883.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_7883.isEnabled(EffectType.DISTANCE_FOG) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.isModifiesAlpha()))) {
            var1 = true;
        }
        if (this.field_6802 || !arg1.method_5479()) {
            field_7883.disable(EffectType.field_6929);
            field_7883.disable(EffectType.field_6930);
            field_7883.disable(EffectType.SPECULAR_LIGHTING);
            field_7883.disable(EffectType.POINT_LIGHTING);
            field_7883.disable(EffectType.SHADOW_MAP);
            field_7883.enable(EffectType.field_6931);
        }
        if ((field_7883.isEnabled(EffectType.field_6940) || field_7883.isEnabled(EffectType.TEXTURE_ATLAS)) && field_7883.isDisabled(EffectType.field_6941) && field_7883.isDisabled(EffectType.field_6946)) {
            if (this.field_7255 === true) {
                if (field_7883.isEnabled(EffectType.field_6930)) {
                    field_7883.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_7883.enable(EffectType.field_6950);
                }
            }
            if (this.field_6803) {
                if (arg1.isEffectEnabled(EffectId.field_6977)) {
                    field_7883.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_7883.enable(EffectType.field_6950);
                }
            }
        }
        const var2 = this.field_6812;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_7883.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_7883.enable(EffectType.field_6949);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_7883);
        const var4 = var3.getEffectList();
        const var5 = var4.method_5277(field_7883);
        (
            this.method_5628 as ((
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
                typeof this.method_5628
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 858 obf: g.erd._sqq
    method_5647(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_7252.length; var2++) {
            if (this.field_7252[var2] !== undefined) {
                var1++;
            }
        }
        this.field_7292 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_7252.length; var4++) {
            if (this.field_7252[var4] == undefined) {
                continue;
            }
            this.field_7292[var3++] = var4;
            this.field_7292[var3++] = this.field_7252[var4];
        }
        (this.field_7252 as number[] & { field_7292: Int32Array<ArrayBufferLike> }).field_7292 = this.field_7292;
    }

    // 858 obf: g.erd._sqs
    method_5648(
        arg0: {
            // 858 obf: g._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 858 obf: g._rxy
            method_5412: (arg0: {
                // 858 obf: g._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 858 obf: g._ryi
            method_5485: (
                arg0: number,
                arg1: {
                    // 858 obf: g._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 858 obf: g._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5434: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_6932)) {
        } else if (arg1.isEnabled(EffectType.field_6946)) {
        } else if (arg1.isEnabled(EffectType.field_6941)) {
        } else {
            if ((!arg1.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg1.isEnabled(EffectType.field_6929)) || arg1.isEnabled(EffectType.field_6930)) {
                arg2.method_5412(arg0);
            }
            if (arg1.isEnabled(EffectType.POINT_LIGHTING)) {
                arg2.method_5485(EffectId.POINTLIGHT, arg0);
            }
            if (arg1.isEnabled(EffectType.SHADOW_MAP)) {
                const var1 = arg2.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg0.setUniform(ShaderElement.uSunlightViewMatrix, var1.geSuntLightViewMatrix());
                var1.method_5434(arg0);
            }
            if (arg1.isEnabled(EffectType.DISTANCE_FOG)) {
                arg2.method_5485(EffectId.field_6999, arg0);
            }
            if (arg1.isEnabled(EffectType.field_6933)) {
                arg2.method_5485(EffectId.field_7002, arg0);
            }
            if (arg1.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg2.method_5485(EffectId.LIGHT_SCATTERING, arg0);
            }
            if (arg1.isEnabled(EffectType.field_6934)) {
                arg2.method_5485(EffectId.field_6934, arg0);
            }
            if (arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                arg2.method_5485(EffectId.field_6977, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_6937)) {
            arg0.setUniform(ShaderElement.field_6869, ReflectionManager.method_5529());
        }
    }

    // 858 obf: g.erd._squ
    method_5649(
        arg0: {
            // 858 obf: g._nky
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
        if (arg1.isEnabled(EffectType.field_6932) || (!arg1.isEnabled(EffectType.field_6946) && !arg1.isEnabled(EffectType.field_6941) && (arg1.isEnabled(EffectType.field_6929) || arg1.isEnabled(EffectType.field_6930) || arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            arg0.setUniform(ShaderElement.field_6823, arg4);
        }
        if (arg1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0_2: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(arg2 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, arg0);
            arg0.setUniform(ShaderElement.field_6833, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_6940)) {
            if (arg6 !== undefined) {
                arg0.setUniform(ShaderElement.field_6881, arg6);
            } else {
                arg0.setUniform(ShaderElement.field_6881, field_7882);
            }
        }
    }

    // 858 obf: g.erd._sqw
    method_5650(
        arg0: {
            // 858 obf: g._nky
            setUniform: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 858 obf: g._rh
            method_5626: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 858 obf: g._ri
            method_5627: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_6935)) {
            if (this.field_7252 !== undefined && this.field_7292 === undefined) {
                this.method_5647();
            }
            if (this.field_7251 > 1) {
                arg2.method_5626(this.field_7252, -1, field_7884);
            }
            arg0.setUniform(ShaderElement.uBoneTransforms, field_7884);
            if (arg1.isEnabled(EffectType.field_6940)) {
                if (this.field_7253 > 1) {
                    arg2.method_5627(this.field_7254, field_7885);
                }
                arg0.setUniform(ShaderElement.uLabelDeltas, field_7885);
            }
        }
    }

    // 858 obf: g.erd._sqy
    method_5651(
        arg0: {
            // 858 obf: g._nky
            setUniform: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.ALPHA_ENABLED)) {
            arg0.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 858 obf: g.erd._cdu
    method_5628(
        arg0: {
            // 858 obf: g._nkh
            getAttributeLocation: (arg0: number) => number;

            // 858 obf: g._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 858 obf: g.gl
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

            // 858 obf: g._dkc
            setBlendState: (arg0: boolean) => void;

            // 858 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 858 obf: g._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 858 obf: g._dkx
            getViewportSize: () => unknown;
            // 858 obf: g._szw
            polygonMode: unknown;

            // 858 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 858 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg3: {
            // 858 obf: g._rxy
            method_5412: (arg0: {
                // 858 obf: g._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 858 obf: g._ryi
            method_5485: (
                arg0: number,
                arg1: {
                    // 858 obf: g._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 858 obf: g._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5434: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 858 obf: g.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 858 obf: g._pes
            method_5625: (
                arg0: {
                    // 858 obf: g._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 858 obf: g._nky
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
            // 858 obf: g._rh
            method_5626: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 858 obf: g._ri
            method_5627: (arg0: number[], arg1: Float32Array) => void;
        },
        arg14?: number[]
    ): void {
        const var1 = arg2.gl;
        arg2.setBlendState(arg1);
        const var2 = arg2.getOESVaoExt();
        let var3 = this.field_7293[String(arg5)];
        (ShaderManager.bindShader as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_7293[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.incrementEnabledVAttAttrCount();
                var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (arg5.isEnabled(EffectType.field_6932)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6911.id));
                } else if (arg5.isEnabled(EffectType.field_6946)) {
                } else if (arg5.isEnabled(EffectType.field_6941)) {
                } else if (arg5.isEnabled(EffectType.field_6929) || arg5.isEnabled(EffectType.field_6930) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6911.id));
                    if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        arg2.incrementEnabledVAttAttrCount();
                        var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6927.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_6940)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6912.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6916.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6926.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_6935)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_6913.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_7886, 0);
            if (arg5.isEnabled(EffectType.field_6935)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6913.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_7886,
                    44
                );
            }
            if (arg5.isEnabled(EffectType.field_6932)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6911.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_7886,
                    12
                );
            } else if (arg5.isEnabled(EffectType.field_6946)) {
            } else if (arg5.isEnabled(EffectType.field_6941)) {
            } else if (arg5.isEnabled(EffectType.field_6929) || arg5.isEnabled(EffectType.field_6930) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6911.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_7886,
                    12
                );
                if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_6927.id), 1, var1.FLOAT, false, field_7886, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_6940)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6912.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    true,
                    field_7886,
                    20
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_6916.id), 2, var1.FLOAT, false, field_7886, 24);
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                    4,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_7886,
                    32
                );
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6926.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_7886,
                    40
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_6935)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_6913.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_7886,
                    44
                );
            }
        }
        arg7.method_5625(arg0, arg5);
        this.method_5648(arg0, arg5, arg3, arg2.getViewportSize());
        this.method_5649(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_5650(arg0, arg5, arg13);
        this.method_5651(arg0, arg5, arg6);
        if (arg14 !== undefined && this.field_7258 !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.field_7258.length; var6++) {
                const var7 = this.field_7258[var6];
                const var8 = arg14[var7.field_7164] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.polygonMode, var7.field_7259 - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.field_7259 - var4) / 3);
                    }
                    var4 = var7.field_7260;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.field_7258.length - 1) {
                        var1.drawElements(arg2.polygonMode, var7.field_7260 - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.field_7260 - var4) / 3);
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

// 858 obf: g.erd.m
method_6003 = (arg0, arg1): number => {
    if (arg0.field_7164 === undefined) {
        return -1;
    }
    if (arg1.field_7164 === undefined) {
        return 1;
    }
    return arg0.field_7164 - arg1.field_7164;
};
// 858 obf: g.erd.h
class GeometryBatchHInstanceImpl {
    // 858 obf: g.erd.h._sph
    field_7279:
        | {
              method_5628: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_5376: () => void } | undefined,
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
    // 858 obf: g.erd.h._cco
    pointLightEffect: { method_5454: (arg0: undefined) => void } | undefined;
    // 858 obf: g.erd.h._hws
    field_7280: undefined;
    // 858 obf: g.erd.h._cdc
    field_7281: undefined;
    // 858 obf: g.erd.h._sqn
    field_7282: undefined;
    // 858 obf: g.erd.h._bi
    field_6982: { method_5376: () => void } | undefined;
    // 858 obf: g.erd.h._hwu
    viewTransforms: undefined;
    // 858 obf: g.erd.h._ewv
    field_7120: undefined;
    // 858 obf: g.erd.h._dtm
    field_6812: undefined;
    // 858 obf: g.erd.h._ccr
    field_7075: undefined;
    // 858 obf: g.erd.h._cct
    field_7283: undefined;
    // 858 obf: g.erd.h._ccu
    field_7284: undefined;
    // 858 obf: g.erd.h._cac
    textureAtlasesInfo: undefined;
    // 858 obf: g.erd.h._ccw
    field_7285: undefined;
    // 858 obf: g.erd.h._sqo
    field_7286: undefined;
    // 858 obf: g.erd.h._hoh
    field_7287: undefined;
    // 858 obf: g.erd.h._hwv
    field_7288: undefined;
    // 858 obf: g.enc._ccl
    shaderTypeID: unknown;
    // 858 obf: g.enc._cdr
    drawEyeDepth!: number;
    // 858 obf: g.enc._ewx
    field_6955: unknown;
    // 858 obf: g.enc._fem
    field_6956!: boolean;
    // 858 obf: g.enc._fen
    field_6957!: number;
    // 858 obf: g.enc._fep
    field_6958!: boolean;

    // 858 obf: g.erd.h.<init>
    constructor() {
        (BrowserRuntime.method_5218 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_7279 = undefined;
        this.pointLightEffect = undefined;
        this.field_7280 = undefined;
        this.field_7281 = undefined;
        this.field_7282 = undefined;
        this.field_6982 = undefined;
        this.viewTransforms = undefined;
        this.field_7120 = undefined;
        this.field_6812 = undefined;
        this.field_7075 = undefined;
        this.field_7283 = undefined;
        this.field_7284 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_7285 = undefined;
        this.field_7286 = undefined;
        this.field_7287 = undefined;
        this.field_7288 = undefined;
    }

    // 858 obf: g.erd.h._cdf
    execute(): void {
        this.pointLightEffect!.method_5454(this.field_7280);
        this.field_7279!.method_5628(
            this.field_7281,
            this.field_7282,
            this.field_6982,
            this.viewTransforms,
            this.field_7120,
            this.field_6955,
            this.field_6812,
            this.field_7075,
            this.field_7283,
            this.field_7284,
            this.textureAtlasesInfo,
            this.field_7285,
            this.field_7286,
            this.field_7287,
            this.field_7288
        );
        this.field_6982!.method_5376();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6761', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 858 obf: g.erd.e
const method_6004 = () => {
    return new GeometryBatchHInstanceImpl();
};
