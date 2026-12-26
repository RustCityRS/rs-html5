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

// 858 obf: f.dwa.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 858 obf: f.dwa.m
let method_5158: (
    arg0: {
        // 858 obf: f._dsb
        batchGroupId: number | undefined;
    },
    arg1: {
        // 858 obf: f._dsb
        batchGroupId: number | undefined;
    }
) => number;

// 858 obf: f.dwa.d
let field_6589: number;

// 858 obf: f.dwa.g
const field_6590 = new Float32Array(3);
// 858 obf: f.dwa.k
const field_6591 = new Float32Array(4);
// 858 obf: f.dwa.l
const field_6592 = new EffectList();
// 858 obf: f.dwa.c
const field_6593 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_6589 = 0; field_6589 < 12; field_6589++) {
    field_6593[field_6589] = AnimationConstants.boneMatrixBuffer[field_6589];
}
// 858 obf: f.dwa.b
const field_6594 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_6589 = 0; field_6589 < 4; field_6589++) {
    field_6594[field_6589] = AnimationConstants.field_5611[field_6589];
}
// 858 obf: f.dwa.a
let field_6595 = 0;
field_6595 += 12;
field_6595 += 4;
field_6595 += 4;
field_6595 += 4;
field_6595 += 8;
field_6595 += 8;
field_6595 += 4;
field_6595 += 1;
field_6595 += 2;
field_6595 += 1;
// 858 obf: f.dwa
export class GeometryBatch {
    // 858 obf: f.dwa._cab
    faceCount: number;
    // 858 obf: f.dwa._sot
    private field_5970: number[] | undefined;
    // 858 obf: f.dwa._sou
    field_5945: number;
    // 858 obf: f.dwa._sov
    private field_5971:
        | {
              field_5949: number | undefined;
              field_5950: unknown;
              field_5951: number;
              field_5952: number;
              field_5953: number;
              field_5944: number;
              textureVertexV: number;
              field_5954: number;
              field_5955: number;
              field_5956: number;
              field_5957: number;
              field_5958: number;
              field_5959: number;
              field_5960: number;
              field_5961: number;
              field_5962: number;
              field_5963: number;
              field_5964: number | undefined;
              field_5965: number;
              specularFactor: number;
          }[][]
        | undefined;
    // 858 obf: f.dwa._hvf
    field_5896: number;
    // 858 obf: f.dwa._hvh
    field_5897: number[];
    // 858 obf: f.dwa._sow
    field_5972: Int32Array | undefined;
    // 858 obf: f.dwa._soy
    field_5946: number;
    // 858 obf: f.dwa._spa
    field_5947: number[];
    // 858 obf: f.dwa._dcd
    alphaMode!: number;
    // 858 obf: f.dwa._dtm
    field_5839!: number;
    // 858 obf: f.dwa._cyc
    blendMode!: number;
    // 858 obf: f.dwa._spc
    field_5948!: boolean;
    // 858 obf: f.dwa._dsr
    field_5831!: boolean;
    // 858 obf: f.dwa._dsp
    field_5830!: boolean;
    // 858 obf: f.dwa._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 858 obf: f.dwa._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 858 obf: f.dwa._caf
    field_5884!: number;
    // 858 obf: f.dwa._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 858 obf: f.dwa._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 858 obf: f.dwa._hvr
    field_5904!: number;
    // 858 obf: f.dwa._cai
    field_5885!: Record<string, unknown>;
    // 858 obf: f.dwa._hva
    field_5911: { field_5966: GeometryBatch; batchGroupId: number | undefined }[] | undefined;
    // 858 obf: f.dwa._hvb
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 858 obf: f.dwa._hvn
    field_5902!: number;
    // 858 obf: f.dwa._hvo
    field_5903!: number;

