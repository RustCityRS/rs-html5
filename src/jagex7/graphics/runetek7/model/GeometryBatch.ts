import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';
import type { Model } from '../../runetek5/model/Model';
import type { ViewTransforms } from '../../view/ViewTransforms';

import type { AnimationFrameRT7 } from '../animation/AnimationFrameRT7';
import type { EffectState } from '../effects/EffectState';
import type { Material } from '../materials/Material';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { class_58 } from '../../../unidentified/class_58';
import { TextureWrapMode } from '../../graphicutils/textureatlas/TextureWrapMode';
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

// 854 obf: bootstrap.bcs.g
type GeometryBatchGInstance = GeometryBatchGInstanceImpl;

// 854 obf: bootstrap.bcs.n
let method_4295: (
    arg0: {
        // 854 obf: bootstrap._fyy
        batchGroupId: number | undefined;
    },
    arg1: {
        // 854 obf: bootstrap._fyy
        batchGroupId: number | undefined;
    }
) => number;

// Candidate method: _fzm = serializeToPacket
// Candidate method: _jf = gatherDrawCommands

// 854 obf: bootstrap.bcs.c
let field_4694: number;

// 854 obf: bootstrap.bcs.e
const field_4695 = new Float32Array(3);
// 854 obf: bootstrap.bcs.i
const field_4696 = new Float32Array(4);
// 854 obf: bootstrap.bcs.m
const field_4697 = new EffectList();
// 854 obf: bootstrap.bcs.b
const field_4698 = new Float32Array(AnimationConstants.field_346 * 12);
for (field_4694 = 0; field_4694 < 12; field_4694++) {
    field_4698[field_4694] = AnimationConstants.boneMatrixBuffer[field_4694];
}
// 854 obf: bootstrap.bcs.a
const field_4699 = new Float32Array(AnimationConstants.field_347 * 4);
for (field_4694 = 0; field_4694 < 4; field_4694++) {
    field_4699[field_4694] = AnimationConstants.field_350[field_4694];
}
// 854 obf: bootstrap.bcs.k
let field_4700 = 0;
field_4700 += 12;
field_4700 += 4;
field_4700 += 4;
field_4700 += 4;
field_4700 += 8;
field_4700 += 8;
field_4700 += 4;
field_4700 += 1;
field_4700 += 2;
field_4700 += 1;
// 854 obf: bootstrap.bcs
export class GeometryBatch {
    // 854 obf: bootstrap.bcs._bny
    faceCount: number;
    // 854 obf: bootstrap.bcs._xuv
    private field_777: number[] | undefined;
    // 854 obf: bootstrap.bcs._xux
    field_739: number;
    // 854 obf: bootstrap.bcs._xuy
    private field_778:
        | {
              field_747: number | undefined;
              field_748: unknown;
              field_749: number;
              field_750: number;
              field_751: number;
              u: number;
              textureVertexV: number;
              field_752: number;
              field_753: number;
              field_754: number;
              field_755: number;
              field_756: number;
              field_757: number;
              field_758: number;
              field_759: number;
              field_760: number;
              field_761: number;
              field_762: number | undefined;
              field_763: number;
              specularFactor: number;
          }[][]
        | undefined;
    // 854 obf: bootstrap.bcs._fyj
    field_740: number;
    // 854 obf: bootstrap.bcs._fyl
    field_741: number[];
    // 854 obf: bootstrap.bcs._xva
    field_779: Int32Array | undefined;
    // 854 obf: bootstrap.bcs._xvc
    field_742: number;
    // 854 obf: bootstrap.bcs._xvd
    field_743: number[];
    // 854 obf: bootstrap.bcs._cvg
    alphaMode!: number;
    // 854 obf: bootstrap.bcs._dbg
    field_479!: number;
    // 854 obf: bootstrap.bcs._dbe
    blendMode!: number;
    // 854 obf: bootstrap.bcs._xvf
    field_744!: boolean;
    // 854 obf: bootstrap.bcs._dak
    field_467!: boolean;
    // 854 obf: bootstrap.bcs._daj
    field_466!: boolean;
    // 854 obf: bootstrap.bcs._boc
    arrayBufferData: ArrayBuffer | undefined;
    // 854 obf: bootstrap.bcs._bof
    arrayBufferId: WebGLBuffer | null | undefined;
    // 854 obf: bootstrap.bcs._boe
    field_745!: number;
    // 854 obf: bootstrap.bcs._fyv
    indexBufferData: ArrayBuffer | undefined;
    // 854 obf: bootstrap.bcs._fzx
    indexBufferId: WebGLBuffer | null | undefined;
    // 854 obf: bootstrap.bcs._fyx
    field_746!: number;
    // 854 obf: bootstrap.bcs._bog
    field_780!: Record<string, unknown>;
    // 854 obf: bootstrap.bcs._fyb
    field_781: { field_764: GeometryBatch; batchGroupId: number | undefined }[] | undefined;
    // 854 obf: bootstrap.bcs._fyd
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 854 obf: bootstrap.bcs._fys
    field_782!: number;
    // 854 obf: bootstrap.bcs._fyt
    field_783!: number;

