import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { Packet } from '../../../bytepacking/Packet';

import type { EffectList } from '../effects/EffectList';
import type { Material } from '../materials/Material';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4_ } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { TextureWrapMode } from '../../graphicutils/textureatlas/TextureWrapMode';
import { AnimationConstants } from '../animation/AnimationConstants';
import { AlphaMode } from '../constants/AlphaMode';
import { EffectId } from '../effects/EffectId';
import { EffectManager } from '../effects/EffectManager';
import { EffectType } from '../effects/EffectType';
import { MaterialManager } from '../materials/MaterialManager';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { TextureAtlasManager } from '../materials/textures/TextureAtlasManager';
import { TextureManager } from '../materials/textures/TextureManager';
import { DrawCommand } from '../renderer/DrawCommand';
import { DrawCommandPool } from '../renderer/DrawCommandPool';
import { DrawCommandType } from '../renderer/DrawCommandType';

// 858 obf: f.dgn.b
type BillboardBatchBInstance = BillboardBatchBInstanceImpl;

// 858 obf: f.dgn.m
let method_5145: (
    arg0: {
        // 858 obf: f._dsb
        batchGroupId: number | undefined;
    },
    arg1: {
        // 858 obf: f._dsb
        batchGroupId: number | undefined;
    }
) => number;

// 858 obf: f.dgn.g
let field_6539: number;

// 858 obf: f.dgn.i
const field_6540 = new Float32Array(3);
// 858 obf: f.dgn.l
const field_6541 = new Float32Array(4);
// 858 obf: f.dgn.e
const field_6542 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_6539 = 0; field_6539 < 16; field_6539++) {
    field_6542[field_6539] = AnimationConstants.boneMatrixBuffer[field_6539];
}
// 858 obf: f.dgn.c
const field_6543 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_6539 = 0; field_6539 < 4; field_6539++) {
    field_6543[field_6539] = AnimationConstants.field_5611[field_6539];
}
// 858 obf: f.dgn.k
const field_6544 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.field_5612);
for (field_6539 = 0; field_6539 < AnimationConstants.field_5612; field_6539++) {
    field_6544[field_6539] = AnimationConstants.field_5613[field_6539];
}
// 858 obf: f.dgn.a
let field_6545 = 0;
field_6545 += 16;
field_6545 += 4;
field_6545 += 16;
field_6545 += 4;
field_6545 += 1;
field_6545 += 3;
field_6545 += 4;
// 858 obf: f.dgn
export class BillboardBatch {
    // 858 obf: f.dgn._baf
    readonly field_5909: boolean;
    // 858 obf: f.dgn._hvd
    field_5895!: number;
    // 858 obf: f.dgn._hve
    field_5910!:
        | {
              method_4635: () => { getMaterialID: () => number; method_4631: () => number; method_4632: () => number };
              getRGBA: () => number;
              method_4636: () => number[];
              method_4637: () => number;
              method_4638: () => number | undefined;
              method_4639: () => unknown;
              method_4640: () => unknown;
          }[]
        | null;
    // 858 obf: f.dgn._hvf
    field_5896!: number;
    // 858 obf: f.dgn._hvh
    field_5897!: number[];
    // 858 obf: f.dgn._hvi
    field_5898!: number;
    // 858 obf: f.dgn._hvj
    field_5899!: number[];
    // 858 obf: f.dgn._hvk
    field_5900!: number;
    // 858 obf: f.dgn._hvm
    field_5901!: number[];
    // 858 obf: f.dgn._dcd
    alphaMode!: number;
    // 858 obf: f.dgn._dtm
    field_5839!: number;
    // 858 obf: f.dgn._cyc
    blendMode!: number;
    // 858 obf: f.dgn._hvn
    field_5902!: number;
    // 858 obf: f.dgn._hvo
    field_5903!: number;
    // 858 obf: f.dgn._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 858 obf: f.dgn._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 858 obf: f.dgn._caf
    field_5884!: number;
    // 858 obf: f.dgn._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 858 obf: f.dgn._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 858 obf: f.dgn._hvr
    field_5904!: number;
    // 858 obf: f.dgn._hva
    field_5911: { field_5905: BillboardBatch; batchGroupId: number | undefined }[] | undefined;
    // 858 obf: f.dgn._hvb
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 858 obf: f.dgn._cai
    field_5885!: Record<string, unknown>;

