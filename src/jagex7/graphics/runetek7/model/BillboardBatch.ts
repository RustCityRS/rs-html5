import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';

import type { class_149 } from '../../../unidentified/class_149';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { EffectList } from '../effects/EffectList';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { class_95 } from '../../../unidentified/class_95';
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

// 822 obf: bootstrap.qj.a
type BillboardBatchAInstance = BillboardBatchAInstanceImpl;

// 822 obf: bootstrap.qj.n
let method_4234: (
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

// 822 obf: bootstrap.qj.e
let field_4580: number;

// 822 obf: bootstrap.qj.h
const field_4581 = new Float32Array(3);
// 822 obf: bootstrap.qj.m
const field_4582 = new Float32Array(4);
// 822 obf: bootstrap.qj.d
const field_4583 = new Float32Array(AnimationConstants.field_416 * 12);
for (field_4580 = 0; field_4580 < 16; field_4580++) {
    field_4583[field_4580] = AnimationConstants.boneMatrixBuffer[field_4580];
}
// 822 obf: bootstrap.qj.b
const field_4584 = new Float32Array(AnimationConstants.field_417 * 4);
for (field_4580 = 0; field_4580 < 4; field_4580++) {
    field_4584[field_4580] = AnimationConstants.field_420[field_4580];
}
// 822 obf: bootstrap.qj.k
const field_4585 = new Float32Array(AnimationConstants.field_418 * AnimationConstants.field_421);
for (field_4580 = 0; field_4580 < AnimationConstants.field_421; field_4580++) {
    field_4585[field_4580] = AnimationConstants.field_422[field_4580];
}
// 822 obf: bootstrap.qj.i
let field_4586 = 0;
field_4586 += 16;
field_4586 += 4;
field_4586 += 16;
field_4586 += 4;
field_4586 += 1;
field_4586 += 3;
field_4586 += 4;
// 822 obf: bootstrap.qj
export class BillboardBatch {
    // 822 obf: bootstrap.qj._va
    readonly field_704: boolean;
    // 822 obf: bootstrap.qj._fzu
    field_685!: number;
    // 822 obf: bootstrap.qj._fzv
    field_705!:
        | {
              method_586: () => { method_587: () => number; method_588: () => number; method_589: () => number };
              getRGBA: () => number;
              method_590: () => number[];
              method_591: () => number;
              method_592: () => number | undefined;
              method_593: () => unknown;
              method_594: () => unknown;
          }[]
        | null;
    // 822 obf: bootstrap.qj._fzx
    field_686!: number;
    // 822 obf: bootstrap.qj._fzy
    field_687!: number[];
    // 822 obf: bootstrap.qj._fzz
    field_688!: number;
    // 822 obf: bootstrap.qj._gab
    field_689!: number[];
    // 822 obf: bootstrap.qj._gac
    field_690!: number;
    // 822 obf: bootstrap.qj._gad
    field_691!: number[];
    // 822 obf: bootstrap.qj._cuw
    alphaMode!: number;
    // 822 obf: bootstrap.qj._dbz
    field_106!: number;
    // 822 obf: bootstrap.qj._dbx
    blendMode!: number;
    // 822 obf: bootstrap.qj._gae
    field_692!: number;
    // 822 obf: bootstrap.qj._gag
    field_693!: number;
    // 822 obf: bootstrap.qj._bns
    arrayBufferData: ArrayBuffer | undefined;
    // 822 obf: bootstrap.qj._bnv
    arrayBufferId: WebGLBuffer | null | undefined;
    // 822 obf: bootstrap.qj._bnu
    field_694!: number;
    // 822 obf: bootstrap.qj._gai
    indexBufferData: ArrayBuffer | undefined;
    // 822 obf: bootstrap.qj._gbk
    indexBufferId: WebGLBuffer | null | undefined;
    // 822 obf: bootstrap.qj._gaj
    field_695!: number;
    // 822 obf: bootstrap.qj._fzr
    field_706: { field_697: BillboardBatch; batchGroupId: number | undefined }[] | undefined;
    // 822 obf: bootstrap.qj._fzs
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 822 obf: bootstrap.qj._bnw
    field_707!: Record<string, unknown>;

    // 822 obf: bootstrap.qj.<init>
    constructor(
        arg0?: class_149,
        arg1?: BillboardBatch,
        arg2?: {
            // 822 obf: bootstrap._fzu
            field_685: number;
            // 822 obf: bootstrap._fzx
            field_686: number;
            // 822 obf: bootstrap._fzy
            field_687: number[];
            // 822 obf: bootstrap._fzz
            field_688: number;
            // 822 obf: bootstrap._gab
            field_689: number[];
            // 822 obf: bootstrap._gac
            field_690: number;
            // 822 obf: bootstrap._gad
            field_691: number[];
            // 822 obf: bootstrap._cuw
            alphaMode: number;
            // 822 obf: bootstrap._dbz
            field_106: number;
            // 822 obf: bootstrap._dbx
            blendMode: number;
            // 822 obf: bootstrap._gae
            field_692: number;
            // 822 obf: bootstrap._gag
            field_693: number;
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
        arg3?: number,
        arg4?: Packet
    ) {
        this.field_704 = false;

        this.field_706 = undefined;
        this.batchRanges = undefined;
        this.field_707 = {};
        this.method_1(arg0, arg1, arg2, arg3, arg4);
    }

    // 822 obf: bootstrap.qj._bg
    method_1(
        arg0?: class_149,
        arg1?: BillboardBatch,
        arg2?: {
            // 822 obf: bootstrap._fzu
            field_685: number;
            // 822 obf: bootstrap._fzx
            field_686: number;
            // 822 obf: bootstrap._fzy
            field_687: number[];
            // 822 obf: bootstrap._fzz
            field_688: number;
            // 822 obf: bootstrap._gab
            field_689: number[];
            // 822 obf: bootstrap._gac
            field_690: number;
            // 822 obf: bootstrap._gad
            field_691: number[];
            // 822 obf: bootstrap._cuw
            alphaMode: number;
            // 822 obf: bootstrap._dbz
            field_106: number;
            // 822 obf: bootstrap._dbx
            blendMode: number;
            // 822 obf: bootstrap._gae
            field_692: number;
            // 822 obf: bootstrap._gag
            field_693: number;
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
        arg3?: number,
        arg4?: Packet
    ): void {
        if (arg0 !== undefined) {
            this.field_685 = 0;
            this.field_705 = new Array<{
                method_586: () => { method_587: () => number; method_588: () => number; method_589: () => number };
                getRGBA: () => number;
                method_590: () => number[];
                method_591: () => number;
                method_592: () => number | undefined;
                method_593: () => unknown;
                method_594: () => unknown;
            }>(0);
            this.field_686 = 1;
            this.field_687 = [];
            this.field_688 = 1;
            this.field_689 = [];
            this.field_690 = 1;
            this.field_691 = [];
            this.alphaMode = arg0.method_91();
            this.field_106 = arg0.method_92();
            this.blendMode = arg0.method_90();
            this.field_692 = arg0.method_93();
            this.field_693 = arg0.method_94();
        } else if (arg2 !== undefined) {
            this.field_685 = arg2.field_685;
            this.field_686 = arg2.field_686;
            this.field_687 = arg2.field_687;
            this.field_688 = arg2.field_688;
            this.field_689 = arg2.field_689;
            this.field_690 = arg2.field_690;
            this.field_691 = arg2.field_691;
            this.alphaMode = arg2.alphaMode;
            this.field_106 = arg2.field_106;
            this.blendMode = arg2.blendMode;
            this.field_692 = arg2.field_692;
            this.field_693 = arg2.field_693;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_694 = arg2.field_694;
            this.indexBufferData = arg2.indexBufferData;
            this.field_695 = arg2.field_695;
            this.batchRanges = arg2.batchRanges;
        } else if (arg4 !== undefined) {
            this.field_685 = arg4.method_116();
            this.field_686 = arg4.method_116();
            this.field_687 = [];
            for (let var1 = 0; var1 < this.field_686 - 1; var1++) {
                this.field_687[arg4.method_116()] = arg4.method_116();
            }
            this.field_688 = arg4.method_116();
            this.field_689 = [];
            for (let var2 = 0; var2 < this.field_688 - 1; var2++) {
                this.field_689[arg4.method_116()] = arg4.method_116();
            }
            this.field_690 = arg4.method_116();
            this.field_691 = [];
            for (let var3 = 0; var3 < this.field_690 - 1; var3++) {
                this.field_691[arg4.method_116()] = arg4.method_116();
            }
            this.alphaMode = arg4.g1();
            this.field_106 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_692 = arg4.g1();
            this.field_693 = arg4.g1();
            const var4 = arg4.method_116();
            if (var4 > 0) {
                this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(
                    var4 as number | undefined as number
                );
                for (let var5 = 0; var5 < this.batchRanges.length; var5++) {
                    this.batchRanges[var5] = {
                        batchGroupId: arg4.g4(),
                        firstVertex: arg4.g4(),
                        batchCount: arg4.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg4.g4());
            arg4.method_584(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.method_584(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_685 = 0;
            this.field_705 = new Array<{
                method_586: () => { method_587: () => number; method_588: () => number; method_589: () => number };
                getRGBA: () => number;
                method_590: () => number[];
                method_591: () => number;
                method_592: () => number | undefined;
                method_593: () => unknown;
                method_594: () => unknown;
            }>(0);
            this.field_686 = 1;
            this.field_687 = [];
            this.field_688 = 1;
            this.field_689 = [];
            this.field_690 = 1;
            this.field_691 = [];
            this.alphaMode = arg1.method_91();
            this.field_106 = arg1.method_92();
            this.blendMode = arg1.method_90();
            this.field_692 = arg1.method_605();
            this.field_693 = arg1.method_606();
            this.field_706 = new Array(0);
            this.method_609(arg1, arg3);
        } else {
            throw new Error('926 ');
        }
    }

    // 822 obf: bootstrap.qj._gap
    method_585(): number {
        return this.field_685;
    }

    // 822 obf: bootstrap.qj._dfz
    method_91(): number {
        return this.alphaMode;
    }

    // 822 obf: bootstrap.qj._dgb
    method_92(): number {
        return this.field_106;
    }

    // 822 obf: bootstrap.qj._dfy
    method_90(): number {
        return this.blendMode;
    }

    // 822 obf: bootstrap.qj._gaq
    method_605(): number {
        return this.field_692;
    }

    // 822 obf: bootstrap.qj._gas
    method_606(): number {
        return this.field_693;
    }

    // 822 obf: bootstrap.qj._gat
    method_607(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 822 obf: bootstrap.qj._gau
    method_608(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 822 obf: bootstrap.qj._gav
    method_609(arg0: BillboardBatch, arg1?: number): void {
        this.field_685 += arg0.method_585();
        if (this.field_706 === undefined) {
            this.field_706 = new Array(0);
        }
        this.field_706.push({
            field_697: arg0,
            batchGroupId: arg1
        });
    }

    // 822 obf: bootstrap.qj._bdd
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_685: number;
        field_686: number;
        field_687: number[];
        field_688: number;
        field_689: number[];
        field_690: number;
        field_691: number[];
        alphaMode: number;
        field_106: number;
        blendMode: number;
        field_692: number;
        field_693: number;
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
            field_685: this.field_685,
            field_686: this.field_686,
            field_687: this.field_687,
            field_688: this.field_688,
            field_689: this.field_689,
            field_690: this.field_690,
            field_691: this.field_691,
            alphaMode: this.alphaMode,
            field_106: this.field_106,
            blendMode: this.blendMode,
            field_692: this.field_692,
            field_693: this.field_693,
            arrayBufferData: var1,
            field_694: this.field_694,
            indexBufferData: var2,
            field_695: this.field_695,
            batchRanges: this.batchRanges
        };
    }

    // 822 obf: bootstrap.qj._gay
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
        arg0.method_118(this.field_685);
        arg0.method_118(this.field_686);
        for (let var1 = 0; var1 < this.field_687.length; var1++) {
            if (this.field_687[var1] !== undefined) {
                arg0.method_118(var1);
                arg0.method_118(this.field_687[var1]);
            }
        }
        arg0.method_118(this.field_688);
        for (let var2 = 0; var2 < this.field_689.length; var2++) {
            if (this.field_689[var2] !== undefined) {
                arg0.method_118(var2);
                arg0.method_118(this.field_689[var2]);
            }
        }
        arg0.method_118(this.field_690);
        for (let var3 = 0; var3 < this.field_691.length; var3++) {
            if (this.field_691[var3] !== undefined) {
                arg0.method_118(var3);
                arg0.method_118(this.field_691[var3]);
            }
        }
        arg0.method_119(this.alphaMode);
        arg0.method_119(this.field_106);
        arg0.method_119(this.blendMode);
        arg0.method_119(this.field_692);
        arg0.method_119(this.field_693);
        if (this.batchRanges !== undefined) {
            arg0.method_118(this.batchRanges.length);
            for (let var4 = 0; var4 < this.batchRanges.length; var4++) {
                arg0.method_120(this.batchRanges[var4].batchGroupId);
                arg0.method_120(this.batchRanges[var4].firstVertex);
                arg0.method_120(this.batchRanges[var4].batchCount);
            }
        } else {
            arg0.method_118(0);
        }
        arg0.method_120(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.method_120(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 822 obf: bootstrap.qj._gaz
    method_610(): boolean {
        if (this.field_686 > 1 || this.field_688 > 1 || this.field_690 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: bootstrap.qj._gbb
    method_611(): number {
        return this.field_694 + this.field_695;
    }

    // 822 obf: bootstrap.qj._gbc
    method_612(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.method_91()) {
            return false;
        }
        if (this.blendMode !== arg0.method_90()) {
            return false;
        }
        if (this.field_692 !== arg0.method_605()) {
            return false;
        }
        if (this.field_693 !== arg0.method_606()) {
            return false;
        }
        if ((this.field_685 + arg0.method_585()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.field_58 && this.field_106 !== arg0.method_92()) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.qj._gbe
    method_613(): void {
        this.field_706!.sort(method_4234);
        this.field_705 = new Array<{
            method_586: () => { method_587: () => number; method_588: () => number; method_589: () => number };
            getRGBA: () => number;
            method_590: () => number[];
            method_591: () => number;
            method_592: () => number | undefined;
            method_593: () => unknown;
            method_594: () => unknown;
        }>(this.field_685);
        this.arrayBufferData = new ArrayBuffer(this.field_685 * 4 * field_4586);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_685 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_706!.length; var7++) {
            const var8 = this.field_706![var7].field_697;
            const var9 = this.field_706![var7].batchGroupId;
            const buffer = var8.method_608();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_4586;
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
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_686 = 1;
        this.field_687 = [];
        this.field_688 = 1;
        this.field_689 = [];
        this.field_690 = 1;
        this.field_691 = [];
        this.field_706 = undefined;
    }

    // 822 obf: bootstrap.qj._gbi
    method_614(
        arg0: {
            // 822 obf: bootstrap._bci
            method_586: () => { method_587: () => number; method_588: () => number; method_589: () => number };

            // 822 obf: bootstrap._bcs
            getRGBA: () => number;

            // 822 obf: bootstrap._bck
            method_590: () => number[];

            // 822 obf: bootstrap._bcq
            method_591: () => number;

            // 822 obf: bootstrap._bcm
            method_592: () => number | undefined;

            // 822 obf: bootstrap._bco
            method_593: () => unknown;

            // 822 obf: bootstrap._bcp
            method_594: () => unknown;
        },
        arg1?: class_149,
        arg2?: number,
        arg3?: number,
        arg4?: number
    ): boolean {
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.method_90()) {
                return false;
            }
            if (this.alphaMode !== arg1.method_91()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.field_58 && this.field_106 !== arg1.method_92()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_687[arg2] === undefined && this.field_686 + 1 > AnimationConstants.field_416) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_689[arg3] === undefined && this.field_688 + 1 > AnimationConstants.field_417) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_691[arg4] === undefined && this.field_690 + 1 > AnimationConstants.field_418) {
                return false;
            }
        }
        this.field_705!.push(arg0);
        this.field_685++;
        if (arg2 !== undefined) {
            if (this.field_687[arg2] === undefined) {
                this.field_687[arg2] = this.field_686++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_689[arg3] === undefined) {
                this.field_689[arg3] = this.field_688++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_691[arg4] === undefined) {
                this.field_691[arg4] = this.field_690++;
            }
        }
        return true;
    }

    // 822 obf: bootstrap.qj._gbj
    method_615(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_705!.length * 4 * field_4586);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_705!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_692 === class_95.field_63 || this.field_692 === class_95.field_66 ? 1 : 0;
        const var7 = this.field_692 === class_95.field_64 ? 1 : 0;
        const var8 = this.field_693 === class_95.field_63 || this.field_693 === class_95.field_66 ? 1 : 0;
        const var9 = this.field_693 === class_95.field_64 ? 1 : 0;
        for (let var10 = 0; var10 < this.field_705!.length; var10++) {
            const var11 = this.field_705![var10];
            const var12 = var11.method_586();
            const var13 = var11.getRGBA();
            const var14 = var12.method_587();
            const var15 = MaterialManager.method_195(var14);
            const var16 = var15.method_48();
            let var17 = 0;
            let var18 = -1;
            let var19 = -1;
            if (arg0 !== undefined && var16 !== -1) {
                if (var15.method_106() && TextureManager.method_158()) {
                    var1 = arg0.method_208() as TextureAtlas;
                    var17 = 1;
                } else {
                    var1 = arg0.method_207() as TextureAtlas;
                }
                var18 = var1.method_184(var16);
                var19 = var1.method_185(var16);
            }
            const var20 = var12.method_588();
            const var21 = var12.method_589();
            const var22 = var11.method_590();
            for (let var23 = 0; var23 < 4; var23++) {
                let var24 = (var10 * 4 + var23) * field_4586;
                let var25 = var24 / 4;
                var2[var25++] = var22[0];
                var2[var25++] = var22[1];
                var2[var25++] = var22[2];
                var2[var25++] = var11.method_591();
                var2[var25++] = var20;
                var2[var25++] = var21;
                var2[var25++] = var18;
                var2[var25++] = var19;
                var24 += 32;
                var3[var24++] = (var13 >> 24) & 255;
                var3[var24++] = (var13 >> 16) & 255;
                var3[var24++] = (var13 >> 8) & 255;
                var3[var24++] = var13 & 255;
                var3[var24++] = var6;
                var3[var24++] = var8;
                var3[var24++] = var7;
                var3[var24++] = var9;
                var3[var24++] = var17;
                if (var11.method_592() !== undefined) {
                    var3[var24++] = this.field_687[var11.method_592() as number];
                } else {
                    var3[var24++] = 0;
                }
                if (var11.method_593() !== undefined) {
                    var3[var24++] = this.field_689[var11.method_593() as number];
                } else {
                    var3[var24++] = 0;
                }
                if (var11.method_594() !== undefined) {
                    var3[var24++] = this.field_691[var11.method_594() as number] * 2;
                } else {
                    var3[var24++] = 0;
                }
                if (var23 === 0) {
                    var3[var24++] = 160;
                    var3[var24++] = 0;
                    var3[var24++] = 1;
                } else if (var23 === 1) {
                    var3[var24++] = 224;
                    var3[var24++] = 1;
                    var3[var24++] = 1;
                } else if (var23 === 2) {
                    var3[var24++] = 32;
                    var3[var24++] = 1;
                    var3[var24++] = 0;
                } else if (var23 === 3) {
                    var3[var24++] = 96;
                    var3[var24++] = 0;
                    var3[var24++] = 0;
                }

                var3[var24] = 0;
            }
            var5[var10 * 6 + 0] = var10 * 4 + 0;
            var5[var10 * 6 + 1] = var10 * 4 + 1;
            var5[var10 * 6 + 2] = var10 * 4 + 2;
            var5[var10 * 6 + 3] = var10 * 4 + 0;
            var5[var10 * 6 + 4] = var10 * 4 + 2;
            var5[var10 * 6 + 5] = var10 * 4 + 3;
            let var26 = Math.max(Math.abs(var20), Math.abs(var21));
            vec3.set(var22, field_4581);
            field_4581[0] -= var26;
            field_4581[1] -= var26;
            field_4581[2] -= var26;
            if (field_4581[0] < arg1[0]) {
                arg1[0] = field_4581[0];
            }
            if (field_4581[1] < arg1[1]) {
                arg1[1] = field_4581[1];
            }
            if (field_4581[2] < arg1[2]) {
                arg1[2] = field_4581[2];
            }
            var26 *= 2;
            field_4581[0] += var26;
            field_4581[1] += var26;
            field_4581[2] += var26;
            if (field_4581[0] > arg2[0]) {
                arg2[0] = field_4581[0];
            }
            if (field_4581[1] > arg2[1]) {
                arg2[1] = field_4581[1];
            }
            if (field_4581[2] > arg2[2]) {
                arg2[2] = field_4581[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_705 = null;
    }

    // 822 obf: bootstrap.qj._bqh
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

    // 822 obf: bootstrap.qj._jk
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

    // 822 obf: bootstrap.qj.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_685 * 4;
        const var2 = field_4586 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4581[0] = var3[var4 * var2 + 0];
            field_4581[1] = var3[var4 * var2 + 1];
            field_4581[2] = var3[var4 * var2 + 2];
            mat4.method_243(arg0, field_4581);
            var3[var4 * var2 + 0] = field_4581[0];
            var3[var4 * var2 + 1] = field_4581[1];
            var3[var4 * var2 + 2] = field_4581[2];
        }
    }

    // 822 obf: bootstrap.qj.translate
    translate(arg0: number[]): void {
        const var1 = this.field_685 * 4;
        const var2 = field_4586 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 822 obf: bootstrap.qj.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_685 * 4;
        const var2 = field_4586 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4581[0] = var3[var4 * var2 + 0];
            field_4581[1] = var3[var4 * var2 + 1];
            field_4581[2] = var3[var4 * var2 + 2];
            quat4.method_243(arg0, field_4581);
            var3[var4 * var2 + 0] = field_4581[0];
            var3[var4 * var2 + 1] = field_4581[1];
            var3[var4 * var2 + 2] = field_4581[2];
        }
    }

    // 822 obf: bootstrap.qj._gbm
    zoneAngle(arg0: number): void {
        const var1 = this.field_685 * 4;
        const var2 = field_4586 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4581[0] = var3[var4 * var2 + 0];
            field_4581[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_4581[2];
                var3[var4 * var2 + 2] = -field_4581[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_4581[0];
                var3[var4 * var2 + 2] = -field_4581[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_4581[2];
                var3[var4 * var2 + 2] = field_4581[0];
            }
        }
    }

    // 822 obf: bootstrap.qj._gbo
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
        const var1 = this.field_685 * 4;
        const var2 = field_4586 / 4;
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

    // 822 obf: bootstrap.qj._gbp
    method_617(arg0: {
        // 822 obf: bootstrap._qai
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 822 obf: bootstrap._qaj
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_685 * 4;
        const var3 = field_4586 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_4586 + 40] === 1;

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

    // 822 obf: bootstrap.qj._jd
    method_334(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 822 obf: bootstrap.id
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
    method_334(
        this: BillboardBatch,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 822 obf: bootstrap.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_440, method_4235);
        (var1 as { field_697: BillboardBatch }).field_697 = this;
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.method_212(EffectId.field_383);
        const var4 = var3.method_520();
        (var1 as { field_482: unknown }).field_482 = arg1;
        (var1 as { field_484: unknown }).field_484 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_698: unknown }).field_698 = var3;
        (var1 as { field_699: unknown }).field_699 = var4;
        (var1 as { field_236: unknown }).field_236 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_479: {
                    // 822 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_479 = arg5;
        (var1 as { field_480: unknown }).field_480 = arg6;
        (var1 as { field_495: unknown }).field_495 = arg7;
        (var1 as { field_700: unknown }).field_700 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_701: unknown }).field_701 = arg10;
        (var1 as { field_702: unknown }).field_702 = arg11;
        (var1 as { field_703: unknown }).field_703 = arg12;
        return var1;
    }

    // 822 obf: bootstrap.qj._brp
    method_601(
        arg0: {
            // 822 obf: bootstrap.gl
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

            // 822 obf: bootstrap._mak
            method_595: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 822 obf: bootstrap._mcd
            field_696: unknown;

            // 822 obf: bootstrap._mfa
            method_596: () => void;

            // 822 obf: bootstrap._mfg
            method_597: (arg0: number) => void;
        },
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
        arg8: {
            // 822 obf: bootstrap._gig
            method_598: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 822 obf: bootstrap._gih
            method_599: (arg0: number[], arg1: Float32Array) => unknown;

            // 822 obf: bootstrap._gil
            method_600: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 822 obf: bootstrap.qj._brp
    method_601(
        arg0: {
            // 822 obf: bootstrap.gl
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

            // 822 obf: bootstrap._mak
            method_595: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 822 obf: bootstrap._mcd
            field_696: unknown;

            // 822 obf: bootstrap._mfa
            method_596: () => void;

            // 822 obf: bootstrap._mfg
            method_597: (arg0: number) => void;
        },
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
        arg8: {
            // 822 obf: bootstrap._gig
            method_598: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 822 obf: bootstrap._gih
            method_599: (arg0: number[], arg1: Float32Array) => unknown;

            // 822 obf: bootstrap._gil
            method_600: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean {
        const var1 = arg0.gl;
        if (this.alphaMode === AlphaMode.field_58) {
            arg3.enable(EffectType.field_152);
        }
        const var2 = ShaderManager.getShader(arg2.id, arg3);
        const var3 = var2.method_198();
        if (arg3.isEnabled(EffectType.field_125) && !var3.isEnabled(EffectType.field_125)) {
            return false;
        }
        const var4 = var3.method_265(arg3);
        arg3 = var3;
        const var5 = arg0.method_595();
        let var6 = this.field_707[String(var3)];
        ShaderManager.method_324(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_707[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.method_312(ShaderElement.field_362.id));
                var1.enableVertexAttribArray(var2.method_312(ShaderElement.field_381.id));
                var1.enableVertexAttribArray(var2.method_312(ShaderElement.field_369.id));
                var1.enableVertexAttribArray(var2.method_312(ShaderElement.field_364.id));
                var1.enableVertexAttribArray(var2.method_312(ShaderElement.field_379.id));
                if (var3.isEnabled(EffectType.field_136) || var3.isEnabled(EffectType.field_125)) {
                    var1.enableVertexAttribArray(var2.method_312(ShaderElement.field_366.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.method_312(ShaderElement.field_362.id), 4, var1.FLOAT, false, field_4586, 0);
            var1.vertexAttribPointer(var2.method_312(ShaderElement.field_369.id), 4, var1.FLOAT, false, field_4586, 16);
            var1.vertexAttribPointer(var2.method_312(ShaderElement.field_364.id), 4, var1.UNSIGNED_BYTE, true, field_4586, 32);
            var1.vertexAttribPointer(var2.method_312(ShaderElement.field_379.id), 1, var1.UNSIGNED_BYTE, false, field_4586, 36);
            if (var3.isEnabled(EffectType.field_136) || var3.isEnabled(EffectType.field_125)) {
                var1.vertexAttribPointer(var2.method_312(ShaderElement.field_366.id), 4, var1.UNSIGNED_BYTE, false, field_4586, 40);
            }
            var1.vertexAttribPointer(var2.method_312(ShaderElement.field_381.id), 4, var1.UNSIGNED_BYTE, false, field_4586, 44);
        }
        (arg4.method_618 as ((arg0: typeof var2) => void) & typeof arg4.method_618)(var2);
        var2.method_197(ShaderElement.field_245, arg5);
        (
            TextureAtlasManager.method_206 as ((
                arg0: { method_207: () => unknown; method_208: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.method_206
        )(arg6 as { method_207: () => unknown; method_208: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_136)) {
            var2.method_197(ShaderElement.field_262, arg8.method_598(this.field_687, -1, field_4583));
            var2.method_197(ShaderElement.field_263, arg8.method_599(this.field_689, field_4584));
            var2.method_197(ShaderElement.field_264, arg8.method_600(this.field_691, field_4585));
        }
        if (arg7 !== undefined) {
            var2.method_197(ShaderElement.field_330, arg7);
        } else {
            var2.method_197(ShaderElement.field_330, field_4582);
        }
        if (var3.isEnabled(EffectType.field_131)) {
            arg1.method_539(EffectId.field_385, var2);
        }
        if (var3.isEnabled(EffectType.field_152)) {
            var2.method_197(ShaderElement.field_319, Math.max(0, this.field_106 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.batchRanges !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.batchRanges.length; var9++) {
                const var10 = this.batchRanges[var9];
                const var11 = arg9[var10.batchGroupId] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.field_696, var10.firstVertex - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.method_596();
                        arg0.method_597((var10.firstVertex - var7) / 3);
                    }
                    var7 = var10.batchCount;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.batchRanges.length - 1) {
                        var1.drawElements(arg0.field_696, var10.batchCount - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.method_596();
                        arg0.method_597((var10.batchCount - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.field_696, this.field_685 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.method_596();
            arg0.method_597(this.field_685 * 2);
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

// 822 obf: bootstrap.qj.n
method_4234 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 822 obf: bootstrap.qj.a
class BillboardBatchAInstanceImpl {
    // 822 obf: bootstrap.qj.a._gax
    field_697:
        | {
              method_601: (
                  arg0: typeof RT7Core | undefined,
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
    // 822 obf: bootstrap.qj.a._bql
    field_698: { method_522: (arg0: undefined) => void } | undefined;
    // 822 obf: bootstrap.qj.a._gbq
    field_699: undefined;
    // 822 obf: bootstrap.qj.a._bi
    field_236: typeof RT7Core | undefined;
    // 822 obf: bootstrap.qj.a._gbr
    viewTransforms: undefined;
    // 822 obf: bootstrap.qj.a._dxd
    field_479: undefined;
    // 822 obf: bootstrap.qj.a._bqo
    field_495: undefined;
    // 822 obf: bootstrap.qj.a._bqq
    field_700: undefined;
    // 822 obf: bootstrap.qj.a._bnr
    textureAtlasesInfo: undefined;
    // 822 obf: bootstrap.qj.a._bqu
    field_701: undefined;
    // 822 obf: bootstrap.qj.a._ftw
    field_702: undefined;
    // 822 obf: bootstrap.qj.a._gbs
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

    // 822 obf: bootstrap.qj.a.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: BillboardBatchAInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_697 = undefined;
        this.field_698 = undefined;
        this.field_699 = undefined;
        this.field_236 = undefined;
        this.viewTransforms = undefined;
        this.field_479 = undefined;
        this.field_495 = undefined;
        this.field_700 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_701 = undefined;
        this.field_702 = undefined;
        this.field_703 = undefined;
    }

    // 822 obf: bootstrap.qj.a._bcg
    execute(): void {
        this.field_698!.method_522(this.field_699);
        const var1 = this.field_236!.method_602();
        const var2 = this.field_236!.method_603();
        this.field_236!.setBlendState(this.field_482);
        this.field_236!.method_604(this.field_484);
        this.field_697!.method_601(
            this.field_236,
            this.viewTransforms,
            this.field_479,
            this.field_480,
            this.field_495,
            this.field_700,
            this.textureAtlasesInfo,
            this.field_701,
            this.field_702,
            this.field_703
        );
        this.field_236!.method_604(var2);
        this.field_236!.setBlendState(var1);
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

// 822 obf: bootstrap.qj.g
const method_4235 = () => {
    return new BillboardBatchAInstanceImpl();
};