    // 854 obf: bootstrap.bcs.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 854 obf: bootstrap._bny
            faceCount: number;
            // 854 obf: bootstrap._xux
            field_739: number;
            // 854 obf: bootstrap._fyj
            field_740: number;
            // 854 obf: bootstrap._fyl
            field_741: number[];
            // 854 obf: bootstrap._xvc
            field_742: number;
            // 854 obf: bootstrap._xvd
            field_743: number[];
            // 854 obf: bootstrap._cvg
            alphaMode: number;
            // 854 obf: bootstrap._dbg
            field_479: number;
            // 854 obf: bootstrap._dbe
            blendMode: number;
            // 854 obf: bootstrap._xvf
            field_744: boolean;
            // 854 obf: bootstrap._dak
            field_467: boolean;
            // 854 obf: bootstrap._daj
            field_466: boolean;
            // 854 obf: bootstrap._boc
            arrayBufferData: ArrayBuffer;
            // 854 obf: bootstrap._boe
            field_745: number;
            // 854 obf: bootstrap._fyv
            indexBufferData: ArrayBuffer;
            // 854 obf: bootstrap._fyx
            field_746: number;
            // 854 obf: bootstrap._fyd
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ) {
        this.faceCount = 0;
        this.field_777 = new Array<number>(0);
        this.field_739 = 0;
        this.field_778 = new Array<
            {
                field_747: number | undefined;
                field_748: unknown;
                field_749: number;
                field_750: number;
                field_751: number;
                u: number;
                textureVertexV: number;
                field_752: number;
                field_753: number;
                field_754: number;
                field_755: number;
                field_756: number;
                field_757: number;
                field_758: number;
                field_759: number;
                field_760: number;
                field_761: number;
                field_762: number | undefined;
                field_763: number;
                specularFactor: number;
            }[]
        >(0);
        this.field_740 = 1;
        this.field_741 = new Array<number>(0);
        this.field_779 = undefined;
        this.field_742 = 1;
        this.field_743 = new Array<number>(0);

        this.field_780 = {};
        this.field_781 = undefined;
        this.batchRanges = undefined;
        this.method_1(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 854 obf: bootstrap.bcs._bg
    method_1(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 854 obf: bootstrap._bny
            faceCount: number;
            // 854 obf: bootstrap._xux
            field_739: number;
            // 854 obf: bootstrap._fyj
            field_740: number;
            // 854 obf: bootstrap._fyl
            field_741: number[];
            // 854 obf: bootstrap._xvc
            field_742: number;
            // 854 obf: bootstrap._xvd
            field_743: number[];
            // 854 obf: bootstrap._cvg
            alphaMode: number;
            // 854 obf: bootstrap._dbg
            field_479: number;
            // 854 obf: bootstrap._dbe
            blendMode: number;
            // 854 obf: bootstrap._xvf
            field_744: boolean;
            // 854 obf: bootstrap._dak
            field_467: boolean;
            // 854 obf: bootstrap._daj
            field_466: boolean;
            // 854 obf: bootstrap._boc
            arrayBufferData: ArrayBuffer;
            // 854 obf: bootstrap._boe
            field_745: number;
            // 854 obf: bootstrap._fyv
            indexBufferData: ArrayBuffer;
            // 854 obf: bootstrap._fyx
            field_746: number;
            // 854 obf: bootstrap._fyd
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ): void {
        if (arg0 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            } else {
                this.alphaMode = arg0.method_379();
            }
            this.field_479 = arg0.method_380();
            this.blendMode = arg0.method_378();
            this.field_744 = arg0.method_371() > 0;
            this.field_467 = arg0.method_413();
            this.field_466 = arg0.method_412();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_479 = 0;
            this.blendMode = class_58.field_501;
            this.field_744 = false;
            this.field_467 = false;
            this.field_466 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_739 = arg4.field_739;
            this.field_740 = arg4.field_740;
            this.field_741 = arg4.field_741;
            this.field_742 = arg4.field_742;
            this.field_743 = arg4.field_743;
            this.alphaMode = arg4.alphaMode;
            this.field_479 = arg4.field_479;
            this.blendMode = arg4.blendMode;
            this.field_744 = arg4.field_744;
            this.field_467 = arg4.field_467;
            this.field_466 = arg4.field_466;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_745 = arg4.field_745;
            this.indexBufferData = arg4.indexBufferData;
            this.field_746 = arg4.field_746;
            this.batchRanges = arg4.batchRanges;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.method_112();
            this.field_739 = arg6.method_112();
            this.field_740 = arg6.method_112();
            this.field_741 = [];
            for (let var1 = 0; var1 < this.field_740 - 1; var1++) {
                this.field_741[arg6.method_112()] = arg6.method_112();
            }
            this.field_742 = arg6.method_112();
            this.field_743 = [];
            for (let var2 = 0; var2 < this.field_742 - 1; var2++) {
                this.field_743[arg6.method_112()] = arg6.method_112();
            }
            this.alphaMode = arg6.g1();
            this.field_479 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_782 = arg6.g1();
            this.field_783 = arg6.g1();
            this.field_744 = arg6.g1() === 1;
            this.field_467 = arg6.g1() === 1;
            this.field_466 = arg6.g1() === 1;
            const var3 = arg6.method_112();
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
            arg6.method_177(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.method_177(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.method_379();
            this.field_479 = arg3.method_380();
            this.blendMode = arg3.method_378();
            this.field_744 = arg3.method_740();
            this.field_467 = arg3.method_413();
            this.field_466 = arg3.method_412();
            this.field_781 = new Array(0);
            this.method_743(arg3, arg5);
        } else {
            throw new Error('1954 ');
        }
    }

    // 854 obf: bootstrap.bcs._jor
    method_737(): number {
        return this.faceCount;
    }

    // 854 obf: bootstrap.bcs._xvg
    method_738(arg0: number): number {
        return this.field_777![arg0];
    }

    // 854 obf: bootstrap.bcs._xvi
    method_739(): number {
        return this.field_739;
    }

    // 854 obf: bootstrap.bcs._ddn
    method_379(): number {
        return this.alphaMode;
    }

    // 854 obf: bootstrap.bcs._ddp
    method_380(): number {
        return this.field_479;
    }

    // 854 obf: bootstrap.bcs._ddm
    method_378(): number {
        return this.blendMode;
    }

    // 854 obf: bootstrap.bcs._xvj
    method_740(): boolean {
        return this.field_744;
    }

    // 854 obf: bootstrap.bcs._lfx
    method_413(): boolean {
        return this.field_467;
    }

    // 854 obf: bootstrap.bcs._lfw
    method_412(): boolean {
        return this.field_466;
    }

    // 854 obf: bootstrap.bcs._fzf
    method_741(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 854 obf: bootstrap.bcs._fzh
    method_742(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 854 obf: bootstrap.bcs._fzj
    method_743(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.method_737();
        this.field_739 += arg0.method_739();
        this.field_781!.push({
            field_764: arg0,
            batchGroupId: arg1
        });
    }

    // 854 obf: bootstrap.bcs._bcw
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_739: number;
        field_740: number;
        field_741: number[];
        field_742: number;
        field_743: number[];
        alphaMode: number;
        field_479: number;
        blendMode: number;
        field_744: boolean;
        field_467: boolean;
        field_466: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_745: number;
        indexBufferData: ArrayBuffer | undefined;
        field_746: number;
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
            field_739: this.field_739,
            field_740: this.field_740,
            field_741: this.field_741,
            field_742: this.field_742,
            field_743: this.field_743,
            alphaMode: this.alphaMode,
            field_479: this.field_479,
            blendMode: this.blendMode,
            field_744: this.field_744,
            field_467: this.field_467,
            field_466: this.field_466,
            arrayBufferData: var1,
            field_745: this.field_745,
            indexBufferData: var2,
            field_746: this.field_746,
            batchRanges: this.batchRanges
        };
    }

    // 854 obf: bootstrap.bcs._fzm
    method_63(arg0: {
        // 854 obf: bootstrap._gib
        method_151: (arg0: number) => void;

        // 854 obf: bootstrap._ghz
        method_149: (arg0: number) => void;

        // 854 obf: bootstrap._jdn
        method_153: (arg0: number) => void;

        // 854 obf: bootstrap._jeb
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.method_151(this.faceCount);
        arg0.method_151(this.field_739);
        arg0.method_151(this.field_740);
        for (let var1 = 0; var1 < this.field_741.length; var1++) {
            if (this.field_741[var1] !== undefined) {
                arg0.method_151(var1);
                arg0.method_151(this.field_741[var1]);
            }
        }
        arg0.method_151(this.field_742);
        for (let var2 = 0; var2 < this.field_743.length; var2++) {
            if (this.field_743[var2] !== undefined) {
                arg0.method_151(var2);
                arg0.method_151(this.field_743[var2]);
            }
        }
        arg0.method_149(this.alphaMode);
        arg0.method_149(this.field_479);
        arg0.method_149(this.blendMode);
        arg0.method_149(this.field_782);
        arg0.method_149(this.field_783);
        arg0.method_149(this.field_744 ? 1 : 0);
        arg0.method_149(this.field_467 ? 1 : 0);
        arg0.method_149(this.field_466 ? 1 : 0);
        if (this.batchRanges !== undefined) {
            arg0.method_151(this.batchRanges.length);
            for (let var3 = 0; var3 < this.batchRanges.length; var3++) {
                arg0.method_153(this.batchRanges[var3].batchGroupId);
                arg0.method_153(this.batchRanges[var3].firstVertex);
                arg0.method_153(this.batchRanges[var3].batchCount);
            }
        } else {
            arg0.method_151(0);
        }
        arg0.method_153(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.method_153(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 854 obf: bootstrap.bcs._fzo
    method_744(): boolean {
        if (this.field_740 > 1 || this.field_742 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: bootstrap.bcs._fzq
    method_745(): number {
        return this.field_745 + this.field_746;
    }

    // 854 obf: bootstrap.bcs._fzr
    method_746(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.method_379()) {
            return false;
        }
        if (this.blendMode !== arg0.method_378()) {
            return false;
        }
        if (this.field_744 !== arg0.method_740()) {
            return false;
        }
        if (this.field_467 !== arg0.method_413()) {
            return false;
        }
        if (this.field_466 !== arg0.method_412()) {
            return false;
        }
        if ((this.faceCount + arg0.method_737()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.field_496 && this.field_479 !== arg0.method_380()) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.bcs._fzt
    method_747(): void {
        this.field_781!.sort(method_4295);
        this.arrayBufferData = new ArrayBuffer(this.field_739 * field_4700);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_781!.length; var7++) {
            const var8 = this.field_781![var7].field_764;
            const var9 = this.field_781![var7].batchGroupId;
            const buffer = var8.method_742();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_4700;
            if (var9 !== undefined && (var7 === 0 || this.field_781![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_781!.length - 1 || this.field_781![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_741();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_740 = 1;
        this.field_741 = [];
        this.field_742 = 1;
        this.field_743 = [];
        this.field_781 = undefined;
    }

    // 854 obf: bootstrap.bcs._xvl
    method_748(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
        if (arg4 !== undefined && this.alphaMode !== arg4) {
            return false;
        }
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.method_378()) {
                return false;
            }
            if (arg4 === undefined && this.alphaMode !== arg1.method_379()) {
                return false;
            }
            if (this.field_744 !== arg1.method_371() > 0) {
                return false;
            }
            if (this.field_467 !== arg1.method_413()) {
                return false;
            }
            if (this.field_466 !== arg1.method_412()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.field_496 && this.field_479 !== arg1.method_380()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_741[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_741[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_741[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_740 + var1 > AnimationConstants.field_346) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_743[arg3] === undefined && this.field_742 + 1 > AnimationConstants.field_347) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_777!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_741[arg2[0]] === undefined) {
                this.field_741[arg2[0]] = this.field_740++;
            }
            if (arg2[1] !== undefined && this.field_741[arg2[1]] === undefined) {
                this.field_741[arg2[1]] = this.field_740++;
            }
            if (arg2[2] !== undefined && this.field_741[arg2[2]] === undefined) {
                this.field_741[arg2[2]] = this.field_740++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_743[arg3] === undefined) {
                this.field_743[arg3] = this.field_742++;
            }
        }
        return true;
    }

    // 854 obf: bootstrap.bcs._xvm
    method_749(arg0: {
        // 854 obf: bootstrap._jpa
        method_712: () => unknown;

        // 854 obf: bootstrap._jpc
        method_713: (arg0: unknown) => number;
    }): void {
        if (arg0.method_712()) {
            this.field_777!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_713(arg0_2) - arg0.method_713(arg1);
            });
        }
    }

    // 854 obf: bootstrap.bcs._xvo
    method_750(
        arg0: {
            // 854 obf: bootstrap._jpg
            method_714: (arg0: number) => number | undefined;

            // 854 obf: bootstrap._jpp
            method_715: (arg0: number) => number;

            // 854 obf: bootstrap._joy
            method_716: (arg0: number) => boolean;

            // 854 obf: bootstrap._jpm
            method_717: (arg0: number, arg1: Material | undefined) => number;

            // 854 obf: bootstrap._joz
            method_718: (arg0: number) => boolean;

            // 854 obf: bootstrap._jov
            method_719: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 854 obf: bootstrap._jpt
            method_720: (arg0: number, arg1: Float32Array) => void;

            // 854 obf: bootstrap._bci
            method_721: (arg0: number) => number;

            // 854 obf: bootstrap._jot
            method_722: (arg0: number, arg1: number) => number;

            // 854 obf: bootstrap._jso
            method_723: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_775: Float32Array; field_776: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_777!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_777!.length; var7++) {
            const var8 = this.field_777![var7];
            const var9 = arg0.method_714(var8);
            const var10 = arg0.method_715(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.method_449(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_363();
                    var12 = var3.method_364();
                    if (arg3 !== undefined) {
                        if (var3.method_395()) {
                            if (var3.method_416() && TextureManager.method_305()) {
                                var13 = (
                                    arg3.method_459() as (
                                        { method_438: (arg0: number) => number } | { method_439: (arg0: number) => number }
                                    ) & {
                                        method_438: (arg0: number) => number;
                                    }
                                ).method_438(var10);
                                var1 = (
                                    arg3.method_459() as (
                                        { method_438: (arg0: number) => number } | { method_439: (arg0: number) => number }
                                    ) & {
                                        method_439: (arg0: number) => number;
                                    }
                                ).method_439(var10);
                                var14 = 1;
                            } else {
                                var13 = (
                                    arg3.method_458() as (
                                        { method_438: (arg0: number) => number } | { method_439: (arg0: number) => number }
                                    ) & {
                                        method_438: (arg0: number) => number;
                                    }
                                ).method_438(var10);
                                var1 = (
                                    arg3.method_458() as (
                                        { method_438: (arg0: number) => number } | { method_439: (arg0: number) => number }
                                    ) & {
                                        method_439: (arg0: number) => number;
                                    }
                                ).method_439(var10);
                            }
                        }
                        if (var3.method_396()) {
                            var15 = (
                                arg3.method_458() as (
                                    { method_438: (arg0: number) => number } | { method_439: (arg0: number) => number }
                                ) & {
                                    method_438: (arg0: number) => number;
                                }
                            ).method_438(var10);
                            if (var1 === undefined) {
                                var1 = (
                                    arg3.method_458() as (
                                        { method_438: (arg0: number) => number } | { method_439: (arg0: number) => number }
                                    ) & {
                                        method_439: (arg0: number) => number;
                                    }
                                ).method_439(var10);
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

            if (arg0.method_716(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_717(var8, var3);
            }
            const var17 = arg0.method_718(var8);
            arg1[var8] = arg0.method_719(var8);
            arg0.method_720(var8, var6);
            const var18 = arg0.method_721(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.method_381() === TextureWrapMode.field_338 || var3.method_381() === TextureWrapMode.field_499 ? 1 : 0;
                var21 = var3.method_381() === TextureWrapMode.field_339 ? 1 : 0;
                var20 = var3.method_382() === TextureWrapMode.field_338 || var3.method_382() === TextureWrapMode.field_499 ? 1 : 0;
                var22 = var3.method_382() === TextureWrapMode.field_339 ? 1 : 0;
                var23 = var3.method_371();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_722(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_775: vec3.create(arg1[var8] as number[] | undefined),
                        field_776: 1
                    };
                } else {
                    (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: unknown) => unknown[]) & typeof vec3.add)(
                        arg2[var25].field_775,
                        arg1[var8]
                    );
                    arg2[var25].field_776++;
                }
                const var26 = arg0.method_723(var25);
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
                let var31 = this.field_778![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_778![var25] = var31 = new Array<{
                        // 854 obf: bootstrap._xvq
                        field_747: number | undefined;
                        // 854 obf: bootstrap._xvr
                        field_748: unknown;
                        // 854 obf: bootstrap._xvs
                        field_749: number;
                        // 854 obf: bootstrap._bcp
                        field_750: number;
                        // 854 obf: bootstrap._xvt
                        field_751: number;
                        // 854 obf: bootstrap.u
                        u: number;
                        // 854 obf: bootstrap._jni
                        textureVertexV: number;
                        // 854 obf: bootstrap._xvu
                        field_752: number;
                        // 854 obf: bootstrap._xvv
                        field_753: number;
                        // 854 obf: bootstrap._xvx
                        field_754: number;
                        // 854 obf: bootstrap._xvz
                        field_755: number;
                        // 854 obf: bootstrap._xwb
                        field_756: number;
                        // 854 obf: bootstrap._xwc
                        field_757: number;
                        // 854 obf: bootstrap._xwd
                        field_758: number;
                        // 854 obf: bootstrap._xwf
                        field_759: number;
                        // 854 obf: bootstrap._xwg
                        field_760: number;
                        // 854 obf: bootstrap._xwh
                        field_761: number;
                        // 854 obf: bootstrap._xwj
                        field_762: number | undefined;
                        // 854 obf: bootstrap._xwl
                        field_763: number;
                        // 854 obf: bootstrap._feb
                        specularFactor: number;
                    }>(0);
                    var30 = this.field_739++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_748 === var9 && var34.field_749 === var10 && var34.field_752 === var19 && var34.field_753 === var20 && var34.field_754 === var21 && var34.field_755 === var22 && var34.u === var27 && var34.textureVertexV === var28 && var34.field_750 === var2 && var34.field_751 === var18 && var34.field_762 === var29 && var34.field_763 === var26 && var34.specularFactor === var23) {
                            var30 = var34.field_747;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_739++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_747: var30,
                        field_748: var9,
                        field_749: var10,
                        field_750: var2,
                        field_751: var18,
                        u: var27,
                        textureVertexV: var28,
                        field_752: var19,
                        field_753: var20,
                        field_754: var21,
                        field_755: var22,
                        field_756: var13,
                        field_757: var14,
                        field_758: var15,
                        field_759: var1,
                        field_760: var11,
                        field_761: var12,
                        field_762: var29,
                        field_763: var26,
                        specularFactor: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 854 obf: bootstrap.bcs._fzw
    method_751(arg0: Model, arg1: { field_775: unknown }[], arg2: unknown[], arg3: number[], arg4: number[]): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_739 * field_4700);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_778!.length; var7++) {
            const var8 = this.field_778![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_747! * field_4700;
                let var12 = var11 / 4;
                const var13 = arg0.method_724(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_725(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_726(var7);
                var3[var12++] = var15;

                if (var10.field_762! > -1) {
                    var1 = arg2[var10.field_762!] as number[];
                } else {
                    var1 = arg1[var7].field_775 as number[];
                }
                this.method_752(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.specularFactor;
                var11 = 4 * var12++;

                if (var10.field_750 !== undefined) {
                    var2 = var10.field_750;
                } else {
                    var2 = var10.field_763;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.u;
                var3[var12++] = var10.textureVertexV;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_756;
                var4[var16++] = var10.field_759;
                let var17 = var10.field_760 * 8192;
                var17 += 32768;
                let var18 = var10.field_761 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_752;
                var6[var11++] = var10.field_753;
                var6[var11++] = var10.field_754;
                var6[var11++] = var10.field_755;
                var6[var11++] = var10.field_757;
                if (arg0.method_727(var7) !== undefined) {
                    var6[var11++] = this.field_741[arg0.method_727(var7) as number];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_751 !== undefined) {
                    var6[var11++] = this.field_743[var10.field_751];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_4700 !== 0) {
                    throw new Error('1955 ');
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
        this.field_777 = undefined;
        this.field_778 = undefined;
    }

    // 854 obf: bootstrap.bcs._xwm
    method_752(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 854 obf: bootstrap.bcs._bqo
    method_315(arg0: {
        // 854 obf: bootstrap.gl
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
        this.field_745 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_746 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 854 obf: bootstrap.bcs._jl
    method_302(arg0?: {
        // 854 obf: bootstrap._mfm
        method_321: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 854 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.method_321();
            if (var1 !== undefined) {
                for (const var2 in this.field_780) {
                    var1.deleteVertexArrayOES(this.field_780[var2]);
                }
                this.field_780 = {};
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

    // 854 obf: bootstrap.bcs.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = field_4700 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_739; var3++) {
            field_4695[0] = var2[var3 * var1 + 0];
            field_4695[1] = var2[var3 * var1 + 1];
            field_4695[2] = var2[var3 * var1 + 2];
            mat4.method_40(arg0, field_4695);
            var2[var3 * var1 + 0] = field_4695[0];
            var2[var3 * var1 + 1] = field_4695[1];
            var2[var3 * var1 + 2] = field_4695[2];
        }
    }

    // 854 obf: bootstrap.bcs.translate
    translate(arg0: number[]): void {
        const var1 = field_4700 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_739; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 854 obf: bootstrap.bcs.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        const var1 = field_4700 / 4;
        const var2 = field_4700 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_739; var5++) {
            field_4695[0] = var3[var5 * var1 + 0];
            field_4695[1] = var3[var5 * var1 + 1];
            field_4695[2] = var3[var5 * var1 + 2];
            quat4.method_40(arg0, field_4695);
            var3[var5 * var1 + 0] = field_4695[0];
            var3[var5 * var1 + 1] = field_4695[1];
            var3[var5 * var1 + 2] = field_4695[2];
            if (arg1) {
                field_4695[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_4695[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_4695[2] = 0;
                const var6 = (vec3.method_28 as ((arg0: typeof field_4695, arg1: typeof field_4695) => number) & typeof vec3.method_28)(
                    field_4695,
                    field_4695
                );
                const var7 = Math.sqrt(1 - var6 / 4);
                field_4695[0] *= var7;
                field_4695[1] *= var7;
                field_4695[2] = 1 - var6 / 2;
                quat4.method_40(arg0, field_4695);
                this.method_752(var4, var5 * var2 + 6, field_4695[0], field_4695[1], field_4695[2]);
            }
        }
    }

    // 854 obf: bootstrap.bcs._fzz
    zoneAngle(arg0: number, arg1: unknown): void {
        const var1 = field_4700 / 4;
        const var2 = field_4700 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_739; var5++) {
            field_4695[0] = var3[var5 * var1 + 0];
            field_4695[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_4695[2];
                var3[var5 * var1 + 2] = -field_4695[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_4695[0];
                var3[var5 * var1 + 2] = -field_4695[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_4695[2];
                var3[var5 * var1 + 2] = field_4695[0];
            }

            if (arg1) {
                field_4695[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_4695[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_4695[2] = 0;
                const var6 = (vec3.method_28 as ((arg0: typeof field_4695, arg1: typeof field_4695) => number) & typeof vec3.method_28)(
                    field_4695,
                    field_4695
                );
                const var7 = Math.sqrt(1 - var6 / 4);
                field_4695[0] *= var7;
                field_4695[1] *= var7;
                field_4695[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_4695[2];
                    field_4695[2] = -field_4695[0];
                    field_4695[0] = var8;
                } else if (arg0 == 2) {
                    field_4695[0] = -field_4695[0];
                    field_4695[2] = -field_4695[2];
                } else if (arg0 == 3) {
                    const var9 = -field_4695[2];
                    field_4695[2] = field_4695[0];
                    field_4695[0] = var9;
                }

                this.method_752(var4, var5 * var2 + 6, field_4695[0], field_4695[1], field_4695[2]);
            }
        }
    }

    // 854 obf: bootstrap.bcs._gab
    method_753(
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
        const var1 = field_4700 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_739; var3++) {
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

    // 854 obf: bootstrap.bcs._gac
    method_754(arg0: {
        // 854 obf: bootstrap._qjm
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 854 obf: bootstrap._qjo
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_4700 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_739; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_4700 + 44] === 1;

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

    // 854 obf: bootstrap.bcs._jf
    method_612(
        arg0: {
            // 854 obf: bootstrap._qcv
            method_728: () => number;
            // 854 obf: bootstrap._brv
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 854 obf: bootstrap.id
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
            // 854 obf: bootstrap._bkw
            method_729: () => boolean;
        },
        arg12: unknown
    ): unknown;
    method_612(
        this: GeometryBatch,
        arg0: {
            // 854 obf: bootstrap._qcv
            method_728: () => number;
            // 854 obf: bootstrap._brv
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 854 obf: bootstrap.id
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
            // 854 obf: bootstrap._bkw
            method_729: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_4697.method_64();
        arg4.method_245(field_4697);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_720;
        if ((field_4697.isEnabled(EffectType.field_322) || field_4697.isEnabled(EffectType.field_309)) && (this.alphaMode === AlphaMode.field_497 || field_4697.isEnabled(EffectType.field_314) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.method_729()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_721;
        }
        if (this.field_466 || !arg2.method_694()) {
            field_4697.disable(EffectType.field_304);
            field_4697.disable(EffectType.field_305);
            field_4697.disable(EffectType.field_306);
            field_4697.disable(EffectType.field_307);
            field_4697.disable(EffectType.field_253);
            field_4697.enable(EffectType.field_308);
        }
        if ((field_4697.isEnabled(EffectType.field_322) || field_4697.isEnabled(EffectType.field_309)) && field_4697.method_250(EffectType.field_99) && field_4697.method_250(EffectType.field_323)) {
            if (this.field_744 === true) {
                if (field_4697.isEnabled(EffectType.field_305)) {
                    field_4697.enable(EffectType.field_306);
                } else {
                    field_4697.enable(EffectType.field_334);
                }
            }
            if (this.field_467) {
                if (arg2.method_699(EffectId.field_89)) {
                    field_4697.enable(EffectType.field_316);
                } else {
                    field_4697.enable(EffectType.field_334);
                }
            }
        }
        const var3 = this.field_479;
        if (this.alphaMode === AlphaMode.field_496) {
            field_4697.enable(EffectType.field_332);
        } else if (var1) {
            field_4697.enable(EffectType.field_333);
        }

        const var4 = ShaderManager.method_259(arg3.id, field_4697);
        const var5 = var4.method_262();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_714, method_4296);
        const var7 = EffectManager.method_703();
        const var8 = var7!.method_608(EffectId.field_85);
        const var9 = var8.method_595();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_728();
        }
        (var6 as { field_711: boolean }).field_711 = var1;
        (var6 as { field_712: number }).field_712 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_399: unknown }).field_399 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_764: GeometryBatch }).field_764 = this;
        (var6 as { field_765: unknown }).field_765 = var8;
        (var6 as { field_766: unknown }).field_766 = var9;
        (var6 as { field_767: unknown }).field_767 = var4;
        (var6 as { field_768: boolean }).field_768 = var1;
        (var6 as { field_261: unknown }).field_261 = arg1;
        (var6 as { priority: number }).priority = var2;
        (var6 as { viewTransforms: EffectState }).viewTransforms = arg2;
        (
            var6 as {
                field_398: {
                    // 854 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_398 = arg3;
        (var6 as { field_479: number }).field_479 = var3;
        (var6 as { field_413: unknown }).field_413 = arg5;
        (var6 as { field_769: unknown }).field_769 = arg6;
        (var6 as { field_770: unknown }).field_770 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_771: number[] }).field_771 = arg9;
        (var6 as { field_772: unknown }).field_772 = arg10;
        (
            var6 as {
                field_773: {
                    // 854 obf: bootstrap._bkw
                    method_729: () => boolean;
                };
            }
        ).field_773 = arg11;
        (var6 as { field_774: unknown }).field_774 = arg12;
        return var6;
    }

    // 854 obf: bootstrap.bcs._bry
    method_755(
        arg0: typeof RT7Core,
        arg1: EffectState,
        arg2: {
            // 854 obf: bootstrap.id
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
        field_4697.method_64();
        arg3.method_245(field_4697);
        let var1 = false;
        if ((field_4697.isEnabled(EffectType.field_322) || field_4697.isEnabled(EffectType.field_309)) && (this.alphaMode === AlphaMode.field_497 || field_4697.isEnabled(EffectType.field_314) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.method_729()))) {
            var1 = true;
        }
        if (this.field_466 || !arg1.method_694()) {
            field_4697.disable(EffectType.field_304);
            field_4697.disable(EffectType.field_305);
            field_4697.disable(EffectType.field_306);
            field_4697.disable(EffectType.field_307);
            field_4697.disable(EffectType.field_253);
            field_4697.enable(EffectType.field_308);
        }
        if ((field_4697.isEnabled(EffectType.field_322) || field_4697.isEnabled(EffectType.field_309)) && field_4697.method_250(EffectType.field_323) && field_4697.method_250(EffectType.field_99)) {
            if (this.field_744 === true) {
                if (field_4697.isEnabled(EffectType.field_305)) {
                    field_4697.enable(EffectType.field_306);
                } else {
                    field_4697.enable(EffectType.field_334);
                }
            }
            if (this.field_467) {
                if (arg1.method_699(EffectId.field_89)) {
                    field_4697.enable(EffectType.field_316);
                } else {
                    field_4697.enable(EffectType.field_334);
                }
            }
        }
        const var2 = this.field_479;
        if (this.alphaMode === AlphaMode.field_496) {
            field_4697.enable(EffectType.field_332);
        } else if (var1) {
            field_4697.enable(EffectType.field_333);
        }

        const var3 = ShaderManager.method_259(arg2.id, field_4697);
        const var4 = var3.method_262();
        const var5 = var4.method_246(field_4697);
        (
            this.method_736 as ((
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
                typeof this.method_736
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 854 obf: bootstrap.bcs._xwo
    method_756(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_741.length; var2++) {
            if (this.field_741[var2] !== undefined) {
                var1++;
            }
        }
        this.field_779 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_741.length; var4++) {
            if (this.field_741[var4] == undefined) {
                continue;
            }
            this.field_779[var3++] = var4;
            this.field_779[var3++] = this.field_741[var4];
        }
        (this.field_741 as number[] & { field_779: Int32Array<ArrayBufferLike> }).field_779 = this.field_779;
    }

    // 854 obf: bootstrap.bcs._xwq
    method_757(
        arg0: {
            // 854 obf: bootstrap._utc
            method_133: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 854 obf: bootstrap._xkp
            method_609: (arg0: {
                // 854 obf: bootstrap._utc
                method_133: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 854 obf: bootstrap._xla
            method_700: (
                arg0: number,
                arg1: {
                    // 854 obf: bootstrap._utc
                    method_133: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 854 obf: bootstrap._krg
            method_608: (arg0: number) => {
                method_660: () => Float32Array<ArrayBufferLike>;
                method_663: (arg0: { method_133: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_86)) {
        } else if (arg1.isEnabled(EffectType.field_99)) {
        } else if (arg1.isEnabled(EffectType.field_323)) {
        } else {
            if ((!arg1.isEnabled(EffectType.field_316) && arg1.isEnabled(EffectType.field_304)) || arg1.isEnabled(EffectType.field_305)) {
                arg2.method_609(arg0);
            }
            if (arg1.isEnabled(EffectType.field_307)) {
                arg2.method_700(EffectId.field_85, arg0);
            }
            if (arg1.isEnabled(EffectType.field_253)) {
                const var1 = arg2.method_608(EffectId.field_87);
                arg0.method_133(ShaderElement.field_124, var1.method_660());
                var1.method_663(arg0);
            }
            if (arg1.isEnabled(EffectType.field_314)) {
                arg2.method_700(EffectId.field_88, arg0);
            }
            if (arg1.isEnabled(EffectType.field_315)) {
                arg2.method_700(EffectId.field_94, arg0);
            }
            if (arg1.isEnabled(EffectType.field_100)) {
                arg2.method_700(EffectId.field_100, arg0);
            }
            if (arg1.isEnabled(EffectType.field_96)) {
                arg2.method_700(EffectId.field_96, arg0);
            }
            if (arg1.isEnabled(EffectType.field_316)) {
                arg2.method_700(EffectId.field_89, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_319)) {
            arg0.method_133(ShaderElement.field_173, ReflectionManager.method_330());
        }
    }

    // 854 obf: bootstrap.bcs._xwr
    method_758(
        arg0: {
            // 854 obf: bootstrap._utc
            method_133: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6?: number[],
        arg7?: unknown
    ): void {
        arg0.method_133(ShaderElement.field_103, arg3);
        if (arg1.isEnabled(EffectType.field_86) || (!arg1.isEnabled(EffectType.field_99) && !arg1.isEnabled(EffectType.field_323) && (arg1.isEnabled(EffectType.field_304) || arg1.isEnabled(EffectType.field_305) || arg1.isEnabled(EffectType.field_316)))) {
            arg0.method_133(ShaderElement.field_104, arg4);
        }
        if (arg1.isEnabled(EffectType.field_309)) {
            (
                TextureAtlasManager.method_457 as ((
                    arg0_2: { method_458: () => unknown; method_459: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.method_457
            )(arg2 as { method_458: () => unknown; method_459: () => unknown }, arg0);
            arg0.method_133(ShaderElement.field_119, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_322)) {
            if (arg6 !== undefined) {
                arg0.method_133(ShaderElement.field_188, arg6);
            } else {
                arg0.method_133(ShaderElement.field_188, field_4696);
            }
        }
    }

    // 854 obf: bootstrap.bcs._xws
    method_759(
        arg0: {
            // 854 obf: bootstrap._utc
            method_133: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 854 obf: bootstrap._ghi
            method_734: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 854 obf: bootstrap._ghj
            method_735: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_317)) {
            if (this.field_741 !== undefined && this.field_779 === undefined) {
                this.method_756();
            }
            if (this.field_740 > 1) {
                arg2.method_734(this.field_741, -1, field_4698);
            }
            arg0.method_133(ShaderElement.field_120, field_4698);
            if (arg1.isEnabled(EffectType.field_322)) {
                if (this.field_742 > 1) {
                    arg2.method_735(this.field_743, field_4699);
                }
                arg0.method_133(ShaderElement.field_121, field_4699);
            }
        }
    }

    // 854 obf: bootstrap.bcs._xwu
    method_760(
        arg0: {
            // 854 obf: bootstrap._utc
            method_133: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.field_332)) {
            arg0.method_133(ShaderElement.field_177, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 854 obf: bootstrap.bcs._brz
    method_736(
        arg0: {
            // 854 obf: bootstrap._usn
            method_276: (arg0: number) => number;

            // 854 obf: bootstrap._utc
            method_133: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 854 obf: bootstrap.gl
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

            // 854 obf: bootstrap._mhv
            setBlendState: (arg0: boolean) => void;

            // 854 obf: bootstrap._mfm
            method_321: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 854 obf: bootstrap._mks
            method_282: () => void;

            // 854 obf: bootstrap._mid
            method_730: () => unknown;
            // 854 obf: bootstrap._mgx
            field_443: number;

            // 854 obf: bootstrap._mjx
            method_731: () => void;

            // 854 obf: bootstrap._mkd
            method_732: (arg0: number) => void;
        },
        arg3: {
            // 854 obf: bootstrap._xkp
            method_609: (arg0: {
                // 854 obf: bootstrap._utc
                method_133: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 854 obf: bootstrap._xla
            method_700: (
                arg0: number,
                arg1: {
                    // 854 obf: bootstrap._utc
                    method_133: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 854 obf: bootstrap._krg
            method_608: (arg0: number) => {
                method_660: () => Float32Array<ArrayBufferLike>;
                method_663: (arg0: { method_133: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 854 obf: bootstrap.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 854 obf: bootstrap._jkg
            method_733: (
                arg0: {
                    // 854 obf: bootstrap._usn
                    method_276: (arg0: number) => number;

                    // 854 obf: bootstrap._utc
                    method_133: (arg0: unknown, arg1: unknown) => void;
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
        const var2 = arg2.method_321();
        let var3 = this.field_780[String(arg5)];
        (ShaderManager.method_288 as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.method_288)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_780[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.method_282();
                var1.enableVertexAttribArray(arg0.method_276(ShaderElement.field_220.id));
                if (arg5.isEnabled(EffectType.field_86)) {
                    arg2.method_282();
                    var1.enableVertexAttribArray(arg0.method_276(ShaderElement.field_221.id));
                } else if (arg5.isEnabled(EffectType.field_99)) {
                } else if (arg5.isEnabled(EffectType.field_323)) {
                } else if (arg5.isEnabled(EffectType.field_304) || arg5.isEnabled(EffectType.field_305) || arg5.isEnabled(EffectType.field_316)) {
                    arg2.method_282();
                    var1.enableVertexAttribArray(arg0.method_276(ShaderElement.field_221.id));
                    if (arg5.isEnabled(EffectType.field_306)) {
                        arg2.method_282();
                        var1.enableVertexAttribArray(arg0.method_276(ShaderElement.field_238.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_322)) {
                    arg2.method_282();
                    var1.enableVertexAttribArray(arg0.method_276(ShaderElement.field_222.id));
                }
                if (arg5.isEnabled(EffectType.field_309)) {
                    arg2.method_282();
                    arg2.method_282();
                    arg2.method_282();
                    var1.enableVertexAttribArray(arg0.method_276(ShaderElement.field_226.id));
                    var1.enableVertexAttribArray(arg0.method_276(ShaderElement.field_227.id));
                    var1.enableVertexAttribArray(arg0.method_276(ShaderElement.field_237.id));
                }
                if (arg5.isEnabled(EffectType.field_310) || arg5.isEnabled(EffectType.field_317)) {
                    arg2.method_282();
                    var1.enableVertexAttribArray(arg0.method_276(ShaderElement.field_223.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.method_276(ShaderElement.field_220.id), 3, var1.FLOAT, false, field_4700, 0);
            if (arg5.isEnabled(EffectType.field_317)) {
                var1.vertexAttribPointer(arg0.method_276(ShaderElement.field_223.id), 4, var1.UNSIGNED_BYTE, false, field_4700, 44);
            }
            if (arg5.isEnabled(EffectType.field_86)) {
                var1.vertexAttribPointer(arg0.method_276(ShaderElement.field_221.id), 2, var1.UNSIGNED_SHORT, false, field_4700, 12);
            } else if (arg5.isEnabled(EffectType.field_99)) {
            } else if (arg5.isEnabled(EffectType.field_323)) {
            } else if (arg5.isEnabled(EffectType.field_304) || arg5.isEnabled(EffectType.field_305) || arg5.isEnabled(EffectType.field_316)) {
                var1.vertexAttribPointer(arg0.method_276(ShaderElement.field_221.id), 2, var1.UNSIGNED_SHORT, false, field_4700, 12);
                if (arg5.isEnabled(EffectType.field_306)) {
                    var1.vertexAttribPointer(arg0.method_276(ShaderElement.field_238.id), 1, var1.FLOAT, false, field_4700, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_322)) {
                var1.vertexAttribPointer(arg0.method_276(ShaderElement.field_222.id), 4, var1.UNSIGNED_BYTE, true, field_4700, 20);
            }
            if (arg5.isEnabled(EffectType.field_309)) {
                var1.vertexAttribPointer(arg0.method_276(ShaderElement.field_226.id), 2, var1.FLOAT, false, field_4700, 24);
                var1.vertexAttribPointer(arg0.method_276(ShaderElement.field_227.id), 4, var1.UNSIGNED_SHORT, false, field_4700, 32);
                var1.vertexAttribPointer(arg0.method_276(ShaderElement.field_237.id), 4, var1.UNSIGNED_BYTE, false, field_4700, 40);
            }
            if (arg5.isEnabled(EffectType.field_310) || arg5.isEnabled(EffectType.field_317)) {
                var1.vertexAttribPointer(arg0.method_276(ShaderElement.field_223.id), 4, var1.UNSIGNED_BYTE, false, field_4700, 44);
            }
        }
        arg7.method_733(arg0, arg5);
        this.method_757(arg0, arg5, arg3, arg2.method_730());
        this.method_758(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_759(arg0, arg5, arg13);
        this.method_760(arg0, arg5, arg6);
        if (arg14 !== undefined && this.batchRanges !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.batchRanges.length; var6++) {
                const var7 = this.batchRanges[var6];
                const var8 = arg14[var7.batchGroupId] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.field_443, var7.firstVertex - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.method_731();
                        arg2.method_732((var7.firstVertex - var4) / 3);
                    }
                    var4 = var7.batchCount;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.batchRanges.length - 1) {
                        var1.drawElements(arg2.field_443, var7.batchCount - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.method_731();
                        arg2.method_732((var7.batchCount - var4) / 3);
                    } else {
                        var5++;
                    }
                }
            }
        } else {
            var1.drawElements(arg2.field_443, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
            arg2.method_731();
            arg2.method_732(this.faceCount);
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

// 854 obf: bootstrap.bcs.n
method_4295 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 854 obf: bootstrap.bcs.g
class GeometryBatchGInstanceImpl {
    // 854 obf: bootstrap.bcs.g._xvk
    field_764:
        | {
              method_736: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_326: () => void } | undefined,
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
    // 854 obf: bootstrap.bcs.g._bqt
    field_765: { method_597: (arg0: undefined) => void } | undefined;
    // 854 obf: bootstrap.bcs.g._gad
    field_766: undefined;
    // 854 obf: bootstrap.bcs.g._brh
    field_767: undefined;
    // 854 obf: bootstrap.bcs.g._xwn
    field_768: undefined;
    // 854 obf: bootstrap.bcs.g._bi
    field_261: { method_326: () => void } | undefined;
    // 854 obf: bootstrap.bcs.g._gaf
    viewTransforms: undefined;
    // 854 obf: bootstrap.bcs.g._dut
    field_398: undefined;
    // 854 obf: bootstrap.bcs.g._dbg
    field_479: undefined;
    // 854 obf: bootstrap.bcs.g._bqw
    field_413: undefined;
    // 854 obf: bootstrap.bcs.g._bqy
    field_769: undefined;
    // 854 obf: bootstrap.bcs.g._bra
    field_770: undefined;
    // 854 obf: bootstrap.bcs.g._boa
    textureAtlasesInfo: undefined;
    // 854 obf: bootstrap.bcs.g._brb
    field_771: undefined;
    // 854 obf: bootstrap.bcs.g._wnx
    field_772: undefined;
    // 854 obf: bootstrap.bcs.g._fsh
    field_773: undefined;
    // 854 obf: bootstrap.bcs.g._gah
    field_774: undefined;
    // 854 obf: bootstrap.yl._bqp
    shaderTypeID: unknown;
    // 854 obf: bootstrap.yl._duv
    field_399: unknown;
    // 854 obf: bootstrap.yl._brv
    drawEyeDepth!: number;
    // 854 obf: bootstrap.yl._gaj
    field_711!: boolean;
    // 854 obf: bootstrap.yl._ozw
    field_712!: number;
    // 854 obf: bootstrap.yl._gak
    field_713!: boolean;

    // 854 obf: bootstrap.bcs.g.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: GeometryBatchGInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_764 = undefined;
        this.field_765 = undefined;
        this.field_766 = undefined;
        this.field_767 = undefined;
        this.field_768 = undefined;
        this.field_261 = undefined;
        this.viewTransforms = undefined;
        this.field_398 = undefined;
        this.field_479 = undefined;
        this.field_413 = undefined;
        this.field_769 = undefined;
        this.field_770 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_771 = undefined;
        this.field_772 = undefined;
        this.field_773 = undefined;
        this.field_774 = undefined;
    }

    // 854 obf: bootstrap.bcs.g._bcb
    execute(): void {
        this.field_765!.method_597(this.field_766);
        this.field_764!.method_736(
            this.field_767,
            this.field_768,
            this.field_261,
            this.viewTransforms,
            this.field_398,
            this.field_399,
            this.field_479,
            this.field_413,
            this.field_769,
            this.field_770,
            this.textureAtlasesInfo,
            this.field_771,
            this.field_772,
            this.field_773,
            this.field_774
        );
        this.field_261!.method_326();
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

// 854 obf: bootstrap.bcs.d
const method_4296 = () => {
    return new GeometryBatchGInstanceImpl();
};
