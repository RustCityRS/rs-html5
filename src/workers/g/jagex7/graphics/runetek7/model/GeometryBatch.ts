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

// 783 obf: g.erd.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 783 obf: g.erd.m
let method_6963: (
    arg0: {
        // 783 obf: g._dsb
        field_8572: number | undefined;
    },
    arg1: {
        // 783 obf: g._dsb
        field_8572: number | undefined;
    }
) => number;

// 783 obf: g.erd.d
let field_9283: number;

// 783 obf: g.erd.g
const field_9284 = new Float32Array(3);
// 783 obf: g.erd.k
const field_9285 = new Float32Array(4);
// 783 obf: g.erd.l
const field_9286 = new EffectList();
// 783 obf: g.erd.c
const field_9287 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_9283 = 0; field_9283 < 12; field_9283++) {
    field_9287[field_9283] = AnimationConstants.boneMatrixBuffer[field_9283];
}
// 783 obf: g.erd.b
const field_9288 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_9283 = 0; field_9283 < 4; field_9283++) {
    field_9288[field_9283] = AnimationConstants.field_8488[field_9283];
}
// 783 obf: g.erd.a
let field_9289 = 0;
field_9289 += 12;
field_9289 += 4;
field_9289 += 4;
field_9289 += 4;
field_9289 += 8;
field_9289 += 8;
field_9289 += 4;
field_9289 += 1;
field_9289 += 2;
field_9289 += 1;
// 783 obf: g.erd
export class GeometryBatch {
    // 783 obf: g.erd._cab
    faceCount: number;
    // 783 obf: g.erd._sot
    private field_8698: number[] | undefined;
    // 783 obf: g.erd._sou
    field_8658: number;
    // 783 obf: g.erd._sov
    private field_8699:
        | {
              field_8669: number | undefined;
              field_8670: unknown;
              field_8671: number;
              field_8649: number;
              field_8672: number;
              field_8673: number;
              v: number;
              field_8674: number;
              field_8675: number;
              field_8676: number;
              field_8677: number;
              field_8678: number;
              field_8679: number;
              field_8680: number;
              field_8681: number;
              field_8682: number;
              field_8683: number;
              field_8684: number | undefined;
              field_8685: number;
              field_8686: number;
          }[][]
        | undefined;
    // 783 obf: g.erd._hvf
    field_8659: number;
    // 783 obf: g.erd._hvh
    field_8660: number[];
    // 783 obf: g.erd._sow
    field_8700: Int32Array | undefined;
    // 783 obf: g.erd._soy
    field_8661: number;
    // 783 obf: g.erd._spa
    field_8662: number[];
    // 783 obf: g.erd._dcd
    alphaMode!: number;
    // 783 obf: g.erd._dtm
    field_8220!: number;
    // 783 obf: g.erd._czt
    blendMode!: number;
    // 783 obf: g.erd._spc
    field_8663!: boolean;
    // 783 obf: g.erd._dsr
    field_8211!: boolean;
    // 783 obf: g.erd._dsp
    field_8210!: boolean;
    // 783 obf: g.erd._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 783 obf: g.erd._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 783 obf: g.erd._caf
    field_8664!: number;
    // 783 obf: g.erd._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 783 obf: g.erd._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 783 obf: g.erd._hvr
    field_8665!: number;
    // 783 obf: g.erd._cai
    field_8701!: Record<string, unknown>;
    // 783 obf: g.erd._hva
    field_8702: { field_8687: GeometryBatch; field_8572: number | undefined }[] | undefined;
    // 783 obf: g.erd._hvb
    field_8666: { field_8572: number; field_8667: number; field_8668: number }[] | undefined;
    // 783 obf: g.erd._hvn
    field_8703!: number;
    // 783 obf: g.erd._hvo
    field_8704!: number;