    // 858 obf: f.dwa.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 858 obf: f._cab
            faceCount: number;
            // 858 obf: f._sou
            field_5945: number;
            // 858 obf: f._hvf
            field_5896: number;
            // 858 obf: f._hvh
            field_5897: number[];
            // 858 obf: f._soy
            field_5946: number;
            // 858 obf: f._spa
            field_5947: number[];
            // 858 obf: f._dcd
            alphaMode: number;
            // 858 obf: f._dtm
            field_5839: number;
            // 858 obf: f._cyc
            blendMode: number;
            // 858 obf: f._spc
            field_5948: boolean;
            // 858 obf: f._dsr
            field_5831: boolean;
            // 858 obf: f._dsp
            field_5830: boolean;
            // 858 obf: f._cad
            arrayBufferData: ArrayBuffer;
            // 858 obf: f._caf
            field_5884: number;
            // 858 obf: f._hvq
            indexBufferData: ArrayBuffer;
            // 858 obf: f._hvr
            field_5904: number;
            // 858 obf: f._hvb
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ) {
        this.faceCount = 0;
        this.field_5970 = new Array<number>(0);
        this.field_5945 = 0;
        this.field_5971 = new Array<
            {
                field_5949: number | undefined;
                field_5950: unknown;
                field_5951: number;
                field_5952: number;
                field_5953: number;
                field_5944: number;
                textureVertexV: number;
                field_5954: number;
                field_5955: number;
                field_5956: number;
                field_5957: number;
                field_5958: number;
                field_5959: number;
                field_5960: number;
                field_5961: number;
                field_5962: number;
                field_5963: number;
                field_5964: number | undefined;
                field_5965: number;
                specularFactor: number;
            }[]
        >(0);
        this.field_5896 = 1;
        this.field_5897 = new Array<number>(0);
        this.field_5972 = undefined;
        this.field_5946 = 1;
        this.field_5947 = new Array<number>(0);

        this.field_5885 = {};
        this.field_5911 = undefined;
        this.batchRanges = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 858 obf: f.dwa._bg
    init(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 858 obf: f._cab
            faceCount: number;
            // 858 obf: f._sou
            field_5945: number;
            // 858 obf: f._hvf
            field_5896: number;
            // 858 obf: f._hvh
            field_5897: number[];
            // 858 obf: f._soy
            field_5946: number;
            // 858 obf: f._spa
            field_5947: number[];
            // 858 obf: f._dcd
            alphaMode: number;
            // 858 obf: f._dtm
            field_5839: number;
            // 858 obf: f._cyc
            blendMode: number;
            // 858 obf: f._spc
            field_5948: boolean;
            // 858 obf: f._dsr
            field_5831: boolean;
            // 858 obf: f._dsp
            field_5830: boolean;
            // 858 obf: f._cad
            arrayBufferData: ArrayBuffer;
            // 858 obf: f._caf
            field_5884: number;
            // 858 obf: f._hvq
            indexBufferData: ArrayBuffer;
            // 858 obf: f._hvr
            field_5904: number;
            // 858 obf: f._hvb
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
            this.field_5839 = arg0.method_4564();
            this.blendMode = arg0.getBlendMode();
            this.field_5948 = arg0.method_4561() > 0;
            this.field_5831 = arg0.method_4581();
            this.field_5830 = arg0.method_4580();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_5839 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.field_5948 = false;
            this.field_5831 = false;
            this.field_5830 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_5945 = arg4.field_5945;
            this.field_5896 = arg4.field_5896;
            this.field_5897 = arg4.field_5897;
            this.field_5946 = arg4.field_5946;
            this.field_5947 = arg4.field_5947;
            this.alphaMode = arg4.alphaMode;
            this.field_5839 = arg4.field_5839;
            this.blendMode = arg4.blendMode;
            this.field_5948 = arg4.field_5948;
            this.field_5831 = arg4.field_5831;
            this.field_5830 = arg4.field_5830;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_5884 = arg4.field_5884;
            this.indexBufferData = arg4.indexBufferData;
            this.field_5904 = arg4.field_5904;
            this.batchRanges = arg4.batchRanges;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.g2();
            this.field_5945 = arg6.g2();
            this.field_5896 = arg6.g2();
            this.field_5897 = [];
            for (let var1 = 0; var1 < this.field_5896 - 1; var1++) {
                this.field_5897[arg6.g2()] = arg6.g2();
            }
            this.field_5946 = arg6.g2();
            this.field_5947 = [];
            for (let var2 = 0; var2 < this.field_5946 - 1; var2++) {
                this.field_5947[arg6.g2()] = arg6.g2();
            }
            this.alphaMode = arg6.g1();
            this.field_5839 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_5902 = arg6.g1();
            this.field_5903 = arg6.g1();
            this.field_5948 = arg6.g1() === 1;
            this.field_5831 = arg6.g1() === 1;
            this.field_5830 = arg6.g1() === 1;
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
            this.field_5839 = arg3.method_4564();
            this.blendMode = arg3.getBlendMode();
            this.field_5948 = arg3.method_4725();
            this.field_5831 = arg3.method_4581();
            this.field_5830 = arg3.method_4580();
            this.field_5911 = new Array(0);
            this.method_4648(arg3, arg5);
        } else {
            throw new Error('2220 ');
        }
    }

    // 858 obf: f.dwa._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 858 obf: f.dwa._spd
    method_4723(arg0: number): number {
        return this.field_5970![arg0];
    }

    // 858 obf: f.dwa._spf
    method_4724(): number {
        return this.field_5945;
    }

    // 858 obf: f.dwa._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 858 obf: f.dwa._dvu
    method_4564(): number {
        return this.field_5839;
    }

    // 858 obf: f.dwa._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: f.dwa._spg
    method_4725(): boolean {
        return this.field_5948;
    }

    // 858 obf: f.dwa._rqt
    method_4581(): boolean {
        return this.field_5831;
    }

    // 858 obf: f.dwa._rqs
    method_4580(): boolean {
        return this.field_5830;
    }

    // 858 obf: f.dwa._hvy
    method_4646(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 858 obf: f.dwa._hwa
    method_4647(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 858 obf: f.dwa._hwb
    method_4648(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.getFaceCount();
        this.field_5945 += arg0.method_4724();
        this.field_5911!.push({
            field_5966: arg0,
            batchGroupId: arg1
        });
    }

    // 858 obf: f.dwa._rv
    serialize(
        arg0: boolean,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_5945: number;
        field_5896: number;
        field_5897: number[];
        field_5946: number;
        field_5947: number[];
        alphaMode: number;
        field_5839: number;
        blendMode: number;
        field_5948: boolean;
        field_5831: boolean;
        field_5830: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_5884: number;
        indexBufferData: ArrayBuffer | undefined;
        field_5904: number;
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
            field_5945: this.field_5945,
            field_5896: this.field_5896,
            field_5897: this.field_5897,
            field_5946: this.field_5946,
            field_5947: this.field_5947,
            alphaMode: this.alphaMode,
            field_5839: this.field_5839,
            blendMode: this.blendMode,
            field_5948: this.field_5948,
            field_5831: this.field_5831,
            field_5830: this.field_5830,
            arrayBufferData: var1,
            field_5884: this.field_5884,
            indexBufferData: var2,
            field_5904: this.field_5904,
            batchRanges: this.batchRanges
        };
    }

    // 858 obf: f.dwa._dsf
    serializeToPacket(arg0: {
        // 858 obf: f._lhi
        p2: (arg0: number) => void;

        // 858 obf: f._lhh
        p1: (arg0: number) => void;

        // 858 obf: f._loz
        p4: (arg0: number) => void;

        // 858 obf: f._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.faceCount);
        arg0.p2(this.field_5945);
        arg0.p2(this.field_5896);
        for (let var1 = 0; var1 < this.field_5897.length; var1++) {
            if (this.field_5897[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_5897[var1]);
            }
        }
        arg0.p2(this.field_5946);
        for (let var2 = 0; var2 < this.field_5947.length; var2++) {
            if (this.field_5947[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_5947[var2]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_5839);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_5902);
        arg0.p1(this.field_5903);
        arg0.p1(this.field_5948 ? 1 : 0);
        arg0.p1(this.field_5831 ? 1 : 0);
        arg0.p1(this.field_5830 ? 1 : 0);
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

    // 858 obf: f.dwa._hwe
    method_4649(): boolean {
        if (this.field_5896 > 1 || this.field_5946 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: f.dwa._hwg
    method_4650(): number {
        return this.field_5884 + this.field_5904;
    }

    // 858 obf: f.dwa._hwi
    method_4651(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_5948 !== arg0.method_4725()) {
            return false;
        }
        if (this.field_5831 !== arg0.method_4581()) {
            return false;
        }
        if (this.field_5830 !== arg0.method_4580()) {
            return false;
        }
        if ((this.faceCount + arg0.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_5839 !== arg0.method_4564()) {
            return false;
        }
        return true;
    }

    // 858 obf: f.dwa._hwj
    method_4652(): void {
        this.field_5911!.sort(method_5158);
        this.arrayBufferData = new ArrayBuffer(this.field_5945 * field_6595);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_5911!.length; var7++) {
            const var8 = this.field_5911![var7].field_5966;
            const var9 = this.field_5911![var7].batchGroupId;
            const buffer = var8.method_4647();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_6595;
            if (var9 !== undefined && (var7 === 0 || this.field_5911![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_5911!.length - 1 || this.field_5911![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_4646();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_5896 = 1;
        this.field_5897 = [];
        this.field_5946 = 1;
        this.field_5947 = [];
        this.field_5911 = undefined;
    }

    // 858 obf: f.dwa._spj
    method_4726(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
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
            if (this.field_5948 !== arg1.method_4561() > 0) {
                return false;
            }
            if (this.field_5831 !== arg1.method_4581()) {
                return false;
            }
            if (this.field_5830 !== arg1.method_4580()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_5839 !== arg1.method_4564()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_5897[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_5897[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_5897[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_5896 + var1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_5947[arg3] === undefined && this.field_5946 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_5970!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_5897[arg2[0]] === undefined) {
                this.field_5897[arg2[0]] = this.field_5896++;
            }
            if (arg2[1] !== undefined && this.field_5897[arg2[1]] === undefined) {
                this.field_5897[arg2[1]] = this.field_5896++;
            }
            if (arg2[2] !== undefined && this.field_5897[arg2[2]] === undefined) {
                this.field_5897[arg2[2]] = this.field_5896++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_5947[arg3] === undefined) {
                this.field_5947[arg3] = this.field_5946++;
            }
        }
        return true;
    }

    // 858 obf: f.dwa._spl
    method_4727(arg0: {
        // 858 obf: f._gmu
        method_4714: () => unknown;

        // 858 obf: f._pii
        method_4721: (arg0: unknown) => number;
    }): void {
        if (arg0.method_4714()) {
            this.field_5970!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_4721(arg0_2) - arg0.method_4721(arg1);
            });
        }
    }

    // 858 obf: f.dwa._spn
    method_4728(
        arg0: {
            // 858 obf: f._gms
            method_4713: (arg0: number) => number | undefined;

            // 858 obf: f._gmg
            getFaceMaterial: (arg0: number) => number;

            // 858 obf: f._gmq
            method_4712: (arg0: number) => boolean;

            // 858 obf: f._gmo
            method_4710: (arg0: number, arg1: Material | undefined) => number;

            // 858 obf: f._gmp
            method_4711: (arg0: number) => boolean;

            // 858 obf: f._glz
            method_4706: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 858 obf: f._gmb
            method_4707: (arg0: number, arg1: Float32Array) => void;

            // 858 obf: f._bib
            method_4639: (arg0: number) => number;

            // 858 obf: f._glx
            method_4705: (arg0: number, arg1: number) => number;

            // 858 obf: f._glq
            method_4702: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_5969: Float32Array; count: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_5970!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_5970!.length; var7++) {
            const var8 = this.field_5970![var7];
            const var9 = arg0.method_4713(var8);
            const var10 = arg0.getFaceMaterial(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.getMaterial(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_4554();
                    var12 = var3.method_4555();
                    if (arg3 !== undefined) {
                        if (var3.method_4571()) {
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
                        if (var3.method_4572()) {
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

            if (arg0.method_4712(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_4710(var8, var3);
            }
            const var17 = arg0.method_4711(var8);
            arg1[var8] = arg0.method_4706(var8);
            arg0.method_4707(var8, var6);
            const var18 = arg0.method_4639(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.getRepeatS() === TextureWrapMode.CLAMP || var3.getRepeatS() === TextureWrapMode.field_5849 ? 1 : 0;
                var21 = var3.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                var20 = var3.getRepeatT() === TextureWrapMode.CLAMP || var3.getRepeatT() === TextureWrapMode.field_5849 ? 1 : 0;
                var22 = var3.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                var23 = var3.method_4561();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_4705(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_5969: vec3.create(arg1[var8] as number[] | Float32Array<ArrayBufferLike> | undefined),
                        count: 1
                    };
                } else {
                    vec3.add(arg2[var25].field_5969, arg1[var8] as number[] | Float32Array<ArrayBufferLike>);
                    arg2[var25].count++;
                }
                const var26 = arg0.method_4702(var25);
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
                let var31 = this.field_5971![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_5971![var25] = var31 = new Array<{
                        // 858 obf: f._spq
                        field_5949: number | undefined;
                        // 858 obf: f._sps
                        field_5950: unknown;
                        // 858 obf: f._spu
                        field_5951: number;
                        // 858 obf: f._bii
                        field_5952: number;
                        // 858 obf: f._spv
                        field_5953: number;
                        // 858 obf: f._gmc
                        field_5944: number;
                        // 858 obf: f._gmd
                        textureVertexV: number;
                        // 858 obf: f._spw
                        field_5954: number;
                        // 858 obf: f._spx
                        field_5955: number;
                        // 858 obf: f._spz
                        field_5956: number;
                        // 858 obf: f._sqa
                        field_5957: number;
                        // 858 obf: f._sqb
                        field_5958: number;
                        // 858 obf: f._sqc
                        field_5959: number;
                        // 858 obf: f._sqd
                        field_5960: number;
                        // 858 obf: f._sqf
                        field_5961: number;
                        // 858 obf: f._sqg
                        field_5962: number;
                        // 858 obf: f._sqi
                        field_5963: number;
                        // 858 obf: f._sqk
                        field_5964: number | undefined;
                        // 858 obf: f._sql
                        field_5965: number;
                        // 858 obf: f._hlt
                        specularFactor: number;
                    }>(0);
                    var30 = this.field_5945++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_5950 === var9 && var34.field_5951 === var10 && var34.field_5954 === var19 && var34.field_5955 === var20 && var34.field_5956 === var21 && var34.field_5957 === var22 && var34.field_5944 === var27 && var34.textureVertexV === var28 && var34.field_5952 === var2 && var34.field_5953 === var18 && var34.field_5964 === var29 && var34.field_5965 === var26 && var34.specularFactor === var23) {
                            var30 = var34.field_5949;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_5945++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_5949: var30,
                        field_5950: var9,
                        field_5951: var10,
                        field_5952: var2,
                        field_5953: var18,
                        field_5944: var27,
                        textureVertexV: var28,
                        field_5954: var19,
                        field_5955: var20,
                        field_5956: var21,
                        field_5957: var22,
                        field_5958: var13,
                        field_5959: var14,
                        field_5960: var15,
                        field_5961: var1,
                        field_5962: var11,
                        field_5963: var12,
                        field_5964: var29,
                        field_5965: var26,
                        specularFactor: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 858 obf: f.dwa._hwm
    method_4654(
        arg0: {
            // 858 obf: f._gll
            method_4699: (arg0: number) => number;

            // 858 obf: f._gln
            method_4700: (arg0: number) => number;

            // 858 obf: f._glp
            method_4701: (arg0: number) => number;

            // 858 obf: f._bhz
            method_4638: (arg0: number) => number;
        },
        arg1: { field_5969: unknown }[],
        arg2: unknown[],
        arg3: number[],
        arg4: number[]
    ): void;
    method_4654(
        this: GeometryBatch,
        arg0: {
            // 858 obf: f._gll
            method_4699: (arg0: number) => number;

            // 858 obf: f._gln
            method_4700: (arg0: number) => number;

            // 858 obf: f._glp
            method_4701: (arg0: number) => number;

            // 858 obf: f._bhz
            method_4638: (arg0: number) => number;
        },
        arg1: { field_5969: number[] }[],
        arg2: number[][],
        arg3: number[],
        arg4: number[]
    ): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_5945 * field_6595);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_5971!.length; var7++) {
            const var8 = this.field_5971![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_5949! * field_6595;
                let var12 = var11 / 4;
                const var13 = arg0.method_4699(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_4700(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_4701(var7);
                var3[var12++] = var15;

                if (var10.field_5964! > -1) {
                    var1 = arg2[var10.field_5964!];
                } else {
                    var1 = arg1[var7].field_5969;
                }
                this.method_4729(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.specularFactor;
                var11 = 4 * var12++;

                if (var10.field_5952 !== undefined) {
                    var2 = var10.field_5952;
                } else {
                    var2 = var10.field_5965;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.field_5944;
                var3[var12++] = var10.textureVertexV;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_5958;
                var4[var16++] = var10.field_5961;
                let var17 = var10.field_5962 * 8192;
                var17 += 32768;
                let var18 = var10.field_5963 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_5954;
                var6[var11++] = var10.field_5955;
                var6[var11++] = var10.field_5956;
                var6[var11++] = var10.field_5957;
                var6[var11++] = var10.field_5959;
                if (arg0.method_4638(var7) !== undefined) {
                    var6[var11++] = this.field_5897[arg0.method_4638(var7)];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_5953 !== undefined) {
                    var6[var11++] = this.field_5947[var10.field_5953];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_6595 !== 0) {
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
        this.field_5970 = undefined;
        this.field_5971 = undefined;
    }

    // 858 obf: f.dwa._sqm
    method_4729(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 858 obf: f.dwa._ccj
    uploadState(arg0: {
        // 858 obf: f.gl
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
        this.field_5884 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_5904 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 858 obf: f.dwa._kb
    destroy(arg0?: {
        // 858 obf: f._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 858 obf: f.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_5885) {
                    var1.deleteVertexArrayOES(this.field_5885[var2]);
                }
                this.field_5885 = {};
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

    // 858 obf: f.dwa.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = field_6595 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_5945; var3++) {
            field_6590[0] = var2[var3 * var1 + 0];
            field_6590[1] = var2[var3 * var1 + 1];
            field_6590[2] = var2[var3 * var1 + 2];
            mat4_.multiplyVec3(arg0, field_6590);
            var2[var3 * var1 + 0] = field_6590[0];
            var2[var3 * var1 + 1] = field_6590[1];
            var2[var3 * var1 + 2] = field_6590[2];
        }
    }

    // 858 obf: f.dwa.translate
    translate(arg0: number[]): void {
        const var1 = field_6595 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_5945; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 858 obf: f.dwa.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        const var1 = field_6595 / 4;
        const var2 = field_6595 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_5945; var5++) {
            field_6590[0] = var3[var5 * var1 + 0];
            field_6590[1] = var3[var5 * var1 + 1];
            field_6590[2] = var3[var5 * var1 + 2];
            quat4.multiplyVec3(arg0, field_6590);
            var3[var5 * var1 + 0] = field_6590[0];
            var3[var5 * var1 + 1] = field_6590[1];
            var3[var5 * var1 + 2] = field_6590[2];
            if (arg1) {
                field_6590[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_6590[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_6590[2] = 0;
                const var6 = vec3.dot(field_6590, field_6590);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_6590[0] *= var7;
                field_6590[1] *= var7;
                field_6590[2] = 1 - var6 / 2;
                quat4.multiplyVec3(arg0, field_6590);
                this.method_4729(var4, var5 * var2 + 6, field_6590[0], field_6590[1], field_6590[2]);
            }
        }
    }

    // 858 obf: f.dwa._dsg
    zoneAngle(arg0: number, arg1: unknown): void {
        const var1 = field_6595 / 4;
        const var2 = field_6595 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_5945; var5++) {
            field_6590[0] = var3[var5 * var1 + 0];
            field_6590[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_6590[2];
                var3[var5 * var1 + 2] = -field_6590[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_6590[0];
                var3[var5 * var1 + 2] = -field_6590[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_6590[2];
                var3[var5 * var1 + 2] = field_6590[0];
            }

            if (arg1) {
                field_6590[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_6590[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_6590[2] = 0;
                const var6 = vec3.dot(field_6590, field_6590);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_6590[0] *= var7;
                field_6590[1] *= var7;
                field_6590[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_6590[2];
                    field_6590[2] = -field_6590[0];
                    field_6590[0] = var8;
                } else if (arg0 == 2) {
                    field_6590[0] = -field_6590[0];
                    field_6590[2] = -field_6590[2];
                } else if (arg0 == 3) {
                    const var9 = -field_6590[2];
                    field_6590[2] = field_6590[0];
                    field_6590[0] = var9;
                }

                this.method_4729(var4, var5 * var2 + 6, field_6590[0], field_6590[1], field_6590[2]);
            }
        }
    }

    // 858 obf: f.dwa._hwp
    method_4655(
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
    method_4655(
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
        const var1 = field_6595 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_5945; var3++) {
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

    // 858 obf: f.dwa._hwr
    method_4656(arg0: {
        // 858 obf: f._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 858 obf: f._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_6595 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_5945; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_6595 + 44] === 1;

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

    // 858 obf: f.dwa._cdp
    gatherDrawCommands(
        arg0: {
            // 858 obf: f._gyx
            method_4722: () => number;
            // 858 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 858 obf: f.id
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
            // 858 obf: f._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: GeometryBatch,
        arg0: {
            // 858 obf: f._gyx
            method_4722: () => number;
            // 858 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 858 obf: f.id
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
            // 858 obf: f._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_6592.reset();
        arg4.copyState(field_6592);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_5783;
        if ((field_6592.isEnabled(EffectType.field_5468) || field_6592.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_6592.isEnabled(EffectType.DISTANCE_FOG) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.isModifiesAlpha()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_5784;
        }
        if (this.field_5830 || !arg2.method_4485()) {
            field_6592.disable(EffectType.field_5457);
            field_6592.disable(EffectType.field_5458);
            field_6592.disable(EffectType.SPECULAR_LIGHTING);
            field_6592.disable(EffectType.POINT_LIGHTING);
            field_6592.disable(EffectType.SHADOW_MAP);
            field_6592.enable(EffectType.field_5459);
        }
        if ((field_6592.isEnabled(EffectType.field_5468) || field_6592.isEnabled(EffectType.TEXTURE_ATLAS)) && field_6592.isDisabled(EffectType.field_5474) && field_6592.isDisabled(EffectType.field_5469)) {
            if (this.field_5948 === true) {
                if (field_6592.isEnabled(EffectType.field_5458)) {
                    field_6592.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_6592.enable(EffectType.field_5478);
                }
            }
            if (this.field_5831) {
                if (arg2.isEffectEnabled(EffectId.field_5673)) {
                    field_6592.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_6592.enable(EffectType.field_5478);
                }
            }
        }
        const var3 = this.field_5839;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_6592.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_6592.enable(EffectType.field_5477);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_6592);
        const var5 = var4.getEffectList();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_5692, method_5159);
        const var7 = EffectManager.getEffectState();
        const var8 = (var7 as typeof var7 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var9 = (var8 as { method_4460: () => unknown }).method_4460();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_4722();
        }
        (var6 as { field_5774: boolean }).field_5774 = var1;
        (var6 as { field_5775: number }).field_5775 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_5653: unknown }).field_5653 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_5966: GeometryBatch }).field_5966 = this;
        (var6 as { pointLightEffect: unknown }).pointLightEffect = var8;
        (var6 as { field_5906: unknown }).field_5906 = var9;
        (var6 as { field_5879: unknown }).field_5879 = var4;
        (var6 as { field_5967: boolean }).field_5967 = var1;
        (var6 as { field_5656: unknown }).field_5656 = arg1;
        (var6 as { priority: number }).priority = var2;
        (
            var6 as {
                viewTransforms: {
                    // 858 obf: f._rxz
                    method_4485: () => unknown;

                    // 858 obf: f._ryh
                    isEffectEnabled: (arg0: number) => unknown;
                };
            }
        ).viewTransforms = arg2;
        (
            var6 as {
                field_5652: {
                    // 858 obf: f.id
                    id: number;
                };
            }
        ).field_5652 = arg3;
        (var6 as { field_5839: number }).field_5839 = var3;
        (var6 as { field_5662: unknown }).field_5662 = arg5;
        (var6 as { field_5873: unknown }).field_5873 = arg6;
        (var6 as { field_5874: unknown }).field_5874 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_5875: number[] }).field_5875 = arg9;
        (var6 as { field_5968: unknown }).field_5968 = arg10;
        (
            var6 as {
                field_5907: {
                    // 858 obf: f._rm
                    isModifiesAlpha: () => boolean;
                };
            }
        ).field_5907 = arg11;
        (var6 as { field_5908: unknown }).field_5908 = arg12;
        return var6;
    }

    // 858 obf: f.dwa._cdt
    method_4625(
        arg0: {
            // 858 obf: f.gl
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

            // 858 obf: f._dkc
            setBlendState: (arg0: boolean) => void;

            // 858 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 858 obf: f._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 858 obf: f._dkx
            getViewportSize: () => unknown;
            // 858 obf: f._szw
            polygonMode: unknown;

            // 858 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 858 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: {
            // 858 obf: f._rxz
            method_4485: () => boolean;

            // 858 obf: f._ryh
            isEffectEnabled: (arg0: number) => boolean;

            // 858 obf: f._rxy
            method_4434: (arg0: {
                // 858 obf: f._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 858 obf: f._ryi
            method_4491: (
                arg0: number,
                arg1: {
                    // 858 obf: f._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 858 obf: f._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_4455: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg2: {
            // 858 obf: f.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 858 obf: f._pes
            method_4613: (
                arg0: {
                    // 858 obf: f._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 858 obf: f._nky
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
        field_6592.reset();
        arg3.copyState(field_6592);
        let var1 = false;
        if ((field_6592.isEnabled(EffectType.field_5468) || field_6592.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_6592.isEnabled(EffectType.DISTANCE_FOG) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.isModifiesAlpha()))) {
            var1 = true;
        }
        if (this.field_5830 || !arg1.method_4485()) {
            field_6592.disable(EffectType.field_5457);
            field_6592.disable(EffectType.field_5458);
            field_6592.disable(EffectType.SPECULAR_LIGHTING);
            field_6592.disable(EffectType.POINT_LIGHTING);
            field_6592.disable(EffectType.SHADOW_MAP);
            field_6592.enable(EffectType.field_5459);
        }
        if ((field_6592.isEnabled(EffectType.field_5468) || field_6592.isEnabled(EffectType.TEXTURE_ATLAS)) && field_6592.isDisabled(EffectType.field_5469) && field_6592.isDisabled(EffectType.field_5474)) {
            if (this.field_5948 === true) {
                if (field_6592.isEnabled(EffectType.field_5458)) {
                    field_6592.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_6592.enable(EffectType.field_5478);
                }
            }
            if (this.field_5831) {
                if (arg1.isEffectEnabled(EffectId.field_5673)) {
                    field_6592.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_6592.enable(EffectType.field_5478);
                }
            }
        }
        const var2 = this.field_5839;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_6592.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_6592.enable(EffectType.field_5477);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_6592);
        const var4 = var3.getEffectList();
        const var5 = var4.method_4267(field_6592);
        (
            this.method_4626 as ((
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
                typeof this.method_4626
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 858 obf: f.dwa._sqq
    method_4730(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_5897.length; var2++) {
            if (this.field_5897[var2] !== undefined) {
                var1++;
            }
        }
        this.field_5972 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_5897.length; var4++) {
            if (this.field_5897[var4] == undefined) {
                continue;
            }
            this.field_5972[var3++] = var4;
            this.field_5972[var3++] = this.field_5897[var4];
        }
        (this.field_5897 as number[] & { field_5972: Int32Array<ArrayBufferLike> }).field_5972 = this.field_5972;
    }

    // 858 obf: f.dwa._sqs
    method_4731(
        arg0: {
            // 858 obf: f._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 858 obf: f._rxy
            method_4434: (arg0: {
                // 858 obf: f._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 858 obf: f._ryi
            method_4491: (
                arg0: number,
                arg1: {
                    // 858 obf: f._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 858 obf: f._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_4455: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_5460)) {
        } else if (arg1.isEnabled(EffectType.field_5474)) {
        } else if (arg1.isEnabled(EffectType.field_5469)) {
        } else {
            if ((!arg1.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg1.isEnabled(EffectType.field_5457)) || arg1.isEnabled(EffectType.field_5458)) {
                arg2.method_4434(arg0);
            }
            if (arg1.isEnabled(EffectType.POINT_LIGHTING)) {
                arg2.method_4491(EffectId.POINTLIGHT, arg0);
            }
            if (arg1.isEnabled(EffectType.SHADOW_MAP)) {
                const var1 = arg2.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg0.setUniform(ShaderElement.uSunlightViewMatrix, var1.geSuntLightViewMatrix());
                var1.method_4455(arg0);
            }
            if (arg1.isEnabled(EffectType.DISTANCE_FOG)) {
                arg2.method_4491(EffectId.field_5672, arg0);
            }
            if (arg1.isEnabled(EffectType.field_5461)) {
                arg2.method_4491(EffectId.field_5676, arg0);
            }
            if (arg1.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg2.method_4491(EffectId.LIGHT_SCATTERING, arg0);
            }
            if (arg1.isEnabled(EffectType.field_5462)) {
                arg2.method_4491(EffectId.field_5462, arg0);
            }
            if (arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                arg2.method_4491(EffectId.field_5673, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_5465)) {
            arg0.setUniform(ShaderElement.field_5532, ReflectionManager.method_4511());
        }
    }

    // 858 obf: f.dwa._squ
    method_4732(
        arg0: {
            // 858 obf: f._nky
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
        if (arg1.isEnabled(EffectType.field_5460) || (!arg1.isEnabled(EffectType.field_5474) && !arg1.isEnabled(EffectType.field_5469) && (arg1.isEnabled(EffectType.field_5457) || arg1.isEnabled(EffectType.field_5458) || arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            arg0.setUniform(ShaderElement.field_5486, arg4);
        }
        if (arg1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0_2: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(arg2 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, arg0);
            arg0.setUniform(ShaderElement.field_5496, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_5468)) {
            if (arg6 !== undefined) {
                arg0.setUniform(ShaderElement.field_5544, arg6);
            } else {
                arg0.setUniform(ShaderElement.field_5544, field_6591);
            }
        }
    }

    // 858 obf: f.dwa._sqw
    method_4733(
        arg0: {
            // 858 obf: f._nky
            setUniform: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 858 obf: f._rh
            method_4641: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 858 obf: f._ri
            method_4642: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_5463)) {
            if (this.field_5897 !== undefined && this.field_5972 === undefined) {
                this.method_4730();
            }
            if (this.field_5896 > 1) {
                arg2.method_4641(this.field_5897, -1, field_6593);
            }
            arg0.setUniform(ShaderElement.uBoneTransforms, field_6593);
            if (arg1.isEnabled(EffectType.field_5468)) {
                if (this.field_5946 > 1) {
                    arg2.method_4642(this.field_5947, field_6594);
                }
                arg0.setUniform(ShaderElement.uLabelDeltas, field_6594);
            }
        }
    }

    // 858 obf: f.dwa._sqy
    method_4734(
        arg0: {
            // 858 obf: f._nky
            setUniform: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.ALPHA_ENABLED)) {
            arg0.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 858 obf: f.dwa._cdu
    method_4626(
        arg0: {
            // 858 obf: f._nkh
            getAttributeLocation: (arg0: number) => number;

            // 858 obf: f._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 858 obf: f.gl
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

            // 858 obf: f._dkc
            setBlendState: (arg0: boolean) => void;

            // 858 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 858 obf: f._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 858 obf: f._dkx
            getViewportSize: () => unknown;
            // 858 obf: f._szw
            polygonMode: unknown;

            // 858 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 858 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg3: {
            // 858 obf: f._rxy
            method_4434: (arg0: {
                // 858 obf: f._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 858 obf: f._ryi
            method_4491: (
                arg0: number,
                arg1: {
                    // 858 obf: f._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 858 obf: f._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_4455: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 858 obf: f.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 858 obf: f._pes
            method_4613: (
                arg0: {
                    // 858 obf: f._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 858 obf: f._nky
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
        let var3 = this.field_5885[String(arg5)];
        (ShaderManager.bindShader as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_5885[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.incrementEnabledVAttAttrCount();
                var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (arg5.isEnabled(EffectType.field_5460)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_5574.id));
                } else if (arg5.isEnabled(EffectType.field_5474)) {
                } else if (arg5.isEnabled(EffectType.field_5469)) {
                } else if (arg5.isEnabled(EffectType.field_5457) || arg5.isEnabled(EffectType.field_5458) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_5574.id));
                    if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        arg2.incrementEnabledVAttAttrCount();
                        var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_5590.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_5468)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_5575.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_5579.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_5589.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_5463)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_5576.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_6595, 0);
            if (arg5.isEnabled(EffectType.field_5463)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_5576.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_6595,
                    44
                );
            }
            if (arg5.isEnabled(EffectType.field_5460)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_5574.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_6595,
                    12
                );
            } else if (arg5.isEnabled(EffectType.field_5474)) {
            } else if (arg5.isEnabled(EffectType.field_5469)) {
            } else if (arg5.isEnabled(EffectType.field_5457) || arg5.isEnabled(EffectType.field_5458) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_5574.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_6595,
                    12
                );
                if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_5590.id), 1, var1.FLOAT, false, field_6595, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_5468)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_5575.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    true,
                    field_6595,
                    20
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_5579.id), 2, var1.FLOAT, false, field_6595, 24);
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                    4,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_6595,
                    32
                );
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_5589.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_6595,
                    40
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_5463)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_5576.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_6595,
                    44
                );
            }
        }
        arg7.method_4613(arg0, arg5);
        this.method_4731(arg0, arg5, arg3, arg2.getViewportSize());
        this.method_4732(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_4733(arg0, arg5, arg13);
        this.method_4734(arg0, arg5, arg6);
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

// 858 obf: f.dwa.m
method_5158 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 858 obf: f.dwa.h
class GeometryBatchHInstanceImpl {
    // 858 obf: f.dwa.h._sph
    field_5966:
        | {
              method_4626: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_4324: () => void } | undefined,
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
    // 858 obf: f.dwa.h._cco
    pointLightEffect: { method_4462: (arg0: undefined) => void } | undefined;
    // 858 obf: f.dwa.h._hws
    field_5906: undefined;
    // 858 obf: f.dwa.h._cdc
    field_5879: undefined;
    // 858 obf: f.dwa.h._sqn
    field_5967: undefined;
    // 858 obf: f.dwa.h._bi
    field_5656: { method_4324: () => void } | undefined;
    // 858 obf: f.dwa.h._hwu
    viewTransforms: undefined;
    // 858 obf: f.dwa.h._ewv
    field_5652: undefined;
    // 858 obf: f.dwa.h._dtm
    field_5839: undefined;
    // 858 obf: f.dwa.h._ccr
    field_5662: undefined;
    // 858 obf: f.dwa.h._cct
    field_5873: undefined;
    // 858 obf: f.dwa.h._ccu
    field_5874: undefined;
    // 858 obf: f.dwa.h._cac
    textureAtlasesInfo: undefined;
    // 858 obf: f.dwa.h._ccw
    field_5875: undefined;
    // 858 obf: f.dwa.h._sqo
    field_5968: undefined;
    // 858 obf: f.dwa.h._hoh
    field_5907: undefined;
    // 858 obf: f.dwa.h._hwv
    field_5908: undefined;
    // 858 obf: f.dfu._ccl
    shaderTypeID: unknown;
    // 858 obf: f.dfu._cdr
    drawEyeDepth!: number;
    // 858 obf: f.dfu._ewx
    field_5653: unknown;
    // 858 obf: f.dfu._fem
    field_5774!: boolean;
    // 858 obf: f.dfu._fen
    field_5775!: number;
    // 858 obf: f.dfu._fep
    field_5776!: boolean;

    // 858 obf: f.dwa.h.<init>
    constructor() {
        (BrowserRuntime.method_4258 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_5966 = undefined;
        this.pointLightEffect = undefined;
        this.field_5906 = undefined;
        this.field_5879 = undefined;
        this.field_5967 = undefined;
        this.field_5656 = undefined;
        this.viewTransforms = undefined;
        this.field_5652 = undefined;
        this.field_5839 = undefined;
        this.field_5662 = undefined;
        this.field_5873 = undefined;
        this.field_5874 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_5875 = undefined;
        this.field_5968 = undefined;
        this.field_5907 = undefined;
        this.field_5908 = undefined;
    }

    // 858 obf: f.dwa.h._cdf
    execute(): void {
        this.pointLightEffect!.method_4462(this.field_5906);
        this.field_5966!.method_4626(
            this.field_5879,
            this.field_5967,
            this.field_5656,
            this.viewTransforms,
            this.field_5652,
            this.field_5653,
            this.field_5839,
            this.field_5662,
            this.field_5873,
            this.field_5874,
            this.textureAtlasesInfo,
            this.field_5875,
            this.field_5968,
            this.field_5907,
            this.field_5908
        );
        this.field_5656!.method_4324();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5417', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 858 obf: f.dwa.e
const method_5159 = () => {
    return new GeometryBatchHInstanceImpl();
};
