import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';
import type { Model } from '../../runetek5/model/Model';
import type { ViewTransforms } from '../../view/ViewTransforms';

import type { class_149 } from '../../../unidentified/class_149';
import type { AnimationFrameRT7 } from '../animation/AnimationFrameRT7';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { class_95 } from '../../../unidentified/class_95';
import { class_42 } from '../../../unidentified/class_42';
import { AnimationConstants } from '../animation/AnimationConstants';
import { AlphaMode } from '../constants/AlphaMode';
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

// 822 obf: bootstrap.beq.g
type GeometryBatchGInstance = GeometryBatchGInstanceImpl;

// 822 obf: bootstrap.beq.n
let method_4258: (
    arg0: {
        // 822 obf: bootstrap._gal
        batchGroupId: number | undefined;
    },
    arg1: {
        // 822 obf: bootstrap._gal
        batchGroupId: number | undefined;
    }
) => number;

// Candidate method: _gay = serializeToPacket
// Candidate method: _jd = gatherDrawCommands

// 822 obf: bootstrap.beq.c
let field_4657: number;

// 822 obf: bootstrap.beq.e
const field_4658 = new Float32Array(3);
// 822 obf: bootstrap.beq.k
const field_4659 = new Float32Array(4);
// 822 obf: bootstrap.beq.m
const field_4660 = new EffectList();
// 822 obf: bootstrap.beq.b
const field_4661 = new Float32Array(AnimationConstants.field_416 * 12);
for (field_4657 = 0; field_4657 < 12; field_4657++) {
    field_4661[field_4657] = AnimationConstants.boneMatrixBuffer[field_4657];
}
// 822 obf: bootstrap.beq.a
const field_4662 = new Float32Array(AnimationConstants.field_417 * 4);
for (field_4657 = 0; field_4657 < 4; field_4657++) {
    field_4662[field_4657] = AnimationConstants.field_420[field_4657];
}
// 822 obf: bootstrap.beq.i
let field_4663 = 0;
field_4663 += 12;
field_4663 += 4;
field_4663 += 4;
field_4663 += 4;
field_4663 += 8;
field_4663 += 8;
field_4663 += 4;
field_4663 += 1;
field_4663 += 2;
field_4663 += 1;
// 822 obf: bootstrap.beq
export class GeometryBatch {
    // 822 obf: bootstrap.beq._bnq
    faceCount: number;
    // 822 obf: bootstrap.beq._xgq
    private field_823: number[] | undefined;
    // 822 obf: bootstrap.beq._xgs
    field_795: number;
    // 822 obf: bootstrap.beq._xgu
    private field_824:
        | {
              field_799: number | undefined;
              field_800: unknown;
              field_801: number;
              field_802: number;
              field_803: number;
              u: number;
              textureVertexV: number;
              field_804: number;
              field_805: number;
              field_806: number;
              field_807: number;
              field_808: number;
              field_809: number;
              field_810: number;
              field_811: number;
              field_812: number;
              field_813: number;
              field_814: number | undefined;
              field_815: number;
              specularFactor: number;
          }[][]
        | undefined;
    // 822 obf: bootstrap.beq._fzx
    field_686: number;
    // 822 obf: bootstrap.beq._fzy
    field_687: number[];
    // 822 obf: bootstrap.beq._xgv
    field_825: Int32Array | undefined;
    // 822 obf: bootstrap.beq._xgw
    field_796: number;
    // 822 obf: bootstrap.beq._xgx
    field_797: number[];
    // 822 obf: bootstrap.beq._cuw
    alphaMode!: number;
    // 822 obf: bootstrap.beq._dbz
    field_106!: number;
    // 822 obf: bootstrap.beq._dbx
    blendMode!: number;
    // 822 obf: bootstrap.beq._xgz
    field_798!: boolean;
    // 822 obf: bootstrap.beq._dbd
    field_98!: boolean;
    // 822 obf: bootstrap.beq._dbb
    field_97!: boolean;
    // 822 obf: bootstrap.beq._bns
    arrayBufferData: ArrayBuffer | undefined;
    // 822 obf: bootstrap.beq._bnv
    arrayBufferId: WebGLBuffer | null | undefined;
    // 822 obf: bootstrap.beq._bnu
    field_694!: number;
    // 822 obf: bootstrap.beq._gai
    indexBufferData: ArrayBuffer | undefined;
    // 822 obf: bootstrap.beq._gbk
    indexBufferId: WebGLBuffer | null | undefined;
    // 822 obf: bootstrap.beq._gaj
    field_695!: number;
    // 822 obf: bootstrap.beq._bnw
    field_707!: Record<string, unknown>;
    // 822 obf: bootstrap.beq._fzr
    field_706: { field_816: GeometryBatch; batchGroupId: number | undefined }[] | undefined;
    // 822 obf: bootstrap.beq._fzs
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 822 obf: bootstrap.beq._gae
    field_692!: number;
    // 822 obf: bootstrap.beq._gag
    field_693!: number;

