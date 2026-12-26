import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';

import type { ViewTransforms } from '../../view/ViewTransforms';
import type { Material } from '../materials/Material';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import { IndexedList } from '../../../datastructure/IndexedList';
import { RenderPassType } from '../constants/RenderPassType';
import { EffectId } from '../effects/EffectId';
import { EffectList } from '../effects/EffectList';
import { EffectManager } from '../effects/EffectManager';
import { EffectType } from '../effects/EffectType';
import { MaterialManager } from '../materials/MaterialManager';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureAtlasManager } from '../materials/textures/TextureAtlasManager';
import { TextureManager } from '../materials/textures/TextureManager';
import { DrawCommand } from '../renderer/DrawCommand';
import { DrawCommandPool } from '../renderer/DrawCommandPool';
import { DrawCommandType } from '../renderer/DrawCommandType';
import { ParticleEmitter } from './ParticleEmitter';
import { ParticleManager } from './ParticleManager';

// 855 obf: bootstrap.byz.c
type ParticleSystemCInstance = ParticleSystemCInstanceImpl;

// Candidate method: _it = gatherDrawCommands
// Candidate method: _jd = destroy
// Candidate method: _rw = mainLogic

// 855 obf: bootstrap.byz.n
const field_5590 = new Array<undefined>(100);
// 855 obf: bootstrap.byz.x
let field_5591 = 0;
// 855 obf: bootstrap.byz.h
const field_5592 = 8192;
// 855 obf: bootstrap.byz.j
const field_5593 = 256;
// 855 obf: bootstrap.byz.q
const field_5594 = new Uint16Array(field_5592 * (field_5593 + 1));
// 855 obf: bootstrap.byz.m
let field_5595 = 0;
// 855 obf: bootstrap.byz.u
let field_5596 = Number.MAX_VALUE;
let field_5597 = -Number.MAX_VALUE;
// 855 obf: bootstrap.byz.r
const field_5598 = Math.max(ParticleManager.field_995 / 16, 256);
// 855 obf: bootstrap.byz.a
const field_5599 = 2 * Math.PI;
// 855 obf: bootstrap.byz.b
let field_5600 = 0;
field_5600 += 12;
field_5600 += 4;
field_5600 += 16;
field_5600 += 2;
field_5600 += 2;
// 855 obf: bootstrap.byz.i
let field_5601 = -1;
// 855 obf: bootstrap.byz.k
let field_5602: ArrayBuffer | null = null;
// 855 obf: bootstrap.byz.v
let field_5603: Float32Array | null = null;
// 855 obf: bootstrap.byz.y
let field_5604: Uint8Array | null = null;
// 855 obf: bootstrap.byz.o
let field_5605 = -1;
// 855 obf: bootstrap.byz.g
const field_5606 = new EffectList();
// 855 obf: bootstrap.byz.t
const field_5607 = Math.sqrt(2);
// 855 obf: bootstrap.byz
export class ParticleSystem {
    // 855 obf: bootstrap.byz._bi
    field_129: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        method_555: () => void;
        method_556: () => void;
        method_1104: () => void;
        method_1102: (arg0: number) => void;
        method_1106: () => void;
        field_887: unknown;
        method_789: () => void;
        method_790: (arg0: number) => void;
        method_1099: (arg0: number) => void;
        method_1100: () => void;
    };
    // 855 obf: bootstrap.byz._tvn
    private field_1993: boolean;
    // 855 obf: bootstrap.byz._bns
    textureAtlasesInfo:
        { method_93: () => void; method_774: () => unknown; method_768: () => unknown; method_769: () => unknown } | undefined;
    // 855 obf: bootstrap.byz._tvo
    private readonly field_1994: IndexedList<ParticleEmitter>;
    // 855 obf: bootstrap.byz._tvq
    private field_1995: number;

    // 855 obf: bootstrap.byz.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: unknown;
    }) {
        this.field_129 = arg0.field_129 as {
            gl: WebGLRenderingContext;
            setBlendState: (arg0: boolean) => void;
            method_555: () => void;
            method_556: () => void;
            method_1104: () => void;
            method_1102: (arg0: number) => void;
            method_1106: () => void;
            field_887: unknown;
            method_789: () => void;
            method_790: (arg0: number) => void;
            method_1099: (arg0: number) => void;
            method_1100: () => void;
        };
        this.field_1993 = false;
        this.textureAtlasesInfo = undefined;
        this.field_1994 = new IndexedList<ParticleEmitter>();
        this.field_1995 = 0;
        ParticleManager.method_890(this);
        this.method_1735();
    }

    // 855 obf: bootstrap.byz._tvs
    method_1735(): undefined {
        if (field_5602 !== null) {
            return;
        }
        field_5601 = this.field_129.gl.createBuffer() as number;
        field_5602 = new ArrayBuffer(field_5598 * 4 * field_5600);
        field_5603 = new Float32Array(field_5602);
        field_5604 = new Uint8Array(field_5602);
        field_5605 = this.field_129.gl.createBuffer() as number;
        let var1: ArrayBuffer | undefined = new ArrayBuffer(field_5598 * 6 * 2);
        let var2: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var1);
        for (let var3 = 0; var3 < field_5598; var3++) {
            var2[var3 * 6 + 0] = var3 * 4 + 0;
            var2[var3 * 6 + 1] = var3 * 4 + 1;
            var2[var3 * 6 + 2] = var3 * 4 + 2;
            var2[var3 * 6 + 3] = var3 * 4 + 0;
            var2[var3 * 6 + 4] = var3 * 4 + 2;
            var2[var3 * 6 + 5] = var3 * 4 + 3;
            this.field_129.gl.bindBuffer(this.field_129.gl.ELEMENT_ARRAY_BUFFER, field_5605);
            this.field_129.gl.bufferData(this.field_129.gl.ELEMENT_ARRAY_BUFFER, var1, this.field_129.gl.STATIC_DRAW);
        }
        var1 = undefined;
        var2 = undefined;
    }

    // 855 obf: bootstrap.byz._ixz
    method_846(): number {
        return this.field_1994.getSize();
    }

    // 855 obf: bootstrap.byz._mkp
    method_895(): number {
        return this.field_1995;
    }

    // 855 obf: bootstrap.byz._jd
    method_93(): void;
    method_93(this: ParticleSystem): void {
        ParticleManager.method_891(this);
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_93();
        }
        for (let var1 = this.field_1994.getFirst(); var1 !== undefined; var1 = this.field_1994.getNext()) {
            var1.method_93();
        }
    }

    // 855 obf: bootstrap.byz._rw
    method_124(): void {
        this.field_1995 = 0;
        for (
            let var1 = this.field_1994.getFirst() as {
                // 855 obf: bootstrap._tvt
                field_1978: boolean;

                // 855 obf: bootstrap._mbd
                method_852: () => { method_835: () => number };

                // 855 obf: bootstrap._rw
                method_124: (arg0: boolean) => unknown;

                // 855 obf: bootstrap._jd
                method_93: () => void;

                // 855 obf: bootstrap._bum
                getParticlesValue: () => { getSize: () => number };
            };
            var1 !== undefined;
            var1 = this.field_1994.getNext() as {
                // 855 obf: bootstrap._tvt
                field_1978: boolean;

                // 855 obf: bootstrap._mbd
                method_852: () => { method_835: () => number };

                // 855 obf: bootstrap._rw
                method_124: (arg0: boolean) => unknown;

                // 855 obf: bootstrap._jd
                method_93: () => void;

                // 855 obf: bootstrap._bum
                getParticlesValue: () => { getSize: () => number };
            }
        ) {
            if (var1.field_1978) {
                for (let var2 = 0; var2 < var1.method_852().method_835(); var2++) {
                    var1.method_124(true);
                }
                var1.field_1978 = false;
            }
        }
        for (let var3 = this.field_1994.getFirst(); var3 !== undefined; var3 = this.field_1994.getNext()) {
            const var4 = var3.method_124(false);
            if (var4) {
                this.field_1994.remove();
                var3.method_93();
            } else {
                this.field_1995 += var3.getParticlesValue().getSize();
            }
        }
    }

    // 855 obf: bootstrap.byz._it
    method_561(arg0: DrawableQueueManager, arg1: unknown): undefined {
        if (!this.method_1736(arg1)) {
            return;
        }
        const var1 = EffectManager.method_753();
        const var2 = var1!.method_379(EffectId.field_649);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_1738();
        } else {
            var3 = this.method_1739();
        }
        if (var3 === undefined) {
            return;
        }
        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            (
                this.method_1002 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                    typeof this.method_1002
            )(arg0, arg0.drawRenderPassType, arg1, var3);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_649 && arg0.isDrawGathering(RenderPassType.field_649)) {
            var3 = this.method_1738();
            if (var3 !== undefined) {
                (
                    this.method_1002 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                        typeof this.method_1002
                )(arg0, RenderPassType.field_649, arg1, var3);
            }
        }
    }

    // 855 obf: bootstrap.byz._brk
    method_1002(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 855 obf: bootstrap._bfd
                  getID: () => unknown;
              }
            | undefined
    ): void;
    method_1002(
        this: ParticleSystem,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 855 obf: bootstrap._bfd
                  getID: () => unknown;
              }
            | undefined
    ): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_816, method_4677);
        const var2 = EffectManager.method_753();
        const var3 = var2!.method_557(EffectId.field_741);
        const var4 = var3.method_598();
        (var1 as { shaderTypeID: unknown }).shaderTypeID = arg3!.getID();
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_812: unknown }).field_812 = arg0.method_947();
        (var1 as { field_1990: ParticleSystem }).field_1990 = this;
        (
            var1 as {
                field_129: {
                    gl: WebGLRenderingContext;
                    setBlendState: (arg0: boolean) => void;
                    method_555: () => void;
                    method_556: () => void;
                    method_1104: () => void;
                    method_1102: (arg0: number) => void;
                    method_1106: () => void;
                    field_887: unknown;
                    method_789: () => void;
                    method_790: (arg0: number) => void;
                    method_1099: (arg0: number) => void;
                    method_1100: () => void;
                };
            }
        ).field_129 = this.field_129;
        (var1 as { field_889: unknown }).field_889 = var3;
        (var1 as { field_1991: unknown }).field_1991 = var4;
        (var1 as { field_738: unknown }).field_738 = arg2;
        (
            var1 as {
                field_1992:
                    | {
                          // 855 obf: bootstrap._bfd
                          getID: () => unknown;
                      }
                    | undefined;
            }
        ).field_1992 = arg3;
        arg0.append2(arg1, var1);
    }

    // 855 obf: bootstrap.byz._ja
    method_1736(arg0?: unknown): boolean {
        if (this.field_1993) {
            this.method_1742();
            this.field_1993 = false;
        }
        return true;
    }

    // 855 obf: bootstrap.byz._tvz
    method_1737(arg0: number[]): boolean {
        field_5596 = Number.MAX_VALUE;
        field_5597 = -Number.MAX_VALUE;
        this.method_1743(arg0);
        if (field_5596 === Number.MAX_VALUE) {
            return false;
        }
        this.method_1744();
        return true;
    }

    // 855 obf: bootstrap.byz._twb
    method_1738(): GLProgram | undefined {
        const var1 = this.field_129.gl;
        const var2 = EffectManager.method_753();
        field_5606.method_380();
        field_5606.enable(EffectType.field_649);
        if (this.textureAtlasesInfo !== undefined) {
            field_5606.enable(EffectType.field_626);
            if (this.textureAtlasesInfo.method_774()) {
                field_5606.enable(EffectType.field_627);
            }
        }
        const var3 = ShaderManager.method_391(ShaderType.field_702.id, field_5606);
        const var4 = var3.method_395();
        if (field_5606.isEnabled(EffectType.field_627) && var4.method_388(EffectType.field_627)) {
            return undefined;
        }
        return var3;
    }

    // 855 obf: bootstrap.byz._twd
    method_1739(): GLProgram | undefined {
        const var1 = this.field_129.gl;
        const var2 = EffectManager.method_753();
        field_5606.method_380();
        if (this.textureAtlasesInfo !== undefined) {
            field_5606.enable(EffectType.field_626);
            if (this.textureAtlasesInfo.method_774()) {
                field_5606.enable(EffectType.field_627);
            }
        }
        if (var2!.method_618(EffectId.field_743)) {
            field_5606.enable(EffectType.field_632);
        }
        const var3 = ShaderManager.method_391(ShaderType.field_702.id, field_5606);
        const var4 = var3.method_395();
        if (field_5606.isEnabled(EffectType.field_627) && var4.method_388(EffectType.field_627)) {
            return undefined;
        }
        return var3;
    }

    // 855 obf: bootstrap.byz._iu
    mainDraw(arg0: ViewTransforms): undefined {
        if (!this.method_1736(arg0)) {
            return;
        }
        const var1 = EffectManager.method_753();
        const var2 = var1!.method_379(EffectId.field_649);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_1738();
        } else {
            var3 = this.method_1739();
        }
        if (var3 === undefined) {
            return;
        }
        (this.method_950 as ((arg0_2: typeof arg0, arg1: typeof var3) => void) & typeof this.method_950)(arg0, var3);
    }

    // 855 obf: bootstrap.byz._twe
    method_1740(arg0?: unknown): void {
        this.field_129.setBlendState(true);
        this.field_129.method_555();
    }

    // 855 obf: bootstrap.byz._twf
    method_1741(arg0?: unknown): void {
        this.field_129.method_556();
    }

    // 855 obf: bootstrap.byz._brp
    method_950(
        arg0: {
            // 855 obf: bootstrap._jkd
            viewMatrix: number[];

            // 855 obf: bootstrap._jkk
            method_810: (arg0: { method_395: () => { isEnabled: (arg0: unknown) => unknown } } | undefined) => void;
        },
        arg1:
            | {
                  // 855 obf: bootstrap._urt
                  method_395: () => { isEnabled: (arg0: number) => unknown };
              }
            | undefined
    ): undefined {
        if (!this.method_1737(arg0.viewMatrix)) {
            return;
        }
        this.method_1740();
        (ShaderManager.method_425 as ((arg0: typeof arg1, arg1_2: boolean) => void) & typeof ShaderManager.method_425)(arg1, true);
        const var1 = arg1!.method_395();
        if (var1.isEnabled(EffectType.field_626)) {
            (
                TextureAtlasManager.method_767 as ((
                    arg0: { method_93: () => void; method_774: () => unknown; method_768: () => unknown; method_769: () => unknown },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof TextureAtlasManager.method_767
            )(this.textureAtlasesInfo!, arg1);
        }
        if (var1.isEnabled(EffectType.field_632)) {
            const var2 = EffectManager.method_753();
            var2!.method_619(EffectId.field_743, arg1);
        }
        arg0.method_810(arg1 as { method_395: () => { isEnabled: (arg0: unknown) => unknown } } | undefined);
        let var3 = 0;
        let var4 = 0;
        for (let var5 = field_5595 - 1; var5 >= 0; var5--) {
            const var6 = field_5594[var5 * (field_5593 + 1)];
            for (let var7 = 0; var7 < var6; var7++) {
                const var8 = ParticleManager.method_892(field_5594[var5 * (field_5593 + 1) + 1 + var7]);
                const var9 = var8.position;
                const var10 = var8.size;
                const var11 = var8.materialRgba;
                const var12 = var8.field_948;
                const var13 = var8.field_952;
                const var14 = var10 * field_5607;
                for (let var15 = 0; var15 < 4; var15++) {
                    let var16 = (var3 * 4 + var15) * field_5600;
                    let var17 = var16 / 4;
                    field_5603![var17++] = var9[0];
                    field_5603![var17++] = var9[1];
                    field_5603![var17++] = var9[2];
                    field_5603![var17++] = var14;
                    field_5603![var17++] = var14;
                    field_5603![var17++] = (var12 as typeof var12 & { method_1721: () => number }).method_1721();
                    field_5603![var17++] = (var12 as typeof var12 & { method_1722: () => number }).method_1722();
                    var16 += 28;
                    field_5604![var16++] = (var11 >> 24) & 255;
                    field_5604![var16++] = (var11 >> 16) & 255;
                    field_5604![var16++] = (var11 >> 8) & 255;
                    field_5604![var16++] = var11 & 255;
                    field_5604![var16++] = (var12 as typeof var12 & { method_1723: () => unknown }).method_1723() ? 1 : 0;
                    let var18 = (var13 * 256) / field_5599;
                    if (var15 === 0) {
                        var18 = (var18 + 160) % 256;
                    } else if (var15 === 1) {
                        var18 = (var18 + 224) % 256;
                    } else if (var15 === 2) {
                        var18 = (var18 + 32) % 256;
                    } else if (var15 === 3) {
                        var18 = (var18 + 96) % 256;
                    }

                    field_5604![var16++] = var18;
                    if (var15 === 0 || var15 === 3) {
                        field_5604![var16++] = 0;
                    } else {
                        field_5604![var16++] = 1;
                    }
                    if (var15 === 0 || var15 === 1) {
                        field_5604![var16++] = 0;
                    } else {
                        field_5604![var16++] = 1;
                    }
                }
                var3++;
                if (var3 === field_5598) {
                    (
                        this.method_1745 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) &
                            typeof this.method_1745
                    )(arg1 as GLProgram | undefined, var3, arg0);
                    var4 += var3;
                    var3 = 0;
                }
            }
        }
        if (var3 > 0) {
            (this.method_1745 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) & typeof this.method_1745)(
                arg1 as GLProgram | undefined,
                var3,
                arg0
            );
            var4 += var3;
            var3 = 0;
        }
        this.method_1741();
        this.field_129.method_1104();
        this.field_129.method_1102(this.field_1995 - var4);
    }

    // 855 obf: bootstrap.byz._twg
    method_1742(): void {
        field_5591 = 0;
        for (
            let var1 = this.field_1994.getFirst() as {
                // 855 obf: bootstrap._mbd
                method_852: () => { method_359: () => number };

                // 855 obf: bootstrap._ydx
                method_1724: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var1 !== undefined;
            var1 = this.field_1994.getNext() as {
                // 855 obf: bootstrap._mbd
                method_852: () => { method_359: () => number };

                // 855 obf: bootstrap._ydx
                method_1724: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var2 = var1.method_852().method_359();
            let var3: Material | undefined = undefined;
            if (var2 !== -1) {
                var3 = MaterialManager.method_177(var2);
            }
            if (var3 !== undefined) {
                (field_5590[field_5591++] as Material | undefined) = var3;
            }
        }
        field_5590.length = field_5591;
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_93();
        }
        this.textureAtlasesInfo = TextureAtlasManager.method_764(field_5590) as
            { method_93: () => void; method_774: () => unknown; method_768: () => unknown; method_769: () => unknown } | undefined;
        for (
            let var4 = this.field_1994.getFirst() as {
                // 855 obf: bootstrap._mbd
                method_852: () => { method_359: () => number };

                // 855 obf: bootstrap._ydx
                method_1724: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var4 !== undefined;
            var4 = this.field_1994.getNext() as {
                // 855 obf: bootstrap._mbd
                method_852: () => { method_359: () => number };

                // 855 obf: bootstrap._ydx
                method_1724: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var5 = var4.method_852().method_359();
            let var6: Material | undefined = undefined;
            if (var5 !== -1) {
                var6 = MaterialManager.method_177(var5);
            }
            if (var6 !== undefined) {
                let var7 = this.textureAtlasesInfo!.method_768();
                if (var6.method_66() && TextureManager.method_94()) {
                    var7 = this.textureAtlasesInfo!.method_769();
                }
                var4.method_1724(
                    (var7 as { method_192: (arg0: number) => unknown }).method_192(var5),
                    (var7 as { method_193: (arg0: number) => unknown }).method_193(var5),
                    (var7 as { method_102: () => unknown }).method_102()
                );
            } else {
                var4.method_1724(0, 0, true);
            }
        }
    }

    // 855 obf: bootstrap.byz._twh
    method_1743(arg0: number[]): void {
        for (let var1 = this.field_1994.getFirst(); var1 !== undefined; var1 = this.field_1994.getNext()) {
            const var2 = var1.getParticlesValue();
            for (
                let var3 = (var2 as { getFirst: () => unknown }).getFirst();
                var3 !== undefined;
                var3 = (var2 as { getNext: () => unknown }).getNext()
            ) {
                const var4 = (var3 as typeof var3 & { method_229: () => unknown }).method_229();
                (var3 as typeof var3 & { field_957: number }).field_957 = -(
                    arg0[2] * (var4 as number[])[0] +
                    arg0[6] * (var4 as number[])[1] +
                    arg0[10] * (var4 as number[])[2] +
                    arg0[14]
                );
                if ((var3 as typeof var3 & { field_957: number }).field_957 !== Infinity && (var3 as typeof var3 & { field_957: number }).field_957 > 0) {
                    if ((var3 as typeof var3 & { field_957: number }).field_957 < field_5596) {
                        field_5596 = (var3 as typeof var3 & { field_957: number }).field_957;
                    }
                    if ((var3 as typeof var3 & { field_957: number }).field_957 > field_5597) {
                        field_5597 = (var3 as typeof var3 & { field_957: number }).field_957;
                    }
                }
            }
        }
    }

    // 855 obf: bootstrap.byz._twi
    method_1744(): void {
        const var1 = Math.max(1, Math.ceil((field_5597 - field_5596) / (field_5592 - 1)));
        for (let var2 = 0; var2 < field_5595; var2++) {
            field_5594[var2 * (field_5593 + 1)] = 0;
        }
        for (let var3 = this.field_1994.getFirst(); var3 !== undefined; var3 = this.field_1994.getNext()) {
            this.field_129.method_1106();
            const var4 = var3.getParticlesValue();
            for (let var5 = var4.getFirst(); var5 !== undefined; var5 = var4.getNext()) {
                if (var5.field_957 !== Infinity && var5.field_957 > 0) {
                    const var6 = Math.floor((var5.field_957 - field_5596) / var1);
                    const var7 = field_5594[var6 * (field_5593 + 1)];
                    if (var7 < field_5593) {
                        field_5594[var6 * (field_5593 + 1)]++;
                        field_5594[var6 * (field_5593 + 1) + 1 + var7] = var5.getID();
                    }
                }
            }
        }
        field_5595 = Math.ceil((field_5597 - field_5596) / var1);
    }

    // 855 obf: bootstrap.byz._twj
    method_1745(arg0: GLProgram | undefined, arg1: number, arg2?: ViewTransforms): void {
        const var1 = this.field_129.gl;
        const var2 = arg0!.method_395();
        var1.bindBuffer(var1.ARRAY_BUFFER, field_5601);
        var1.bufferData(this.field_129.gl.ARRAY_BUFFER, field_5602, this.field_129.gl.DYNAMIC_DRAW);
        var1.vertexAttribPointer(arg0!.method_409(ShaderElement.field_290.id), 3, var1.FLOAT, false, field_5600, 0);
        var1.vertexAttribPointer(arg0!.method_409(ShaderElement.field_292.id), 4, var1.UNSIGNED_BYTE, true, field_5600, 28);
        if (var2.isEnabled(EffectType.field_626)) {
            var1.vertexAttribPointer(arg0!.method_409(ShaderElement.field_297.id), 4, var1.FLOAT, false, field_5600, 12);
            var1.vertexAttribPointer(arg0!.method_409(ShaderElement.field_306.id), 4, var1.UNSIGNED_BYTE, false, field_5600, 32);
        }
        var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, field_5605);
        var1.drawElements(this.field_129.field_887 as number, arg1 * 6, var1.UNSIGNED_SHORT, 0);
        this.field_129.method_789();
        this.field_129.method_790(arg1 * 2);
        this.field_129.method_1099(arg1);
        this.field_129.method_1100();
    }

    // 855 obf: bootstrap.byz._twl
    method_980(arg0: unknown, arg1: number[], arg2: number[], arg3: number[], arg4?: boolean): undefined {
        if (!ParticleManager.method_888()) {
            return;
        }
        let var1: ParticleEmitter | undefined = undefined;
        for (let var2 = this.field_1994.getFirst(); var2 !== undefined; var2 = this.field_1994.getNext()) {
            if (var2.method_1720() === arg0) {
                var1 = var2;
                break;
            }
        }
        if (var1 === undefined) {
            var1 = ParticleEmitter({ field_1968: arg0 });
            this.field_1994.method_872(var1);
            this.field_1993 = true;
        }
        if (arg4 !== undefined && arg4 === true) {
            var1.method_1725();
        }
        var1.method_1734(arg1, arg2, arg3);
    }

    // 855 obf: bootstrap.byz._twn
    method_1746(arg0?: unknown, arg1?: unknown): void {}

    // 855 obf: bootstrap.byz._twp
    method_1747(): void {
        for (let var1 = this.field_1994.getFirst(); var1 !== undefined; var1 = this.field_1994.getNext()) {
            var1.method_93();
            (this.field_1994.remove as ((arg0: typeof var1) => void) & typeof this.field_1994.remove)(var1);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 855 obf: bootstrap.byz.c
class ParticleSystemCInstanceImpl {
    // 855 obf: bootstrap.byz.c._jtg
    field_1990: { method_950: (arg0: undefined, arg1: undefined) => void } | undefined;
    // 855 obf: bootstrap.byz.c._bi
    field_129: { method_431: () => void } | undefined;
    // 855 obf: bootstrap.byz.c._bql
    field_889: { method_600: (arg0: undefined) => void } | undefined;
    // 855 obf: bootstrap.byz.c._tvv
    field_1991: undefined;
    // 855 obf: bootstrap.byz.c._bqo
    field_738: undefined;
    // 855 obf: bootstrap.byz.c._tvx
    field_1992: undefined;
    // 855 obf: bootstrap.ij._bqi
    shaderTypeID: unknown;
    // 855 obf: bootstrap.ij._dub
    field_749: unknown;
    // 855 obf: bootstrap.ij._brl
    drawEyeDepth!: number;
    // 855 obf: bootstrap.ij._gaj
    field_811!: boolean;
    // 855 obf: bootstrap.ij._paw
    field_812!: number;
    // 855 obf: bootstrap.ij._gak
    field_813!: boolean;

    // 855 obf: bootstrap.byz.c.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: ParticleSystemCInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_1990 = undefined;
        this.field_129 = undefined;
        this.field_889 = undefined;
        this.field_1991 = undefined;
        this.field_738 = undefined;
        this.field_1992 = undefined;
    }

    // 855 obf: bootstrap.byz.c._bbz
    execute(): void {
        this.field_889!.method_600(this.field_1991);
        this.field_1990!.method_950(this.field_738, this.field_1992);
        this.field_129!.method_431();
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

// 855 obf: bootstrap.byz.d
const method_4677 = () => {
    return new ParticleSystemCInstanceImpl();
};
