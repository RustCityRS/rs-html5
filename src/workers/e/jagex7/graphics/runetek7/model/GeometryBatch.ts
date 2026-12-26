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

// 822 obf: e.dwa.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 822 obf: e.dwa.m
let method_6357: (
    arg0: {
        // 822 obf: e._gal
        batchGroupId: number | undefined;
    },
    arg1: {
        // 822 obf: e._gal
        batchGroupId: number | undefined;
    }
) => number;

// 822 obf: e.dwa.d
let field_8333: number;

// 822 obf: e.dwa.g
const field_8334 = new Float32Array(3);
// 822 obf: e.dwa.k
const field_8335 = new Float32Array(4);
// 822 obf: e.dwa.l
const field_8336 = new EffectList();
// 822 obf: e.dwa.c
const field_8337 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_8333 = 0; field_8333 < 12; field_8333++) {
    field_8337[field_8333] = AnimationConstants.boneMatrixBuffer[field_8333];
}
// 822 obf: e.dwa.b
const field_8338 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_8333 = 0; field_8333 < 4; field_8333++) {
    field_8338[field_8333] = AnimationConstants.field_7362[field_8333];
}
// 822 obf: e.dwa.a
let field_8339 = 0;
field_8339 += 12;
field_8339 += 4;
field_8339 += 4;
field_8339 += 4;
field_8339 += 8;
field_8339 += 8;
field_8339 += 4;
field_8339 += 1;
field_8339 += 2;
field_8339 += 1;
// 822 obf: e.dwa
export class GeometryBatch {
    // 822 obf: e.dwa._cab
    faceCount: number;
    // 822 obf: e.dwa._sot
    private field_7714: number[] | undefined;
    // 822 obf: e.dwa._xgs
    field_7689: number;
    // 822 obf: e.dwa._sov
    private field_7715:
        | {
              field_7693: number | undefined;
              field_7694: unknown;
              field_7695: number;
              field_7696: number;
              field_7697: number;
              field_7688: number;
              textureVertexV: number;
              field_7698: number;
              field_7699: number;
              field_7700: number;
              field_7701: number;
              field_7702: number;
              field_7703: number;
              field_7704: number;
              field_7705: number;
              field_7706: number;
              field_7707: number;
              field_7708: number | undefined;
              field_7709: number;
              specularFactor: number;
          }[][]
        | undefined;
    // 822 obf: e.dwa._fzx
    field_7640: number;
    // 822 obf: e.dwa._fzy
    field_7641: number[];
    // 822 obf: e.dwa._sow
    field_7716: Int32Array | undefined;
    // 822 obf: e.dwa._xgw
    field_7690: number;
    // 822 obf: e.dwa._xgx
    field_7691: number[];
    // 822 obf: e.dwa._cuw
    alphaMode!: number;
    // 822 obf: e.dwa._dbz
    field_7583!: number;
    // 822 obf: e.dwa._dbx
    blendMode!: number;
    // 822 obf: e.dwa._xgz
    field_7692!: boolean;
    // 822 obf: e.dwa._dbd
    field_7575!: boolean;
    // 822 obf: e.dwa._dbb
    field_7574!: boolean;
    // 822 obf: e.dwa._bns
    arrayBufferData: ArrayBuffer | undefined;
    // 822 obf: e.dwa._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 822 obf: e.dwa._bnu
    field_7628!: number;
    // 822 obf: e.dwa._gai
    indexBufferData: ArrayBuffer | undefined;
    // 822 obf: e.dwa._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 822 obf: e.dwa._gaj
    field_7648!: number;
    // 822 obf: e.dwa._cai
    field_7629!: Record<string, unknown>;
    // 822 obf: e.dwa._hva
    field_7655: { field_7710: GeometryBatch; batchGroupId: number | undefined }[] | undefined;
    // 822 obf: e.dwa._fzs
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 822 obf: e.dwa._gae
    field_7646!: number;
    // 822 obf: e.dwa._gag
    field_7647!: number;