    // 822 obf: bootstrap.beq.<init>
    constructor(
        arg0?: class_149,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 822 obf: bootstrap._bnq
            faceCount: number;
            // 822 obf: bootstrap._xgs
            field_795: number;
            // 822 obf: bootstrap._fzx
            field_686: number;
            // 822 obf: bootstrap._fzy
            field_687: number[];
            // 822 obf: bootstrap._xgw
            field_796: number;
            // 822 obf: bootstrap._xgx
            field_797: number[];
            // 822 obf: bootstrap._cuw
            alphaMode: number;
            // 822 obf: bootstrap._dbz
            field_106: number;
            // 822 obf: bootstrap._dbx
            blendMode: number;
            // 822 obf: bootstrap._xgz
            field_798: boolean;
            // 822 obf: bootstrap._dbd
            field_98: boolean;
            // 822 obf: bootstrap._dbb
            field_97: boolean;
            // 822 obf: bootstrap._bns
            arrayBufferData: ArrayBuffer;
            // 822 obf: bootstrap._bnu
            field_694: number;
            // 822 obf: bootstrap._gai
            indexBufferData: ArrayBuffer;
            // 822 obf: bootstrap._gaj
            field_695: number;
            // 822 obf: bootstrap._fzs
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ) {
        this.faceCount = 0;
        this.field_823 = new Array<number>(0);
        this.field_795 = 0;
        this.field_824 = new Array<
            {
                field_799: number | undefined;
                field_800: unknown;
                field_801: number;
                field_802: number;
                field_803: number;
                u: number;
                textureVertexV: number;
                field_804: number;
                field_805: number;
                field_806: number;
                field_807: number;
                field_808: number;
                field_809: number;
                field_810: number;
                field_811: number;
                field_812: number;
                field_813: number;
                field_814: number | undefined;
                field_815: number;
                specularFactor: number;
            }[]
        >(0);
        this.field_686 = 1;
        this.field_687 = new Array<number>(0);
        this.field_825 = undefined;
        this.field_796 = 1;
        this.field_797 = new Array<number>(0);

        this.field_707 = {};
        this.field_706 = undefined;
        this.batchRanges = undefined;
        this.method_1(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 822 obf: bootstrap.beq._bg
    method_1(
        arg0?: class_149,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 822 obf: bootstrap._bnq
            faceCount: number;
            // 822 obf: bootstrap._xgs
            field_795: number;
            // 822 obf: bootstrap._fzx
            field_686: number;
            // 822 obf: bootstrap._fzy
            field_687: number[];
            // 822 obf: bootstrap._xgw
            field_796: number;
            // 822 obf: bootstrap._xgx
            field_797: number[];
            // 822 obf: bootstrap._cuw
            alphaMode: number;
            // 822 obf: bootstrap._dbz
            field_106: number;
            // 822 obf: bootstrap._dbx
            blendMode: number;
            // 822 obf: bootstrap._xgz
            field_798: boolean;
            // 822 obf: bootstrap._dbd
            field_98: boolean;
            // 822 obf: bootstrap._dbb
            field_97: boolean;
            // 822 obf: bootstrap._bns
            arrayBufferData: ArrayBuffer;
            // 822 obf: bootstrap._bnu
            field_694: number;
            // 822 obf: bootstrap._gai
            indexBufferData: ArrayBuffer;
            // 822 obf: bootstrap._gaj
            field_695: number;
            // 822 obf: bootstrap._fzs
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ): void {
        if (arg0 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            } else {
                this.alphaMode = arg0.method_91();
            }
            this.field_106 = arg0.method_92();
            this.blendMode = arg0.method_90();
            this.field_798 = arg0.method_83() > 0;
            this.field_98 = arg0.method_103();
            this.field_97 = arg0.method_102();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_106 = 0;
            this.blendMode = class_42.field_52;
            this.field_798 = false;
            this.field_98 = false;
            this.field_97 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_795 = arg4.field_795;
            this.field_686 = arg4.field_686;
            this.field_687 = arg4.field_687;
            this.field_796 = arg4.field_796;
            this.field_797 = arg4.field_797;
            this.alphaMode = arg4.alphaMode;
            this.field_106 = arg4.field_106;
            this.blendMode = arg4.blendMode;
            this.field_798 = arg4.field_798;
            this.field_98 = arg4.field_98;
            this.field_97 = arg4.field_97;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_694 = arg4.field_694;
            this.indexBufferData = arg4.indexBufferData;
            this.field_695 = arg4.field_695;
            this.batchRanges = arg4.batchRanges;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.method_116();
            this.field_795 = arg6.method_116();
            this.field_686 = arg6.method_116();
            this.field_687 = [];
            for (let var1 = 0; var1 < this.field_686 - 1; var1++) {
                this.field_687[arg6.method_116()] = arg6.method_116();
            }
            this.field_796 = arg6.method_116();
            this.field_797 = [];
            for (let var2 = 0; var2 < this.field_796 - 1; var2++) {
                this.field_797[arg6.method_116()] = arg6.method_116();
            }
            this.alphaMode = arg6.g1();
            this.field_106 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_692 = arg6.g1();
            this.field_693 = arg6.g1();
            this.field_798 = arg6.g1() === 1;
            this.field_98 = arg6.g1() === 1;
            this.field_97 = arg6.g1() === 1;
            const var3 = arg6.method_116();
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
            arg6.method_584(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.method_584(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.method_91();
            this.field_106 = arg3.method_92();
            this.blendMode = arg3.method_90();
            this.field_798 = arg3.method_745();
            this.field_98 = arg3.method_103();
            this.field_97 = arg3.method_102();
            this.field_706 = new Array(0);
            this.method_609(arg3, arg5);
        } else {
            throw new Error('1675 ');
        }
    }

    // 822 obf: bootstrap.beq._jli
    method_742(): number {
        return this.faceCount;
    }

    // 822 obf: bootstrap.beq._xhb
    method_743(arg0: number): number {
        return this.field_823![arg0];
    }

    // 822 obf: bootstrap.beq._xhd
    method_744(): number {
        return this.field_795;
    }

    // 822 obf: bootstrap.beq._dfz
    method_91(): number {
        return this.alphaMode;
    }

    // 822 obf: bootstrap.beq._dgb
    method_92(): number {
        return this.field_106;
    }

    // 822 obf: bootstrap.beq._dfy
    method_90(): number {
        return this.blendMode;
    }

    // 822 obf: bootstrap.beq._xhf
    method_745(): boolean {
        return this.field_798;
    }

    // 822 obf: bootstrap.beq._lbh
    method_103(): boolean {
        return this.field_98;
    }

    // 822 obf: bootstrap.beq._lbg
    method_102(): boolean {
        return this.field_97;
    }

    // 822 obf: bootstrap.beq._gat
    method_607(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 822 obf: bootstrap.beq._gau
    method_608(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 822 obf: bootstrap.beq._gav
    method_609(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.method_742();
        this.field_795 += arg0.method_744();
        this.field_706!.push({
            field_816: arg0,
            batchGroupId: arg1
        });
    }

    // 822 obf: bootstrap.beq._bdd
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_795: number;
        field_686: number;
        field_687: number[];
        field_796: number;
        field_797: number[];
        alphaMode: number;
        field_106: number;
        blendMode: number;
        field_798: boolean;
        field_98: boolean;
        field_97: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_694: number;
        indexBufferData: ArrayBuffer | undefined;
        field_695: number;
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
            field_795: this.field_795,
            field_686: this.field_686,
            field_687: this.field_687,
            field_796: this.field_796,
            field_797: this.field_797,
            alphaMode: this.alphaMode,
            field_106: this.field_106,
            blendMode: this.blendMode,
            field_798: this.field_798,
            field_98: this.field_98,
            field_97: this.field_97,
            arrayBufferData: var1,
            field_694: this.field_694,
            indexBufferData: var2,
            field_695: this.field_695,
            batchRanges: this.batchRanges
        };
    }

    // 822 obf: bootstrap.beq._gay
    method_117(arg0: {
        // 822 obf: bootstrap._giy
        method_118: (arg0: number) => void;

        // 822 obf: bootstrap._giw
        method_119: (arg0: number) => void;

        // 822 obf: bootstrap._izy
        method_120: (arg0: number) => void;

        // 822 obf: bootstrap._jaj
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.method_118(this.faceCount);
        arg0.method_118(this.field_795);
        arg0.method_118(this.field_686);
        for (let var1 = 0; var1 < this.field_687.length; var1++) {
            if (this.field_687[var1] !== undefined) {
                arg0.method_118(var1);
                arg0.method_118(this.field_687[var1]);
            }
        }
        arg0.method_118(this.field_796);
        for (let var2 = 0; var2 < this.field_797.length; var2++) {
            if (this.field_797[var2] !== undefined) {
                arg0.method_118(var2);
                arg0.method_118(this.field_797[var2]);
            }
        }
        arg0.method_119(this.alphaMode);
        arg0.method_119(this.field_106);
        arg0.method_119(this.blendMode);
        arg0.method_119(this.field_692);
        arg0.method_119(this.field_693);
        arg0.method_119(this.field_798 ? 1 : 0);
        arg0.method_119(this.field_98 ? 1 : 0);
        arg0.method_119(this.field_97 ? 1 : 0);
        if (this.batchRanges !== undefined) {
            arg0.method_118(this.batchRanges.length);
            for (let var3 = 0; var3 < this.batchRanges.length; var3++) {
                arg0.method_120(this.batchRanges[var3].batchGroupId);
                arg0.method_120(this.batchRanges[var3].firstVertex);
                arg0.method_120(this.batchRanges[var3].batchCount);
            }
        } else {
            arg0.method_118(0);
        }
        arg0.method_120(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.method_120(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 822 obf: bootstrap.beq._gaz
    method_610(): boolean {
        if (this.field_686 > 1 || this.field_796 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: bootstrap.beq._gbb
    method_611(): number {
        return this.field_694 + this.field_695;
    }

    // 822 obf: bootstrap.beq._gbc
    method_612(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.method_91()) {
            return false;
        }
        if (this.blendMode !== arg0.method_90()) {
            return false;
        }
        if (this.field_798 !== arg0.method_745()) {
            return false;
        }
        if (this.field_98 !== arg0.method_103()) {
            return false;
        }
        if (this.field_97 !== arg0.method_102()) {
            return false;
        }
        if ((this.faceCount + arg0.method_742()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.field_58 && this.field_106 !== arg0.method_92()) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.beq._gbe
    method_613(): void {
        this.field_706!.sort(method_4258);
        this.arrayBufferData = new ArrayBuffer(this.field_795 * field_4663);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_706!.length; var7++) {
            const var8 = this.field_706![var7].field_816;
            const var9 = this.field_706![var7].batchGroupId;
            const buffer = var8.method_608();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_4663;
            if (var9 !== undefined && (var7 === 0 || this.field_706![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_706!.length - 1 || this.field_706![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_607();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_686 = 1;
        this.field_687 = [];
        this.field_796 = 1;
        this.field_797 = [];
        this.field_706 = undefined;
    }

    // 822 obf: bootstrap.beq._xhh
    method_746(arg0: number, arg1?: class_149, arg2?: number[], arg3?: number, arg4?: number): boolean {
        if (arg4 !== undefined && this.alphaMode !== arg4) {
            return false;
        }
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.method_90()) {
                return false;
            }
            if (arg4 === undefined && this.alphaMode !== arg1.method_91()) {
                return false;
            }
            if (this.field_798 !== arg1.method_83() > 0) {
                return false;
            }
            if (this.field_98 !== arg1.method_103()) {
                return false;
            }
            if (this.field_97 !== arg1.method_102()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.field_58 && this.field_106 !== arg1.method_92()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_687[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_687[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_687[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_686 + var1 > AnimationConstants.field_416) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_797[arg3] === undefined && this.field_796 + 1 > AnimationConstants.field_417) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_823!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_687[arg2[0]] === undefined) {
                this.field_687[arg2[0]] = this.field_686++;
            }
            if (arg2[1] !== undefined && this.field_687[arg2[1]] === undefined) {
                this.field_687[arg2[1]] = this.field_686++;
            }
            if (arg2[2] !== undefined && this.field_687[arg2[2]] === undefined) {
                this.field_687[arg2[2]] = this.field_686++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_797[arg3] === undefined) {
                this.field_797[arg3] = this.field_796++;
            }
        }
        return true;
    }

    // 822 obf: bootstrap.beq._xhj
    method_747(arg0: {
        // 822 obf: bootstrap._jlt
        method_724: () => unknown;

        // 822 obf: bootstrap._jlv
        method_725: (arg0: unknown) => number;
    }): void {
        if (arg0.method_724()) {
            this.field_823!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_725(arg0_2) - arg0.method_725(arg1);
            });
        }
    }

    // 822 obf: bootstrap.beq._xhk
    method_748(
        arg0: {
            // 822 obf: bootstrap._jlz
            method_726: (arg0: number) => number | undefined;

            // 822 obf: bootstrap._jmj
            method_727: (arg0: number) => number;

            // 822 obf: bootstrap._jlq
            method_728: (arg0: number) => boolean;

            // 822 obf: bootstrap._jme
            method_729: (arg0: number, arg1: class_149 | undefined) => number;

            // 822 obf: bootstrap._jlr
            method_730: (arg0: number) => boolean;

            // 822 obf: bootstrap._jll
            method_731: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 822 obf: bootstrap._jmm
            method_732: (arg0: number, arg1: Float32Array) => void;

            // 822 obf: bootstrap._bco
            method_593: (arg0: number) => number;

            // 822 obf: bootstrap._jlj
            method_733: (arg0: number, arg1: number) => number;

            // 822 obf: bootstrap._jph
            method_734: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_821: Float32Array; field_822: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: class_149 | undefined = undefined;

        const var4 = this.field_823!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_823!.length; var7++) {
            const var8 = this.field_823![var7];
            const var9 = arg0.method_726(var8);
            const var10 = arg0.method_727(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.method_195(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_73();
                    var12 = var3.method_74();
                    if (arg3 !== undefined) {
                        const var16 = var3.method_48();
                        if (var16 !== -1) {
                            if (var3.method_106() && TextureManager.method_158()) {
                                var13 = (
                                    arg3.method_208() as (
                                        { method_184: (arg0: number) => number } | { method_185: (arg0: number) => number }
                                    ) & {
                                        method_184: (arg0: number) => number;
                                    }
                                ).method_184(var16);
                                var1 = (
                                    arg3.method_208() as (
                                        { method_184: (arg0: number) => number } | { method_185: (arg0: number) => number }
                                    ) & {
                                        method_185: (arg0: number) => number;
                                    }
                                ).method_185(var16);
                                var14 = 1;
                            } else {
                                var13 = (
                                    arg3.method_207() as (
                                        { method_184: (arg0: number) => number } | { method_185: (arg0: number) => number }
                                    ) & {
                                        method_184: (arg0: number) => number;
                                    }
                                ).method_184(var16);
                                var1 = (
                                    arg3.method_207() as (
                                        { method_184: (arg0: number) => number } | { method_185: (arg0: number) => number }
                                    ) & {
                                        method_185: (arg0: number) => number;
                                    }
                                ).method_185(var16);
                            }
                        }
                        const var17 = var3.method_50();
                        if (var17 !== -1) {
                            var15 = (
                                arg3.method_207() as (
                                    { method_184: (arg0: number) => number } | { method_185: (arg0: number) => number }
                                ) & {
                                    method_184: (arg0: number) => number;
                                }
                            ).method_184(var17);
                            if (var1 === undefined) {
                                var1 = (
                                    arg3.method_207() as (
                                        { method_184: (arg0: number) => number } | { method_185: (arg0: number) => number }
                                    ) & {
                                        method_185: (arg0: number) => number;
                                    }
                                ).method_185(var17);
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
            const var18 = var13 !== 0 || var15 !== 0;

            if (arg0.method_728(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_729(var8, var3);
            }
            const var19 = arg0.method_730(var8);
            arg1[var8] = arg0.method_731(var8);
            arg0.method_732(var8, var6);
            const var20 = arg0.method_593(var8);
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            let var24 = 0;
            let var25 = 0;
            if (var3 !== undefined) {
                var21 = var3.method_93() === class_95.field_63 || var3.method_93() === class_95.field_66 ? 1 : 0;
                var23 = var3.method_93() === class_95.field_64 ? 1 : 0;
                var22 = var3.method_94() === class_95.field_63 || var3.method_94() === class_95.field_66 ? 1 : 0;
                var24 = var3.method_94() === class_95.field_64 ? 1 : 0;
                var25 = var3.method_83();
            }
            for (let var26 = 0; var26 < 3; var26++) {
                const var27 = arg0.method_733(var8, var26);
                if (arg2[var27] === undefined) {
                    arg2[var27] = {
                        field_821: vec3.create(arg1[var8] as number[] | undefined),
                        field_822: 1
                    };
                } else {
                    (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: unknown) => unknown[]) & typeof vec3.add)(
                        arg2[var27].field_821,
                        arg1[var8]
                    );
                    arg2[var27].field_822++;
                }
                const var28 = arg0.method_734(var27);
                let var29 = 0.01;
                let var30 = 0.01;
                if (arg3 !== undefined && var18) {
                    var29 = var6[var26];
                    var30 = var6[var26 + 3];
                }
                let var31: number | undefined = undefined;
                if (var19 === true) {
                    var31 = var8;
                }
                let var32: number | undefined = undefined;
                let var33 = this.field_824![var27];
                let var34 = false;
                if (var33 === undefined) {
                    this.field_824![var27] = var33 = new Array<{
                        // 822 obf: bootstrap._xho
                        field_799: number | undefined;
                        // 822 obf: bootstrap._xhp
                        field_800: unknown;
                        // 822 obf: bootstrap._xhq
                        field_801: number;
                        // 822 obf: bootstrap._bcx
                        field_802: number;
                        // 822 obf: bootstrap._xhr
                        field_803: number;
                        // 822 obf: bootstrap.u
                        u: number;
                        // 822 obf: bootstrap._jka
                        textureVertexV: number;
                        // 822 obf: bootstrap._xhs
                        field_804: number;
                        // 822 obf: bootstrap._xht
                        field_805: number;
                        // 822 obf: bootstrap._xhu
                        field_806: number;
                        // 822 obf: bootstrap._xhv
                        field_807: number;
                        // 822 obf: bootstrap._xhw
                        field_808: number;
                        // 822 obf: bootstrap._xhx
                        field_809: number;
                        // 822 obf: bootstrap._xhy
                        field_810: number;
                        // 822 obf: bootstrap._xia
                        field_811: number;
                        // 822 obf: bootstrap._xic
                        field_812: number;
                        // 822 obf: bootstrap._xie
                        field_813: number;
                        // 822 obf: bootstrap._xig
                        field_814: number | undefined;
                        // 822 obf: bootstrap._xih
                        field_815: number;
                        // 822 obf: bootstrap._fgr
                        specularFactor: number;
                    }>(0);
                    var32 = this.field_795++;
                } else {
                    for (let var35 = 0; var35 < var33.length; var35++) {
                        const var36 = var33[var35];
                        if (var36.field_800 === var9 && var36.field_801 === var10 && var36.field_804 === var21 && var36.field_805 === var22 && var36.field_806 === var23 && var36.field_807 === var24 && var36.u === var29 && var36.textureVertexV === var30 && var36.field_802 === var2 && var36.field_803 === var20 && var36.field_814 === var31 && var36.field_815 === var28 && var36.specularFactor === var25) {
                            var32 = var36.field_799;
                            var34 = true;
                            break;
                        }
                    }
                    if (!var34) {
                        var32 = this.field_795++;
                    }
                }
                if (!var34) {
                    var33.push({
                        field_799: var32,
                        field_800: var9,
                        field_801: var10,
                        field_802: var2,
                        field_803: var20,
                        u: var29,
                        textureVertexV: var30,
                        field_804: var21,
                        field_805: var22,
                        field_806: var23,
                        field_807: var24,
                        field_808: var13,
                        field_809: var14,
                        field_810: var15,
                        field_811: var1,
                        field_812: var11,
                        field_813: var12,
                        field_814: var31,
                        field_815: var28,
                        specularFactor: var25
                    });
                }
                var5[var7 * 3 + var26] = var32!;
            }
        }
    }

    // 822 obf: bootstrap.beq._gbj
    method_615(arg0: Model, arg1: { field_821: unknown }[], arg2: unknown[], arg3: number[], arg4: number[]): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_795 * field_4663);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_824!.length; var7++) {
            const var8 = this.field_824![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_799! * field_4663;
                let var12 = var11 / 4;
                const var13 = arg0.method_735(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_736(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_737(var7);
                var3[var12++] = var15;

                if (var10.field_814! > -1) {
                    var1 = arg2[var10.field_814!] as number[];
                } else {
                    var1 = arg1[var7].field_821 as number[];
                }
                this.method_749(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.specularFactor;
                var11 = 4 * var12++;

                if (var10.field_802 !== undefined) {
                    var2 = var10.field_802;
                } else {
                    var2 = var10.field_815;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.u;
                var3[var12++] = var10.textureVertexV;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_808;
                var4[var16++] = var10.field_811;
                let var17 = var10.field_812 * 8192;
                var17 += 32768;
                let var18 = var10.field_813 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_804;
                var6[var11++] = var10.field_805;
                var6[var11++] = var10.field_806;
                var6[var11++] = var10.field_807;
                var6[var11++] = var10.field_809;
                if (arg0.method_592(var7) !== undefined) {
                    var6[var11++] = this.field_687[arg0.method_592(var7) as number];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_803 !== undefined) {
                    var6[var11++] = this.field_797[var10.field_803];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_4663 !== 0) {
                    throw new Error('1676 ');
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
        this.field_823 = undefined;
        this.field_824 = undefined;
    }

    // 822 obf: bootstrap.beq._xii
    method_749(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 822 obf: bootstrap.beq._bqh
    method_169(arg0: {
        // 822 obf: bootstrap.gl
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
        this.field_694 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_695 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 822 obf: bootstrap.beq._jk
    method_150(arg0?: {
        // 822 obf: bootstrap._mak
        method_595: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 822 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.method_595();
            if (var1 !== undefined) {
                for (const var2 in this.field_707) {
                    var1.deleteVertexArrayOES(this.field_707[var2]);
                }
                this.field_707 = {};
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

    // 822 obf: bootstrap.beq.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = field_4663 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_795; var3++) {
            field_4658[0] = var2[var3 * var1 + 0];
            field_4658[1] = var2[var3 * var1 + 1];
            field_4658[2] = var2[var3 * var1 + 2];
            mat4.method_243(arg0, field_4658);
            var2[var3 * var1 + 0] = field_4658[0];
            var2[var3 * var1 + 1] = field_4658[1];
            var2[var3 * var1 + 2] = field_4658[2];
        }
    }

    // 822 obf: bootstrap.beq.translate
    translate(arg0: number[]): void {
        const var1 = field_4663 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_795; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 822 obf: bootstrap.beq.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        const var1 = field_4663 / 4;
        const var2 = field_4663 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_795; var5++) {
            field_4658[0] = var3[var5 * var1 + 0];
            field_4658[1] = var3[var5 * var1 + 1];
            field_4658[2] = var3[var5 * var1 + 2];
            quat4.method_243(arg0, field_4658);
            var3[var5 * var1 + 0] = field_4658[0];
            var3[var5 * var1 + 1] = field_4658[1];
            var3[var5 * var1 + 2] = field_4658[2];
            if (arg1) {
                field_4658[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_4658[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_4658[2] = 0;
                const var6 = (vec3.method_231 as ((arg0: typeof field_4658, arg1: typeof field_4658) => number) & typeof vec3.method_231)(
                    field_4658,
                    field_4658
                );
                const var7 = Math.sqrt(1 - var6 / 4);
                field_4658[0] *= var7;
                field_4658[1] *= var7;
                field_4658[2] = 1 - var6 / 2;
                quat4.method_243(arg0, field_4658);
                this.method_749(var4, var5 * var2 + 6, field_4658[0], field_4658[1], field_4658[2]);
            }
        }
    }

    // 822 obf: bootstrap.beq._gbm
    zoneAngle(arg0: number, arg1: unknown): void {
        const var1 = field_4663 / 4;
        const var2 = field_4663 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_795; var5++) {
            field_4658[0] = var3[var5 * var1 + 0];
            field_4658[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_4658[2];
                var3[var5 * var1 + 2] = -field_4658[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_4658[0];
                var3[var5 * var1 + 2] = -field_4658[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_4658[2];
                var3[var5 * var1 + 2] = field_4658[0];
            }

            if (arg1) {
                field_4658[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_4658[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_4658[2] = 0;
                const var6 = (vec3.method_231 as ((arg0: typeof field_4658, arg1: typeof field_4658) => number) & typeof vec3.method_231)(
                    field_4658,
                    field_4658
                );
                const var7 = Math.sqrt(1 - var6 / 4);
                field_4658[0] *= var7;
                field_4658[1] *= var7;
                field_4658[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_4658[2];
                    field_4658[2] = -field_4658[0];
                    field_4658[0] = var8;
                } else if (arg0 == 2) {
                    field_4658[0] = -field_4658[0];
                    field_4658[2] = -field_4658[2];
                } else if (arg0 == 3) {
                    const var9 = -field_4658[2];
                    field_4658[2] = field_4658[0];
                    field_4658[0] = var9;
                }

                this.method_749(var4, var5 * var2 + 6, field_4658[0], field_4658[1], field_4658[2]);
            }
        }
    }

    // 822 obf: bootstrap.beq._gbo
    method_616(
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
    ): void {
        const var1 = field_4663 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_795; var3++) {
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
            ) as number;
        }
    }

    // 822 obf: bootstrap.beq._gbp
    method_617(arg0: {
        // 822 obf: bootstrap._qai
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 822 obf: bootstrap._qaj
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_4663 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_795; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_4663 + 44] === 1;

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

    // 822 obf: bootstrap.beq._jd
    method_334(
        arg0: {
            // 822 obf: bootstrap._pua
            method_738: () => number;
            // 822 obf: bootstrap._brl
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 822 obf: bootstrap.id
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
            // 822 obf: bootstrap._bky
            method_739: () => boolean;
        },
        arg12: unknown
    ): unknown;
    method_334(
        this: GeometryBatch,
        arg0: {
            // 822 obf: bootstrap._pua
            method_738: () => number;
            // 822 obf: bootstrap._brl
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 822 obf: bootstrap.id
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
            // 822 obf: bootstrap._bky
            method_739: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_4660.method_33();
        arg4.method_264(field_4660);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_501;
        if ((field_4660.isEnabled(EffectType.field_140) || field_4660.isEnabled(EffectType.field_124)) && (this.alphaMode === AlphaMode.field_59 || field_4660.isEnabled(EffectType.field_131) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.method_739()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_502;
        }
        if (this.field_97 || !arg2.method_532()) {
            field_4660.disable(EffectType.field_119);
            field_4660.disable(EffectType.field_120);
            field_4660.disable(EffectType.field_121);
            field_4660.disable(EffectType.field_122);
            field_4660.disable(EffectType.field_126);
            field_4660.enable(EffectType.field_123);
        }
        if ((field_4660.isEnabled(EffectType.field_140) || field_4660.isEnabled(EffectType.field_124)) && field_4660.method_269(EffectType.field_148) && field_4660.method_269(EffectType.field_141)) {
            if (this.field_798 === true) {
                if (field_4660.isEnabled(EffectType.field_120)) {
                    field_4660.enable(EffectType.field_121);
                } else {
                    field_4660.enable(EffectType.field_154);
                }
            }
            if (this.field_98) {
                if (arg2.method_538(EffectId.field_224)) {
                    field_4660.enable(EffectType.field_134);
                } else {
                    field_4660.enable(EffectType.field_154);
                }
            }
        }
        const var3 = this.field_106;
        if (this.alphaMode === AlphaMode.field_58) {
            field_4660.enable(EffectType.field_152);
        } else if (var1) {
            field_4660.enable(EffectType.field_153);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_4660);
        const var5 = var4.method_198();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_439, method_4259);
        const var7 = EffectManager.getEffectState();
        const var8 = var7!.method_212(EffectId.field_383);
        const var9 = var8.method_520();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_738();
        }
        (var6 as { field_482: boolean }).field_482 = var1;
        (var6 as { field_483: number }).field_483 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_480: unknown }).field_480 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_816: GeometryBatch }).field_816 = this;
        (var6 as { field_698: unknown }).field_698 = var8;
        (var6 as { field_699: unknown }).field_699 = var9;
        (var6 as { field_817: unknown }).field_817 = var4;
        (var6 as { field_818: boolean }).field_818 = var1;
        (var6 as { field_236: unknown }).field_236 = arg1;
        (var6 as { priority: number }).priority = var2;
        (var6 as { viewTransforms: EffectState }).viewTransforms = arg2;
        (
            var6 as {
                field_479: {
                    // 822 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_479 = arg3;
        (var6 as { field_106: number }).field_106 = var3;
        (var6 as { field_495: unknown }).field_495 = arg5;
        (var6 as { field_700: unknown }).field_700 = arg6;
        (var6 as { field_819: unknown }).field_819 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_701: number[] }).field_701 = arg9;
        (var6 as { field_820: unknown }).field_820 = arg10;
        (
            var6 as {
                field_702: {
                    // 822 obf: bootstrap._bky
                    method_739: () => boolean;
                };
            }
        ).field_702 = arg11;
        (var6 as { field_703: unknown }).field_703 = arg12;
        return var6;
    }

    // 822 obf: bootstrap.beq._brp
    method_601(
        arg0: typeof RT7Core,
        arg1: EffectState,
        arg2: {
            // 822 obf: bootstrap.id
            id: number;
        },
        arg3: EffectList,
        arg4: ViewTransforms,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number[],
        arg9: number,
        arg10: AnimationFrameRT7,
        arg11: number[]
    ): boolean {
        field_4660.method_33();
        arg3.method_264(field_4660);
        let var1 = false;
        if ((field_4660.isEnabled(EffectType.field_140) || field_4660.isEnabled(EffectType.field_124)) && (this.alphaMode === AlphaMode.field_59 || field_4660.isEnabled(EffectType.field_131) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.method_739()))) {
            var1 = true;
        }
        if (this.field_97 || !arg1.method_532()) {
            field_4660.disable(EffectType.field_119);
            field_4660.disable(EffectType.field_120);
            field_4660.disable(EffectType.field_121);
            field_4660.disable(EffectType.field_122);
            field_4660.disable(EffectType.field_126);
            field_4660.enable(EffectType.field_123);
        }
        if ((field_4660.isEnabled(EffectType.field_140) || field_4660.isEnabled(EffectType.field_124)) && field_4660.method_269(EffectType.field_141) && field_4660.method_269(EffectType.field_148)) {
            if (this.field_798 === true) {
                if (field_4660.isEnabled(EffectType.field_120)) {
                    field_4660.enable(EffectType.field_121);
                } else {
                    field_4660.enable(EffectType.field_154);
                }
            }
            if (this.field_98) {
                if (arg1.method_538(EffectId.field_224)) {
                    field_4660.enable(EffectType.field_134);
                } else {
                    field_4660.enable(EffectType.field_154);
                }
            }
        }
        const var2 = this.field_106;
        if (this.alphaMode === AlphaMode.field_58) {
            field_4660.enable(EffectType.field_152);
        } else if (var1) {
            field_4660.enable(EffectType.field_153);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_4660);
        const var4 = var3.method_198();
        const var5 = var4.method_265(field_4660);
        (
            this.method_741 as ((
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
                typeof this.method_741
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 822 obf: bootstrap.beq._xil
    method_750(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_687.length; var2++) {
            if (this.field_687[var2] !== undefined) {
                var1++;
            }
        }
        this.field_825 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_687.length; var4++) {
            if (this.field_687[var4] == undefined) {
                continue;
            }
            this.field_825[var3++] = var4;
            this.field_825[var3++] = this.field_687[var4];
        }
        (this.field_687 as number[] & { field_825: Int32Array<ArrayBufferLike> }).field_825 = this.field_825;
    }

    // 822 obf: bootstrap.beq._xim
    method_751(
        arg0: {
            // 822 obf: bootstrap._ugc
            method_197: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 822 obf: bootstrap._wvu
            method_331: (arg0: {
                // 822 obf: bootstrap._ugc
                method_197: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 822 obf: bootstrap._wwh
            method_539: (
                arg0: number,
                arg1: {
                    // 822 obf: bootstrap._ugc
                    method_197: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 822 obf: bootstrap._kmx
            method_212: (arg0: number) => {
                method_432: () => Float32Array<ArrayBufferLike>;
                method_435: (arg0: { method_197: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_127)) {
        } else if (arg1.isEnabled(EffectType.field_148)) {
        } else if (arg1.isEnabled(EffectType.field_141)) {
        } else {
            if ((!arg1.isEnabled(EffectType.field_134) && arg1.isEnabled(EffectType.field_119)) || arg1.isEnabled(EffectType.field_120)) {
                arg2.method_331(arg0);
            }
            if (arg1.isEnabled(EffectType.field_122)) {
                arg2.method_539(EffectId.field_383, arg0);
            }
            if (arg1.isEnabled(EffectType.field_126)) {
                const var1 = arg2.method_212(EffectId.field_384);
                arg0.method_197(ShaderElement.field_266, var1.method_432());
                var1.method_435(arg0);
            }
            if (arg1.isEnabled(EffectType.field_131)) {
                arg2.method_539(EffectId.field_385, arg0);
            }
            if (arg1.isEnabled(EffectType.field_132)) {
                arg2.method_539(EffectId.field_390, arg0);
            }
            if (arg1.isEnabled(EffectType.field_149)) {
                arg2.method_539(EffectId.field_149, arg0);
            }
            if (arg1.isEnabled(EffectType.field_133)) {
                arg2.method_539(EffectId.field_133, arg0);
            }
            if (arg1.isEnabled(EffectType.field_134)) {
                arg2.method_539(EffectId.field_224, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_137)) {
            arg0.method_197(ShaderElement.field_315, ReflectionManager.method_705());
        }
    }

    // 822 obf: bootstrap.beq._xin
    method_752(
        arg0: {
            // 822 obf: bootstrap._ugc
            method_197: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6?: number[],
        arg7?: unknown
    ): void {
        arg0.method_197(ShaderElement.field_245, arg3);
        if (arg1.isEnabled(EffectType.field_127) || (!arg1.isEnabled(EffectType.field_148) && !arg1.isEnabled(EffectType.field_141) && (arg1.isEnabled(EffectType.field_119) || arg1.isEnabled(EffectType.field_120) || arg1.isEnabled(EffectType.field_134)))) {
            arg0.method_197(ShaderElement.field_246, arg4);
        }
        if (arg1.isEnabled(EffectType.field_124)) {
            (
                TextureAtlasManager.method_206 as ((
                    arg0_2: { method_207: () => unknown; method_208: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.method_206
            )(arg2 as { method_207: () => unknown; method_208: () => unknown }, arg0);
            arg0.method_197(ShaderElement.field_261, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_140)) {
            if (arg6 !== undefined) {
                arg0.method_197(ShaderElement.field_330, arg6);
            } else {
                arg0.method_197(ShaderElement.field_330, field_4659);
            }
        }
    }

    // 822 obf: bootstrap.beq._xio
    method_753(
        arg0: {
            // 822 obf: bootstrap._ugc
            method_197: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 822 obf: bootstrap._gig
            method_598: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 822 obf: bootstrap._gih
            method_599: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_135)) {
            if (this.field_687 !== undefined && this.field_825 === undefined) {
                this.method_750();
            }
            if (this.field_686 > 1) {
                arg2.method_598(this.field_687, -1, field_4661);
            }
            arg0.method_197(ShaderElement.field_262, field_4661);
            if (arg1.isEnabled(EffectType.field_140)) {
                if (this.field_796 > 1) {
                    arg2.method_599(this.field_797, field_4662);
                }
                arg0.method_197(ShaderElement.field_263, field_4662);
            }
        }
    }

    // 822 obf: bootstrap.beq._xiq
    method_754(
        arg0: {
            // 822 obf: bootstrap._ugc
            method_197: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.field_152)) {
            arg0.method_197(ShaderElement.field_319, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 822 obf: bootstrap.beq._brr
    method_741(
        arg0: {
            // 822 obf: bootstrap._ufp
            method_312: (arg0: number) => number;

            // 822 obf: bootstrap._ugc
            method_197: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 822 obf: bootstrap.gl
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

            // 822 obf: bootstrap._mdb
            setBlendState: (arg0: boolean) => void;

            // 822 obf: bootstrap._mak
            method_595: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 822 obf: bootstrap._mfx
            method_318: () => void;

            // 822 obf: bootstrap._mdj
            method_740: () => unknown;
            // 822 obf: bootstrap._mcd
            field_696: number;

            // 822 obf: bootstrap._mfa
            method_596: () => void;

            // 822 obf: bootstrap._mfg
            method_597: (arg0: number) => void;
        },
        arg3: {
            // 822 obf: bootstrap._wvu
            method_331: (arg0: {
                // 822 obf: bootstrap._ugc
                method_197: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 822 obf: bootstrap._wwh
            method_539: (
                arg0: number,
                arg1: {
                    // 822 obf: bootstrap._ugc
                    method_197: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 822 obf: bootstrap._kmx
            method_212: (arg0: number) => {
                method_432: () => Float32Array<ArrayBufferLike>;
                method_435: (arg0: { method_197: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 822 obf: bootstrap.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 822 obf: bootstrap._jhc
            method_618: (
                arg0: {
                    // 822 obf: bootstrap._ufp
                    method_312: (arg0: number) => number;

                    // 822 obf: bootstrap._ugc
                    method_197: (arg0: unknown, arg1: unknown) => void;
                },
                arg1: EffectList
            ) => void;
        },
        arg8: unknown,
        arg9: unknown,
        arg10: unknown,
        arg11: number[],
        arg12: number,
        arg13: AnimationFrameRT7,
        arg14?: number[]
    ): void {
        const var1 = arg2.gl;
        arg2.setBlendState(arg1);
        const var2 = arg2.method_595();
        let var3 = this.field_707[String(arg5)];
        (ShaderManager.method_324 as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.method_324)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_707[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.method_318();
                var1.enableVertexAttribArray(arg0.method_312(ShaderElement.field_362.id));
                if (arg5.isEnabled(EffectType.field_127)) {
                    arg2.method_318();
                    var1.enableVertexAttribArray(arg0.method_312(ShaderElement.field_363.id));
                } else if (arg5.isEnabled(EffectType.field_148)) {
                } else if (arg5.isEnabled(EffectType.field_141)) {
                } else if (arg5.isEnabled(EffectType.field_119) || arg5.isEnabled(EffectType.field_120) || arg5.isEnabled(EffectType.field_134)) {
                    arg2.method_318();
                    var1.enableVertexAttribArray(arg0.method_312(ShaderElement.field_363.id));
                    if (arg5.isEnabled(EffectType.field_121)) {
                        arg2.method_318();
                        var1.enableVertexAttribArray(arg0.method_312(ShaderElement.field_380.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_140)) {
                    arg2.method_318();
                    var1.enableVertexAttribArray(arg0.method_312(ShaderElement.field_364.id));
                }
                if (arg5.isEnabled(EffectType.field_124)) {
                    arg2.method_318();
                    arg2.method_318();
                    arg2.method_318();
                    var1.enableVertexAttribArray(arg0.method_312(ShaderElement.field_368.id));
                    var1.enableVertexAttribArray(arg0.method_312(ShaderElement.field_369.id));
                    var1.enableVertexAttribArray(arg0.method_312(ShaderElement.field_379.id));
                }
                if (arg5.isEnabled(EffectType.field_125) || arg5.isEnabled(EffectType.field_135)) {
                    arg2.method_318();
                    var1.enableVertexAttribArray(arg0.method_312(ShaderElement.field_365.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.method_312(ShaderElement.field_362.id), 3, var1.FLOAT, false, field_4663, 0);
            if (arg5.isEnabled(EffectType.field_135)) {
                var1.vertexAttribPointer(arg0.method_312(ShaderElement.field_365.id), 4, var1.UNSIGNED_BYTE, false, field_4663, 44);
            }
            if (arg5.isEnabled(EffectType.field_127)) {
                var1.vertexAttribPointer(arg0.method_312(ShaderElement.field_363.id), 2, var1.UNSIGNED_SHORT, false, field_4663, 12);
            } else if (arg5.isEnabled(EffectType.field_148)) {
            } else if (arg5.isEnabled(EffectType.field_141)) {
            } else if (arg5.isEnabled(EffectType.field_119) || arg5.isEnabled(EffectType.field_120) || arg5.isEnabled(EffectType.field_134)) {
                var1.vertexAttribPointer(arg0.method_312(ShaderElement.field_363.id), 2, var1.UNSIGNED_SHORT, false, field_4663, 12);
                if (arg5.isEnabled(EffectType.field_121)) {
                    var1.vertexAttribPointer(arg0.method_312(ShaderElement.field_380.id), 1, var1.FLOAT, false, field_4663, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_140)) {
                var1.vertexAttribPointer(arg0.method_312(ShaderElement.field_364.id), 4, var1.UNSIGNED_BYTE, true, field_4663, 20);
            }
            if (arg5.isEnabled(EffectType.field_124)) {
                var1.vertexAttribPointer(arg0.method_312(ShaderElement.field_368.id), 2, var1.FLOAT, false, field_4663, 24);
                var1.vertexAttribPointer(arg0.method_312(ShaderElement.field_369.id), 4, var1.UNSIGNED_SHORT, false, field_4663, 32);
                var1.vertexAttribPointer(arg0.method_312(ShaderElement.field_379.id), 4, var1.UNSIGNED_BYTE, false, field_4663, 40);
            }
            if (arg5.isEnabled(EffectType.field_125) || arg5.isEnabled(EffectType.field_135)) {
                var1.vertexAttribPointer(arg0.method_312(ShaderElement.field_365.id), 4, var1.UNSIGNED_BYTE, false, field_4663, 44);
            }
        }
        arg7.method_618(arg0, arg5);
        this.method_751(arg0, arg5, arg3, arg2.method_740());
        this.method_752(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_753(arg0, arg5, arg13);
        this.method_754(arg0, arg5, arg6);
        if (arg14 !== undefined && this.batchRanges !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.batchRanges.length; var6++) {
                const var7 = this.batchRanges[var6];
                const var8 = arg14[var7.batchGroupId] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.field_696, var7.firstVertex - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.method_596();
                        arg2.method_597((var7.firstVertex - var4) / 3);
                    }
                    var4 = var7.batchCount;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.batchRanges.length - 1) {
                        var1.drawElements(arg2.field_696, var7.batchCount - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.method_596();
                        arg2.method_597((var7.batchCount - var4) / 3);
                    } else {
                        var5++;
                    }
                }
            }
        } else {
            var1.drawElements(arg2.field_696, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
            arg2.method_596();
            arg2.method_597(this.faceCount);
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

// 822 obf: bootstrap.beq.n
method_4258 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 822 obf: bootstrap.beq.g
class GeometryBatchGInstanceImpl {
    // 822 obf: bootstrap.beq.g._xhg
    field_816:
        | {
              method_741: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_329: () => void } | undefined,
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
    // 822 obf: bootstrap.beq.g._bql
    field_698: { method_522: (arg0: undefined) => void } | undefined;
    // 822 obf: bootstrap.beq.g._gbq
    field_699: undefined;
    // 822 obf: bootstrap.beq.g._bqz
    field_817: undefined;
    // 822 obf: bootstrap.beq.g._xik
    field_818: undefined;
    // 822 obf: bootstrap.beq.g._bi
    field_236: { method_329: () => void } | undefined;
    // 822 obf: bootstrap.beq.g._gbr
    viewTransforms: undefined;
    // 822 obf: bootstrap.beq.g._dxd
    field_479: undefined;
    // 822 obf: bootstrap.beq.g._dbz
    field_106: undefined;
    // 822 obf: bootstrap.beq.g._bqo
    field_495: undefined;
    // 822 obf: bootstrap.beq.g._bqq
    field_700: undefined;
    // 822 obf: bootstrap.beq.g._bqs
    field_819: undefined;
    // 822 obf: bootstrap.beq.g._bnr
    textureAtlasesInfo: undefined;
    // 822 obf: bootstrap.beq.g._bqu
    field_701: undefined;
    // 822 obf: bootstrap.beq.g._vzx
    field_820: undefined;
    // 822 obf: bootstrap.beq.g._ftw
    field_702: undefined;
    // 822 obf: bootstrap.beq.g._gbs
    field_703: undefined;
    // 822 obf: bootstrap.nf._bqi
    shaderTypeID: unknown;
    // 822 obf: bootstrap.nf._dxe
    field_480: unknown;
    // 822 obf: bootstrap.nf._brl
    drawEyeDepth!: number;
    // 822 obf: bootstrap.nf._gbt
    field_482!: boolean;
    // 822 obf: bootstrap.nf._osy
    field_483!: number;
    // 822 obf: bootstrap.nf._gbu
    field_484!: boolean;

    // 822 obf: bootstrap.beq.g.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: GeometryBatchGInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_816 = undefined;
        this.field_698 = undefined;
        this.field_699 = undefined;
        this.field_817 = undefined;
        this.field_818 = undefined;
        this.field_236 = undefined;
        this.viewTransforms = undefined;
        this.field_479 = undefined;
        this.field_106 = undefined;
        this.field_495 = undefined;
        this.field_700 = undefined;
        this.field_819 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_701 = undefined;
        this.field_820 = undefined;
        this.field_702 = undefined;
        this.field_703 = undefined;
    }

    // 822 obf: bootstrap.beq.g._bcg
    execute(): void {
        this.field_698!.method_522(this.field_699);
        this.field_816!.method_741(
            this.field_817,
            this.field_818,
            this.field_236,
            this.viewTransforms,
            this.field_479,
            this.field_480,
            this.field_106,
            this.field_495,
            this.field_700,
            this.field_819,
            this.textureAtlasesInfo,
            this.field_701,
            this.field_820,
            this.field_702,
            this.field_703
        );
        this.field_236!.method_329();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 822 obf: bootstrap.beq.d
const method_4259 = () => {
    return new GeometryBatchGInstanceImpl();
};
