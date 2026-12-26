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

// 854 obf: g.erd.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 854 obf: g.erd.m
let method_7186: (
    arg0: {
        // 854 obf: g._dsb
        field_8886: number | undefined;
    },
    arg1: {
        // 854 obf: g._dsb
        field_8886: number | undefined;
    }
) => number;

// 854 obf: g.erd.d
let field_9602: number;

// 854 obf: g.erd.g
const field_9603 = new Float32Array(3);
// 854 obf: g.erd.k
const field_9604 = new Float32Array(4);
// 854 obf: g.erd.l
const field_9605 = new EffectList();
// 854 obf: g.erd.c
const field_9606 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_9602 = 0; field_9602 < 12; field_9602++) {
    field_9606[field_9602] = AnimationConstants.boneMatrixBuffer[field_9602];
}
// 854 obf: g.erd.b
const field_9607 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_9602 = 0; field_9602 < 4; field_9602++) {
    field_9607[field_9602] = AnimationConstants.field_8802[field_9602];
}
// 854 obf: g.erd.a
let field_9608 = 0;
field_9608 += 12;
field_9608 += 4;
field_9608 += 4;
field_9608 += 4;
field_9608 += 8;
field_9608 += 8;
field_9608 += 4;
field_9608 += 1;
field_9608 += 2;
field_9608 += 1;
// 854 obf: g.erd
export class GeometryBatch {
    // 854 obf: g.erd._cab
    faceCount: number;
    // 854 obf: g.erd._sot
    private field_9012: number[] | undefined;
    // 854 obf: g.erd._sou
    field_8972: number;
    // 854 obf: g.erd._sov
    private field_9013:
        | {
              field_8983: number | undefined;
              field_8984: unknown;
              field_8985: number;
              field_8963: number;
              field_8986: number;
              field_8987: number;
              v: number;
              field_8988: number;
              field_8989: number;
              field_8990: number;
              field_8991: number;
              field_8992: number;
              field_8993: number;
              field_8994: number;
              field_8995: number;
              field_8996: number;
              field_8997: number;
              field_8998: number | undefined;
              field_8999: number;
              field_9000: number;
          }[][]
        | undefined;
    // 854 obf: g.erd._hvf
    field_8973: number;
    // 854 obf: g.erd._hvh
    field_8974: number[];
    // 854 obf: g.erd._sow
    field_9014: Int32Array | undefined;
    // 854 obf: g.erd._soy
    field_8975: number;
    // 854 obf: g.erd._spa
    field_8976: number[];
    // 854 obf: g.erd._dcd
    alphaMode!: number;
    // 854 obf: g.erd._dtm
    field_8536!: number;
    // 854 obf: g.erd._dbe
    blendMode!: number;
    // 854 obf: g.erd._spc
    field_8977!: boolean;
    // 854 obf: g.erd._dsr
    field_8527!: boolean;
    // 854 obf: g.erd._dsp
    field_8526!: boolean;
    // 854 obf: g.erd._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 854 obf: g.erd._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 854 obf: g.erd._caf
    field_8978!: number;
    // 854 obf: g.erd._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 854 obf: g.erd._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 854 obf: g.erd._hvr
    field_8979!: number;
    // 854 obf: g.erd._cai
    field_9015!: Record<string, unknown>;
    // 854 obf: g.erd._hva
    field_9016: { field_9001: GeometryBatch; field_8886: number | undefined }[] | undefined;
    // 854 obf: g.erd._hvb
    field_8980: { field_8886: number; field_8981: number; field_8982: number }[] | undefined;
    // 854 obf: g.erd._hvn
    field_9017!: number;
    // 854 obf: g.erd._hvo
    field_9018!: number;