    // 783 obf: g.erd.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 783 obf: g._cab
            faceCount: number;
            // 783 obf: g._sou
            field_8658: number;
            // 783 obf: g._hvf
            field_8659: number;
            // 783 obf: g._hvh
            field_8660: number[];
            // 783 obf: g._soy
            field_8661: number;
            // 783 obf: g._spa
            field_8662: number[];
            // 783 obf: g._dcd
            alphaMode: number;
            // 783 obf: g._dtm
            field_8220: number;
            // 783 obf: g._czt
            blendMode: number;
            // 783 obf: g._spc
            field_8663: boolean;
            // 783 obf: g._dsr
            field_8211: boolean;
            // 783 obf: g._dsp
            field_8210: boolean;
            // 783 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 783 obf: g._caf
            field_8664: number;
            // 783 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 783 obf: g._hvr
            field_8665: number;
            // 783 obf: g._hvb
            field_8666: { field_8572: number; field_8667: number; field_8668: number }[];
        },
        arg5?: number,
        arg6?: AssetTransferBuffer
    ) {
        this.faceCount = 0;
        this.field_8698 = new Array<number>(0);
        this.field_8658 = 0;
        this.field_8699 = new Array<
            {
                field_8669: number | undefined;
                field_8670: unknown;
                field_8671: number;
                field_8649: number;
                field_8672: number;
                field_8673: number;
                v: number;
                field_8674: number;
                field_8675: number;
                field_8676: number;
                field_8677: number;
                field_8678: number;
                field_8679: number;
                field_8680: number;
                field_8681: number;
                field_8682: number;
                field_8683: number;
                field_8684: number | undefined;
                field_8685: number;
                field_8686: number;
            }[]
        >(0);
        this.field_8659 = 1;
        this.field_8660 = new Array<number>(0);
        this.field_8700 = undefined;
        this.field_8661 = 1;
        this.field_8662 = new Array<number>(0);

        this.field_8701 = {};
        this.field_8702 = undefined;
        this.field_8666 = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 783 obf: g.erd._bg
    init(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 783 obf: g._cab
            faceCount: number;
            // 783 obf: g._sou
            field_8658: number;
            // 783 obf: g._hvf
            field_8659: number;
            // 783 obf: g._hvh
            field_8660: number[];
            // 783 obf: g._soy
            field_8661: number;
            // 783 obf: g._spa
            field_8662: number[];
            // 783 obf: g._dcd
            alphaMode: number;
            // 783 obf: g._dtm
            field_8220: number;
            // 783 obf: g._czt
            blendMode: number;
            // 783 obf: g._spc
            field_8663: boolean;
            // 783 obf: g._dsr
            field_8211: boolean;
            // 783 obf: g._dsp
            field_8210: boolean;
            // 783 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 783 obf: g._caf
            field_8664: number;
            // 783 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 783 obf: g._hvr
            field_8665: number;
            // 783 obf: g._hvb
            field_8666: { field_8572: number; field_8667: number; field_8668: number }[];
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
            this.field_8220 = arg0.method_6211();
            this.blendMode = arg0.getBlendMode();
            this.field_8663 = arg0.method_6205() > 0;
            this.field_8211 = arg0.method_6475();
            this.field_8210 = arg0.method_6474();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_8220 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.field_8663 = false;
            this.field_8211 = false;
            this.field_8210 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_8658 = arg4.field_8658;
            this.field_8659 = arg4.field_8659;
            this.field_8660 = arg4.field_8660;
            this.field_8661 = arg4.field_8661;
            this.field_8662 = arg4.field_8662;
            this.alphaMode = arg4.alphaMode;
            this.field_8220 = arg4.field_8220;
            this.blendMode = arg4.blendMode;
            this.field_8663 = arg4.field_8663;
            this.field_8211 = arg4.field_8211;
            this.field_8210 = arg4.field_8210;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_8664 = arg4.field_8664;
            this.indexBufferData = arg4.indexBufferData;
            this.field_8665 = arg4.field_8665;
            this.field_8666 = arg4.field_8666;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.g2();
            this.field_8658 = arg6.g2();
            this.field_8659 = arg6.g2();
            this.field_8660 = [];
            for (let var1 = 0; var1 < this.field_8659 - 1; var1++) {
                this.field_8660[arg6.g2()] = arg6.g2();
            }
            this.field_8661 = arg6.g2();
            this.field_8662 = [];
            for (let var2 = 0; var2 < this.field_8661 - 1; var2++) {
                this.field_8662[arg6.g2()] = arg6.g2();
            }
            this.alphaMode = arg6.g1();
            this.field_8220 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_8703 = arg6.g1();
            this.field_8704 = arg6.g1();
            this.field_8663 = arg6.g1() === 1;
            this.field_8211 = arg6.g1() === 1;
            this.field_8210 = arg6.g1() === 1;
            const var3 = arg6.g2();
            if (var3 > 0) {
                this.field_8666 = new Array<{ field_8572: number; field_8667: number; field_8668: number }>(var3);
                for (let var4 = 0; var4 < this.field_8666.length; var4++) {
                    this.field_8666[var4] = {
                        field_8572: arg6.g4(),
                        field_8667: arg6.g4(),
                        field_8668: arg6.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.getAlphaMode();
            this.field_8220 = arg3.method_6211();
            this.blendMode = arg3.getBlendMode();
            this.field_8663 = arg3.method_6591();
            this.field_8211 = arg3.method_6475();
            this.field_8210 = arg3.method_6474();
            this.field_8702 = new Array(0);
            this.method_6594(arg3, arg5);
        } else {
            throw new Error('2944 ');
        }
    }

    // 783 obf: g.erd._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 783 obf: g.erd._spd
    method_6589(arg0: number): number {
        return this.field_8698![arg0];
    }

    // 783 obf: g.erd._spf
    method_6590(): number {
        return this.field_8658;
    }

    // 783 obf: g.erd._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 783 obf: g.erd._dvu
    method_6211(): number {
        return this.field_8220;
    }

    // 783 obf: g.erd._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 783 obf: g.erd._spg
    method_6591(): boolean {
        return this.field_8663;
    }

    // 783 obf: g.erd._rqt
    method_6475(): boolean {
        return this.field_8211;
    }

    // 783 obf: g.erd._rqs
    method_6474(): boolean {
        return this.field_8210;
    }

    // 783 obf: g.erd._hvy
    method_6592(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 783 obf: g.erd._hwa
    method_6593(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 783 obf: g.erd._hwb
    method_6594(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.getFaceCount();
        this.field_8658 += arg0.method_6590();
        this.field_8702!.push({
            field_8687: arg0,
            field_8572: arg1
        });
    }

    // 783 obf: g.erd._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_8658: number;
        field_8659: number;
        field_8660: number[];
        field_8661: number;
        field_8662: number[];
        alphaMode: number;
        field_8220: number;
        blendMode: number;
        field_8663: boolean;
        field_8211: boolean;
        field_8210: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_8664: number;
        indexBufferData: ArrayBuffer | undefined;
        field_8665: number;
        field_8666: { field_8572: number; field_8667: number; field_8668: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            faceCount: this.faceCount,
            field_8658: this.field_8658,
            field_8659: this.field_8659,
            field_8660: this.field_8660,
            field_8661: this.field_8661,
            field_8662: this.field_8662,
            alphaMode: this.alphaMode,
            field_8220: this.field_8220,
            blendMode: this.blendMode,
            field_8663: this.field_8663,
            field_8211: this.field_8211,
            field_8210: this.field_8210,
            arrayBufferData: var1,
            field_8664: this.field_8664,
            indexBufferData: var2,
            field_8665: this.field_8665,
            field_8666: this.field_8666
        };
    }

    // 783 obf: g.erd._dsf
    serializeToPacket(arg0: {
        // 783 obf: g._lhi
        p2: (arg0: number) => void;

        // 783 obf: g._lhh
        p1: (arg0: number) => void;

        // 783 obf: g._loz
        p4: (arg0: number) => void;

        // 783 obf: g._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.faceCount);
        arg0.p2(this.field_8658);
        arg0.p2(this.field_8659);
        for (let var1 = 0; var1 < this.field_8660.length; var1++) {
            if (this.field_8660[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_8660[var1]);
            }
        }
        arg0.p2(this.field_8661);
        for (let var2 = 0; var2 < this.field_8662.length; var2++) {
            if (this.field_8662[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_8662[var2]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_8220);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_8703);
        arg0.p1(this.field_8704);
        arg0.p1(this.field_8663 ? 1 : 0);
        arg0.p1(this.field_8211 ? 1 : 0);
        arg0.p1(this.field_8210 ? 1 : 0);
        if (this.field_8666 !== undefined) {
            arg0.p2(this.field_8666.length);
            for (let var3 = 0; var3 < this.field_8666.length; var3++) {
                arg0.p4(this.field_8666[var3].field_8572);
                arg0.p4(this.field_8666[var3].field_8667);
                arg0.p4(this.field_8666[var3].field_8668);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 783 obf: g.erd._hwe
    method_6595(): boolean {
        if (this.field_8659 > 1 || this.field_8661 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 783 obf: g.erd._hwg
    method_6596(): number {
        return this.field_8664 + this.field_8665;
    }

    // 783 obf: g.erd._hwi
    method_6597(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_8663 !== arg0.method_6591()) {
            return false;
        }
        if (this.field_8211 !== arg0.method_6475()) {
            return false;
        }
        if (this.field_8210 !== arg0.method_6474()) {
            return false;
        }
        if ((this.faceCount + arg0.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_8220 !== arg0.method_6211()) {
            return false;
        }
        return true;
    }

    // 783 obf: g.erd._hwj
    method_6598(): void {
        this.field_8702!.sort(method_6963);
        this.arrayBufferData = new ArrayBuffer(this.field_8658 * field_9289);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_8702!.length; var7++) {
            const var8 = this.field_8702![var7].field_8687;
            const var9 = this.field_8702![var7].field_8572;
            const buffer = var8.method_6593();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_9289;
            if (var9 !== undefined && (var7 === 0 || this.field_8702![var7 - 1].field_8572 !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_8702!.length - 1 || this.field_8702![var7 + 1].field_8572 !== var9)) {
                if (this.field_8666 === undefined) {
                    this.field_8666 = new Array<{ field_8572: number; field_8667: number; field_8668: number }>(0);
                }
                this.field_8666.push({
                    field_8572: var9,
                    field_8667: var5,
                    field_8668: var4
                });
            }
            const buffer2 = var8.method_6592();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_8659 = 1;
        this.field_8660 = [];
        this.field_8661 = 1;
        this.field_8662 = [];
        this.field_8702 = undefined;
    }

    // 783 obf: g.erd._spj
    method_6599(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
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
            if (this.field_8663 !== arg1.method_6205() > 0) {
                return false;
            }
            if (this.field_8211 !== arg1.method_6475()) {
                return false;
            }
            if (this.field_8210 !== arg1.method_6474()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_8220 !== arg1.method_6211()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_8660[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_8660[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_8660[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_8659 + var1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_8662[arg3] === undefined && this.field_8661 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_8698!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_8660[arg2[0]] === undefined) {
                this.field_8660[arg2[0]] = this.field_8659++;
            }
            if (arg2[1] !== undefined && this.field_8660[arg2[1]] === undefined) {
                this.field_8660[arg2[1]] = this.field_8659++;
            }
            if (arg2[2] !== undefined && this.field_8660[arg2[2]] === undefined) {
                this.field_8660[arg2[2]] = this.field_8659++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_8662[arg3] === undefined) {
                this.field_8662[arg3] = this.field_8661++;
            }
        }
        return true;
    }

    // 783 obf: g.erd._spl
    method_6600(arg0: {
        // 783 obf: g._gmu
        method_6571: () => unknown;

        // 783 obf: g._pii
        method_6572: (arg0: unknown) => number;
    }): void {
        if (arg0.method_6571()) {
            this.field_8698!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_6572(arg0_2) - arg0.method_6572(arg1);
            });
        }
    }

    // 783 obf: g.erd._spn
    method_6601(
        arg0: {
            // 783 obf: g._gms
            method_6573: (arg0: number) => number | undefined;

            // 783 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 783 obf: g._gmq
            method_6574: (arg0: number) => boolean;

            // 783 obf: g._gmo
            method_6575: (arg0: number, arg1: Material | undefined) => number;

            // 783 obf: g._gmp
            method_6576: (arg0: number) => boolean;

            // 783 obf: g._glz
            method_6577: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 783 obf: g._gmb
            method_6578: (arg0: number, arg1: Float32Array) => void;

            // 783 obf: g._bib
            method_6565: (arg0: number) => number;

            // 783 obf: g._glx
            method_6579: (arg0: number, arg1: number) => number;

            // 783 obf: g._glq
            method_6580: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_8697: Float32Array; count: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_8698!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_8698!.length; var7++) {
            const var8 = this.field_8698![var7];
            const var9 = arg0.method_6573(var8);
            const var10 = arg0.getFaceMaterial(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.getMaterial(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_6198();
                    var12 = var3.method_6199();
                    if (arg3 !== undefined) {
                        if (var3.method_6218()) {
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
                        if (var3.method_6219()) {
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

            if (arg0.method_6574(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_6575(var8, var3);
            }
            const var17 = arg0.method_6576(var8);
            arg1[var8] = arg0.method_6577(var8);
            arg0.method_6578(var8, var6);
            const var18 = arg0.method_6565(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.getRepeatS() === TextureWrapMode.CLAMP || var3.getRepeatS() === TextureWrapMode.field_8401 ? 1 : 0;
                var21 = var3.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                var20 = var3.getRepeatT() === TextureWrapMode.CLAMP || var3.getRepeatT() === TextureWrapMode.field_8401 ? 1 : 0;
                var22 = var3.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                var23 = var3.method_6205();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_6579(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_8697: vec3.create(arg1[var8] as number[] | Float32Array<ArrayBufferLike> | undefined),
                        count: 1
                    };
                } else {
                    vec3.add(arg2[var25].field_8697, arg1[var8] as number[] | Float32Array<ArrayBufferLike>);
                    arg2[var25].count++;
                }
                const var26 = arg0.method_6580(var25);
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
                let var31 = this.field_8699![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_8699![var25] = var31 = new Array<{
                        // 783 obf: g._spq
                        field_8669: number | undefined;
                        // 783 obf: g._sps
                        field_8670: unknown;
                        // 783 obf: g._spu
                        field_8671: number;
                        // 783 obf: g._bii
                        field_8649: number;
                        // 783 obf: g._spv
                        field_8672: number;
                        // 783 obf: g._gmc
                        field_8673: number;
                        // 783 obf: g._gmd
                        v: number;
                        // 783 obf: g._spw
                        field_8674: number;
                        // 783 obf: g._spx
                        field_8675: number;
                        // 783 obf: g._spz
                        field_8676: number;
                        // 783 obf: g._sqa
                        field_8677: number;
                        // 783 obf: g._sqb
                        field_8678: number;
                        // 783 obf: g._sqc
                        field_8679: number;
                        // 783 obf: g._sqd
                        field_8680: number;
                        // 783 obf: g._sqf
                        field_8681: number;
                        // 783 obf: g._sqg
                        field_8682: number;
                        // 783 obf: g._sqi
                        field_8683: number;
                        // 783 obf: g._sqk
                        field_8684: number | undefined;
                        // 783 obf: g._sql
                        field_8685: number;
                        // 783 obf: g._hlt
                        field_8686: number;
                    }>(0);
                    var30 = this.field_8658++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_8670 === var9 && var34.field_8671 === var10 && var34.field_8674 === var19 && var34.field_8675 === var20 && var34.field_8676 === var21 && var34.field_8677 === var22 && var34.field_8673 === var27 && var34.v === var28 && var34.field_8649 === var2 && var34.field_8672 === var18 && var34.field_8684 === var29 && var34.field_8685 === var26 && var34.field_8686 === var23) {
                            var30 = var34.field_8669;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_8658++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_8669: var30,
                        field_8670: var9,
                        field_8671: var10,
                        field_8649: var2,
                        field_8672: var18,
                        field_8673: var27,
                        v: var28,
                        field_8674: var19,
                        field_8675: var20,
                        field_8676: var21,
                        field_8677: var22,
                        field_8678: var13,
                        field_8679: var14,
                        field_8680: var15,
                        field_8681: var1,
                        field_8682: var11,
                        field_8683: var12,
                        field_8684: var29,
                        field_8685: var26,
                        field_8686: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 783 obf: g.erd._hwm
    method_6602(
        arg0: {
            // 783 obf: g._gll
            method_6581: (arg0: number) => number;

            // 783 obf: g._gln
            method_6582: (arg0: number) => number;

            // 783 obf: g._glp
            method_6583: (arg0: number) => number;

            // 783 obf: g._bhz
            method_6564: (arg0: number) => number;
        },
        arg1: { field_8697: unknown }[],
        arg2: unknown[],
        arg3: number[],
        arg4: number[]
    ): void;
    method_6602(
        this: GeometryBatch,
        arg0: {
            // 783 obf: g._gll
            method_6581: (arg0: number) => number;

            // 783 obf: g._gln
            method_6582: (arg0: number) => number;

            // 783 obf: g._glp
            method_6583: (arg0: number) => number;

            // 783 obf: g._bhz
            method_6564: (arg0: number) => number;
        },
        arg1: { field_8697: number[] }[],
        arg2: number[][],
        arg3: number[],
        arg4: number[]
    ): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_8658 * field_9289);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_8699!.length; var7++) {
            const var8 = this.field_8699![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_8669! * field_9289;
                let var12 = var11 / 4;
                const var13 = arg0.method_6581(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_6582(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_6583(var7);
                var3[var12++] = var15;

                if (var10.field_8684! > -1) {
                    var1 = arg2[var10.field_8684!];
                } else {
                    var1 = arg1[var7].field_8697;
                }
                this.method_6603(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.field_8686;
                var11 = 4 * var12++;

                if (var10.field_8649 !== undefined) {
                    var2 = var10.field_8649;
                } else {
                    var2 = var10.field_8685;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.field_8673;
                var3[var12++] = var10.v;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_8678;
                var4[var16++] = var10.field_8681;
                let var17 = var10.field_8682 * 8192;
                var17 += 32768;
                let var18 = var10.field_8683 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_8674;
                var6[var11++] = var10.field_8675;
                var6[var11++] = var10.field_8676;
                var6[var11++] = var10.field_8677;
                var6[var11++] = var10.field_8679;
                if (arg0.method_6564(var7) !== undefined) {
                    var6[var11++] = this.field_8660[arg0.method_6564(var7)];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_8672 !== undefined) {
                    var6[var11++] = this.field_8662[var10.field_8672];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_9289 !== 0) {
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
        this.field_8698 = undefined;
        this.field_8699 = undefined;
    }

    // 783 obf: g.erd._sqm
    method_6603(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 783 obf: g.erd._ccj
    uploadState(arg0: {
        // 783 obf: g.gl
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
        this.field_8664 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_8665 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 783 obf: g.erd._kb
    destroy(arg0?: {
        // 783 obf: g._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 783 obf: g.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_8701) {
                    var1.deleteVertexArrayOES(this.field_8701[var2]);
                }
                this.field_8701 = {};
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

    // 783 obf: g.erd.transform
    transform(arg0: number[] | Float32Array | undefined): void {
        const var1 = field_9289 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8658; var3++) {
            field_9284[0] = var2[var3 * var1 + 0];
            field_9284[1] = var2[var3 * var1 + 1];
            field_9284[2] = var2[var3 * var1 + 2];
            mat4_.multiplyVec3(arg0 as number[] | Float32Array<ArrayBufferLike>, field_9284);
            var2[var3 * var1 + 0] = field_9284[0];
            var2[var3 * var1 + 1] = field_9284[1];
            var2[var3 * var1 + 2] = field_9284[2];
        }
    }

    // 783 obf: g.erd.translate
    translate(arg0: number[]): void {
        const var1 = field_9289 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8658; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 783 obf: g.erd.rotate
    rotate(arg0: number[] | Float32Array, arg1: boolean): void {
        const var1 = field_9289 / 4;
        const var2 = field_9289 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_8658; var5++) {
            field_9284[0] = var3[var5 * var1 + 0];
            field_9284[1] = var3[var5 * var1 + 1];
            field_9284[2] = var3[var5 * var1 + 2];
            quat4.multiplyVec3(arg0, field_9284);
            var3[var5 * var1 + 0] = field_9284[0];
            var3[var5 * var1 + 1] = field_9284[1];
            var3[var5 * var1 + 2] = field_9284[2];
            if (arg1) {
                field_9284[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_9284[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_9284[2] = 0;
                const var6 = vec3.dot(field_9284, field_9284);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_9284[0] *= var7;
                field_9284[1] *= var7;
                field_9284[2] = 1 - var6 / 2;
                quat4.multiplyVec3(arg0, field_9284);
                this.method_6603(var4, var5 * var2 + 6, field_9284[0], field_9284[1], field_9284[2]);
            }
        }
    }

    // 783 obf: g.erd._dsg
    zoneAngle(arg0: number, arg1: boolean): void {
        const var1 = field_9289 / 4;
        const var2 = field_9289 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_8658; var5++) {
            field_9284[0] = var3[var5 * var1 + 0];
            field_9284[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_9284[2];
                var3[var5 * var1 + 2] = -field_9284[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_9284[0];
                var3[var5 * var1 + 2] = -field_9284[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_9284[2];
                var3[var5 * var1 + 2] = field_9284[0];
            }

            if (arg1) {
                field_9284[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_9284[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_9284[2] = 0;
                const var6 = vec3.dot(field_9284, field_9284);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_9284[0] *= var7;
                field_9284[1] *= var7;
                field_9284[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_9284[2];
                    field_9284[2] = -field_9284[0];
                    field_9284[0] = var8;
                } else if (arg0 == 2) {
                    field_9284[0] = -field_9284[0];
                    field_9284[2] = -field_9284[2];
                } else if (arg0 == 3) {
                    const var9 = -field_9284[2];
                    field_9284[2] = field_9284[0];
                    field_9284[0] = var9;
                }

                this.method_6603(var4, var5 * var2 + 6, field_9284[0], field_9284[1], field_9284[2]);
            }
        }
    }

    // 783 obf: g.erd._hwp
    method_6604(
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
    method_6604(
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
        const var1 = field_9289 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8658; var3++) {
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

    // 783 obf: g.erd._hwr
    method_6605(arg0: {
        // 783 obf: g._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 783 obf: g._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_9289 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_8658; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_9289 + 44] === 1;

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

    // 783 obf: g.erd._cdp
    gatherDrawCommands(
        arg0: {
            // 783 obf: g._gyx
            method_6584: () => number;
            // 783 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 783 obf: g.id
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
            // 783 obf: g._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: GeometryBatch,
        arg0: {
            // 783 obf: g._gyx
            method_6584: () => number;
            // 783 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 783 obf: g.id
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
            // 783 obf: g._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_9286.reset();
        arg4.copyState(field_9286);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_8534;
        if ((field_9286.isEnabled(EffectType.field_8348) || field_9286.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_9286.isEnabled(EffectType.DISTANCE_FOG) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.isModifiesAlpha()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_8535;
        }
        if (this.field_8210 || !arg2.method_6439()) {
            field_9286.disable(EffectType.field_8337);
            field_9286.disable(EffectType.field_8338);
            field_9286.disable(EffectType.SPECULAR_LIGHTING);
            field_9286.disable(EffectType.POINT_LIGHTING);
            field_9286.disable(EffectType.SHADOW_MAP);
            field_9286.enable(EffectType.field_8339);
        }
        if ((field_9286.isEnabled(EffectType.field_8348) || field_9286.isEnabled(EffectType.TEXTURE_ATLAS)) && field_9286.isDisabled(EffectType.field_8354) && field_9286.isDisabled(EffectType.field_8349)) {
            if (this.field_8663 === true) {
                if (field_9286.isEnabled(EffectType.field_8338)) {
                    field_9286.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_9286.enable(EffectType.field_8358);
                }
            }
            if (this.field_8211) {
                if (arg2.isEffectEnabled(EffectId.field_8385)) {
                    field_9286.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_9286.enable(EffectType.field_8358);
                }
            }
        }
        const var3 = this.field_8220;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_9286.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_9286.enable(EffectType.field_8357);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_9286);
        const var5 = var4.getEffectList();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_8402, method_6964);
        const var7 = EffectManager.getEffectState();
        const var8 = var7!.getEffect(EffectId.POINTLIGHT);
        const var9 = var8.method_6412();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_6584();
        }
        (var6 as { field_8364: boolean }).field_8364 = var1;
        (var6 as { field_8365: number }).field_8365 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_8363: unknown }).field_8363 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_8687: GeometryBatch }).field_8687 = this;
        (var6 as { pointLightEffect: unknown }).pointLightEffect = var8;
        (var6 as { field_8688: unknown }).field_8688 = var9;
        (var6 as { field_8689: unknown }).field_8689 = var4;
        (var6 as { field_8690: boolean }).field_8690 = var1;
        (var6 as { field_8390: unknown }).field_8390 = arg1;
        (var6 as { priority: number }).priority = var2;
        (
            var6 as {
                viewTransforms: {
                    // 783 obf: g._rxz
                    method_6439: () => unknown;

                    // 783 obf: g._ryh
                    isEffectEnabled: (arg0: number) => unknown;
                };
            }
        ).viewTransforms = arg2;
        (
            var6 as {
                field_8528: {
                    // 783 obf: g.id
                    id: number;
                };
            }
        ).field_8528 = arg3;
        (var6 as { field_8220: number }).field_8220 = var3;
        (var6 as { field_8483: unknown }).field_8483 = arg5;
        (var6 as { field_8691: unknown }).field_8691 = arg6;
        (var6 as { field_8692: unknown }).field_8692 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_8693: number[] }).field_8693 = arg9;
        (var6 as { field_8694: unknown }).field_8694 = arg10;
        (
            var6 as {
                field_8695: {
                    // 783 obf: g._rm
                    isModifiesAlpha: () => boolean;
                };
            }
        ).field_8695 = arg11;
        (var6 as { field_8696: unknown }).field_8696 = arg12;
        return var6;
    }

    // 783 obf: g.erd._cdt
    method_6606(
        arg0: {
            // 783 obf: g.gl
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

            // 783 obf: g._dkc
            setBlendState: (arg0: boolean) => void;

            // 783 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 783 obf: g._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 783 obf: g._dkx
            getViewportSize: () => unknown;
            // 783 obf: g._szw
            polygonMode: unknown;

            // 783 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 783 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: {
            // 783 obf: g._rxz
            method_6439: () => boolean;

            // 783 obf: g._ryh
            isEffectEnabled: (arg0: number) => boolean;

            // 783 obf: g._rxy
            method_6372: (arg0: {
                // 783 obf: g._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 783 obf: g._ryi
            method_6445: (
                arg0: number,
                arg1: {
                    // 783 obf: g._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 783 obf: g._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6394: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg2: {
            // 783 obf: g.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 783 obf: g._pes
            method_6585: (
                arg0: {
                    // 783 obf: g._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 783 obf: g._nky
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
            // 783 obf: g._rm
            isModifiesAlpha: () => boolean;

            // 783 obf: g._rh
            method_6586: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 783 obf: g._ri
            method_6587: (arg0: number[], arg1: Float32Array) => void;
        },
        arg11: number[]
    ): boolean {
        field_9286.reset();
        arg3.copyState(field_9286);
        let var1 = false;
        if ((field_9286.isEnabled(EffectType.field_8348) || field_9286.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_9286.isEnabled(EffectType.DISTANCE_FOG) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.isModifiesAlpha()))) {
            var1 = true;
        }
        if (this.field_8210 || !arg1.method_6439()) {
            field_9286.disable(EffectType.field_8337);
            field_9286.disable(EffectType.field_8338);
            field_9286.disable(EffectType.SPECULAR_LIGHTING);
            field_9286.disable(EffectType.POINT_LIGHTING);
            field_9286.disable(EffectType.SHADOW_MAP);
            field_9286.enable(EffectType.field_8339);
        }
        if ((field_9286.isEnabled(EffectType.field_8348) || field_9286.isEnabled(EffectType.TEXTURE_ATLAS)) && field_9286.isDisabled(EffectType.field_8349) && field_9286.isDisabled(EffectType.field_8354)) {
            if (this.field_8663 === true) {
                if (field_9286.isEnabled(EffectType.field_8338)) {
                    field_9286.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_9286.enable(EffectType.field_8358);
                }
            }
            if (this.field_8211) {
                if (arg1.isEffectEnabled(EffectId.field_8385)) {
                    field_9286.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_9286.enable(EffectType.field_8358);
                }
            }
        }
        const var2 = this.field_8220;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_9286.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_9286.enable(EffectType.field_8357);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_9286);
        const var4 = var3.getEffectList();
        const var5 = var4.method_6237(field_9286);
        (
            this.method_6588 as ((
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
                typeof this.method_6588
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 783 obf: g.erd._sqq
    method_6607(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_8660.length; var2++) {
            if (this.field_8660[var2] !== undefined) {
                var1++;
            }
        }
        this.field_8700 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_8660.length; var4++) {
            if (this.field_8660[var4] == undefined) {
                continue;
            }
            this.field_8700[var3++] = var4;
            this.field_8700[var3++] = this.field_8660[var4];
        }
        (this.field_8660 as number[] & { field_8700: Int32Array<ArrayBufferLike> }).field_8700 = this.field_8700;
    }

    // 783 obf: g.erd._sqs
    method_6608(
        arg0: {
            // 783 obf: g._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 783 obf: g._rxy
            method_6372: (arg0: {
                // 783 obf: g._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 783 obf: g._ryi
            method_6445: (
                arg0: number,
                arg1: {
                    // 783 obf: g._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 783 obf: g._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6394: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_8340)) {
        } else if (arg1.isEnabled(EffectType.field_8354)) {
        } else if (arg1.isEnabled(EffectType.field_8349)) {
        } else {
            if ((!arg1.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg1.isEnabled(EffectType.field_8337)) || arg1.isEnabled(EffectType.field_8338)) {
                arg2.method_6372(arg0);
            }
            if (arg1.isEnabled(EffectType.POINT_LIGHTING)) {
                arg2.method_6445(EffectId.POINTLIGHT, arg0);
            }
            if (arg1.isEnabled(EffectType.SHADOW_MAP)) {
                const var1 = arg2.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg0.setUniform(ShaderElement.uSunlightViewMatrix, var1.geSuntLightViewMatrix());
                var1.method_6394(arg0);
            }
            if (arg1.isEnabled(EffectType.DISTANCE_FOG)) {
                arg2.method_6445(EffectId.field_8407, arg0);
            }
            if (arg1.isEnabled(EffectType.field_8341)) {
                arg2.method_6445(EffectId.field_8410, arg0);
            }
            if (arg1.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg2.method_6445(EffectId.LIGHT_SCATTERING, arg0);
            }
            if (arg1.isEnabled(EffectType.field_8342)) {
                arg2.method_6445(EffectId.field_8342, arg0);
            }
            if (arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                arg2.method_6445(EffectId.field_8385, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_8345)) {
            arg0.setUniform(ShaderElement.field_8277, ReflectionManager.method_6489());
        }
    }

    // 783 obf: g.erd._squ
    method_6609(
        arg0: {
            // 783 obf: g._nky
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
        if (arg1.isEnabled(EffectType.field_8340) || (!arg1.isEnabled(EffectType.field_8354) && !arg1.isEnabled(EffectType.field_8349) && (arg1.isEnabled(EffectType.field_8337) || arg1.isEnabled(EffectType.field_8338) || arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            arg0.setUniform(ShaderElement.field_8231, arg4);
        }
        if (arg1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0_2: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(arg2 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, arg0);
            arg0.setUniform(ShaderElement.field_8241, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_8348)) {
            if (arg6 !== undefined) {
                arg0.setUniform(ShaderElement.field_8289, arg6);
            } else {
                arg0.setUniform(ShaderElement.field_8289, field_9285);
            }
        }
    }

    // 783 obf: g.erd._sqw
    method_6610(
        arg0: {
            // 783 obf: g._nky
            setUniform: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 783 obf: g._rh
            method_6586: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 783 obf: g._ri
            method_6587: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_8343)) {
            if (this.field_8660 !== undefined && this.field_8700 === undefined) {
                this.method_6607();
            }
            if (this.field_8659 > 1) {
                arg2.method_6586(this.field_8660, -1, field_9287);
            }
            arg0.setUniform(ShaderElement.uBoneTransforms, field_9287);
            if (arg1.isEnabled(EffectType.field_8348)) {
                if (this.field_8661 > 1) {
                    arg2.method_6587(this.field_8662, field_9288);
                }
                arg0.setUniform(ShaderElement.uLabelDeltas, field_9288);
            }
        }
    }

    // 783 obf: g.erd._sqy
    method_6611(
        arg0: {
            // 783 obf: g._nky
            setUniform: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.ALPHA_ENABLED)) {
            arg0.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 783 obf: g.erd._cdu
    method_6588(
        arg0: {
            // 783 obf: g._nkh
            getAttributeLocation: (arg0: number) => number;

            // 783 obf: g._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 783 obf: g.gl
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

            // 783 obf: g._dkc
            setBlendState: (arg0: boolean) => void;

            // 783 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 783 obf: g._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 783 obf: g._dkx
            getViewportSize: () => unknown;
            // 783 obf: g._szw
            polygonMode: unknown;

            // 783 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 783 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg3: {
            // 783 obf: g._rxy
            method_6372: (arg0: {
                // 783 obf: g._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 783 obf: g._ryi
            method_6445: (
                arg0: number,
                arg1: {
                    // 783 obf: g._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 783 obf: g._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6394: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 783 obf: g.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 783 obf: g._pes
            method_6585: (
                arg0: {
                    // 783 obf: g._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 783 obf: g._nky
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
            // 783 obf: g._rh
            method_6586: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 783 obf: g._ri
            method_6587: (arg0: number[], arg1: Float32Array) => void;
        },
        arg14?: number[]
    ): void {
        const var1 = arg2.gl;
        arg2.setBlendState(arg1);
        const var2 = arg2.getOESVaoExt();
        let var3 = this.field_8701[String(arg5)];
        (ShaderManager.bindShader as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_8701[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.incrementEnabledVAttAttrCount();
                var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (arg5.isEnabled(EffectType.field_8340)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8319.id));
                } else if (arg5.isEnabled(EffectType.field_8354)) {
                } else if (arg5.isEnabled(EffectType.field_8349)) {
                } else if (arg5.isEnabled(EffectType.field_8337) || arg5.isEnabled(EffectType.field_8338) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8319.id));
                    if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        arg2.incrementEnabledVAttAttrCount();
                        var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8335.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_8348)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8320.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8324.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8334.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_8343)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8321.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_9289, 0);
            if (arg5.isEnabled(EffectType.field_8343)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8321.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9289,
                    44
                );
            }
            if (arg5.isEnabled(EffectType.field_8340)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8319.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9289,
                    12
                );
            } else if (arg5.isEnabled(EffectType.field_8354)) {
            } else if (arg5.isEnabled(EffectType.field_8349)) {
            } else if (arg5.isEnabled(EffectType.field_8337) || arg5.isEnabled(EffectType.field_8338) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8319.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9289,
                    12
                );
                if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_8335.id), 1, var1.FLOAT, false, field_9289, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_8348)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8320.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    true,
                    field_9289,
                    20
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_8324.id), 2, var1.FLOAT, false, field_9289, 24);
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                    4,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9289,
                    32
                );
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8334.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9289,
                    40
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_8343)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8321.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9289,
                    44
                );
            }
        }
        arg7.method_6585(arg0, arg5);
        this.method_6608(arg0, arg5, arg3, arg2.getViewportSize());
        this.method_6609(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_6610(arg0, arg5, arg13);
        this.method_6611(arg0, arg5, arg6);
        if (arg14 !== undefined && this.field_8666 !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.field_8666.length; var6++) {
                const var7 = this.field_8666[var6];
                const var8 = arg14[var7.field_8572] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.polygonMode, var7.field_8667 - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.field_8667 - var4) / 3);
                    }
                    var4 = var7.field_8668;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.field_8666.length - 1) {
                        var1.drawElements(arg2.polygonMode, var7.field_8668 - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.field_8668 - var4) / 3);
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

// 783 obf: g.erd.m
method_6963 = (arg0, arg1): number => {
    if (arg0.field_8572 === undefined) {
        return -1;
    }
    if (arg1.field_8572 === undefined) {
        return 1;
    }
    return arg0.field_8572 - arg1.field_8572;
};
// 783 obf: g.erd.h
class GeometryBatchHInstanceImpl {
    // 783 obf: g.erd.h._sph
    field_8687:
        | {
              method_6588: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_6336: () => void } | undefined,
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
    // 783 obf: g.erd.h._cco
    pointLightEffect: { method_6414: (arg0: undefined) => void } | undefined;
    // 783 obf: g.erd.h._hws
    field_8688: undefined;
    // 783 obf: g.erd.h._cdc
    field_8689: undefined;
    // 783 obf: g.erd.h._sqn
    field_8690: undefined;
    // 783 obf: g.erd.h._bi
    field_8390: { method_6336: () => void } | undefined;
    // 783 obf: g.erd.h._hwu
    viewTransforms: undefined;
    // 783 obf: g.erd.h._ewv
    field_8528: undefined;
    // 783 obf: g.erd.h._dtm
    field_8220: undefined;
    // 783 obf: g.erd.h._ccr
    field_8483: undefined;
    // 783 obf: g.erd.h._cct
    field_8691: undefined;
    // 783 obf: g.erd.h._ccu
    field_8692: undefined;
    // 783 obf: g.erd.h._cac
    textureAtlasesInfo: undefined;
    // 783 obf: g.erd.h._ccw
    field_8693: undefined;
    // 783 obf: g.erd.h._sqo
    field_8694: undefined;
    // 783 obf: g.erd.h._hoh
    field_8695: undefined;
    // 783 obf: g.erd.h._hwv
    field_8696: undefined;
    // 783 obf: g.enc._ccl
    shaderTypeID: unknown;
    // 783 obf: g.enc._cdr
    drawEyeDepth!: number;
    // 783 obf: g.enc._ewx
    field_8363: unknown;
    // 783 obf: g.enc._fem
    field_8364!: boolean;
    // 783 obf: g.enc._fen
    field_8365!: number;
    // 783 obf: g.enc._fep
    field_8366!: boolean;

    // 783 obf: g.erd.h.<init>
    constructor() {
        (BrowserRuntime.method_6178 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_8687 = undefined;
        this.pointLightEffect = undefined;
        this.field_8688 = undefined;
        this.field_8689 = undefined;
        this.field_8690 = undefined;
        this.field_8390 = undefined;
        this.viewTransforms = undefined;
        this.field_8528 = undefined;
        this.field_8220 = undefined;
        this.field_8483 = undefined;
        this.field_8691 = undefined;
        this.field_8692 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_8693 = undefined;
        this.field_8694 = undefined;
        this.field_8695 = undefined;
        this.field_8696 = undefined;
    }

    // 783 obf: g.erd.h._cdf
    execute(): void {
        this.pointLightEffect!.method_6414(this.field_8688);
        this.field_8687!.method_6588(
            this.field_8689,
            this.field_8690,
            this.field_8390,
            this.viewTransforms,
            this.field_8528,
            this.field_8363,
            this.field_8220,
            this.field_8483,
            this.field_8691,
            this.field_8692,
            this.textureAtlasesInfo,
            this.field_8693,
            this.field_8694,
            this.field_8695,
            this.field_8696
        );
        this.field_8390!.method_6336();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8169', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 783 obf: g.erd.e
const method_6964 = () => {
    return new GeometryBatchHInstanceImpl();
};
