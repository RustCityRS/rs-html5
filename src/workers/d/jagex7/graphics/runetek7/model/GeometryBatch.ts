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

// 831 obf: d.dwa.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 831 obf: d.dwa.m
let method_6334: (
    arg0: {
        // 831 obf: d._gbl
        batchGroupId: number | undefined;
    },
    arg1: {
        // 831 obf: d._gbl
        batchGroupId: number | undefined;
    }
) => number;

// 831 obf: d.dwa.d
let field_8377: number;

// 831 obf: d.dwa.g
const field_8378 = new Float32Array(3);
// 831 obf: d.dwa.k
const field_8379 = new Float32Array(4);
// 831 obf: d.dwa.l
const field_8380 = new EffectList();
// 831 obf: d.dwa.c
const field_8381 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_8377 = 0; field_8377 < 12; field_8377++) {
    field_8381[field_8377] = AnimationConstants.boneMatrixBuffer[field_8377];
}
// 831 obf: d.dwa.b
const field_8382 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_8377 = 0; field_8377 < 4; field_8377++) {
    field_8382[field_8377] = AnimationConstants.field_7407[field_8377];
}
// 831 obf: d.dwa.a
let field_8383 = 0;
field_8383 += 12;
field_8383 += 4;
field_8383 += 4;
field_8383 += 4;
field_8383 += 8;
field_8383 += 8;
field_8383 += 4;
field_8383 += 1;
field_8383 += 2;
field_8383 += 1;
// 831 obf: d.dwa
export class GeometryBatch {
    // 831 obf: d.dwa._cab
    faceCount: number;
    // 831 obf: d.dwa._sot
    private field_7758: number[] | undefined;
    // 831 obf: d.dwa._xqy
    field_7733: number;
    // 831 obf: d.dwa._sov
    private field_7759:
        | {
              field_7737: number | undefined;
              field_7738: unknown;
              field_7739: number;
              field_7740: number;
              field_7741: number;
              field_7732: number;
              textureVertexV: number;
              field_7742: number;
              field_7743: number;
              field_7744: number;
              field_7745: number;
              field_7746: number;
              field_7747: number;
              field_7748: number;
              field_7749: number;
              field_7750: number;
              field_7751: number;
              field_7752: number | undefined;
              field_7753: number;
              specularFactor: number;
          }[][]
        | undefined;
    // 831 obf: d.dwa._gaz
    field_7684: number;
    // 831 obf: d.dwa._gba
    field_7685: number[];
    // 831 obf: d.dwa._sow
    field_7760: Int32Array | undefined;
    // 831 obf: d.dwa._xre
    field_7734: number;
    // 831 obf: d.dwa._xrg
    field_7735: number[];
    // 831 obf: d.dwa._cvj
    alphaMode!: number;
    // 831 obf: d.dwa._dcb
    field_7627!: number;
    // 831 obf: d.dwa._dbz
    blendMode!: number;
    // 831 obf: d.dwa._xri
    field_7736!: boolean;
    // 831 obf: d.dwa._dbi
    field_7619!: boolean;
    // 831 obf: d.dwa._dbh
    field_7618!: boolean;
    // 831 obf: d.dwa._bou
    arrayBufferData: ArrayBuffer | undefined;
    // 831 obf: d.dwa._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 831 obf: d.dwa._bov
    field_7672!: number;
    // 831 obf: d.dwa._gbi
    indexBufferData: ArrayBuffer | undefined;
    // 831 obf: d.dwa._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 831 obf: d.dwa._gbk
    field_7692!: number;
    // 831 obf: d.dwa._cai
    field_7673!: Record<string, unknown>;
    // 831 obf: d.dwa._hva
    field_7699: { field_7754: GeometryBatch; batchGroupId: number | undefined }[] | undefined;
    // 831 obf: d.dwa._gaw
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 831 obf: d.dwa._gbg
    field_7690!: number;
    // 831 obf: d.dwa._gbh
    field_7691!: number;