    // 854 obf: g.erd.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 854 obf: g._cab
            faceCount: number;
            // 854 obf: g._sou
            field_8972: number;
            // 854 obf: g._hvf
            field_8973: number;
            // 854 obf: g._hvh
            field_8974: number[];
            // 854 obf: g._soy
            field_8975: number;
            // 854 obf: g._spa
            field_8976: number[];
            // 854 obf: g._dcd
            alphaMode: number;
            // 854 obf: g._dtm
            field_8536: number;
            // 854 obf: g._dbe
            blendMode: number;
            // 854 obf: g._spc
            field_8977: boolean;
            // 854 obf: g._dsr
            field_8527: boolean;
            // 854 obf: g._dsp
            field_8526: boolean;
            // 854 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 854 obf: g._caf
            field_8978: number;
            // 854 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 854 obf: g._hvr
            field_8979: number;
            // 854 obf: g._hvb
            field_8980: { field_8886: number; field_8981: number; field_8982: number }[];
        },
        arg5?: number,
        arg6?: AssetTransferBuffer
    ) {
        this.faceCount = 0;
        this.field_9012 = new Array<number>(0);
        this.field_8972 = 0;
        this.field_9013 = new Array<
            {
                field_8983: number | undefined;
                field_8984: unknown;
                field_8985: number;
                field_8963: number;
                field_8986: number;
                field_8987: number;
                v: number;
                field_8988: number;
                field_8989: number;
                field_8990: number;
                field_8991: number;
                field_8992: number;
                field_8993: number;
                field_8994: number;
                field_8995: number;
                field_8996: number;
                field_8997: number;
                field_8998: number | undefined;
                field_8999: number;
                field_9000: number;
            }[]
        >(0);
        this.field_8973 = 1;
        this.field_8974 = new Array<number>(0);
        this.field_9014 = undefined;
        this.field_8975 = 1;
        this.field_8976 = new Array<number>(0);

        this.field_9015 = {};
        this.field_9016 = undefined;
        this.field_8980 = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 854 obf: g.erd._bg
    init(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 854 obf: g._cab
            faceCount: number;
            // 854 obf: g._sou
            field_8972: number;
            // 854 obf: g._hvf
            field_8973: number;
            // 854 obf: g._hvh
            field_8974: number[];
            // 854 obf: g._soy
            field_8975: number;
            // 854 obf: g._spa
            field_8976: number[];
            // 854 obf: g._dcd
            alphaMode: number;
            // 854 obf: g._dtm
            field_8536: number;
            // 854 obf: g._dbe
            blendMode: number;
            // 854 obf: g._spc
            field_8977: boolean;
            // 854 obf: g._dsr
            field_8527: boolean;
            // 854 obf: g._dsp
            field_8526: boolean;
            // 854 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 854 obf: g._caf
            field_8978: number;
            // 854 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 854 obf: g._hvr
            field_8979: number;
            // 854 obf: g._hvb
            field_8980: { field_8886: number; field_8981: number; field_8982: number }[];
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
            this.field_8536 = arg0.method_6434();
            this.blendMode = arg0.getBlendMode();
            this.field_8977 = arg0.method_6428() > 0;
            this.field_8527 = arg0.method_6698();
            this.field_8526 = arg0.method_6697();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_8536 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.field_8977 = false;
            this.field_8527 = false;
            this.field_8526 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_8972 = arg4.field_8972;
            this.field_8973 = arg4.field_8973;
            this.field_8974 = arg4.field_8974;
            this.field_8975 = arg4.field_8975;
            this.field_8976 = arg4.field_8976;
            this.alphaMode = arg4.alphaMode;
            this.field_8536 = arg4.field_8536;
            this.blendMode = arg4.blendMode;
            this.field_8977 = arg4.field_8977;
            this.field_8527 = arg4.field_8527;
            this.field_8526 = arg4.field_8526;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_8978 = arg4.field_8978;
            this.indexBufferData = arg4.indexBufferData;
            this.field_8979 = arg4.field_8979;
            this.field_8980 = arg4.field_8980;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.g2();
            this.field_8972 = arg6.g2();
            this.field_8973 = arg6.g2();
            this.field_8974 = [];
            for (let var1 = 0; var1 < this.field_8973 - 1; var1++) {
                this.field_8974[arg6.g2()] = arg6.g2();
            }
            this.field_8975 = arg6.g2();
            this.field_8976 = [];
            for (let var2 = 0; var2 < this.field_8975 - 1; var2++) {
                this.field_8976[arg6.g2()] = arg6.g2();
            }
            this.alphaMode = arg6.g1();
            this.field_8536 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_9017 = arg6.g1();
            this.field_9018 = arg6.g1();
            this.field_8977 = arg6.g1() === 1;
            this.field_8527 = arg6.g1() === 1;
            this.field_8526 = arg6.g1() === 1;
            const var3 = arg6.g2();
            if (var3 > 0) {
                this.field_8980 = new Array<{ field_8886: number; field_8981: number; field_8982: number }>(var3);
                for (let var4 = 0; var4 < this.field_8980.length; var4++) {
                    this.field_8980[var4] = {
                        field_8886: arg6.g4(),
                        field_8981: arg6.g4(),
                        field_8982: arg6.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.getAlphaMode();
            this.field_8536 = arg3.method_6434();
            this.blendMode = arg3.getBlendMode();
            this.field_8977 = arg3.method_6814();
            this.field_8527 = arg3.method_6698();
            this.field_8526 = arg3.method_6697();
            this.field_9016 = new Array(0);
            this.method_6817(arg3, arg5);
        } else {
            throw new Error('2944 ');
        }
    }

    // 854 obf: g.erd._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 854 obf: g.erd._spd
    method_6812(arg0: number): number {
        return this.field_9012![arg0];
    }

    // 854 obf: g.erd._spf
    method_6813(): number {
        return this.field_8972;
    }

    // 854 obf: g.erd._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 854 obf: g.erd._dvu
    method_6434(): number {
        return this.field_8536;
    }

    // 854 obf: g.erd._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 854 obf: g.erd._spg
    method_6814(): boolean {
        return this.field_8977;
    }

    // 854 obf: g.erd._rqt
    method_6698(): boolean {
        return this.field_8527;
    }

    // 854 obf: g.erd._rqs
    method_6697(): boolean {
        return this.field_8526;
    }

    // 854 obf: g.erd._hvy
    method_6815(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 854 obf: g.erd._hwa
    method_6816(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 854 obf: g.erd._hwb
    method_6817(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.getFaceCount();
        this.field_8972 += arg0.method_6813();
        this.field_9016!.push({
            field_9001: arg0,
            field_8886: arg1
        });
    }

    // 854 obf: g.erd._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_8972: number;
        field_8973: number;
        field_8974: number[];
        field_8975: number;
        field_8976: number[];
        alphaMode: number;
        field_8536: number;
        blendMode: number;
        field_8977: boolean;
        field_8527: boolean;
        field_8526: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_8978: number;
        indexBufferData: ArrayBuffer | undefined;
        field_8979: number;
        field_8980: { field_8886: number; field_8981: number; field_8982: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            faceCount: this.faceCount,
            field_8972: this.field_8972,
            field_8973: this.field_8973,
            field_8974: this.field_8974,
            field_8975: this.field_8975,
            field_8976: this.field_8976,
            alphaMode: this.alphaMode,
            field_8536: this.field_8536,
            blendMode: this.blendMode,
            field_8977: this.field_8977,
            field_8527: this.field_8527,
            field_8526: this.field_8526,
            arrayBufferData: var1,
            field_8978: this.field_8978,
            indexBufferData: var2,
            field_8979: this.field_8979,
            field_8980: this.field_8980
        };
    }

    // 854 obf: g.erd._dsf
    serializeToPacket(arg0: {
        // 854 obf: g._lhi
        p2: (arg0: number) => void;

        // 854 obf: g._lhh
        p1: (arg0: number) => void;

        // 854 obf: g._loz
        p4: (arg0: number) => void;

        // 854 obf: g._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.faceCount);
        arg0.p2(this.field_8972);
        arg0.p2(this.field_8973);
        for (let var1 = 0; var1 < this.field_8974.length; var1++) {
            if (this.field_8974[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_8974[var1]);
            }
        }
        arg0.p2(this.field_8975);
        for (let var2 = 0; var2 < this.field_8976.length; var2++) {
            if (this.field_8976[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_8976[var2]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_8536);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_9017);
        arg0.p1(this.field_9018);
        arg0.p1(this.field_8977 ? 1 : 0);
        arg0.p1(this.field_8527 ? 1 : 0);
        arg0.p1(this.field_8526 ? 1 : 0);
        if (this.field_8980 !== undefined) {
            arg0.p2(this.field_8980.length);
            for (let var3 = 0; var3 < this.field_8980.length; var3++) {
                arg0.p4(this.field_8980[var3].field_8886);
                arg0.p4(this.field_8980[var3].field_8981);
                arg0.p4(this.field_8980[var3].field_8982);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 854 obf: g.erd._hwe
    method_6818(): boolean {
        if (this.field_8973 > 1 || this.field_8975 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: g.erd._hwg
    method_6819(): number {
        return this.field_8978 + this.field_8979;
    }

    // 854 obf: g.erd._hwi
    method_6820(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_8977 !== arg0.method_6814()) {
            return false;
        }
        if (this.field_8527 !== arg0.method_6698()) {
            return false;
        }
        if (this.field_8526 !== arg0.method_6697()) {
            return false;
        }
        if ((this.faceCount + arg0.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_8536 !== arg0.method_6434()) {
            return false;
        }
        return true;
    }

    // 854 obf: g.erd._hwj
    method_6821(): void {
        this.field_9016!.sort(method_7186);
        this.arrayBufferData = new ArrayBuffer(this.field_8972 * field_9608);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_9016!.length; var7++) {
            const var8 = this.field_9016![var7].field_9001;
            const var9 = this.field_9016![var7].field_8886;
            const buffer = var8.method_6816();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_9608;
            if (var9 !== undefined && (var7 === 0 || this.field_9016![var7 - 1].field_8886 !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_9016!.length - 1 || this.field_9016![var7 + 1].field_8886 !== var9)) {
                if (this.field_8980 === undefined) {
                    this.field_8980 = new Array<{ field_8886: number; field_8981: number; field_8982: number }>(0);
                }
                this.field_8980.push({
                    field_8886: var9,
                    field_8981: var5,
                    field_8982: var4
                });
            }
            const buffer2 = var8.method_6815();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_8973 = 1;
        this.field_8974 = [];
        this.field_8975 = 1;
        this.field_8976 = [];
        this.field_9016 = undefined;
    }

    // 854 obf: g.erd._spj
    method_6822(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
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
            if (this.field_8977 !== arg1.method_6428() > 0) {
                return false;
            }
            if (this.field_8527 !== arg1.method_6698()) {
                return false;
            }
            if (this.field_8526 !== arg1.method_6697()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_8536 !== arg1.method_6434()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_8974[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_8974[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_8974[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_8973 + var1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_8976[arg3] === undefined && this.field_8975 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_9012!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_8974[arg2[0]] === undefined) {
                this.field_8974[arg2[0]] = this.field_8973++;
            }
            if (arg2[1] !== undefined && this.field_8974[arg2[1]] === undefined) {
                this.field_8974[arg2[1]] = this.field_8973++;
            }
            if (arg2[2] !== undefined && this.field_8974[arg2[2]] === undefined) {
                this.field_8974[arg2[2]] = this.field_8973++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_8976[arg3] === undefined) {
                this.field_8976[arg3] = this.field_8975++;
            }
        }
        return true;
    }

    // 854 obf: g.erd._spl
    method_6823(arg0: {
        // 854 obf: g._gmu
        method_6794: () => unknown;

        // 854 obf: g._pii
        method_6795: (arg0: unknown) => number;
    }): void {
        if (arg0.method_6794()) {
            this.field_9012!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_6795(arg0_2) - arg0.method_6795(arg1);
            });
        }
    }

    // 854 obf: g.erd._spn
    method_6824(
        arg0: {
            // 854 obf: g._gms
            method_6796: (arg0: number) => number | undefined;

            // 854 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 854 obf: g._gmq
            method_6797: (arg0: number) => boolean;

            // 854 obf: g._gmo
            method_6798: (arg0: number, arg1: Material | undefined) => number;

            // 854 obf: g._gmp
            method_6799: (arg0: number) => boolean;

            // 854 obf: g._glz
            method_6800: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 854 obf: g._gmb
            method_6801: (arg0: number, arg1: Float32Array) => void;

            // 854 obf: g._bib
            method_6788: (arg0: number) => number;

            // 854 obf: g._glx
            method_6802: (arg0: number, arg1: number) => number;

            // 854 obf: g._glq
            method_6803: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_9011: Float32Array; count: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_9012!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_9012!.length; var7++) {
            const var8 = this.field_9012![var7];
            const var9 = arg0.method_6796(var8);
            const var10 = arg0.getFaceMaterial(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.getMaterial(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_6421();
                    var12 = var3.method_6422();
                    if (arg3 !== undefined) {
                        if (var3.method_6441()) {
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
                        if (var3.method_6442()) {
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

            if (arg0.method_6797(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_6798(var8, var3);
            }
            const var17 = arg0.method_6799(var8);
            arg1[var8] = arg0.method_6800(var8);
            arg0.method_6801(var8, var6);
            const var18 = arg0.method_6788(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.getRepeatS() === TextureWrapMode.CLAMP || var3.getRepeatS() === TextureWrapMode.field_8715 ? 1 : 0;
                var21 = var3.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                var20 = var3.getRepeatT() === TextureWrapMode.CLAMP || var3.getRepeatT() === TextureWrapMode.field_8715 ? 1 : 0;
                var22 = var3.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                var23 = var3.method_6428();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_6802(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_9011: vec3.create(arg1[var8] as number[] | Float32Array<ArrayBufferLike> | undefined),
                        count: 1
                    };
                } else {
                    vec3.add(arg2[var25].field_9011, arg1[var8] as number[] | Float32Array<ArrayBufferLike>);
                    arg2[var25].count++;
                }
                const var26 = arg0.method_6803(var25);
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
                let var31 = this.field_9013![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_9013![var25] = var31 = new Array<{
                        // 854 obf: g._spq
                        field_8983: number | undefined;
                        // 854 obf: g._sps
                        field_8984: unknown;
                        // 854 obf: g._spu
                        field_8985: number;
                        // 854 obf: g._bii
                        field_8963: number;
                        // 854 obf: g._spv
                        field_8986: number;
                        // 854 obf: g._gmc
                        field_8987: number;
                        // 854 obf: g._gmd
                        v: number;
                        // 854 obf: g._spw
                        field_8988: number;
                        // 854 obf: g._spx
                        field_8989: number;
                        // 854 obf: g._spz
                        field_8990: number;
                        // 854 obf: g._sqa
                        field_8991: number;
                        // 854 obf: g._sqb
                        field_8992: number;
                        // 854 obf: g._sqc
                        field_8993: number;
                        // 854 obf: g._sqd
                        field_8994: number;
                        // 854 obf: g._sqf
                        field_8995: number;
                        // 854 obf: g._sqg
                        field_8996: number;
                        // 854 obf: g._sqi
                        field_8997: number;
                        // 854 obf: g._sqk
                        field_8998: number | undefined;
                        // 854 obf: g._sql
                        field_8999: number;
                        // 854 obf: g._hlt
                        field_9000: number;
                    }>(0);
                    var30 = this.field_8972++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_8984 === var9 && var34.field_8985 === var10 && var34.field_8988 === var19 && var34.field_8989 === var20 && var34.field_8990 === var21 && var34.field_8991 === var22 && var34.field_8987 === var27 && var34.v === var28 && var34.field_8963 === var2 && var34.field_8986 === var18 && var34.field_8998 === var29 && var34.field_8999 === var26 && var34.field_9000 === var23) {
                            var30 = var34.field_8983;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_8972++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_8983: var30,
                        field_8984: var9,
                        field_8985: var10,
                        field_8963: var2,
                        field_8986: var18,
                        field_8987: var27,
                        v: var28,
                        field_8988: var19,
                        field_8989: var20,
                        field_8990: var21,
                        field_8991: var22,
                        field_8992: var13,
                        field_8993: var14,
                        field_8994: var15,
                        field_8995: var1,
                        field_8996: var11,
                        field_8997: var12,
                        field_8998: var29,
                        field_8999: var26,
                        field_9000: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 854 obf: g.erd._hwm
    method_6825(
        arg0: {
            // 854 obf: g._gll
            method_6804: (arg0: number) => number;

            // 854 obf: g._gln
            method_6805: (arg0: number) => number;

            // 854 obf: g._glp
            method_6806: (arg0: number) => number;

            // 854 obf: g._bhz
            method_6787: (arg0: number) => number;
        },
        arg1: { field_9011: unknown }[],
        arg2: unknown[],
        arg3: number[],
        arg4: number[]
    ): void;
    method_6825(
        this: GeometryBatch,
        arg0: {
            // 854 obf: g._gll
            method_6804: (arg0: number) => number;

            // 854 obf: g._gln
            method_6805: (arg0: number) => number;

            // 854 obf: g._glp
            method_6806: (arg0: number) => number;

            // 854 obf: g._bhz
            method_6787: (arg0: number) => number;
        },
        arg1: { field_9011: number[] }[],
        arg2: number[][],
        arg3: number[],
        arg4: number[]
    ): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_8972 * field_9608);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_9013!.length; var7++) {
            const var8 = this.field_9013![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_8983! * field_9608;
                let var12 = var11 / 4;
                const var13 = arg0.method_6804(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_6805(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_6806(var7);
                var3[var12++] = var15;

                if (var10.field_8998! > -1) {
                    var1 = arg2[var10.field_8998!];
                } else {
                    var1 = arg1[var7].field_9011;
                }
                this.method_6826(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.field_9000;
                var11 = 4 * var12++;

                if (var10.field_8963 !== undefined) {
                    var2 = var10.field_8963;
                } else {
                    var2 = var10.field_8999;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.field_8987;
                var3[var12++] = var10.v;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_8992;
                var4[var16++] = var10.field_8995;
                let var17 = var10.field_8996 * 8192;
                var17 += 32768;
                let var18 = var10.field_8997 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_8988;
                var6[var11++] = var10.field_8989;
                var6[var11++] = var10.field_8990;
                var6[var11++] = var10.field_8991;
                var6[var11++] = var10.field_8993;
                if (arg0.method_6787(var7) !== undefined) {
                    var6[var11++] = this.field_8974[arg0.method_6787(var7)];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_8986 !== undefined) {
                    var6[var11++] = this.field_8976[var10.field_8986];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_9608 !== 0) {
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
        this.field_9012 = undefined;
        this.field_9013 = undefined;
    }

    // 854 obf: g.erd._sqm
    method_6826(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 854 obf: g.erd._ccj
    uploadState(arg0: {
        // 854 obf: g.gl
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
        this.field_8978 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_8979 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 854 obf: g.erd._kb
    destroy(arg0?: {
        // 854 obf: g._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 854 obf: g.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_9015) {
                    var1.deleteVertexArrayOES(this.field_9015[var2]);
                }
                this.field_9015 = {};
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

    // 854 obf: g.erd.transform
    transform(arg0: number[] | Float32Array | undefined): void {
        const var1 = field_9608 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8972; var3++) {
            field_9603[0] = var2[var3 * var1 + 0];
            field_9603[1] = var2[var3 * var1 + 1];
            field_9603[2] = var2[var3 * var1 + 2];
            mat4_.multiplyVec3(arg0 as number[] | Float32Array<ArrayBufferLike>, field_9603);
            var2[var3 * var1 + 0] = field_9603[0];
            var2[var3 * var1 + 1] = field_9603[1];
            var2[var3 * var1 + 2] = field_9603[2];
        }
    }

    // 854 obf: g.erd.translate
    translate(arg0: number[]): void {
        const var1 = field_9608 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8972; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 854 obf: g.erd.rotate
    rotate(arg0: number[] | Float32Array, arg1: boolean): void {
        const var1 = field_9608 / 4;
        const var2 = field_9608 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_8972; var5++) {
            field_9603[0] = var3[var5 * var1 + 0];
            field_9603[1] = var3[var5 * var1 + 1];
            field_9603[2] = var3[var5 * var1 + 2];
            quat4.multiplyVec3(arg0, field_9603);
            var3[var5 * var1 + 0] = field_9603[0];
            var3[var5 * var1 + 1] = field_9603[1];
            var3[var5 * var1 + 2] = field_9603[2];
            if (arg1) {
                field_9603[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_9603[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_9603[2] = 0;
                const var6 = vec3.dot(field_9603, field_9603);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_9603[0] *= var7;
                field_9603[1] *= var7;
                field_9603[2] = 1 - var6 / 2;
                quat4.multiplyVec3(arg0, field_9603);
                this.method_6826(var4, var5 * var2 + 6, field_9603[0], field_9603[1], field_9603[2]);
            }
        }
    }

    // 854 obf: g.erd._dsg
    zoneAngle(arg0: number, arg1: boolean): void {
        const var1 = field_9608 / 4;
        const var2 = field_9608 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_8972; var5++) {
            field_9603[0] = var3[var5 * var1 + 0];
            field_9603[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_9603[2];
                var3[var5 * var1 + 2] = -field_9603[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_9603[0];
                var3[var5 * var1 + 2] = -field_9603[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_9603[2];
                var3[var5 * var1 + 2] = field_9603[0];
            }

            if (arg1) {
                field_9603[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_9603[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_9603[2] = 0;
                const var6 = vec3.dot(field_9603, field_9603);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_9603[0] *= var7;
                field_9603[1] *= var7;
                field_9603[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_9603[2];
                    field_9603[2] = -field_9603[0];
                    field_9603[0] = var8;
                } else if (arg0 == 2) {
                    field_9603[0] = -field_9603[0];
                    field_9603[2] = -field_9603[2];
                } else if (arg0 == 3) {
                    const var9 = -field_9603[2];
                    field_9603[2] = field_9603[0];
                    field_9603[0] = var9;
                }

                this.method_6826(var4, var5 * var2 + 6, field_9603[0], field_9603[1], field_9603[2]);
            }
        }
    }

    // 854 obf: g.erd._hwp
    method_6827(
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
    method_6827(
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
        const var1 = field_9608 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8972; var3++) {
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

    // 854 obf: g.erd._hwr
    method_6828(arg0: {
        // 854 obf: g._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 854 obf: g._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_9608 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_8972; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_9608 + 44] === 1;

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

    // 854 obf: g.erd._cdp
    gatherDrawCommands(
        arg0: {
            // 854 obf: g._gyx
            method_6807: () => number;
            // 854 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 854 obf: g.id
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
            // 854 obf: g._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: GeometryBatch,
        arg0: {
            // 854 obf: g._gyx
            method_6807: () => number;
            // 854 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 854 obf: g.id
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
            // 854 obf: g._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_9605.reset();
        arg4.copyState(field_9605);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_8848;
        if ((field_9605.isEnabled(EffectType.field_8663) || field_9605.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_9605.isEnabled(EffectType.DISTANCE_FOG) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.isModifiesAlpha()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_8849;
        }
        if (this.field_8526 || !arg2.method_6662()) {
            field_9605.disable(EffectType.field_8652);
            field_9605.disable(EffectType.field_8653);
            field_9605.disable(EffectType.SPECULAR_LIGHTING);
            field_9605.disable(EffectType.POINT_LIGHTING);
            field_9605.disable(EffectType.SHADOW_MAP);
            field_9605.enable(EffectType.field_8654);
        }
        if ((field_9605.isEnabled(EffectType.field_8663) || field_9605.isEnabled(EffectType.TEXTURE_ATLAS)) && field_9605.isDisabled(EffectType.field_8669) && field_9605.isDisabled(EffectType.field_8664)) {
            if (this.field_8977 === true) {
                if (field_9605.isEnabled(EffectType.field_8653)) {
                    field_9605.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_9605.enable(EffectType.field_8673);
                }
            }
            if (this.field_8527) {
                if (arg2.isEffectEnabled(EffectId.field_8699)) {
                    field_9605.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_9605.enable(EffectType.field_8673);
                }
            }
        }
        const var3 = this.field_8536;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_9605.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_9605.enable(EffectType.field_8672);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_9605);
        const var5 = var4.getEffectList();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_8716, method_7187);
        const var7 = EffectManager.getEffectState();
        const var8 = var7!.getEffect(EffectId.POINTLIGHT);
        const var9 = var8.method_6635();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_6807();
        }
        (var6 as { field_8679: boolean }).field_8679 = var1;
        (var6 as { field_8680: number }).field_8680 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_8678: unknown }).field_8678 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_9001: GeometryBatch }).field_9001 = this;
        (var6 as { pointLightEffect: unknown }).pointLightEffect = var8;
        (var6 as { field_9002: unknown }).field_9002 = var9;
        (var6 as { field_9003: unknown }).field_9003 = var4;
        (var6 as { field_9004: boolean }).field_9004 = var1;
        (var6 as { field_8704: unknown }).field_8704 = arg1;
        (var6 as { priority: number }).priority = var2;
        (
            var6 as {
                viewTransforms: {
                    // 854 obf: g._rxz
                    method_6662: () => unknown;

                    // 854 obf: g._ryh
                    isEffectEnabled: (arg0: number) => unknown;
                };
            }
        ).viewTransforms = arg2;
        (
            var6 as {
                field_8842: {
                    // 854 obf: g.id
                    id: number;
                };
            }
        ).field_8842 = arg3;
        (var6 as { field_8536: number }).field_8536 = var3;
        (var6 as { field_8797: unknown }).field_8797 = arg5;
        (var6 as { field_9005: unknown }).field_9005 = arg6;
        (var6 as { field_9006: unknown }).field_9006 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_9007: number[] }).field_9007 = arg9;
        (var6 as { field_9008: unknown }).field_9008 = arg10;
        (
            var6 as {
                field_9009: {
                    // 854 obf: g._rm
                    isModifiesAlpha: () => boolean;
                };
            }
        ).field_9009 = arg11;
        (var6 as { field_9010: unknown }).field_9010 = arg12;
        return var6;
    }

    // 854 obf: g.erd._cdt
    method_6829(
        arg0: {
            // 854 obf: g.gl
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

            // 854 obf: g._dkc
            setBlendState: (arg0: boolean) => void;

            // 854 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 854 obf: g._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 854 obf: g._dkx
            getViewportSize: () => unknown;
            // 854 obf: g._szw
            polygonMode: unknown;

            // 854 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 854 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: {
            // 854 obf: g._rxz
            method_6662: () => boolean;

            // 854 obf: g._ryh
            isEffectEnabled: (arg0: number) => boolean;

            // 854 obf: g._rxy
            method_6595: (arg0: {
                // 854 obf: g._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 854 obf: g._ryi
            method_6668: (
                arg0: number,
                arg1: {
                    // 854 obf: g._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 854 obf: g._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6617: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg2: {
            // 854 obf: g.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 854 obf: g._pes
            method_6808: (
                arg0: {
                    // 854 obf: g._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 854 obf: g._nky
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
            // 854 obf: g._rm
            isModifiesAlpha: () => boolean;

            // 854 obf: g._rh
            method_6809: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 854 obf: g._ri
            method_6810: (arg0: number[], arg1: Float32Array) => void;
        },
        arg11: number[]
    ): boolean {
        field_9605.reset();
        arg3.copyState(field_9605);
        let var1 = false;
        if ((field_9605.isEnabled(EffectType.field_8663) || field_9605.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_9605.isEnabled(EffectType.DISTANCE_FOG) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.isModifiesAlpha()))) {
            var1 = true;
        }
        if (this.field_8526 || !arg1.method_6662()) {
            field_9605.disable(EffectType.field_8652);
            field_9605.disable(EffectType.field_8653);
            field_9605.disable(EffectType.SPECULAR_LIGHTING);
            field_9605.disable(EffectType.POINT_LIGHTING);
            field_9605.disable(EffectType.SHADOW_MAP);
            field_9605.enable(EffectType.field_8654);
        }
        if ((field_9605.isEnabled(EffectType.field_8663) || field_9605.isEnabled(EffectType.TEXTURE_ATLAS)) && field_9605.isDisabled(EffectType.field_8664) && field_9605.isDisabled(EffectType.field_8669)) {
            if (this.field_8977 === true) {
                if (field_9605.isEnabled(EffectType.field_8653)) {
                    field_9605.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_9605.enable(EffectType.field_8673);
                }
            }
            if (this.field_8527) {
                if (arg1.isEffectEnabled(EffectId.field_8699)) {
                    field_9605.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_9605.enable(EffectType.field_8673);
                }
            }
        }
        const var2 = this.field_8536;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_9605.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_9605.enable(EffectType.field_8672);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_9605);
        const var4 = var3.getEffectList();
        const var5 = var4.method_6460(field_9605);
        (
            this.method_6811 as ((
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
                typeof this.method_6811
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 854 obf: g.erd._sqq
    method_6830(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_8974.length; var2++) {
            if (this.field_8974[var2] !== undefined) {
                var1++;
            }
        }
        this.field_9014 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_8974.length; var4++) {
            if (this.field_8974[var4] == undefined) {
                continue;
            }
            this.field_9014[var3++] = var4;
            this.field_9014[var3++] = this.field_8974[var4];
        }
        (this.field_8974 as number[] & { field_9014: Int32Array<ArrayBufferLike> }).field_9014 = this.field_9014;
    }

    // 854 obf: g.erd._sqs
    method_6831(
        arg0: {
            // 854 obf: g._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 854 obf: g._rxy
            method_6595: (arg0: {
                // 854 obf: g._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 854 obf: g._ryi
            method_6668: (
                arg0: number,
                arg1: {
                    // 854 obf: g._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 854 obf: g._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6617: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_8655)) {
        } else if (arg1.isEnabled(EffectType.field_8669)) {
        } else if (arg1.isEnabled(EffectType.field_8664)) {
        } else {
            if ((!arg1.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg1.isEnabled(EffectType.field_8652)) || arg1.isEnabled(EffectType.field_8653)) {
                arg2.method_6595(arg0);
            }
            if (arg1.isEnabled(EffectType.POINT_LIGHTING)) {
                arg2.method_6668(EffectId.POINTLIGHT, arg0);
            }
            if (arg1.isEnabled(EffectType.SHADOW_MAP)) {
                const var1 = arg2.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg0.setUniform(ShaderElement.uSunlightViewMatrix, var1.geSuntLightViewMatrix());
                var1.method_6617(arg0);
            }
            if (arg1.isEnabled(EffectType.DISTANCE_FOG)) {
                arg2.method_6668(EffectId.field_8721, arg0);
            }
            if (arg1.isEnabled(EffectType.field_8656)) {
                arg2.method_6668(EffectId.field_8724, arg0);
            }
            if (arg1.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg2.method_6668(EffectId.LIGHT_SCATTERING, arg0);
            }
            if (arg1.isEnabled(EffectType.field_8657)) {
                arg2.method_6668(EffectId.field_8657, arg0);
            }
            if (arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                arg2.method_6668(EffectId.field_8699, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_8660)) {
            arg0.setUniform(ShaderElement.field_8592, ReflectionManager.method_6712());
        }
    }

    // 854 obf: g.erd._squ
    method_6832(
        arg0: {
            // 854 obf: g._nky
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
        if (arg1.isEnabled(EffectType.field_8655) || (!arg1.isEnabled(EffectType.field_8669) && !arg1.isEnabled(EffectType.field_8664) && (arg1.isEnabled(EffectType.field_8652) || arg1.isEnabled(EffectType.field_8653) || arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            arg0.setUniform(ShaderElement.field_8547, arg4);
        }
        if (arg1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0_2: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(arg2 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, arg0);
            arg0.setUniform(ShaderElement.field_8556, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_8663)) {
            if (arg6 !== undefined) {
                arg0.setUniform(ShaderElement.field_8604, arg6);
            } else {
                arg0.setUniform(ShaderElement.field_8604, field_9604);
            }
        }
    }

    // 854 obf: g.erd._sqw
    method_6833(
        arg0: {
            // 854 obf: g._nky
            setUniform: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 854 obf: g._rh
            method_6809: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 854 obf: g._ri
            method_6810: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_8658)) {
            if (this.field_8974 !== undefined && this.field_9014 === undefined) {
                this.method_6830();
            }
            if (this.field_8973 > 1) {
                arg2.method_6809(this.field_8974, -1, field_9606);
            }
            arg0.setUniform(ShaderElement.uBoneTransforms, field_9606);
            if (arg1.isEnabled(EffectType.field_8663)) {
                if (this.field_8975 > 1) {
                    arg2.method_6810(this.field_8976, field_9607);
                }
                arg0.setUniform(ShaderElement.uLabelDeltas, field_9607);
            }
        }
    }

    // 854 obf: g.erd._sqy
    method_6834(
        arg0: {
            // 854 obf: g._nky
            setUniform: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.ALPHA_ENABLED)) {
            arg0.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 854 obf: g.erd._cdu
    method_6811(
        arg0: {
            // 854 obf: g._nkh
            getAttributeLocation: (arg0: number) => number;

            // 854 obf: g._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 854 obf: g.gl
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

            // 854 obf: g._dkc
            setBlendState: (arg0: boolean) => void;

            // 854 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 854 obf: g._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 854 obf: g._dkx
            getViewportSize: () => unknown;
            // 854 obf: g._szw
            polygonMode: unknown;

            // 854 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 854 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg3: {
            // 854 obf: g._rxy
            method_6595: (arg0: {
                // 854 obf: g._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 854 obf: g._ryi
            method_6668: (
                arg0: number,
                arg1: {
                    // 854 obf: g._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 854 obf: g._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6617: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 854 obf: g.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 854 obf: g._pes
            method_6808: (
                arg0: {
                    // 854 obf: g._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 854 obf: g._nky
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
            // 854 obf: g._rh
            method_6809: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 854 obf: g._ri
            method_6810: (arg0: number[], arg1: Float32Array) => void;
        },
        arg14?: number[]
    ): void {
        const var1 = arg2.gl;
        arg2.setBlendState(arg1);
        const var2 = arg2.getOESVaoExt();
        let var3 = this.field_9015[String(arg5)];
        (ShaderManager.bindShader as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_9015[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.incrementEnabledVAttAttrCount();
                var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (arg5.isEnabled(EffectType.field_8655)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8634.id));
                } else if (arg5.isEnabled(EffectType.field_8669)) {
                } else if (arg5.isEnabled(EffectType.field_8664)) {
                } else if (arg5.isEnabled(EffectType.field_8652) || arg5.isEnabled(EffectType.field_8653) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8634.id));
                    if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        arg2.incrementEnabledVAttAttrCount();
                        var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8650.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_8663)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8635.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8639.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8649.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_8658)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8636.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_9608, 0);
            if (arg5.isEnabled(EffectType.field_8658)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8636.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9608,
                    44
                );
            }
            if (arg5.isEnabled(EffectType.field_8655)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8634.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9608,
                    12
                );
            } else if (arg5.isEnabled(EffectType.field_8669)) {
            } else if (arg5.isEnabled(EffectType.field_8664)) {
            } else if (arg5.isEnabled(EffectType.field_8652) || arg5.isEnabled(EffectType.field_8653) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8634.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9608,
                    12
                );
                if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_8650.id), 1, var1.FLOAT, false, field_9608, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_8663)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8635.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    true,
                    field_9608,
                    20
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_8639.id), 2, var1.FLOAT, false, field_9608, 24);
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                    4,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9608,
                    32
                );
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8649.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9608,
                    40
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_8658)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8636.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9608,
                    44
                );
            }
        }
        arg7.method_6808(arg0, arg5);
        this.method_6831(arg0, arg5, arg3, arg2.getViewportSize());
        this.method_6832(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_6833(arg0, arg5, arg13);
        this.method_6834(arg0, arg5, arg6);
        if (arg14 !== undefined && this.field_8980 !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.field_8980.length; var6++) {
                const var7 = this.field_8980[var6];
                const var8 = arg14[var7.field_8886] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.polygonMode, var7.field_8981 - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.field_8981 - var4) / 3);
                    }
                    var4 = var7.field_8982;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.field_8980.length - 1) {
                        var1.drawElements(arg2.polygonMode, var7.field_8982 - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.field_8982 - var4) / 3);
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

// 854 obf: g.erd.m
method_7186 = (arg0, arg1): number => {
    if (arg0.field_8886 === undefined) {
        return -1;
    }
    if (arg1.field_8886 === undefined) {
        return 1;
    }
    return arg0.field_8886 - arg1.field_8886;
};
// 854 obf: g.erd.h
class GeometryBatchHInstanceImpl {
    // 854 obf: g.erd.h._sph
    field_9001:
        | {
              method_6811: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_6559: () => void } | undefined,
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
    // 854 obf: g.erd.h._cco
    pointLightEffect: { method_6637: (arg0: undefined) => void } | undefined;
    // 854 obf: g.erd.h._hws
    field_9002: undefined;
    // 854 obf: g.erd.h._cdc
    field_9003: undefined;
    // 854 obf: g.erd.h._sqn
    field_9004: undefined;
    // 854 obf: g.erd.h._bi
    field_8704: { method_6559: () => void } | undefined;
    // 854 obf: g.erd.h._hwu
    viewTransforms: undefined;
    // 854 obf: g.erd.h._ewv
    field_8842: undefined;
    // 854 obf: g.erd.h._dtm
    field_8536: undefined;
    // 854 obf: g.erd.h._ccr
    field_8797: undefined;
    // 854 obf: g.erd.h._cct
    field_9005: undefined;
    // 854 obf: g.erd.h._ccu
    field_9006: undefined;
    // 854 obf: g.erd.h._cac
    textureAtlasesInfo: undefined;
    // 854 obf: g.erd.h._ccw
    field_9007: undefined;
    // 854 obf: g.erd.h._sqo
    field_9008: undefined;
    // 854 obf: g.erd.h._hoh
    field_9009: undefined;
    // 854 obf: g.erd.h._hwv
    field_9010: undefined;
    // 854 obf: g.enc._ccl
    shaderTypeID: unknown;
    // 854 obf: g.enc._cdr
    drawEyeDepth!: number;
    // 854 obf: g.enc._ewx
    field_8678: unknown;
    // 854 obf: g.enc._fem
    field_8679!: boolean;
    // 854 obf: g.enc._fen
    field_8680!: number;
    // 854 obf: g.enc._fep
    field_8681!: boolean;

    // 854 obf: g.erd.h.<init>
    constructor() {
        (BrowserRuntime.method_6401 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_9001 = undefined;
        this.pointLightEffect = undefined;
        this.field_9002 = undefined;
        this.field_9003 = undefined;
        this.field_9004 = undefined;
        this.field_8704 = undefined;
        this.viewTransforms = undefined;
        this.field_8842 = undefined;
        this.field_8536 = undefined;
        this.field_8797 = undefined;
        this.field_9005 = undefined;
        this.field_9006 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_9007 = undefined;
        this.field_9008 = undefined;
        this.field_9009 = undefined;
        this.field_9010 = undefined;
    }

    // 854 obf: g.erd.h._cdf
    execute(): void {
        this.pointLightEffect!.method_6637(this.field_9002);
        this.field_9001!.method_6811(
            this.field_9003,
            this.field_9004,
            this.field_8704,
            this.viewTransforms,
            this.field_8842,
            this.field_8678,
            this.field_8536,
            this.field_8797,
            this.field_9005,
            this.field_9006,
            this.textureAtlasesInfo,
            this.field_9007,
            this.field_9008,
            this.field_9009,
            this.field_9010
        );
        this.field_8704!.method_6559();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8485', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 854 obf: g.erd.e
const method_7187 = () => {
    return new GeometryBatchHInstanceImpl();
};