    // 858 obf: f.dgn.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 858 obf: f._hvd
            field_5895: number;
            // 858 obf: f._hvf
            field_5896: number;
            // 858 obf: f._hvh
            field_5897: number[];
            // 858 obf: f._hvi
            field_5898: number;
            // 858 obf: f._hvj
            field_5899: number[];
            // 858 obf: f._hvk
            field_5900: number;
            // 858 obf: f._hvm
            field_5901: number[];
            // 858 obf: f._dcd
            alphaMode: number;
            // 858 obf: f._dtm
            field_5839: number;
            // 858 obf: f._cyc
            blendMode: number;
            // 858 obf: f._hvn
            field_5902: number;
            // 858 obf: f._hvo
            field_5903: number;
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
        arg3?: number,
        arg4?: Packet
    ) {
        this.field_5909 = false;

        this.field_5911 = undefined;
        this.batchRanges = undefined;
        this.field_5885 = {};
        this.init(arg0, arg1, arg2, arg3, arg4);
    }

    // 858 obf: f.dgn._bg
    init(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 858 obf: f._hvd
            field_5895: number;
            // 858 obf: f._hvf
            field_5896: number;
            // 858 obf: f._hvh
            field_5897: number[];
            // 858 obf: f._hvi
            field_5898: number;
            // 858 obf: f._hvj
            field_5899: number[];
            // 858 obf: f._hvk
            field_5900: number;
            // 858 obf: f._hvm
            field_5901: number[];
            // 858 obf: f._dcd
            alphaMode: number;
            // 858 obf: f._dtm
            field_5839: number;
            // 858 obf: f._cyc
            blendMode: number;
            // 858 obf: f._hvn
            field_5902: number;
            // 858 obf: f._hvo
            field_5903: number;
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
        arg3?: number,
        arg4?: Packet
    ): void {
        if (arg0 !== undefined) {
            this.field_5895 = 0;
            this.field_5910 = new Array<{
                method_4635: () => { getMaterialID: () => number; method_4631: () => number; method_4632: () => number };
                getRGBA: () => number;
                method_4636: () => number[];
                method_4637: () => number;
                method_4638: () => number | undefined;
                method_4639: () => unknown;
                method_4640: () => unknown;
            }>(0);
            this.field_5896 = 1;
            this.field_5897 = [];
            this.field_5898 = 1;
            this.field_5899 = [];
            this.field_5900 = 1;
            this.field_5901 = [];
            this.alphaMode = arg0.getAlphaMode();
            this.field_5839 = arg0.method_4564();
            this.blendMode = arg0.getBlendMode();
            this.field_5902 = arg0.getRepeatS();
            this.field_5903 = arg0.getRepeatT();
        } else if (arg2 !== undefined) {
            this.field_5895 = arg2.field_5895;
            this.field_5896 = arg2.field_5896;
            this.field_5897 = arg2.field_5897;
            this.field_5898 = arg2.field_5898;
            this.field_5899 = arg2.field_5899;
            this.field_5900 = arg2.field_5900;
            this.field_5901 = arg2.field_5901;
            this.alphaMode = arg2.alphaMode;
            this.field_5839 = arg2.field_5839;
            this.blendMode = arg2.blendMode;
            this.field_5902 = arg2.field_5902;
            this.field_5903 = arg2.field_5903;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_5884 = arg2.field_5884;
            this.indexBufferData = arg2.indexBufferData;
            this.field_5904 = arg2.field_5904;
            this.batchRanges = arg2.batchRanges;
        } else if (arg4 !== undefined) {
            this.field_5895 = arg4.g2();
            this.field_5896 = arg4.g2();
            this.field_5897 = [];
            for (let var1 = 0; var1 < this.field_5896 - 1; var1++) {
                this.field_5897[arg4.g2()] = arg4.g2();
            }
            this.field_5898 = arg4.g2();
            this.field_5899 = [];
            for (let var2 = 0; var2 < this.field_5898 - 1; var2++) {
                this.field_5899[arg4.g2()] = arg4.g2();
            }
            this.field_5900 = arg4.g2();
            this.field_5901 = [];
            for (let var3 = 0; var3 < this.field_5900 - 1; var3++) {
                this.field_5901[arg4.g2()] = arg4.g2();
            }
            this.alphaMode = arg4.g1();
            this.field_5839 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_5902 = arg4.g1();
            this.field_5903 = arg4.g1();
            const var4 = arg4.g2();
            if (var4 > 0) {
                this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(var4);
                for (let var5 = 0; var5 < this.batchRanges.length; var5++) {
                    this.batchRanges[var5] = {
                        batchGroupId: arg4.g4(),
                        firstVertex: arg4.g4(),
                        batchCount: arg4.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_5895 = 0;
            this.field_5910 = new Array<{
                method_4635: () => { getMaterialID: () => number; method_4631: () => number; method_4632: () => number };
                getRGBA: () => number;
                method_4636: () => number[];
                method_4637: () => number;
                method_4638: () => number | undefined;
                method_4639: () => unknown;
                method_4640: () => unknown;
            }>(0);
            this.field_5896 = 1;
            this.field_5897 = [];
            this.field_5898 = 1;
            this.field_5899 = [];
            this.field_5900 = 1;
            this.field_5901 = [];
            this.alphaMode = arg1.getAlphaMode();
            this.field_5839 = arg1.method_4564();
            this.blendMode = arg1.getBlendMode();
            this.field_5902 = arg1.method_4644();
            this.field_5903 = arg1.method_4645();
            this.field_5911 = new Array(0);
            this.method_4648(arg1, arg3);
        } else {
            throw new Error('1846 ');
        }
    }

    // 858 obf: f.dgn._gmv
    method_4634(): number {
        return this.field_5895;
    }

    // 858 obf: f.dgn._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 858 obf: f.dgn._dvu
    method_4564(): number {
        return this.field_5839;
    }

    // 858 obf: f.dgn._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: f.dgn._hvu
    method_4644(): number {
        return this.field_5902;
    }

    // 858 obf: f.dgn._hvw
    method_4645(): number {
        return this.field_5903;
    }

    // 858 obf: f.dgn._hvy
    method_4646(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 858 obf: f.dgn._hwa
    method_4647(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 858 obf: f.dgn._hwb
    method_4648(arg0: BillboardBatch, arg1?: number): void {
        this.field_5895 += arg0.method_4634();
        if (this.field_5911 === undefined) {
            this.field_5911 = new Array(0);
        }
        this.field_5911.push({
            field_5905: arg0,
            batchGroupId: arg1
        });
    }

    // 858 obf: f.dgn._rv
    serialize(
        arg0: boolean,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_5895: number;
        field_5896: number;
        field_5897: number[];
        field_5898: number;
        field_5899: number[];
        field_5900: number;
        field_5901: number[];
        alphaMode: number;
        field_5839: number;
        blendMode: number;
        field_5902: number;
        field_5903: number;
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
            field_5895: this.field_5895,
            field_5896: this.field_5896,
            field_5897: this.field_5897,
            field_5898: this.field_5898,
            field_5899: this.field_5899,
            field_5900: this.field_5900,
            field_5901: this.field_5901,
            alphaMode: this.alphaMode,
            field_5839: this.field_5839,
            blendMode: this.blendMode,
            field_5902: this.field_5902,
            field_5903: this.field_5903,
            arrayBufferData: var1,
            field_5884: this.field_5884,
            indexBufferData: var2,
            field_5904: this.field_5904,
            batchRanges: this.batchRanges
        };
    }

    // 858 obf: f.dgn._dsf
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
        arg0.p2(this.field_5895);
        arg0.p2(this.field_5896);
        for (let var1 = 0; var1 < this.field_5897.length; var1++) {
            if (this.field_5897[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_5897[var1]);
            }
        }
        arg0.p2(this.field_5898);
        for (let var2 = 0; var2 < this.field_5899.length; var2++) {
            if (this.field_5899[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_5899[var2]);
            }
        }
        arg0.p2(this.field_5900);
        for (let var3 = 0; var3 < this.field_5901.length; var3++) {
            if (this.field_5901[var3] !== undefined) {
                arg0.p2(var3);
                arg0.p2(this.field_5901[var3]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_5839);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_5902);
        arg0.p1(this.field_5903);
        if (this.batchRanges !== undefined) {
            arg0.p2(this.batchRanges.length);
            for (let var4 = 0; var4 < this.batchRanges.length; var4++) {
                arg0.p4(this.batchRanges[var4].batchGroupId);
                arg0.p4(this.batchRanges[var4].firstVertex);
                arg0.p4(this.batchRanges[var4].batchCount);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 858 obf: f.dgn._hwe
    method_4649(): boolean {
        if (this.field_5896 > 1 || this.field_5898 > 1 || this.field_5900 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: f.dgn._hwg
    method_4650(): number {
        return this.field_5884 + this.field_5904;
    }

    // 858 obf: f.dgn._hwi
    method_4651(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_5902 !== arg0.method_4644()) {
            return false;
        }
        if (this.field_5903 !== arg0.method_4645()) {
            return false;
        }
        if ((this.field_5895 + arg0.method_4634()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_5839 !== arg0.method_4564()) {
            return false;
        }
        return true;
    }

    // 858 obf: f.dgn._hwj
    method_4652(): void {
        this.field_5911!.sort(method_5145);
        this.field_5910 = new Array<{
            method_4635: () => { getMaterialID: () => number; method_4631: () => number; method_4632: () => number };
            getRGBA: () => number;
            method_4636: () => number[];
            method_4637: () => number;
            method_4638: () => number | undefined;
            method_4639: () => unknown;
            method_4640: () => unknown;
        }>(this.field_5895);
        this.arrayBufferData = new ArrayBuffer(this.field_5895 * 4 * field_6545);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_5895 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_5911!.length; var7++) {
            const var8 = this.field_5911![var7].field_5905;
            const var9 = this.field_5911![var7].batchGroupId;
            const buffer = var8.method_4647();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_6545;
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
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_5896 = 1;
        this.field_5897 = [];
        this.field_5898 = 1;
        this.field_5899 = [];
        this.field_5900 = 1;
        this.field_5901 = [];
        this.field_5911 = undefined;
    }

    // 858 obf: f.dgn._hwl
    method_4653(
        arg0: {
            // 858 obf: f._bhw
            method_4635: () => { getMaterialID: () => number; method_4631: () => number; method_4632: () => number };

            // 858 obf: f._wq
            getRGBA: () => number;

            // 858 obf: f._bhy
            method_4636: () => number[];

            // 858 obf: f._bid
            method_4637: () => number;

            // 858 obf: f._bhz
            method_4638: () => number | undefined;

            // 858 obf: f._bib
            method_4639: () => unknown;

            // 858 obf: f._bic
            method_4640: () => unknown;
        },
        arg1?: Material,
        arg2?: number,
        arg3?: number,
        arg4?: number
    ): boolean {
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.getBlendMode()) {
                return false;
            }
            if (this.alphaMode !== arg1.getAlphaMode()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_5839 !== arg1.method_4564()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_5897[arg2] === undefined && this.field_5896 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_5899[arg3] === undefined && this.field_5898 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_5901[arg4] === undefined && this.field_5900 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.field_5910!.push(arg0);
        this.field_5895++;
        if (arg2 !== undefined) {
            if (this.field_5897[arg2] === undefined) {
                this.field_5897[arg2] = this.field_5896++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_5899[arg3] === undefined) {
                this.field_5899[arg3] = this.field_5898++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_5901[arg4] === undefined) {
                this.field_5901[arg4] = this.field_5900++;
            }
        }
        return true;
    }

    // 858 obf: f.dgn._hwm
    method_4654(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_5910!.length * 4 * field_6545);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_5910!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_5902 === TextureWrapMode.CLAMP || this.field_5902 === TextureWrapMode.field_5849 ? 1 : 0;
        const var7 = this.field_5902 === TextureWrapMode.REPEAT ? 1 : 0;
        const var8 = this.field_5903 === TextureWrapMode.CLAMP || this.field_5903 === TextureWrapMode.field_5849 ? 1 : 0;
        const var9 = this.field_5903 === TextureWrapMode.REPEAT ? 1 : 0;
        for (let var10 = 0; var10 < this.field_5910!.length; var10++) {
            const var11 = this.field_5910![var10];
            const var12 = var11.method_4635();
            const var13 = var11.getRGBA();
            const var14 = var12.getMaterialID();
            const var15 = MaterialManager.getMaterial(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_4571()) {
                if (var15.isHdr() && TextureManager.isTextureFloatSupported()) {
                    var1 = arg0.getSecondaryTextureAtlas() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas;
                }
                var17 = var1.getTextureSlotID(var14);
                var18 = var1.getTextureSize(var14);
            }
            const var19 = var12.method_4631();
            const var20 = var12.method_4632();
            const var21 = var11.method_4636();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_6545;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_4637();
                var2[var24++] = var19;
                var2[var24++] = var20;
                var2[var24++] = var17;
                var2[var24++] = var18;
                var23 += 32;
                var3[var23++] = (var13 >> 24) & 255;
                var3[var23++] = (var13 >> 16) & 255;
                var3[var23++] = (var13 >> 8) & 255;
                var3[var23++] = var13 & 255;
                var3[var23++] = var6;
                var3[var23++] = var8;
                var3[var23++] = var7;
                var3[var23++] = var9;
                var3[var23++] = var16;
                if (var11.method_4638() !== undefined) {
                    var3[var23++] = this.field_5897[var11.method_4638() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_4639() !== undefined) {
                    var3[var23++] = this.field_5899[var11.method_4639() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_4640() !== undefined) {
                    var3[var23++] = this.field_5901[var11.method_4640() as number] * 2;
                } else {
                    var3[var23++] = 0;
                }
                if (var22 === 0) {
                    var3[var23++] = 160;
                    var3[var23++] = 0;
                    var3[var23++] = 1;
                } else if (var22 === 1) {
                    var3[var23++] = 224;
                    var3[var23++] = 1;
                    var3[var23++] = 1;
                } else if (var22 === 2) {
                    var3[var23++] = 32;
                    var3[var23++] = 1;
                    var3[var23++] = 0;
                } else if (var22 === 3) {
                    var3[var23++] = 96;
                    var3[var23++] = 0;
                    var3[var23++] = 0;
                }

                var3[var23] = 0;
            }
            var5[var10 * 6 + 0] = var10 * 4 + 0;
            var5[var10 * 6 + 1] = var10 * 4 + 1;
            var5[var10 * 6 + 2] = var10 * 4 + 2;
            var5[var10 * 6 + 3] = var10 * 4 + 0;
            var5[var10 * 6 + 4] = var10 * 4 + 2;
            var5[var10 * 6 + 5] = var10 * 4 + 3;
            let var25 = Math.max(Math.abs(var19), Math.abs(var20));
            vec3.set(var21, field_6540);
            field_6540[0] -= var25;
            field_6540[1] -= var25;
            field_6540[2] -= var25;
            if (field_6540[0] < arg1[0]) {
                arg1[0] = field_6540[0];
            }
            if (field_6540[1] < arg1[1]) {
                arg1[1] = field_6540[1];
            }
            if (field_6540[2] < arg1[2]) {
                arg1[2] = field_6540[2];
            }
            var25 *= 2;
            field_6540[0] += var25;
            field_6540[1] += var25;
            field_6540[2] += var25;
            if (field_6540[0] > arg2[0]) {
                arg2[0] = field_6540[0];
            }
            if (field_6540[1] > arg2[1]) {
                arg2[1] = field_6540[1];
            }
            if (field_6540[2] > arg2[2]) {
                arg2[2] = field_6540[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_5910 = null;
    }

    // 858 obf: f.dgn._ccj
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

    // 858 obf: f.dgn._kb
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

    // 858 obf: f.dgn.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_5895 * 4;
        const var2 = field_6545 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_6540[0] = var3[var4 * var2 + 0];
            field_6540[1] = var3[var4 * var2 + 1];
            field_6540[2] = var3[var4 * var2 + 2];
            mat4_.multiplyVec3(arg0, field_6540);
            var3[var4 * var2 + 0] = field_6540[0];
            var3[var4 * var2 + 1] = field_6540[1];
            var3[var4 * var2 + 2] = field_6540[2];
        }
    }

    // 858 obf: f.dgn.translate
    translate(arg0: number[]): void {
        const var1 = this.field_5895 * 4;
        const var2 = field_6545 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 858 obf: f.dgn.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_5895 * 4;
        const var2 = field_6545 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_6540[0] = var3[var4 * var2 + 0];
            field_6540[1] = var3[var4 * var2 + 1];
            field_6540[2] = var3[var4 * var2 + 2];
            quat4.multiplyVec3(arg0, field_6540);
            var3[var4 * var2 + 0] = field_6540[0];
            var3[var4 * var2 + 1] = field_6540[1];
            var3[var4 * var2 + 2] = field_6540[2];
        }
    }

    // 858 obf: f.dgn._dsg
    zoneAngle(arg0: number): void {
        const var1 = this.field_5895 * 4;
        const var2 = field_6545 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_6540[0] = var3[var4 * var2 + 0];
            field_6540[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_6540[2];
                var3[var4 * var2 + 2] = -field_6540[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_6540[0];
                var3[var4 * var2 + 2] = -field_6540[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_6540[2];
                var3[var4 * var2 + 2] = field_6540[0];
            }
        }
    }

    // 858 obf: f.dgn._hwp
    method_4655(
        arg0: number,
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4: number,
        arg5: number,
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
        const var1 = this.field_5895 * 4;
        const var2 = field_6545 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 1] = arg6(
                arg0,
                arg1,
                arg2,
                arg3,
                arg4,
                arg5,
                var3[var4 * var2 + 0],
                var3[var4 * var2 + 1],
                var3[var4 * var2 + 2]
            ) as number;
        }
    }

    // 858 obf: f.dgn._hwr
    method_4656(arg0: {
        // 858 obf: f._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 858 obf: f._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_5895 * 4;
        const var3 = field_6545 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_6545 + 40] === 1;

            if (var7 === 0) {
                var1 = 0;
            } else if (!var8) {
                var1 = arg0.primaryTextureInfoSlotIDs[var7];
            } else {
                var1 = arg0.secondaryTextureInfoSlotIDs[var7];
            }

            var5[var6 * var3 + 6] = var1;
        }
    }

    // 858 obf: f.dgn._cdp
    gatherDrawCommands(
        arg0: {
            // 858 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 858 obf: f.id
            id: number;
        },
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: unknown,
        arg10: unknown,
        arg11: unknown,
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: BillboardBatch,
        arg0: {
            // 858 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 858 obf: f.id
            id: number;
        },
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: unknown,
        arg10: unknown,
        arg11: unknown,
        arg12: unknown
    ): unknown {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_5693, method_5146);
        (var1 as { field_5905: BillboardBatch }).field_5905 = this;
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var4 = (var3 as { method_4460: () => unknown }).method_4460();
        (var1 as { field_5774: unknown }).field_5774 = arg1;
        (var1 as { field_5776: unknown }).field_5776 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_5906: unknown }).field_5906 = var4;
        (var1 as { field_5656: unknown }).field_5656 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_5652: {
                    // 858 obf: f.id
                    id: number;
                };
            }
        ).field_5652 = arg5;
        (var1 as { field_5653: unknown }).field_5653 = arg6;
        (var1 as { field_5662: unknown }).field_5662 = arg7;
        (var1 as { field_5873: unknown }).field_5873 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_5875: unknown }).field_5875 = arg10;
        (var1 as { field_5907: unknown }).field_5907 = arg11;
        (var1 as { field_5908: unknown }).field_5908 = arg12;
        return var1;
    }

    // 858 obf: f.dgn._cdt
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
                drawElements: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                UNSIGNED_SHORT: unknown;
            };

            // 858 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 858 obf: f._szw
            polygonMode: unknown;

            // 858 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 858 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 858 obf: f.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 858 obf: f._pes
            method_4613: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 858 obf: f._rh
            method_4641: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 858 obf: f._ri
            method_4642: (arg0: number[], arg1: Float32Array) => unknown;

            // 858 obf: f._kva
            method_4643: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 858 obf: f.dgn._cdt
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
                drawElements: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                UNSIGNED_SHORT: unknown;
            };

            // 858 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 858 obf: f._szw
            polygonMode: unknown;

            // 858 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 858 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 858 obf: f.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 858 obf: f._pes
            method_4613: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 858 obf: f._rh
            method_4641: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 858 obf: f._ri
            method_4642: (arg0: number[], arg1: Float32Array) => unknown;

            // 858 obf: f._kva
            method_4643: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean {
        const var1 = arg0.gl;
        if (this.alphaMode === AlphaMode.TESTED) {
            arg3.enable(EffectType.ALPHA_ENABLED);
        }
        const var2 = ShaderManager.getShader(arg2.id, arg3);
        const var3 = var2.getEffectList();
        if (arg3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) && !var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            return false;
        }
        const var4 = var3.method_4267(arg3);
        arg3 = var3;
        const var5 = arg0.getOESVaoExt();
        let var6 = this.field_5885[String(var3)];
        ShaderManager.bindShader(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_5885[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_5591.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_5575.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_5589.id));
                if (var3.isEnabled(EffectType.field_5464) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_5577.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.FLOAT, false, field_6545, 0);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, var1.FLOAT, false, field_6545, 16);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_5575.id), 4, var1.UNSIGNED_BYTE, true, field_6545, 32);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_5589.id), 1, var1.UNSIGNED_BYTE, false, field_6545, 36);
            if (var3.isEnabled(EffectType.field_5464) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.vertexAttribPointer(
                    var2.getAttributeLocation(ShaderElement.field_5577.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_6545,
                    40
                );
            }
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_5591.id), 4, var1.UNSIGNED_BYTE, false, field_6545, 44);
        }
        (arg4.method_4613 as ((arg0: typeof var2) => void) & typeof arg4.method_4613)(var2);
        var2.setUniform(ShaderElement.uModelMatrix, arg5);
        (
            TextureAtlasManager.bindTextureAtlases as ((
                arg0: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.bindTextureAtlases
        )(arg6 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_5464)) {
            var2.setUniform(ShaderElement.uBoneTransforms, arg8.method_4641(this.field_5897, -1, field_6542));
            var2.setUniform(ShaderElement.uLabelDeltas, arg8.method_4642(this.field_5899, field_6543));
            var2.setUniform(ShaderElement.uBillboardLabelTransforms, arg8.method_4643(this.field_5901, field_6544));
        }
        if (arg7 !== undefined) {
            var2.setUniform(ShaderElement.field_5544, arg7);
        } else {
            var2.setUniform(ShaderElement.field_5544, field_6541);
        }
        if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
            arg1.method_4491(EffectId.field_5672, var2);
        }
        if (var3.isEnabled(EffectType.ALPHA_ENABLED)) {
            var2.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.field_5839 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.batchRanges !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.batchRanges.length; var9++) {
                const var10 = this.batchRanges[var9];
                const var11 = arg9[var10.batchGroupId] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.polygonMode, var10.firstVertex - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.firstVertex - var7) / 3);
                    }
                    var7 = var10.batchCount;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.batchRanges.length - 1) {
                        var1.drawElements(arg0.polygonMode, var10.batchCount - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.batchCount - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.polygonMode, this.field_5895 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.incrementActiveBatchesCount();
            arg0.incrementTrianglesCount(this.field_5895 * 2);
        }
        if (var5 !== undefined) {
            var5.bindVertexArrayOES(null);
        }
        return var4;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: f.dgn.m
method_5145 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 858 obf: f.dgn.b
class BillboardBatchBInstanceImpl {
    // 858 obf: f.dgn.b._hwc
    field_5905:
        | {
              method_4625: (
                  arg0:
                      | {
                            getBlendState: () => unknown;
                            getDepthMask: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            setDepthMask: (arg0: boolean) => void;
                            method_4324: () => void;
                        }
                      | undefined,
                  arg1: undefined,
                  arg2: undefined,
                  arg3: unknown,
                  arg4: undefined,
                  arg5: undefined,
                  arg6: undefined,
                  arg7: undefined,
                  arg8: undefined,
                  arg9: undefined
              ) => void;
          }
        | undefined;
    // 858 obf: f.dgn.b._cco
    pointLightEffect: { method_4462: (arg0: undefined) => void } | undefined;
    // 858 obf: f.dgn.b._hws
    field_5906: undefined;
    // 858 obf: f.dgn.b._bi
    field_5656:
        | {
              getBlendState: () => unknown;
              getDepthMask: () => unknown;
              setBlendState: (arg0: boolean) => void;
              setDepthMask: (arg0: boolean) => void;
              method_4324: () => void;
          }
        | undefined;
    // 858 obf: f.dgn.b._hwu
    viewTransforms: undefined;
    // 858 obf: f.dgn.b._ewv
    field_5652: undefined;
    // 858 obf: f.dgn.b._ccr
    field_5662: undefined;
    // 858 obf: f.dgn.b._cct
    field_5873: undefined;
    // 858 obf: f.dgn.b._cac
    textureAtlasesInfo: undefined;
    // 858 obf: f.dgn.b._ccw
    field_5875: undefined;
    // 858 obf: f.dgn.b._hoh
    field_5907: undefined;
    // 858 obf: f.dgn.b._hwv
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

    // 858 obf: f.dgn.b.<init>
    constructor() {
        (BrowserRuntime.method_4258 as (arg0: BillboardBatchBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_5905 = undefined;
        this.pointLightEffect = undefined;
        this.field_5906 = undefined;
        this.field_5656 = undefined;
        this.viewTransforms = undefined;
        this.field_5652 = undefined;
        this.field_5662 = undefined;
        this.field_5873 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_5875 = undefined;
        this.field_5907 = undefined;
        this.field_5908 = undefined;
    }

    // 858 obf: f.dgn.b._cdf
    execute(): void {
        this.pointLightEffect!.method_4462(this.field_5906);
        const var1 = this.field_5656!.getBlendState();
        const var2 = this.field_5656!.getDepthMask();
        this.field_5656!.setBlendState(this.field_5774);
        this.field_5656!.setDepthMask(this.field_5776);
        this.field_5905!.method_4625(
            this.field_5656,
            this.viewTransforms,
            this.field_5652,
            this.field_5653,
            this.field_5662,
            this.field_5873,
            this.textureAtlasesInfo,
            this.field_5875,
            this.field_5907,
            this.field_5908
        );
        this.field_5656!.setDepthMask(var2 as boolean);
        this.field_5656!.setBlendState(var1 as boolean);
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

// 858 obf: f.dgn.h
const method_5146 = () => {
    return new BillboardBatchBInstanceImpl();
};