    // 831 obf: d.dwa.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 831 obf: d._cab
            faceCount: number;
            // 831 obf: d._xqy
            field_7733: number;
            // 831 obf: d._gaz
            field_7684: number;
            // 831 obf: d._gba
            field_7685: number[];
            // 831 obf: d._xre
            field_7734: number;
            // 831 obf: d._xrg
            field_7735: number[];
            // 831 obf: d._cvj
            alphaMode: number;
            // 831 obf: d._dcb
            field_7627: number;
            // 831 obf: d._dbz
            blendMode: number;
            // 831 obf: d._xri
            field_7736: boolean;
            // 831 obf: d._dbi
            field_7619: boolean;
            // 831 obf: d._dbh
            field_7618: boolean;
            // 831 obf: d._bou
            arrayBufferData: ArrayBuffer;
            // 831 obf: d._bov
            field_7672: number;
            // 831 obf: d._gbi
            indexBufferData: ArrayBuffer;
            // 831 obf: d._gbk
            field_7692: number;
            // 831 obf: d._gaw
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ) {
        this.faceCount = 0;
        this.field_7758 = new Array<number>(0);
        this.field_7733 = 0;
        this.field_7759 = new Array<
            {
                field_7737: number | undefined;
                field_7738: unknown;
                field_7739: number;
                field_7740: number;
                field_7741: number;
                field_7732: number;
                textureVertexV: number;
                field_7742: number;
                field_7743: number;
                field_7744: number;
                field_7745: number;
                field_7746: number;
                field_7747: number;
                field_7748: number;
                field_7749: number;
                field_7750: number;
                field_7751: number;
                field_7752: number | undefined;
                field_7753: number;
                specularFactor: number;
            }[]
        >(0);
        this.field_7684 = 1;
        this.field_7685 = new Array<number>(0);
        this.field_7760 = undefined;
        this.field_7734 = 1;
        this.field_7735 = new Array<number>(0);

        this.field_7673 = {};
        this.field_7699 = undefined;
        this.batchRanges = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 831 obf: d.dwa._bg
    init(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 831 obf: d._cab
            faceCount: number;
            // 831 obf: d._xqy
            field_7733: number;
            // 831 obf: d._gaz
            field_7684: number;
            // 831 obf: d._gba
            field_7685: number[];
            // 831 obf: d._xre
            field_7734: number;
            // 831 obf: d._xrg
            field_7735: number[];
            // 831 obf: d._cvj
            alphaMode: number;
            // 831 obf: d._dcb
            field_7627: number;
            // 831 obf: d._dbz
            blendMode: number;
            // 831 obf: d._xri
            field_7736: boolean;
            // 831 obf: d._dbi
            field_7619: boolean;
            // 831 obf: d._dbh
            field_7618: boolean;
            // 831 obf: d._bou
            arrayBufferData: ArrayBuffer;
            // 831 obf: d._bov
            field_7672: number;
            // 831 obf: d._gbi
            indexBufferData: ArrayBuffer;
            // 831 obf: d._gbk
            field_7692: number;
            // 831 obf: d._gaw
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
            this.field_7627 = arg0.method_5741();
            this.blendMode = arg0.getBlendMode();
            this.field_7736 = arg0.method_5738() > 0;
            this.field_7619 = arg0.method_5758();
            this.field_7618 = arg0.method_5757();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_7627 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.field_7736 = false;
            this.field_7619 = false;
            this.field_7618 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_7733 = arg4.field_7733;
            this.field_7684 = arg4.field_7684;
            this.field_7685 = arg4.field_7685;
            this.field_7734 = arg4.field_7734;
            this.field_7735 = arg4.field_7735;
            this.alphaMode = arg4.alphaMode;
            this.field_7627 = arg4.field_7627;
            this.blendMode = arg4.blendMode;
            this.field_7736 = arg4.field_7736;
            this.field_7619 = arg4.field_7619;
            this.field_7618 = arg4.field_7618;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_7672 = arg4.field_7672;
            this.indexBufferData = arg4.indexBufferData;
            this.field_7692 = arg4.field_7692;
            this.batchRanges = arg4.batchRanges;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.g2();
            this.field_7733 = arg6.g2();
            this.field_7684 = arg6.g2();
            this.field_7685 = [];
            for (let var1 = 0; var1 < this.field_7684 - 1; var1++) {
                this.field_7685[arg6.g2()] = arg6.g2();
            }
            this.field_7734 = arg6.g2();
            this.field_7735 = [];
            for (let var2 = 0; var2 < this.field_7734 - 1; var2++) {
                this.field_7735[arg6.g2()] = arg6.g2();
            }
            this.alphaMode = arg6.g1();
            this.field_7627 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_7690 = arg6.g1();
            this.field_7691 = arg6.g1();
            this.field_7736 = arg6.g1() === 1;
            this.field_7619 = arg6.g1() === 1;
            this.field_7618 = arg6.g1() === 1;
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
            this.field_7627 = arg3.method_5741();
            this.blendMode = arg3.getBlendMode();
            this.field_7736 = arg3.method_5901();
            this.field_7619 = arg3.method_5758();
            this.field_7618 = arg3.method_5757();
            this.field_7699 = new Array(0);
            this.method_5824(arg3, arg5);
        } else {
            throw new Error('2220 ');
        }
    }

    // 831 obf: d.dwa._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 831 obf: d.dwa._spd
    method_5899(arg0: number): number {
        return this.field_7758![arg0];
    }

    // 831 obf: d.dwa._spf
    method_5900(): number {
        return this.field_7733;
    }

    // 831 obf: d.dwa._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 831 obf: d.dwa._dvu
    method_5741(): number {
        return this.field_7627;
    }

    // 831 obf: d.dwa._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 831 obf: d.dwa._spg
    method_5901(): boolean {
        return this.field_7736;
    }

    // 831 obf: d.dwa._rqt
    method_5758(): boolean {
        return this.field_7619;
    }

    // 831 obf: d.dwa._rqs
    method_5757(): boolean {
        return this.field_7618;
    }

    // 831 obf: d.dwa._hvy
    method_5822(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 831 obf: d.dwa._hwa
    method_5823(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 831 obf: d.dwa._hwb
    method_5824(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.getFaceCount();
        this.field_7733 += arg0.method_5900();
        this.field_7699!.push({
            field_7754: arg0,
            batchGroupId: arg1
        });
    }

    // 831 obf: d.dwa._rv
    serialize(
        arg0: boolean,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_7733: number;
        field_7684: number;
        field_7685: number[];
        field_7734: number;
        field_7735: number[];
        alphaMode: number;
        field_7627: number;
        blendMode: number;
        field_7736: boolean;
        field_7619: boolean;
        field_7618: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_7672: number;
        indexBufferData: ArrayBuffer | undefined;
        field_7692: number;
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
            field_7733: this.field_7733,
            field_7684: this.field_7684,
            field_7685: this.field_7685,
            field_7734: this.field_7734,
            field_7735: this.field_7735,
            alphaMode: this.alphaMode,
            field_7627: this.field_7627,
            blendMode: this.blendMode,
            field_7736: this.field_7736,
            field_7619: this.field_7619,
            field_7618: this.field_7618,
            arrayBufferData: var1,
            field_7672: this.field_7672,
            indexBufferData: var2,
            field_7692: this.field_7692,
            batchRanges: this.batchRanges
        };
    }

    // 831 obf: d.dwa._dsf
    serializeToPacket(arg0: {
        // 831 obf: d._lhi
        p2: (arg0: number) => void;

        // 831 obf: d._lhh
        p1: (arg0: number) => void;

        // 831 obf: d._loz
        p4: (arg0: number) => void;

        // 831 obf: d._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.faceCount);
        arg0.p2(this.field_7733);
        arg0.p2(this.field_7684);
        for (let var1 = 0; var1 < this.field_7685.length; var1++) {
            if (this.field_7685[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_7685[var1]);
            }
        }
        arg0.p2(this.field_7734);
        for (let var2 = 0; var2 < this.field_7735.length; var2++) {
            if (this.field_7735[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_7735[var2]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_7627);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_7690);
        arg0.p1(this.field_7691);
        arg0.p1(this.field_7736 ? 1 : 0);
        arg0.p1(this.field_7619 ? 1 : 0);
        arg0.p1(this.field_7618 ? 1 : 0);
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

    // 831 obf: d.dwa._hwe
    method_5825(): boolean {
        if (this.field_7684 > 1 || this.field_7734 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: d.dwa._hwg
    method_5826(): number {
        return this.field_7672 + this.field_7692;
    }

    // 831 obf: d.dwa._hwi
    method_5827(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_7736 !== arg0.method_5901()) {
            return false;
        }
        if (this.field_7619 !== arg0.method_5758()) {
            return false;
        }
        if (this.field_7618 !== arg0.method_5757()) {
            return false;
        }
        if ((this.faceCount + arg0.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_7627 !== arg0.method_5741()) {
            return false;
        }
        return true;
    }

    // 831 obf: d.dwa._hwj
    method_5828(): void {
        this.field_7699!.sort(method_6334);
        this.arrayBufferData = new ArrayBuffer(this.field_7733 * field_8383);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_7699!.length; var7++) {
            const var8 = this.field_7699![var7].field_7754;
            const var9 = this.field_7699![var7].batchGroupId;
            const buffer = var8.method_5823();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_8383;
            if (var9 !== undefined && (var7 === 0 || this.field_7699![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_7699!.length - 1 || this.field_7699![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_5822();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_7684 = 1;
        this.field_7685 = [];
        this.field_7734 = 1;
        this.field_7735 = [];
        this.field_7699 = undefined;
    }

    // 831 obf: d.dwa._spj
    method_5902(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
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
            if (this.field_7736 !== arg1.method_5738() > 0) {
                return false;
            }
            if (this.field_7619 !== arg1.method_5758()) {
                return false;
            }
            if (this.field_7618 !== arg1.method_5757()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_7627 !== arg1.method_5741()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_7685[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_7685[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_7685[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_7684 + var1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7735[arg3] === undefined && this.field_7734 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_7758!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_7685[arg2[0]] === undefined) {
                this.field_7685[arg2[0]] = this.field_7684++;
            }
            if (arg2[1] !== undefined && this.field_7685[arg2[1]] === undefined) {
                this.field_7685[arg2[1]] = this.field_7684++;
            }
            if (arg2[2] !== undefined && this.field_7685[arg2[2]] === undefined) {
                this.field_7685[arg2[2]] = this.field_7684++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7735[arg3] === undefined) {
                this.field_7735[arg3] = this.field_7734++;
            }
        }
        return true;
    }

    // 831 obf: d.dwa._spl
    method_5903(arg0: {
        // 831 obf: d._gmu
        method_5890: () => unknown;

        // 831 obf: d._pii
        method_5897: (arg0: unknown) => number;
    }): void {
        if (arg0.method_5890()) {
            this.field_7758!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_5897(arg0_2) - arg0.method_5897(arg1);
            });
        }
    }

    // 831 obf: d.dwa._spn
    method_5904(
        arg0: {
            // 831 obf: d._gms
            method_5889: (arg0: number) => number | undefined;

            // 831 obf: d._gmg
            getFaceMaterial: (arg0: number) => number;

            // 831 obf: d._gmq
            method_5888: (arg0: number) => boolean;

            // 831 obf: d._gmo
            method_5886: (arg0: number, arg1: Material | undefined) => number;

            // 831 obf: d._gmp
            method_5887: (arg0: number) => boolean;

            // 831 obf: d._glz
            method_5882: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 831 obf: d._gmb
            method_5883: (arg0: number, arg1: Float32Array) => void;

            // 831 obf: d._bib
            method_5815: (arg0: number) => number;

            // 831 obf: d._glx
            method_5881: (arg0: number, arg1: number) => number;

            // 831 obf: d._glq
            method_5878: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_7757: Float32Array; count: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_7758!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_7758!.length; var7++) {
            const var8 = this.field_7758![var7];
            const var9 = arg0.method_5889(var8);
            const var10 = arg0.getFaceMaterial(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.getMaterial(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_5731();
                    var12 = var3.method_5732();
                    if (arg3 !== undefined) {
                        if (var3.method_5748()) {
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
                        if (var3.method_5749()) {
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

            if (arg0.method_5888(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_5886(var8, var3);
            }
            const var17 = arg0.method_5887(var8);
            arg1[var8] = arg0.method_5882(var8);
            arg0.method_5883(var8, var6);
            const var18 = arg0.method_5815(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.getRepeatS() === TextureWrapMode.CLAMP || var3.getRepeatS() === TextureWrapMode.field_7637 ? 1 : 0;
                var21 = var3.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                var20 = var3.getRepeatT() === TextureWrapMode.CLAMP || var3.getRepeatT() === TextureWrapMode.field_7637 ? 1 : 0;
                var22 = var3.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                var23 = var3.method_5738();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_5881(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_7757: vec3.create(arg1[var8] as number[] | Float32Array<ArrayBufferLike> | undefined),
                        count: 1
                    };
                } else {
                    vec3.add(arg2[var25].field_7757, arg1[var8] as number[] | Float32Array<ArrayBufferLike>);
                    arg2[var25].count++;
                }
                const var26 = arg0.method_5878(var25);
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
                let var31 = this.field_7759![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_7759![var25] = var31 = new Array<{
                        // 831 obf: d._spq
                        field_7737: number | undefined;
                        // 831 obf: d._sps
                        field_7738: unknown;
                        // 831 obf: d._spu
                        field_7739: number;
                        // 831 obf: d._bdh
                        field_7740: number;
                        // 831 obf: d._spv
                        field_7741: number;
                        // 831 obf: d._gmc
                        field_7732: number;
                        // 831 obf: d._jpx
                        textureVertexV: number;
                        // 831 obf: d._spw
                        field_7742: number;
                        // 831 obf: d._spx
                        field_7743: number;
                        // 831 obf: d._spz
                        field_7744: number;
                        // 831 obf: d._sqa
                        field_7745: number;
                        // 831 obf: d._sqb
                        field_7746: number;
                        // 831 obf: d._sqc
                        field_7747: number;
                        // 831 obf: d._sqd
                        field_7748: number;
                        // 831 obf: d._sqf
                        field_7749: number;
                        // 831 obf: d._sqg
                        field_7750: number;
                        // 831 obf: d._sqi
                        field_7751: number;
                        // 831 obf: d._sqk
                        field_7752: number | undefined;
                        // 831 obf: d._sql
                        field_7753: number;
                        // 831 obf: d._fhf
                        specularFactor: number;
                    }>(0);
                    var30 = this.field_7733++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_7738 === var9 && var34.field_7739 === var10 && var34.field_7742 === var19 && var34.field_7743 === var20 && var34.field_7744 === var21 && var34.field_7745 === var22 && var34.field_7732 === var27 && var34.textureVertexV === var28 && var34.field_7740 === var2 && var34.field_7741 === var18 && var34.field_7752 === var29 && var34.field_7753 === var26 && var34.specularFactor === var23) {
                            var30 = var34.field_7737;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_7733++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_7737: var30,
                        field_7738: var9,
                        field_7739: var10,
                        field_7740: var2,
                        field_7741: var18,
                        field_7732: var27,
                        textureVertexV: var28,
                        field_7742: var19,
                        field_7743: var20,
                        field_7744: var21,
                        field_7745: var22,
                        field_7746: var13,
                        field_7747: var14,
                        field_7748: var15,
                        field_7749: var1,
                        field_7750: var11,
                        field_7751: var12,
                        field_7752: var29,
                        field_7753: var26,
                        specularFactor: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 831 obf: d.dwa._hwm
    method_5830(
        arg0: {
            // 831 obf: d._gll
            method_5875: (arg0: number) => number;

            // 831 obf: d._gln
            method_5876: (arg0: number) => number;

            // 831 obf: d._glp
            method_5877: (arg0: number) => number;

            // 831 obf: d._bhz
            method_5814: (arg0: number) => number;
        },
        arg1: { field_7757: unknown }[],
        arg2: unknown[],
        arg3: number[],
        arg4: number[]
    ): void;
    method_5830(
        this: GeometryBatch,
        arg0: {
            // 831 obf: d._gll
            method_5875: (arg0: number) => number;

            // 831 obf: d._gln
            method_5876: (arg0: number) => number;

            // 831 obf: d._glp
            method_5877: (arg0: number) => number;

            // 831 obf: d._bhz
            method_5814: (arg0: number) => number;
        },
        arg1: { field_7757: number[] }[],
        arg2: number[][],
        arg3: number[],
        arg4: number[]
    ): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_7733 * field_8383);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_7759!.length; var7++) {
            const var8 = this.field_7759![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_7737! * field_8383;
                let var12 = var11 / 4;
                const var13 = arg0.method_5875(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_5876(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_5877(var7);
                var3[var12++] = var15;

                if (var10.field_7752! > -1) {
                    var1 = arg2[var10.field_7752!];
                } else {
                    var1 = arg1[var7].field_7757;
                }
                this.method_5905(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.specularFactor;
                var11 = 4 * var12++;

                if (var10.field_7740 !== undefined) {
                    var2 = var10.field_7740;
                } else {
                    var2 = var10.field_7753;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.field_7732;
                var3[var12++] = var10.textureVertexV;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_7746;
                var4[var16++] = var10.field_7749;
                let var17 = var10.field_7750 * 8192;
                var17 += 32768;
                let var18 = var10.field_7751 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_7742;
                var6[var11++] = var10.field_7743;
                var6[var11++] = var10.field_7744;
                var6[var11++] = var10.field_7745;
                var6[var11++] = var10.field_7747;
                if (arg0.method_5814(var7) !== undefined) {
                    var6[var11++] = this.field_7685[arg0.method_5814(var7)];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_7741 !== undefined) {
                    var6[var11++] = this.field_7735[var10.field_7741];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_8383 !== 0) {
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
        this.field_7758 = undefined;
        this.field_7759 = undefined;
    }

    // 831 obf: d.dwa._sqm
    method_5905(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 831 obf: d.dwa._ccj
    uploadState(arg0: {
        // 831 obf: d.gl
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
        this.field_7672 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_7692 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 831 obf: d.dwa._kb
    destroy(arg0?: {
        // 831 obf: d._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 831 obf: d.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7673) {
                    var1.deleteVertexArrayOES(this.field_7673[var2]);
                }
                this.field_7673 = {};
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

    // 831 obf: d.dwa.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = field_8383 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7733; var3++) {
            field_8378[0] = var2[var3 * var1 + 0];
            field_8378[1] = var2[var3 * var1 + 1];
            field_8378[2] = var2[var3 * var1 + 2];
            mat4_.multiplyVec3(arg0, field_8378);
            var2[var3 * var1 + 0] = field_8378[0];
            var2[var3 * var1 + 1] = field_8378[1];
            var2[var3 * var1 + 2] = field_8378[2];
        }
    }

    // 831 obf: d.dwa.translate
    translate(arg0: number[]): void {
        const var1 = field_8383 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7733; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 831 obf: d.dwa.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        const var1 = field_8383 / 4;
        const var2 = field_8383 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_7733; var5++) {
            field_8378[0] = var3[var5 * var1 + 0];
            field_8378[1] = var3[var5 * var1 + 1];
            field_8378[2] = var3[var5 * var1 + 2];
            quat4.multiplyVec3(arg0, field_8378);
            var3[var5 * var1 + 0] = field_8378[0];
            var3[var5 * var1 + 1] = field_8378[1];
            var3[var5 * var1 + 2] = field_8378[2];
            if (arg1) {
                field_8378[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_8378[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_8378[2] = 0;
                const var6 = vec3.dot(field_8378, field_8378);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_8378[0] *= var7;
                field_8378[1] *= var7;
                field_8378[2] = 1 - var6 / 2;
                quat4.multiplyVec3(arg0, field_8378);
                this.method_5905(var4, var5 * var2 + 6, field_8378[0], field_8378[1], field_8378[2]);
            }
        }
    }

    // 831 obf: d.dwa._gci
    zoneAngle(arg0: number, arg1: unknown): void {
        const var1 = field_8383 / 4;
        const var2 = field_8383 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_7733; var5++) {
            field_8378[0] = var3[var5 * var1 + 0];
            field_8378[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_8378[2];
                var3[var5 * var1 + 2] = -field_8378[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_8378[0];
                var3[var5 * var1 + 2] = -field_8378[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_8378[2];
                var3[var5 * var1 + 2] = field_8378[0];
            }

            if (arg1) {
                field_8378[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_8378[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_8378[2] = 0;
                const var6 = vec3.dot(field_8378, field_8378);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_8378[0] *= var7;
                field_8378[1] *= var7;
                field_8378[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_8378[2];
                    field_8378[2] = -field_8378[0];
                    field_8378[0] = var8;
                } else if (arg0 == 2) {
                    field_8378[0] = -field_8378[0];
                    field_8378[2] = -field_8378[2];
                } else if (arg0 == 3) {
                    const var9 = -field_8378[2];
                    field_8378[2] = field_8378[0];
                    field_8378[0] = var9;
                }

                this.method_5905(var4, var5 * var2 + 6, field_8378[0], field_8378[1], field_8378[2]);
            }
        }
    }

    // 831 obf: d.dwa._hwp
    method_5831(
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
    method_5831(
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
        const var1 = field_8383 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_7733; var3++) {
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

    // 831 obf: d.dwa._hwr
    method_5832(arg0: {
        // 831 obf: d._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 831 obf: d._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_8383 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_7733; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_8383 + 44] === 1;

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

    // 831 obf: d.dwa._cdp
    gatherDrawCommands(
        arg0: {
            // 831 obf: d._gyx
            method_5898: () => number;
            // 831 obf: d._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 831 obf: d.id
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
            // 831 obf: d._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: GeometryBatch,
        arg0: {
            // 831 obf: d._gyx
            method_5898: () => number;
            // 831 obf: d._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 831 obf: d.id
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
            // 831 obf: d._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_8380.reset();
        arg4.copyState(field_8380);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_7576;
        if ((field_8380.isEnabled(EffectType.field_7264) || field_8380.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_8380.isEnabled(EffectType.DISTANCE_FOG) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.isModifiesAlpha()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_7577;
        }
        if (this.field_7618 || !arg2.method_5665()) {
            field_8380.disable(EffectType.field_7253);
            field_8380.disable(EffectType.field_7254);
            field_8380.disable(EffectType.SPECULAR_LIGHTING);
            field_8380.disable(EffectType.POINT_LIGHTING);
            field_8380.disable(EffectType.SHADOW_MAP);
            field_8380.enable(EffectType.field_7255);
        }
        if ((field_8380.isEnabled(EffectType.field_7264) || field_8380.isEnabled(EffectType.TEXTURE_ATLAS)) && field_8380.isDisabled(EffectType.field_7270) && field_8380.isDisabled(EffectType.field_7265)) {
            if (this.field_7736 === true) {
                if (field_8380.isEnabled(EffectType.field_7254)) {
                    field_8380.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_8380.enable(EffectType.field_7274);
                }
            }
            if (this.field_7619) {
                if (arg2.isEffectEnabled(EffectId.field_7468)) {
                    field_8380.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_8380.enable(EffectType.field_7274);
                }
            }
        }
        const var3 = this.field_7627;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_8380.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_8380.enable(EffectType.field_7273);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_8380);
        const var5 = var4.getEffectList();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_7485, method_6335);
        const var7 = EffectManager.getEffectState();
        const var8 = (var7 as typeof var7 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var9 = (var8 as { method_5640: () => unknown }).method_5640();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_5898();
        }
        (var6 as { field_7567: boolean }).field_7567 = var1;
        (var6 as { field_7568: number }).field_7568 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_7449: unknown }).field_7449 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_7754: GeometryBatch }).field_7754 = this;
        (var6 as { pointLightEffect: unknown }).pointLightEffect = var8;
        (var6 as { field_7694: unknown }).field_7694 = var9;
        (var6 as { field_7667: unknown }).field_7667 = var4;
        (var6 as { field_7755: boolean }).field_7755 = var1;
        (var6 as { field_7452: unknown }).field_7452 = arg1;
        (var6 as { priority: number }).priority = var2;
        (
            var6 as {
                viewTransforms: {
                    // 831 obf: d._rxz
                    method_5665: () => unknown;

                    // 831 obf: d._ryh
                    isEffectEnabled: (arg0: number) => unknown;
                };
            }
        ).viewTransforms = arg2;
        (
            var6 as {
                field_7448: {
                    // 831 obf: d.id
                    id: number;
                };
            }
        ).field_7448 = arg3;
        (var6 as { field_7627: number }).field_7627 = var3;
        (var6 as { field_7458: unknown }).field_7458 = arg5;
        (var6 as { field_7661: unknown }).field_7661 = arg6;
        (var6 as { field_7662: unknown }).field_7662 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_7663: number[] }).field_7663 = arg9;
        (var6 as { field_7756: unknown }).field_7756 = arg10;
        (
            var6 as {
                field_7695: {
                    // 831 obf: d._rm
                    isModifiesAlpha: () => boolean;
                };
            }
        ).field_7695 = arg11;
        (var6 as { field_7696: unknown }).field_7696 = arg12;
        return var6;
    }

    // 831 obf: d.dwa._cdt
    method_5801(
        arg0: {
            // 831 obf: d.gl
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

            // 831 obf: d._dkc
            setBlendState: (arg0: boolean) => void;

            // 831 obf: d._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 831 obf: d._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 831 obf: d._dkx
            getViewportSize: () => unknown;
            // 831 obf: d._szw
            polygonMode: unknown;

            // 831 obf: d._dln
            incrementActiveBatchesCount: () => void;

            // 831 obf: d._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: {
            // 831 obf: d._rxz
            method_5665: () => boolean;

            // 831 obf: d._ryh
            isEffectEnabled: (arg0: number) => boolean;

            // 831 obf: d._rxy
            method_5614: (arg0: {
                // 831 obf: d._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 831 obf: d._ryi
            method_5671: (
                arg0: number,
                arg1: {
                    // 831 obf: d._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 831 obf: d._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5635: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg2: {
            // 831 obf: d.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 831 obf: d._pes
            method_5790: (
                arg0: {
                    // 831 obf: d._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 831 obf: d._nky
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
        field_8380.reset();
        arg3.copyState(field_8380);
        let var1 = false;
        if ((field_8380.isEnabled(EffectType.field_7264) || field_8380.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_8380.isEnabled(EffectType.DISTANCE_FOG) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.isModifiesAlpha()))) {
            var1 = true;
        }
        if (this.field_7618 || !arg1.method_5665()) {
            field_8380.disable(EffectType.field_7253);
            field_8380.disable(EffectType.field_7254);
            field_8380.disable(EffectType.SPECULAR_LIGHTING);
            field_8380.disable(EffectType.POINT_LIGHTING);
            field_8380.disable(EffectType.SHADOW_MAP);
            field_8380.enable(EffectType.field_7255);
        }
        if ((field_8380.isEnabled(EffectType.field_7264) || field_8380.isEnabled(EffectType.TEXTURE_ATLAS)) && field_8380.isDisabled(EffectType.field_7265) && field_8380.isDisabled(EffectType.field_7270)) {
            if (this.field_7736 === true) {
                if (field_8380.isEnabled(EffectType.field_7254)) {
                    field_8380.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_8380.enable(EffectType.field_7274);
                }
            }
            if (this.field_7619) {
                if (arg1.isEffectEnabled(EffectId.field_7468)) {
                    field_8380.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_8380.enable(EffectType.field_7274);
                }
            }
        }
        const var2 = this.field_7627;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_8380.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_8380.enable(EffectType.field_7273);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_8380);
        const var4 = var3.getEffectList();
        const var5 = var4._internal_qhl(field_8380);
        (
            this.method_5802 as ((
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
                typeof this.method_5802
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 831 obf: d.dwa._sqq
    method_5906(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_7685.length; var2++) {
            if (this.field_7685[var2] !== undefined) {
                var1++;
            }
        }
        this.field_7760 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_7685.length; var4++) {
            if (this.field_7685[var4] == undefined) {
                continue;
            }
            this.field_7760[var3++] = var4;
            this.field_7760[var3++] = this.field_7685[var4];
        }
        (this.field_7685 as number[] & { field_7760: Int32Array<ArrayBufferLike> }).field_7760 = this.field_7760;
    }

    // 831 obf: d.dwa._sqs
    method_5907(
        arg0: {
            // 831 obf: d._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 831 obf: d._rxy
            method_5614: (arg0: {
                // 831 obf: d._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 831 obf: d._ryi
            method_5671: (
                arg0: number,
                arg1: {
                    // 831 obf: d._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 831 obf: d._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5635: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_7256)) {
        } else if (arg1.isEnabled(EffectType.field_7270)) {
        } else if (arg1.isEnabled(EffectType.field_7265)) {
        } else {
            if ((!arg1.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg1.isEnabled(EffectType.field_7253)) || arg1.isEnabled(EffectType.field_7254)) {
                arg2.method_5614(arg0);
            }
            if (arg1.isEnabled(EffectType.POINT_LIGHTING)) {
                arg2.method_5671(EffectId.POINTLIGHT, arg0);
            }
            if (arg1.isEnabled(EffectType.SHADOW_MAP)) {
                const var1 = arg2.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg0.setUniform(ShaderElement.uSunlightViewMatrix, var1.geSuntLightViewMatrix());
                var1.method_5635(arg0);
            }
            if (arg1.isEnabled(EffectType.DISTANCE_FOG)) {
                arg2.method_5671(EffectId.field_7467, arg0);
            }
            if (arg1.isEnabled(EffectType.field_7257)) {
                arg2.method_5671(EffectId.field_7471, arg0);
            }
            if (arg1.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg2.method_5671(EffectId.LIGHT_SCATTERING, arg0);
            }
            if (arg1.isEnabled(EffectType.field_7258)) {
                arg2.method_5671(EffectId.field_7258, arg0);
            }
            if (arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                arg2.method_5671(EffectId.field_7468, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_7261)) {
            arg0.setUniform(ShaderElement.field_7328, ReflectionManager.method_5691());
        }
    }

    // 831 obf: d.dwa._squ
    method_5908(
        arg0: {
            // 831 obf: d._nky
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
        if (arg1.isEnabled(EffectType.field_7256) || (!arg1.isEnabled(EffectType.field_7270) && !arg1.isEnabled(EffectType.field_7265) && (arg1.isEnabled(EffectType.field_7253) || arg1.isEnabled(EffectType.field_7254) || arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            arg0.setUniform(ShaderElement.field_7282, arg4);
        }
        if (arg1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0_2: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(arg2 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, arg0);
            arg0.setUniform(ShaderElement.field_7292, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_7264)) {
            if (arg6 !== undefined) {
                arg0.setUniform(ShaderElement.field_7340, arg6);
            } else {
                arg0.setUniform(ShaderElement.field_7340, field_8379);
            }
        }
    }

    // 831 obf: d.dwa._sqw
    method_5909(
        arg0: {
            // 831 obf: d._nky
            setUniform: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 831 obf: d._rh
            method_5817: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 831 obf: d._ri
            method_5818: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_7259)) {
            if (this.field_7685 !== undefined && this.field_7760 === undefined) {
                this.method_5906();
            }
            if (this.field_7684 > 1) {
                arg2.method_5817(this.field_7685, -1, field_8381);
            }
            arg0.setUniform(ShaderElement.uBoneTransforms, field_8381);
            if (arg1.isEnabled(EffectType.field_7264)) {
                if (this.field_7734 > 1) {
                    arg2.method_5818(this.field_7735, field_8382);
                }
                arg0.setUniform(ShaderElement.uLabelDeltas, field_8382);
            }
        }
    }

    // 831 obf: d.dwa._sqy
    method_5910(
        arg0: {
            // 831 obf: d._nky
            setUniform: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.ALPHA_ENABLED)) {
            arg0.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 831 obf: d.dwa._cdu
    method_5802(
        arg0: {
            // 831 obf: d._nkh
            getAttributeLocation: (arg0: number) => number;

            // 831 obf: d._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 831 obf: d.gl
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

            // 831 obf: d._dkc
            setBlendState: (arg0: boolean) => void;

            // 831 obf: d._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 831 obf: d._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 831 obf: d._dkx
            getViewportSize: () => unknown;
            // 831 obf: d._szw
            polygonMode: unknown;

            // 831 obf: d._dln
            incrementActiveBatchesCount: () => void;

            // 831 obf: d._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg3: {
            // 831 obf: d._rxy
            method_5614: (arg0: {
                // 831 obf: d._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 831 obf: d._ryi
            method_5671: (
                arg0: number,
                arg1: {
                    // 831 obf: d._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 831 obf: d._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_5635: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 831 obf: d.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 831 obf: d._pes
            method_5790: (
                arg0: {
                    // 831 obf: d._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 831 obf: d._nky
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
        let var3 = this.field_7673[String(arg5)];
        (ShaderManager.bindShader as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_7673[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.incrementEnabledVAttAttrCount();
                var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (arg5.isEnabled(EffectType.field_7256)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7370.id));
                } else if (arg5.isEnabled(EffectType.field_7270)) {
                } else if (arg5.isEnabled(EffectType.field_7265)) {
                } else if (arg5.isEnabled(EffectType.field_7253) || arg5.isEnabled(EffectType.field_7254) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7370.id));
                    if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        arg2.incrementEnabledVAttAttrCount();
                        var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7386.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_7264)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7371.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7375.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7385.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_7259)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_7372.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_8383, 0);
            if (arg5.isEnabled(EffectType.field_7259)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7372.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_8383,
                    44
                );
            }
            if (arg5.isEnabled(EffectType.field_7256)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7370.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_8383,
                    12
                );
            } else if (arg5.isEnabled(EffectType.field_7270)) {
            } else if (arg5.isEnabled(EffectType.field_7265)) {
            } else if (arg5.isEnabled(EffectType.field_7253) || arg5.isEnabled(EffectType.field_7254) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7370.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_8383,
                    12
                );
                if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_7386.id), 1, var1.FLOAT, false, field_8383, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_7264)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7371.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    true,
                    field_8383,
                    20
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_7375.id), 2, var1.FLOAT, false, field_8383, 24);
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                    4,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_8383,
                    32
                );
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7385.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_8383,
                    40
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_7259)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_7372.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_8383,
                    44
                );
            }
        }
        arg7.method_5790(arg0, arg5);
        this.method_5907(arg0, arg5, arg3, arg2.getViewportSize());
        this.method_5908(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_5909(arg0, arg5, arg13);
        this.method_5910(arg0, arg5, arg6);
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

// 831 obf: d.dwa.m
method_6334 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 831 obf: d.dwa.h
class GeometryBatchHInstanceImpl {
    // 831 obf: d.dwa.h._sph
    field_7754:
        | {
              method_5802: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_5506: () => void } | undefined,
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
    // 831 obf: d.dwa.h._cco
    pointLightEffect: { method_5642: (arg0: undefined) => void } | undefined;
    // 831 obf: d.dwa.h._hws
    field_7694: undefined;
    // 831 obf: d.dwa.h._cdc
    field_7667: undefined;
    // 831 obf: d.dwa.h._sqn
    field_7755: undefined;
    // 831 obf: d.dwa.h._bi
    field_7452: { method_5506: () => void } | undefined;
    // 831 obf: d.dwa.h._hwu
    viewTransforms: undefined;
    // 831 obf: d.dwa.h._ewv
    field_7448: undefined;
    // 831 obf: d.dwa.h._dcb
    field_7627: undefined;
    // 831 obf: d.dwa.h._ccr
    field_7458: undefined;
    // 831 obf: d.dwa.h._cct
    field_7661: undefined;
    // 831 obf: d.dwa.h._ccu
    field_7662: undefined;
    // 831 obf: d.dwa.h._bot
    textureAtlasesInfo: undefined;
    // 831 obf: d.dwa.h._ccw
    field_7663: undefined;
    // 831 obf: d.dwa.h._sqo
    field_7756: undefined;
    // 831 obf: d.dwa.h._hoh
    field_7695: undefined;
    // 831 obf: d.dwa.h._hwv
    field_7696: undefined;
    // 831 obf: d.dfu._ccl
    shaderTypeID: unknown;
    // 831 obf: d.dfu._cdr
    drawEyeDepth!: number;
    // 831 obf: d.dfu._ewx
    field_7449: unknown;
    // 831 obf: d.dfu._fem
    field_7567!: boolean;
    // 831 obf: d.dfu._fen
    field_7568!: number;
    // 831 obf: d.dfu._fep
    field_7569!: boolean;

    // 831 obf: d.dwa.h.<init>
    constructor() {
        (BrowserRuntime.method_5442 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_7754 = undefined;
        this.pointLightEffect = undefined;
        this.field_7694 = undefined;
        this.field_7667 = undefined;
        this.field_7755 = undefined;
        this.field_7452 = undefined;
        this.viewTransforms = undefined;
        this.field_7448 = undefined;
        this.field_7627 = undefined;
        this.field_7458 = undefined;
        this.field_7661 = undefined;
        this.field_7662 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_7663 = undefined;
        this.field_7756 = undefined;
        this.field_7695 = undefined;
        this.field_7696 = undefined;
    }

    // 831 obf: d.dwa.h._cdf
    execute(): void {
        this.pointLightEffect!.method_5642(this.field_7694);
        this.field_7754!.method_5802(
            this.field_7667,
            this.field_7755,
            this.field_7452,
            this.viewTransforms,
            this.field_7448,
            this.field_7449,
            this.field_7627,
            this.field_7458,
            this.field_7661,
            this.field_7662,
            this.textureAtlasesInfo,
            this.field_7663,
            this.field_7756,
            this.field_7695,
            this.field_7696
        );
        this.field_7452!.method_5506();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_7213', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 831 obf: d.dwa.e
const method_6335 = () => {
    return new GeometryBatchHInstanceImpl();
};