    // 822 obf: e.dwa.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 822 obf: e._cab
            faceCount: number;
            // 822 obf: e._xgs
            field_7689: number;
            // 822 obf: e._fzx
            field_7640: number;
            // 822 obf: e._fzy
            field_7641: number[];
            // 822 obf: e._xgw
            field_7690: number;
            // 822 obf: e._xgx
            field_7691: number[];
            // 822 obf: e._cuw
            alphaMode: number;
            // 822 obf: e._dbz
            field_7583: number;
            // 822 obf: e._dbx
            blendMode: number;
            // 822 obf: e._xgz
            field_7692: boolean;
            // 822 obf: e._dbd
            field_7575: boolean;
            // 822 obf: e._dbb
            field_7574: boolean;
            // 822 obf: e._bns
            arrayBufferData: ArrayBuffer;
            // 822 obf: e._bnu
            field_7628: number;
            // 822 obf: e._gai
            indexBufferData: ArrayBuffer;
            // 822 obf: e._gaj
            field_7648: number;
            // 822 obf: e._fzs
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ) {
        this.faceCount = 0;
        this.field_7714 = new Array<number>(0);
        this.field_7689 = 0;
        this.field_7715 = new Array<
            {
                field_7693: number | undefined;
                field_7694: unknown;
                field_7695: number;
                field_7696: number;
                field_7697: number;
                field_7688: number;
                textureVertexV: number;
                field_7698: number;
                field_7699: number;
                field_7700: number;
                field_7701: number;
                field_7702: number;
                field_7703: number;
                field_7704: number;
                field_7705: number;
                field_7706: number;
                field_7707: number;
                field_7708: number | undefined;
                field_7709: number;
                specularFactor: number;
            }[]
        >(0);
        this.field_7640 = 1;
        this.field_7641 = new Array<number>(0);
        this.field_7716 = undefined;
        this.field_7690 = 1;
        this.field_7691 = new Array<number>(0);

        this.field_7629 = {};
        this.field_7655 = undefined;
        this.batchRanges = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 822 obf: e.dwa._bg
    init(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 822 obf: e._cab
            faceCount: number;
            // 822 obf: e._xgs
            field_7689: number;
            // 822 obf: e._fzx
            field_7640: number;
            // 822 obf: e._fzy
            field_7641: number[];
            // 822 obf: e._xgw
            field_7690: number;
            // 822 obf: e._xgx
            field_7691: number[];
            // 822 obf: e._cuw
            alphaMode: number;
            // 822 obf: e._dbz
            field_7583: number;
            // 822 obf: e._dbx
            blendMode: number;
            // 822 obf: e._xgz
            field_7692: boolean;
            // 822 obf: e._dbd
            field_7575: boolean;
            // 822 obf: e._dbb
            field_7574: boolean;
            // 822 obf: e._bns
            arrayBufferData: ArrayBuffer;
            // 822 obf: e._bnu
            field_7628: number;
            // 822 obf: e._gai
            indexBufferData: ArrayBuffer;
            // 822 obf: e._gaj
            field_7648: number;
            // 822 obf: e._fzs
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
            this.field_7583 = arg0.method_5765();
            this.blendMode = arg0.getBlendMode();
            this.field_7692 = arg0.method_5762() > 0;
            this.field_7575 = arg0.method_5782();
            this.field_7574 = arg0.method_5781();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_7583 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.field_7692 = false;
            this.field_7575 = false;
            this.field_7574 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_7689 = arg4.field_7689;
            this.field_7640 = arg4.field_7640;
            this.field_7641 = arg4.field_7641;
            this.field_7690 = arg4.field_7690;
            this.field_7691 = arg4.field_7691;
            this.alphaMode = arg4.alphaMode;
            this.field_7583 = arg4.field_7583;
            this.blendMode = arg4.blendMode;
            this.field_7692 = arg4.field_7692;
            this.field_7575 = arg4.field_7575;
            this.field_7574 = arg4.field_7574;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_7628 = arg4.field_7628;
            this.indexBufferData = arg4.indexBufferData;
            this.field_7648 = arg4.field_7648;
            this.batchRanges = arg4.batchRanges;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.g2();
            this.field_7689 = arg6.g2();
            this.field_7640 = arg6.g2();
            this.field_7641 = [];
            for (let var1 = 0; var1 < this.field_7640 - 1; var1++) {
                this.field_7641[arg6.g2()] = arg6.g2();
            }
            this.field_7690 = arg6.g2();
            this.field_7691 = [];
            for (let var2 = 0; var2 < this.field_7690 - 1; var2++) {
                this.field_7691[arg6.g2()] = arg6.g2();
            }
            this.alphaMode = arg6.g1();
            this.field_7583 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_7646 = arg6.g1();
            this.field_7647 = arg6.g1();
            this.field_7692 = arg6.g1() === 1;
            this.field_7575 = arg6.g1() === 1;
            this.field_7574 = arg6.g1() === 1;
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
            this.field_7583 = arg3.method_5765();
            this.blendMode = arg3.getBlendMode();
            this.field_7692 = arg3.method_5926();
            this.field_7575 = arg3.method_5782();
            this.field_7574 = arg3.method_5781();
            this.field_7655 = new Array(0);
            this.method_5849(arg3, arg5);
        } else {
            throw new Error('2220 ');
        }
    }

    // 822 obf: e.dwa._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 822 obf: e.dwa._spd
    method_5924(arg0: number): number {
        return this.field_7714![arg0];
    }

    // 822 obf: e.dwa._spf
    method_5925(): number {
        return this.field_7689;
    }

    // 822 obf: e.dwa._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 822 obf: e.dwa._dvu
    method_5765(): number {
        return this.field_7583;
    }

    // 822 obf: e.dwa._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 822 obf: e.dwa._spg
    method_5926(): boolean {
        return this.field_7692;
    }

    // 822 obf: e.dwa._rqt
    method_5782(): boolean {
        return this.field_7575;
    }

    // 822 obf: e.dwa._rqs
    method_5781(): boolean {
        return this.field_7574;
    }

    // 822 obf: e.dwa._hvy
    method_5847(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 822 obf: e.dwa._hwa
    method_5848(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 822 obf: e.dwa._hwb
    method_5849(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.getFaceCount();
        this.field_7689 += arg0.method_5925();
        this.field_7655!.push({
            field_7710: arg0,
            batchGroupId: arg1
        });
    }

    // 822 obf: e.dwa._rv
    serialize(
        arg0: boolean,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_7689: number;
        field_7640: number;
        field_7641: number[];
        field_7690: number;
        field_7691: number[];
        alphaMode: number;
        field_7583: number;
        blendMode: number;
        field_7692: boolean;
        field_7575: boolean;
        field_7574: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_7628: number;
        indexBufferData: ArrayBuffer | undefined;
        field_7648: number;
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
            field_7689: this.field_7689,
            field_7640: this.field_7640,
            field_7641: this.field_7641,
            field_7690: this.field_7690,
            field_7691: this.field_7691,
            alphaMode: this.alphaMode,
            field_7583: this.field_7583,
            blendMode: this.blendMode,
            field_7692: this.field_7692,
            field_7575: this.field_7575,
            field_7574: this.field_7574,
            arrayBufferData: var1,
            field_7628: this.field_7628,
            indexBufferData: var2,
            field_7648: this.field_7648,
            batchRanges: this.batchRanges
        };
    }

    // 822 obf: e.dwa._dsf
    serializeToPacket(arg0: {
        // 822 obf: e._lhi
        p2: (arg0: number) => void;

        // 822 obf: e._lhh
        p1: (arg0: number) => void;

        // 822 obf: e._loz
        p4: (arg0: number) => void;

        // 822 obf: e._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.faceCount);
        arg0.p2(this.field_7689);
        arg0.p2(this.field_7640);
        for (let var1 = 0; var1 < this.field_7641.length; var1++) {
            if (this.field_7641[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_7641[var1]);
            }
        }
        arg0.p2(this.field_7690);
        for (let var2 = 0; var2 < this.field_7691.length; var2++) {
            if (this.field_7691[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_7691[var2]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_7583);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_7646);
        arg0.p1(this.field_7647);
        arg0.p1(this.field_7692 ? 1 : 0);
        arg0.p1(this.field_7575 ? 1 : 0);
        arg0.p1(this.field_7574 ? 1 : 0);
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

    // 822 obf: e.dwa._hwe
    method_5850(): boolean {
        if (this.field_7640 > 1 || this.field_7690 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: e.dwa._hwg
    method_5851(): number {
        return this.field_7628 + this.field_7648;
    }

    // 822 obf: e.dwa._hwi
    method_5852(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_7692 !== arg0.method_5926()) {
            return false;
        }
        if (this.field_7575 !== arg0.method_5782()) {
            return false;
        }
        if (this.field_7574 !== arg0.method_5781()) {
            return false;
        }
        if ((this.faceCount + arg0.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_7583 !== arg0.method_5765()) {
            return false;
        }
        return true;
    }

    // 822 obf: e.dwa._hwj
    method_5853(): void {
        this.field_7655!.sort(method_6357);
        this.arrayBufferData = new ArrayBuffer(this.field_7689 * field_8339);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_7655!.length; var7++) {
            const var8 = this.field_7655![var7].field_7710;
            const var9 = this.field_7655![var7].batchGroupId;
            const buffer = var8.method_5848();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_8339;
            if (var9 !== undefined && (var7 === 0 || this.field_7655![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_7655!.length - 1 || this.field_7655![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_5847();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_7640 = 1;
        this.field_7641 = [];
        this.field_7690 = 1;
        this.field_7691 = [];
        this.field_7655 = undefined;
    }

    // 822 obf: e.dwa._spj
    method_5927(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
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
            if (this.field_7692 !== arg1.method_5762() > 0) {
                return false;
            }
            if (this.field_7575 !== arg1.method_5782()) {
                return false;
            }
            if (this.field_7574 !== arg1.method_5781()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_7583 !== arg1.method_5765()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_7641[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_7641[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_7641[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_7640 + var1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7691[arg3] === undefined && this.field_7690 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_7714!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_7641[arg2[0]] === undefined) {
                this.field_7641[arg2[0]] = this.field_7640++;
            }
            if (arg2[1] !== undefined && this.field_7641[arg2[1]] === undefined) {
                this.field_7641[arg2[1]] = this.field_7640++;
            }
            if (arg2[2] !== undefined && this.field_7641[arg2[2]] === undefined) {
                this.field_7641[arg2[2]] = this.field_7640++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7691[arg3] === undefined) {
                this.field_7691[arg3] = this.field_7690++;
            }
        }
        return true;
    }

    // 822 obf: e.dwa._spl
    method_5928(arg0: {
        // 822 obf: e._gmu
        method_5915: () => unknown;

        // 822 obf: e._pii
        method_5922: (arg0: unknown) => number;
    }): void {
        if (arg0.method_5915()) {
            this.field_7714!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_5922(arg0_2) - arg0.method_5922(arg1);
            });
        }
    }

    // 822 obf: e.dwa._spn
    method_5929(
        arg0: {
            // 822 obf: e._gms
            method_5914: (arg0: number) => number | undefined;

            // 822 obf: e._gmg
            getFaceMaterial: (arg0: number) => number;

            // 822 obf: e._gmq
            method_5913: (arg0: number) => boolean;

            // 822 obf: e._gmo
            method_5911: (arg0: number, arg1: Material | undefined) => number;

            // 822 obf: e._gmp
            method_5912: (arg0: number) => boolean;

            // 822 obf: e._glz
            method_5907: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 822 obf: e._gmb
            method_5908: (arg0: number, arg1: Float32Array) => void;

            // 822 obf: e._bib
            method_5840: (arg0: number) => number;

            // 822 obf: e._glx
            method_5906: (arg0: number, arg1: number) => number;

            // 822 obf: e._glq
            method_5903: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_7713: Float32Array; count: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_7714!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_7714!.length; var7++) {
            const var8 = this.field_7714![var7];
            const var9 = arg0.method_5914(var8);
            const var10 = arg0.getFaceMaterial(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.getMaterial(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_5755();
                    var12 = var3.method_5756();
                    if (arg3 !== undefined) {
                        if (var3.method_5772()) {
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
                        if (var3.method_5773()) {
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

            if (arg0.method_5913(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_5911(var8, var3);
            }
            const var17 = arg0.method_5912(var8);
            arg1[var8] = arg0.method_5907(var8);
            arg0.method_5908(var8, var6);
            const var18 = arg0.method_5840(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.getRepeatS() === TextureWrapMode.CLAMP || var3.getRepeatS() === TextureWrapMode.field_7593 ? 1 : 0;
                var21 = var3.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                var20 = var3.getRepeatT() === TextureWrapMode.CLAMP || var3.getRepeatT() === TextureWrapMode.field_7593 ? 1 : 0;
                var22 = var3.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                var23 = var3.method_5762();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_5906(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_7713: vec3.create(arg1[var8] as number[] | Float32Array<ArrayBufferLike> | undefined),
                        count: 1
                    };
                } else {
                    vec3.add(arg2[var25].field_7713, arg1[var8] as number[] | Float32Array<ArrayBufferLike>);
                    arg2[var25].count++;
                }
                const var26 = arg0.method_5903(var25);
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
                let var31 = this.field_7715![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_7715![var25] = var31 = new Array<{
                        // 822 obf: e._spq
                        field_7693: number | undefined;
                        // 822 obf: e._sps
                        field_7694: unknown;
                        // 822 obf: e._spu
                        field_7695: number;
                        // 822 obf: e._bcx
                        field_7696: number;
                        // 822 obf: e._spv
                        field_7697: number;
                        // 822 obf: e._gmc
                        field_7688: number;
                        // 822 obf: e._jka
                        textureVertexV: number;
                        // 822 obf: e._spw
                        field_7698: number;
                        // 822 obf: e._spx
                        field_7699: number;
                        // 822 obf: e._spz
                        field_7700: number;
                        // 822 obf: e._sqa
                        field_7701: number;
                        // 822 obf: e._sqb
                        field_7702: number;
                        // 822 obf: e._sqc
                        field_7703: number;
                        // 822 obf: e._sqd
                        field_7704: number;
                        // 822 obf: e._sqf
                        field_7705: number;
                        // 822 obf: e._sqg
                        field_7706: number;
                        // 822 obf: e._sqi
                        field_7707: number;
                        // 822 obf: e._sqk
                        field_7708: number | undefined;
                        // 822 obf: e._sql
                        field_7709: number;
                        // 822 obf: e._fgr
                        specularFactor: number;
                    }>(0);
                    var30 = this.field_7689++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_7694 === var9 && var34.field_7695 === var10 && var34.field_7698 === var19 && var34.field_7699 === var20 && var34.field_7700 === var21 && var34.field_7701 === var22 && var34.field_7688 === var27 && var34.textureVertexV === var28 && var34.field_7696 === var2 && var34.field_7697 === var18 && var34.field_7708 === var29 && var34.field_7709 === var26 && var34.specularFactor === var23) {
                            var30 = var34.field_7693;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_7689++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_7693: var30,
                        field_7694: var9,
                        field_7695: var10,
                        field_7696: var2,
                        field_7697: var18,
                        field_7688: var27,
                        textureVertexV: var28,
                        field_7698: var19,
                        field_7699: var20,
                        field_7700: var21,
                        field_7701: var22,
                        field_7702: var13,
                        field_7703: var14,
                        field_7704: var15,
                        field_7705: var1,
                        field_7706: var11,
                        field_7707: var12,
                        field_7708: var29,
                        field_7709: var26,
                        specularFactor: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 822 obf: e.dwa._hwm
    method_5855(
        arg0: {
            // 822 obf: e._gll
            method_5900: (arg0: number) => number;

            // 822 obf: e._gln
            method_5901: (arg0: number) => number;

            // 822 obf: e._glp
            method_5902: (arg0: number) => number;

            // 822 obf: e._bhz
            method_5839: (arg0: number) => number;
        },
        arg1: { field_7713: unknown }[],
        arg2: unknown[],
        arg3: number[],
        arg4: number[]
    ): void;
    method_5855(
        this: GeometryBatch,
        arg0: {
            // 822 obf: e._gll
            method_5900: (arg0: number) => number;

            // 822 obf: e._gln
            method_5901: (arg0: number) => number;

            // 822 obf: e._glp
            method_5902: (arg0: number) => number;

            // 822 obf: e._bhz
            method_5839: (arg0: number) => number;
        },
        arg1: { field_7713: number[] }[],
        arg2: number[][],
        arg3: number[],
        arg4: number[]
    ): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_7689 * field_8339);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_7715!.length; var7++) {
            const var8 = this.field_7715![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_7693! * field_8339;
                let var12 = var11 / 4;
                const var13 = arg0.method_5900(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_5901(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_5902(var7);
                var3[var12++] = var15;

                if (var10.field_7708! > -1) {
                    var1 = arg2[var10.field_7708!];
                } else {
                    var1 = arg1[var7].field_7713;
                }
                this.method_5930(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.specularFactor;
                var11 = 4 * var12++;

                if (var10.field_7696 !== undefined) {
                    var2 = var10.field_7696;
                } else {
                    var2 = var10.field_7709;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.field_7688;
                var3[var12++] = var10.textureVertexV;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_7702;
                var4[var16++] = var10.field_7705;
                let var17 = var10.field_7706 * 8192;
                var17 += 32768;
                let var18 = var10.field_7707 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_7698;
                var6[var11++] = var10.field_7699;
                var6[var11++] = var10.field_7700;
                var6[var11++] = var10.field_7701;
                var6[var11++] = var10.field_7703;
                if (arg0.method_5839(var7) !== undefined) {
                    var6[var11++] = this.field_7641[arg0.method_5839(var7)];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_7697 !== undefined) {
                    var6[var11++] = this.field_7691[var10.field_7697];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_8339 !== 0) {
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
        this.field_7714 = undefined;
        this.field_7715 = undefined;
    }

    // 822 obf: e.dwa._sqm
    method_5930(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 822 obf: e.dwa._ccj
    uploadState(arg0: {
        // 822 obf: e.gl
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
        this.field_7628 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_7648 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 822 obf: e.dwa._kb
    destroy(arg0?: {
        // 822 obf: e._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 822 obf: e.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7629) {
                    var1.deleteVertexArrayOES(this.field_7629[var2]);
                }
                this.field_7629 = {};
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

    // 822 obf: e.dwa.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = field_8339 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7689; var3++) {
            field_8334[0] = var2[var3 * var1 + 0];
            field_8334[1] = var2[var3 * var1 + 1];
            field_8334[2] = var2[var3 * var1 + 2];
            mat4_.multiplyVec3(arg0, field_8334);
            var2[var3 * var1 + 0] = field_8334[0];
            var2[var3 * var1 + 1] = field_8334[1];
            var2[var3 * var1 + 2] = field_8334[2];
        }
    }

    // 822 obf: e.dwa.translate
    translate(arg0: number[]): void {
        const var1 = field_8339 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7689; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 822 obf: e.dwa.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        const var1 = field_8339 / 4;
        const var2 = field_8339 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_7689; var5++) {
            field_8334[0] = var3[var5 * var1 + 0];
            field_8334[1] = var3[var5 * var1 + 1];
            field_8334[2] = var3[var5 * var1 + 2];
            quat4.multiplyVec3(arg0, field_8334);
            var3[var5 * var1 + 0] = field_8334[0];
            var3[var5 * var1 + 1] = field_8334[1];
            var3[var5 * var1 + 2] = field_8334[2];
            if (arg1) {
                field_8334[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_8334[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_8334[2] = 0;
                const var6 = vec3.dot(field_8334, field_8334);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_8334[0] *= var7;
                field_8334[1] *= var7;
                field_8334[2] = 1 - var6 / 2;
                quat4.multiplyVec3(arg0, field_8334);
                this.method_5930(var4, var5 * var2 + 6, field_8334[0], field_8334[1], field_8334[2]);
            }
        }
    }

    // 822 obf: e.dwa._gbm
    zoneAngle(arg0: number, arg1: unknown): void {
        const var1 = field_8339 / 4;
        const var2 = field_8339 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_7689; var5++) {
            field_8334[0] = var3[var5 * var1 + 0];
            field_8334[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_8334[2];
                var3[var5 * var1 + 2] = -field_8334[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_8334[0];
                var3[var5 * var1 + 2] = -field_8334[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_8334[2];
                var3[var5 * var1 + 2] = field_8334[0];
            }

            if (arg1) {
                field_8334[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_8334[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_8334[2] = 0;
                const var6 = vec3.dot(field_8334, field_8334);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_8334[0] *= var7;
                field_8334[1] *= var7;
                field_8334[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_8334[2];
                    field_8334[2] = -field_8334[0];
                    field_8334[0] = var8;
                } else if (arg0 == 2) {
                    field_8334[0] = -field_8334[0];
                    field_8334[2] = -field_8334[2];
                } else if (arg0 == 3) {
                    const var9 = -field_8334[2];
                    field_8334[2] = field_8334[0];
                    field_8334[0] = var9;
                }

                this.method_5930(var4, var5 * var2 + 6, field_8334[0], field_8334[1], field_8334[2]);
            }
        }
    }

    // 822 obf: e.dwa._hwp
    method_5856(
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
    method_5856(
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
        const var1 = field_8339 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7689; var3++) {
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

    // 822 obf: e.dwa._hwr
    method_5857(arg0: {
        // 822 obf: e._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 822 obf: e._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_8339 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_7689; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_8339 + 44] === 1;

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

    // 822 obf: e.dwa._cdp
    gatherDrawCommands(
        arg0: {
            // 822 obf: e._gyx
            method_5923: () => number;
            // 822 obf: e._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 822 obf: e.id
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
            // 822 obf: e._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: GeometryBatch,
        arg0: {
            // 822 obf: e._gyx
            method_5923: () => number;
            // 822 obf: e._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 822 obf: e.id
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
            // 822 obf: e._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_8336.reset();
        arg4.copyState(field_8336);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_7529;
        if ((field_8336.isEnabled(EffectType.field_7220) || field_8336.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_8336.isEnabled(EffectType.DISTANCE_FOG) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.isModifiesAlpha()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_7530;
        }
        if (this.field_7574 || !arg2.method_5688()) {
            field_8336.disable(EffectType.field_7209);
            field_8336.disable(EffectType.field_7210);
            field_8336.disable(EffectType.SPECULAR_LIGHTING);
            field_8336.disable(EffectType.POINT_LIGHTING);
            field_8336.disable(EffectType.SHADOW_MAP);
            field_8336.enable(EffectType.field_7211);
        }
        if ((field_8336.isEnabled(EffectType.field_7220) || field_8336.isEnabled(EffectType.TEXTURE_ATLAS)) && field_8336.isDisabled(EffectType.field_7226) && field_8336.isDisabled(EffectType.field_7221)) {
            if (this.field_7692 === true) {
                if (field_8336.isEnabled(EffectType.field_7210)) {
                    field_8336.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_8336.enable(EffectType.field_7230);
                }
            }
            if (this.field_7575) {
                if (arg2.isEffectEnabled(EffectId.field_7424)) {
                    field_8336.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_8336.enable(EffectType.field_7230);
                }
            }
        }
        const var3 = this.field_7583;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_8336.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_8336.enable(EffectType.field_7229);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_8336);
        const var5 = var4.getEffectList();
        const var6 = DrawCommandPool.allocate(DrawCommandType._internal_gae, method_6358);
        const var7 = EffectManager.getEffectState();
        const var8 = (var7 as typeof var7 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var9 = (var8 as { method_5663: () => unknown }).method_5663();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_5923();
        }
        (var6 as { field_7520: boolean }).field_7520 = var1;
        (var6 as { field_7521: number }).field_7521 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_7404: unknown }).field_7404 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_7710: GeometryBatch }).field_7710 = this;
        (var6 as { pointLightEffect: unknown }).pointLightEffect = var8;
        (var6 as { field_7650: unknown }).field_7650 = var9;
        (var6 as { field_7623: unknown }).field_7623 = var4;
        (var6 as { field_7711: boolean }).field_7711 = var1;
        (var6 as { field_7407: unknown }).field_7407 = arg1;
        (var6 as { priority: number }).priority = var2;
        (
            var6 as {
                viewTransforms: {
                    // 822 obf: e._rxz
                    method_5688: () => unknown;

                    // 822 obf: e._ryh
                    isEffectEnabled: (arg0: number) => unknown;
                };
            }
        ).viewTransforms = arg2;
        (
            var6 as {
                field_7403: {
                    // 822 obf: e.id
                    id: number;
                };
            }
        ).field_7403 = arg3;
        (var6 as { field_7583: number }).field_7583 = var3;
        (var6 as { field_7413: unknown }).field_7413 = arg5;
        (var6 as { field_7617: unknown }).field_7617 = arg6;
        (var6 as { field_7618: unknown }).field_7618 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_7619: number[] }).field_7619 = arg9;
        (var6 as { field_7712: unknown }).field_7712 = arg10;
        (
            var6 as {
                field_7651: {
                    // 822 obf: e._rm
                    isModifiesAlpha: () => boolean;
                };
            }
        ).field_7651 = arg11;
        (var6 as { field_7652: unknown }).field_7652 = arg12;
        return var6;
    }

    // 822 obf: e.dwa._cdt
    method_5826(
        arg0: {
            // 822 obf: e.gl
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

            // 822 obf: e._dkc
            setBlendState: (arg0: boolean) => void;

            // 822 obf: e._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 822 obf: e._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 822 obf: e._dkx
            getViewportSize: () => unknown;
            // 822 obf: e._szw
            polygonMode: unknown;

            // 822 obf: e._dln
            incrementActiveBatchesCount: () => void;

            // 822 obf: e._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: {
            // 822 obf: e._rxz
            method_5688: () => boolean;

            // 822 obf: e._ryh
            isEffectEnabled: (arg0: number) => boolean;

            // 822 obf: e._rxy
            method_5638: (arg0: {
                // 822 obf: e._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 822 obf: e._ryi
            method_5694: (
                arg0: number,
                arg1: {
                    // 822 obf: e._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 822 obf: e._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5659: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg2: {
            // 822 obf: e.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 822 obf: e._pes
            method_5814: (
                arg0: {
                    // 822 obf: e._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 822 obf: e._nky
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
        field_8336.reset();
        arg3.copyState(field_8336);
        let var1 = false;
        if ((field_8336.isEnabled(EffectType.field_7220) || field_8336.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_8336.isEnabled(EffectType.DISTANCE_FOG) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.isModifiesAlpha()))) {
            var1 = true;
        }
        if (this.field_7574 || !arg1.method_5688()) {
            field_8336.disable(EffectType.field_7209);
            field_8336.disable(EffectType.field_7210);
            field_8336.disable(EffectType.SPECULAR_LIGHTING);
            field_8336.disable(EffectType.POINT_LIGHTING);
            field_8336.disable(EffectType.SHADOW_MAP);
            field_8336.enable(EffectType.field_7211);
        }
        if ((field_8336.isEnabled(EffectType.field_7220) || field_8336.isEnabled(EffectType.TEXTURE_ATLAS)) && field_8336.isDisabled(EffectType.field_7221) && field_8336.isDisabled(EffectType.field_7226)) {
            if (this.field_7692 === true) {
                if (field_8336.isEnabled(EffectType.field_7210)) {
                    field_8336.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_8336.enable(EffectType.field_7230);
                }
            }
            if (this.field_7575) {
                if (arg1.isEffectEnabled(EffectId.field_7424)) {
                    field_8336.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_8336.enable(EffectType.field_7230);
                }
            }
        }
        const var2 = this.field_7583;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_8336.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_8336.enable(EffectType.field_7229);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_8336);
        const var4 = var3.getEffectList();
        const var5 = var4.method_5472(field_8336);
        (
            this.method_5827 as ((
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
                typeof this.method_5827
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 822 obf: e.dwa._sqq
    method_5931(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_7641.length; var2++) {
            if (this.field_7641[var2] !== undefined) {
                var1++;
            }
        }
        this.field_7716 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_7641.length; var4++) {
            if (this.field_7641[var4] == undefined) {
                continue;
            }
            this.field_7716[var3++] = var4;
            this.field_7716[var3++] = this.field_7641[var4];
        }
        (this.field_7641 as number[] & { field_7716: Int32Array<ArrayBufferLike> }).field_7716 = this.field_7716;
    }

    // 822 obf: e.dwa._sqs
    method_5932(
        arg0: {
            // 822 obf: e._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 822 obf: e._rxy
            method_5638: (arg0: {
                // 822 obf: e._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 822 obf: e._ryi
            method_5694: (
                arg0: number,
                arg1: {
                    // 822 obf: e._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 822 obf: e._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5659: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_7212)) {
        } else if (arg1.isEnabled(EffectType.field_7226)) {
        } else if (arg1.isEnabled(EffectType.field_7221)) {
        } else {
            if ((!arg1.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg1.isEnabled(EffectType.field_7209)) || arg1.isEnabled(EffectType.field_7210)) {
                arg2.method_5638(arg0);
            }
            if (arg1.isEnabled(EffectType.POINT_LIGHTING)) {
                arg2.method_5694(EffectId.POINTLIGHT, arg0);
            }
            if (arg1.isEnabled(EffectType.SHADOW_MAP)) {
                const var1 = arg2.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg0.setUniform(ShaderElement.uSunlightViewMatrix, var1.geSuntLightViewMatrix());
                var1.method_5659(arg0);
            }
            if (arg1.isEnabled(EffectType.DISTANCE_FOG)) {
                arg2.method_5694(EffectId.field_7423, arg0);
            }
            if (arg1.isEnabled(EffectType.field_7213)) {
                arg2.method_5694(EffectId.field_7427, arg0);
            }
            if (arg1.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg2.method_5694(EffectId.LIGHT_SCATTERING, arg0);
            }
            if (arg1.isEnabled(EffectType.field_7214)) {
                arg2.method_5694(EffectId.field_7214, arg0);
            }
            if (arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                arg2.method_5694(EffectId.field_7424, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_7217)) {
            arg0.setUniform(ShaderElement.field_7283, ReflectionManager.method_5714());
        }
    }

    // 822 obf: e.dwa._squ
    method_5933(
        arg0: {
            // 822 obf: e._nky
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
        if (arg1.isEnabled(EffectType.field_7212) || (!arg1.isEnabled(EffectType.field_7226) && !arg1.isEnabled(EffectType.field_7221) && (arg1.isEnabled(EffectType.field_7209) || arg1.isEnabled(EffectType.field_7210) || arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            arg0.setUniform(ShaderElement.field_7238, arg4);
        }
        if (arg1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0_2: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(arg2 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, arg0);
            arg0.setUniform(ShaderElement.field_7248, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_7220)) {
            if (arg6 !== undefined) {
                arg0.setUniform(ShaderElement.field_7295, arg6);
            } else {
                arg0.setUniform(ShaderElement.field_7295, field_8335);
            }
        }
    }

    // 822 obf: e.dwa._sqw
    method_5934(
        arg0: {
            // 822 obf: e._nky
            setUniform: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 822 obf: e._rh
            method_5842: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 822 obf: e._ri
            method_5843: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_7215)) {
            if (this.field_7641 !== undefined && this.field_7716 === undefined) {
                this.method_5931();
            }
            if (this.field_7640 > 1) {
                arg2.method_5842(this.field_7641, -1, field_8337);
            }
            arg0.setUniform(ShaderElement.uBoneTransforms, field_8337);
            if (arg1.isEnabled(EffectType.field_7220)) {
                if (this.field_7690 > 1) {
                    arg2.method_5843(this.field_7691, field_8338);
                }
                arg0.setUniform(ShaderElement.uLabelDeltas, field_8338);
            }
        }
    }

    // 822 obf: e.dwa._sqy
    method_5935(
        arg0: {
            // 822 obf: e._nky
            setUniform: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.ALPHA_ENABLED)) {
            arg0.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 822 obf: e.dwa._cdu
    method_5827(
        arg0: {
            // 822 obf: e._nkh
            getAttributeLocation: (arg0: number) => number;

            // 822 obf: e._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 822 obf: e.gl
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

            // 822 obf: e._dkc
            setBlendState: (arg0: boolean) => void;

            // 822 obf: e._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 822 obf: e._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 822 obf: e._dkx
            getViewportSize: () => unknown;
            // 822 obf: e._szw
            polygonMode: unknown;

            // 822 obf: e._dln
            incrementActiveBatchesCount: () => void;

            // 822 obf: e._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg3: {
            // 822 obf: e._rxy
            method_5638: (arg0: {
                // 822 obf: e._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 822 obf: e._ryi
            method_5694: (
                arg0: number,
                arg1: {
                    // 822 obf: e._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 822 obf: e._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5659: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 822 obf: e.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 822 obf: e._pes
            method_5814: (
                arg0: {
                    // 822 obf: e._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 822 obf: e._nky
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
        let var3 = this.field_7629[String(arg5)];
        (ShaderManager.bindShader as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_7629[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.incrementEnabledVAttAttrCount();
                var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (arg5.isEnabled(EffectType.field_7212)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7325.id));
                } else if (arg5.isEnabled(EffectType.field_7226)) {
                } else if (arg5.isEnabled(EffectType.field_7221)) {
                } else if (arg5.isEnabled(EffectType.field_7209) || arg5.isEnabled(EffectType.field_7210) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7325.id));
                    if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        arg2.incrementEnabledVAttAttrCount();
                        var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7341.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_7220)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7326.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7330.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7340.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_7215)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7327.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_8339, 0);
            if (arg5.isEnabled(EffectType.field_7215)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7327.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_8339,
                    44
                );
            }
            if (arg5.isEnabled(EffectType.field_7212)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7325.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_8339,
                    12
                );
            } else if (arg5.isEnabled(EffectType.field_7226)) {
            } else if (arg5.isEnabled(EffectType.field_7221)) {
            } else if (arg5.isEnabled(EffectType.field_7209) || arg5.isEnabled(EffectType.field_7210) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7325.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_8339,
                    12
                );
                if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_7341.id), 1, var1.FLOAT, false, field_8339, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_7220)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7326.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    true,
                    field_8339,
                    20
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_7330.id), 2, var1.FLOAT, false, field_8339, 24);
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                    4,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_8339,
                    32
                );
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7340.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_8339,
                    40
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_7215)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7327.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_8339,
                    44
                );
            }
        }
        arg7.method_5814(arg0, arg5);
        this.method_5932(arg0, arg5, arg3, arg2.getViewportSize());
        this.method_5933(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_5934(arg0, arg5, arg13);
        this.method_5935(arg0, arg5, arg6);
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

// 822 obf: e.dwa.m
method_6357 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 822 obf: e.dwa.h
class GeometryBatchHInstanceImpl {
    // 822 obf: e.dwa.h._sph
    field_7710:
        | {
              method_5827: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_5529: () => void } | undefined,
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
    // 822 obf: e.dwa.h._cco
    pointLightEffect: { method_5665: (arg0: undefined) => void } | undefined;
    // 822 obf: e.dwa.h._hws
    field_7650: undefined;
    // 822 obf: e.dwa.h._cdc
    field_7623: undefined;
    // 822 obf: e.dwa.h._sqn
    field_7711: undefined;
    // 822 obf: e.dwa.h._bi
    field_7407: { method_5529: () => void } | undefined;
    // 822 obf: e.dwa.h._hwu
    viewTransforms: undefined;
    // 822 obf: e.dwa.h._ewv
    field_7403: undefined;
    // 822 obf: e.dwa.h._dbz
    field_7583: undefined;
    // 822 obf: e.dwa.h._ccr
    field_7413: undefined;
    // 822 obf: e.dwa.h._cct
    field_7617: undefined;
    // 822 obf: e.dwa.h._ccu
    field_7618: undefined;
    // 822 obf: e.dwa.h._bnr
    textureAtlasesInfo: undefined;
    // 822 obf: e.dwa.h._ccw
    field_7619: undefined;
    // 822 obf: e.dwa.h._sqo
    field_7712: undefined;
    // 822 obf: e.dwa.h._hoh
    field_7651: undefined;
    // 822 obf: e.dwa.h._hwv
    field_7652: undefined;
    // 822 obf: e.dfu._ccl
    shaderTypeID: unknown;
    // 822 obf: e.dfu._cdr
    drawEyeDepth!: number;
    // 822 obf: e.dfu._ewx
    field_7404: unknown;
    // 822 obf: e.dfu._fem
    field_7520!: boolean;
    // 822 obf: e.dfu._fen
    field_7521!: number;
    // 822 obf: e.dfu._fep
    field_7522!: boolean;

    // 822 obf: e.dwa.h.<init>
    constructor() {
        (BrowserRuntime.method_5463 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_7710 = undefined;
        this.pointLightEffect = undefined;
        this.field_7650 = undefined;
        this.field_7623 = undefined;
        this.field_7711 = undefined;
        this.field_7407 = undefined;
        this.viewTransforms = undefined;
        this.field_7403 = undefined;
        this.field_7583 = undefined;
        this.field_7413 = undefined;
        this.field_7617 = undefined;
        this.field_7618 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_7619 = undefined;
        this.field_7712 = undefined;
        this.field_7651 = undefined;
        this.field_7652 = undefined;
    }

    // 822 obf: e.dwa.h._cdf
    execute(): void {
        this.pointLightEffect!.method_5665(this.field_7650);
        this.field_7710!.method_5827(
            this.field_7623,
            this.field_7711,
            this.field_7407,
            this.viewTransforms,
            this.field_7403,
            this.field_7404,
            this.field_7583,
            this.field_7413,
            this.field_7617,
            this.field_7618,
            this.textureAtlasesInfo,
            this.field_7619,
            this.field_7712,
            this.field_7651,
            this.field_7652
        );
        this.field_7407!.method_5529();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_7169', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 822 obf: e.dwa.e
const method_6358 = () => {
    return new GeometryBatchHInstanceImpl();
};
