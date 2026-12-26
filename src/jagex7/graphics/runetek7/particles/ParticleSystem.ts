import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';

import type { class_55 } from '../../../unidentified/class_55';
import type { ViewTransforms } from '../../view/ViewTransforms';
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

// 831 obf: bootstrap.caf.c
type ParticleSystemCInstance = ParticleSystemCInstanceImpl;

// Candidate method: _it = gatherDrawCommands
// Candidate method: _je = destroy
// Candidate method: _sg = mainLogic

// 831 obf: bootstrap.caf.g
const field_5301 = new Array<undefined>(100);
// 831 obf: bootstrap.caf.x
let field_5302 = 0;
// 831 obf: bootstrap.caf.h
const field_5303 = 8192;
// 831 obf: bootstrap.caf.j
const field_5304 = 256;
// 831 obf: bootstrap.caf.m
const field_5305 = new Uint16Array(field_5303 * (field_5304 + 1));
// 831 obf: bootstrap.caf.k
let field_5306 = 0;
// 831 obf: bootstrap.caf.u
let field_5307 = Number.MAX_VALUE;
let field_5308 = -Number.MAX_VALUE;
// 831 obf: bootstrap.caf.n
const field_5309 = Math.max(ParticleManager.field_1491 / 16, 256);
// 831 obf: bootstrap.caf.b
const field_5310 = 2 * Math.PI;
// 831 obf: bootstrap.caf.i
let field_5311 = 0;
field_5311 += 12;
field_5311 += 4;
field_5311 += 16;
field_5311 += 2;
field_5311 += 2;
// 831 obf: bootstrap.caf.o
let field_5312 = -1;
// 831 obf: bootstrap.caf.r
let field_5313: ArrayBuffer | null = null;
// 831 obf: bootstrap.caf.v
let field_5314: Float32Array | null = null;
// 831 obf: bootstrap.caf.y
let field_5315: Uint8Array | null = null;
// 831 obf: bootstrap.caf.q
let field_5316 = -1;
// 831 obf: bootstrap.caf.a
const field_5317 = new EffectList();
// 831 obf: bootstrap.caf.t
const field_5318 = Math.sqrt(2);
// 831 obf: bootstrap.caf
export class ParticleSystem {
    // 831 obf: bootstrap.caf._bh
    field_936: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        method_564: () => void;
        method_565: () => void;
        method_1133: () => void;
        method_1131: (arg0: number) => void;
        method_1135: () => void;
        field_1348: unknown;
        method_841: () => void;
        method_842: (arg0: number) => void;
        method_1128: (arg0: number) => void;
        method_1129: () => void;
    };
    // 831 obf: bootstrap.caf._ttx
    private field_1828: boolean;
    // 831 obf: bootstrap.caf._bot
    textureAtlasesInfo:
        { method_420: () => void; method_830: () => unknown; method_824: () => unknown; method_825: () => unknown } | undefined;
    // 831 obf: bootstrap.caf._tty
    private readonly field_1829: IndexedList<ParticleEmitter>;
    // 831 obf: bootstrap.caf._tua
    private field_1830: number;

    // 831 obf: bootstrap.caf.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: unknown;
    }) {
        this.field_936 = arg0.field_936 as {
            gl: WebGLRenderingContext;
            setBlendState: (arg0: boolean) => void;
            method_564: () => void;
            method_565: () => void;
            method_1133: () => void;
            method_1131: (arg0: number) => void;
            method_1135: () => void;
            field_1348: unknown;
            method_841: () => void;
            method_842: (arg0: number) => void;
            method_1128: (arg0: number) => void;
            method_1129: () => void;
        };
        this.field_1828 = false;
        this.textureAtlasesInfo = undefined;
        this.field_1829 = new IndexedList<ParticleEmitter>();
        this.field_1830 = 0;
        ParticleManager.method_983(this);
        this.method_1368();
    }

    // 831 obf: bootstrap.caf._tuc
    method_1368(): undefined {
        if (field_5313 !== null) {
            return;
        }
        field_5312 = this.field_936.gl.createBuffer() as number;
        field_5313 = new ArrayBuffer(field_5309 * 4 * field_5311);
        field_5314 = new Float32Array(field_5313);
        field_5315 = new Uint8Array(field_5313);
        field_5316 = this.field_936.gl.createBuffer() as number;
        let var1: ArrayBuffer | undefined = new ArrayBuffer(field_5309 * 6 * 2);
        let var2: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var1);
        for (let var3 = 0; var3 < field_5309; var3++) {
            var2[var3 * 6 + 0] = var3 * 4 + 0;
            var2[var3 * 6 + 1] = var3 * 4 + 1;
            var2[var3 * 6 + 2] = var3 * 4 + 2;
            var2[var3 * 6 + 3] = var3 * 4 + 0;
            var2[var3 * 6 + 4] = var3 * 4 + 2;
            var2[var3 * 6 + 5] = var3 * 4 + 3;
            this.field_936.gl.bindBuffer(this.field_936.gl.ELEMENT_ARRAY_BUFFER, field_5316);
            this.field_936.gl.bufferData(this.field_936.gl.ELEMENT_ARRAY_BUFFER, var1, this.field_936.gl.STATIC_DRAW);
        }
        var1 = undefined;
        var2 = undefined;
    }

    // 831 obf: bootstrap.caf._jab
    method_959(): number {
        return this.field_1829.getSize();
    }

    // 831 obf: bootstrap.caf._mlm
    method_988(): number {
        return this.field_1830;
    }

    // 831 obf: bootstrap.caf._je
    method_420(): void;
    method_420(this: ParticleSystem): void {
        ParticleManager.method_984(this);
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_420();
        }
        for (let var1 = this.field_1829.getFirst(); var1 !== undefined; var1 = this.field_1829.getNext()) {
            var1.method_420();
        }
    }

    // 831 obf: bootstrap.caf._sg
    method_434(): void {
        this.field_1830 = 0;
        for (
            let var1 = this.field_1829.getFirst() as {
                // 831 obf: bootstrap._tud
                field_1801: boolean;

                // 831 obf: bootstrap._mce
                method_938: () => { method_891: () => number };

                // 831 obf: bootstrap._sg
                method_434: (arg0: boolean) => unknown;

                // 831 obf: bootstrap._je
                method_420: () => void;

                // 831 obf: bootstrap._bvm
                getParticlesValue: () => { getSize: () => number };
            };
            var1 !== undefined;
            var1 = this.field_1829.getNext() as {
                // 831 obf: bootstrap._tud
                field_1801: boolean;

                // 831 obf: bootstrap._mce
                method_938: () => { method_891: () => number };

                // 831 obf: bootstrap._sg
                method_434: (arg0: boolean) => unknown;

                // 831 obf: bootstrap._je
                method_420: () => void;

                // 831 obf: bootstrap._bvm
                getParticlesValue: () => { getSize: () => number };
            }
        ) {
            if (var1.field_1801) {
                for (let var2 = 0; var2 < var1.method_938().method_891(); var2++) {
                    var1.method_434(true);
                }
                var1.field_1801 = false;
            }
        }
        for (let var3 = this.field_1829.getFirst(); var3 !== undefined; var3 = this.field_1829.getNext()) {
            const var4 = var3.method_434(false);
            if (var4) {
                this.field_1829.remove();
                var3.method_420();
            } else {
                this.field_1830 += var3.getParticlesValue().getSize();
            }
        }
    }

    // 831 obf: bootstrap.caf._it
    method_569(arg0: DrawableQueueManager, arg1: unknown): undefined {
        if (!this.method_1369(arg1)) {
            return;
        }
        const var1 = EffectManager.method_758();
        const var2 = var1!.method_356(EffectId.field_657);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_1371();
        } else {
            var3 = this.method_1372();
        }
        if (var3 === undefined) {
            return;
        }
        if (arg0.isDrawGathering(arg0.field_1516)) {
            (
                this.method_1050 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                    typeof this.method_1050
            )(arg0, arg0.field_1516, arg1, var3);
        }
        if (arg0.field_1516 !== RenderPassType.field_657 && arg0.isDrawGathering(RenderPassType.field_657)) {
            var3 = this.method_1371();
            if (var3 !== undefined) {
                (
                    this.method_1050 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                        typeof this.method_1050
                )(arg0, RenderPassType.field_657, arg1, var3);
            }
        }
    }

    // 831 obf: bootstrap.caf._bsj
    method_1050(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 831 obf: bootstrap._bgb
                  getID: () => unknown;
              }
            | undefined
    ): void;
    method_1050(
        this: ParticleSystem,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 831 obf: bootstrap._bgb
                  getID: () => unknown;
              }
            | undefined
    ): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_1054, method_4542);
        const var2 = EffectManager.method_758();
        const var3 = var2!.method_144(EffectId.field_643);
        const var4 = var3.method_503();
        (var1 as { shaderTypeID: unknown }).shaderTypeID = arg3!.getID();
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_1106: unknown }).field_1106 = arg0.method_923();
        (var1 as { field_1825: ParticleSystem }).field_1825 = this;
        (
            var1 as {
                field_936: {
                    gl: WebGLRenderingContext;
                    setBlendState: (arg0: boolean) => void;
                    method_564: () => void;
                    method_565: () => void;
                    method_1133: () => void;
                    method_1131: (arg0: number) => void;
                    method_1135: () => void;
                    field_1348: unknown;
                    method_841: () => void;
                    method_842: (arg0: number) => void;
                    method_1128: (arg0: number) => void;
                    method_1129: () => void;
                };
            }
        ).field_936 = this.field_936;
        (var1 as { field_1350: unknown }).field_1350 = var3;
        (var1 as { field_1826: unknown }).field_1826 = var4;
        (var1 as { field_1015: unknown }).field_1015 = arg2;
        (
            var1 as {
                field_1827:
                    | {
                          // 831 obf: bootstrap._bgb
                          getID: () => unknown;
                      }
                    | undefined;
            }
        ).field_1827 = arg3;
        arg0.method_1053(arg1, var1);
    }

    // 831 obf: bootstrap.caf._ja
    method_1369(arg0?: unknown): boolean {
        if (this.field_1828) {
            this.method_1375();
            this.field_1828 = false;
        }
        return true;
    }

    // 831 obf: bootstrap.caf._tug
    method_1370(arg0: number[]): boolean {
        field_5307 = Number.MAX_VALUE;
        field_5308 = -Number.MAX_VALUE;
        this.method_1376(arg0);
        if (field_5307 === Number.MAX_VALUE) {
            return false;
        }
        this.method_1377();
        return true;
    }

    // 831 obf: bootstrap.caf._tui
    method_1371(): GLProgram | undefined {
        const var1 = this.field_936.gl;
        const var2 = EffectManager.method_758();
        field_5317.method_154();
        field_5317.enable(EffectType.field_657);
        if (this.textureAtlasesInfo !== undefined) {
            field_5317.enable(EffectType.field_666);
            if (this.textureAtlasesInfo.method_830()) {
                field_5317.enable(EffectType.field_667);
            }
        }
        const var3 = ShaderManager.method_394(ShaderType.field_979.id, field_5317);
        const var4 = var3.method_398();
        if (field_5317.isEnabled(EffectType.field_667) && var4.method_386(EffectType.field_667)) {
            return undefined;
        }
        return var3;
    }

    // 831 obf: bootstrap.caf._tuj
    method_1372(): GLProgram | undefined {
        const var1 = this.field_936.gl;
        const var2 = EffectManager.method_758();
        field_5317.method_154();
        if (this.textureAtlasesInfo !== undefined) {
            field_5317.enable(EffectType.field_666);
            if (this.textureAtlasesInfo.method_830()) {
                field_5317.enable(EffectType.field_667);
            }
        }
        if (var2!.method_602(EffectId.field_646)) {
            field_5317.enable(EffectType.field_672);
        }
        const var3 = ShaderManager.method_394(ShaderType.field_979.id, field_5317);
        const var4 = var3.method_398();
        if (field_5317.isEnabled(EffectType.field_667) && var4.method_386(EffectType.field_667)) {
            return undefined;
        }
        return var3;
    }

    // 831 obf: bootstrap.caf._iv
    mainDraw(arg0: ViewTransforms): undefined {
        if (!this.method_1369(arg0)) {
            return;
        }
        const var1 = EffectManager.method_758();
        const var2 = var1!.method_356(EffectId.field_657);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_1371();
        } else {
            var3 = this.method_1372();
        }
        if (var3 === undefined) {
            return;
        }
        (this.method_925 as ((arg0_2: typeof arg0, arg1: typeof var3) => void) & typeof this.method_925)(arg0, var3);
    }

    // 831 obf: bootstrap.caf._tul
    method_1373(arg0?: unknown): void {
        this.field_936.setBlendState(true);
        this.field_936.method_564();
    }

    // 831 obf: bootstrap.caf._tum
    method_1374(arg0?: unknown): void {
        this.field_936.method_565();
    }

    // 831 obf: bootstrap.caf._bsn
    method_925(
        arg0: {
            // 831 obf: bootstrap._jmq
            field_1500: number[];

            // 831 obf: bootstrap._jmw
            method_861: (arg0: { method_398: () => { isEnabled: (arg0: unknown) => unknown } } | undefined) => void;
        },
        arg1:
            | {
                  // 831 obf: bootstrap._uov
                  method_398: () => { isEnabled: (arg0: number) => unknown };
              }
            | undefined
    ): undefined {
        if (!this.method_1370(arg0.field_1500)) {
            return;
        }
        this.method_1373();
        (ShaderManager.method_431 as ((arg0: typeof arg1, arg1_2: boolean) => void) & typeof ShaderManager.method_431)(arg1, true);
        const var1 = arg1!.method_398();
        if (var1.isEnabled(EffectType.field_666)) {
            (
                TextureAtlasManager.method_823 as ((
                    arg0: { method_420: () => void; method_830: () => unknown; method_824: () => unknown; method_825: () => unknown },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof TextureAtlasManager.method_823
            )(this.textureAtlasesInfo!, arg1);
        }
        if (var1.isEnabled(EffectType.field_672)) {
            const var2 = EffectManager.method_758();
            var2!.method_603(EffectId.field_646, arg1);
        }
        arg0.method_861(arg1 as { method_398: () => { isEnabled: (arg0: unknown) => unknown } } | undefined);
        let var3 = 0;
        let var4 = 0;
        for (let var5 = field_5306 - 1; var5 >= 0; var5--) {
            const var6 = field_5305[var5 * (field_5304 + 1)];
            for (let var7 = 0; var7 < var6; var7++) {
                const var8 = ParticleManager.method_985(field_5305[var5 * (field_5304 + 1) + 1 + var7]);
                const var9 = var8.position;
                const var10 = var8.size;
                const var11 = var8.materialRgba;
                const var12 = var8.field_1439;
                const var13 = var8.field_1443;
                const var14 = var10 * field_5318;
                for (let var15 = 0; var15 < 4; var15++) {
                    let var16 = (var3 * 4 + var15) * field_5311;
                    let var17 = var16 / 4;
                    field_5314![var17++] = var9[0];
                    field_5314![var17++] = var9[1];
                    field_5314![var17++] = var9[2];
                    field_5314![var17++] = var14;
                    field_5314![var17++] = var14;
                    field_5314![var17++] = (var12 as typeof var12 & { method_1348: () => number }).method_1348();
                    field_5314![var17++] = (var12 as typeof var12 & { method_1349: () => number }).method_1349();
                    var16 += 28;
                    field_5315![var16++] = (var11 >> 24) & 255;
                    field_5315![var16++] = (var11 >> 16) & 255;
                    field_5315![var16++] = (var11 >> 8) & 255;
                    field_5315![var16++] = var11 & 255;
                    field_5315![var16++] = (var12 as typeof var12 & { method_1350: () => unknown }).method_1350() ? 1 : 0;
                    let var18 = (var13 * 256) / field_5310;
                    if (var15 === 0) {
                        var18 = (var18 + 160) % 256;
                    } else if (var15 === 1) {
                        var18 = (var18 + 224) % 256;
                    } else if (var15 === 2) {
                        var18 = (var18 + 32) % 256;
                    } else if (var15 === 3) {
                        var18 = (var18 + 96) % 256;
                    }

                    field_5315![var16++] = var18;
                    if (var15 === 0 || var15 === 3) {
                        field_5315![var16++] = 0;
                    } else {
                        field_5315![var16++] = 1;
                    }
                    if (var15 === 0 || var15 === 1) {
                        field_5315![var16++] = 0;
                    } else {
                        field_5315![var16++] = 1;
                    }
                }
                var3++;
                if (var3 === field_5309) {
                    (
                        this.method_1378 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) &
                            typeof this.method_1378
                    )(arg1 as GLProgram | undefined, var3, arg0);
                    var4 += var3;
                    var3 = 0;
                }
            }
        }
        if (var3 > 0) {
            (this.method_1378 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) & typeof this.method_1378)(
                arg1 as GLProgram | undefined,
                var3,
                arg0
            );
            var4 += var3;
            var3 = 0;
        }
        this.method_1374();
        this.field_936.method_1133();
        this.field_936.method_1131(this.field_1830 - var4);
    }

    // 831 obf: bootstrap.caf._tuo
    method_1375(): void {
        field_5302 = 0;
        for (
            let var1 = this.field_1829.getFirst() as {
                // 831 obf: bootstrap._mce
                method_938: () => { method_659: () => number };

                // 831 obf: bootstrap._xzo
                method_1351: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var1 !== undefined;
            var1 = this.field_1829.getNext() as {
                // 831 obf: bootstrap._mce
                method_938: () => { method_659: () => number };

                // 831 obf: bootstrap._xzo
                method_1351: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var2 = var1.method_938().method_659();
            let var3: class_55 | undefined = undefined;
            if (var2 !== -1) {
                var3 = MaterialManager.method_756(var2);
            }
            if (var3 !== undefined) {
                (field_5301[field_5302++] as class_55 | undefined) = var3;
            }
        }
        field_5301.length = field_5302;
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_420();
        }
        this.textureAtlasesInfo = TextureAtlasManager.method_820(field_5301) as
            { method_420: () => void; method_830: () => unknown; method_824: () => unknown; method_825: () => unknown } | undefined;
        for (
            let var4 = this.field_1829.getFirst() as {
                // 831 obf: bootstrap._mce
                method_938: () => { method_659: () => number };

                // 831 obf: bootstrap._xzo
                method_1351: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var4 !== undefined;
            var4 = this.field_1829.getNext() as {
                // 831 obf: bootstrap._mce
                method_938: () => { method_659: () => number };

                // 831 obf: bootstrap._xzo
                method_1351: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var5 = var4.method_938().method_659();
            let var6: class_55 | undefined = undefined;
            if (var5 !== -1) {
                var6 = MaterialManager.method_756(var5);
            }
            if (var6 !== undefined) {
                const var7 = var6.method_678();
                let var8 = this.textureAtlasesInfo!.method_824();
                if (var6.method_744() && TextureManager.method_435()) {
                    var8 = this.textureAtlasesInfo!.method_825();
                }
                var4.method_1351(
                    (var8 as { method_771: (arg0: unknown) => unknown }).method_771(var7),
                    (var8 as { method_772: (arg0: unknown) => unknown }).method_772(var7),
                    (var8 as { method_443: () => unknown }).method_443()
                );
            } else {
                var4.method_1351(0, 0, true);
            }
        }
    }

    // 831 obf: bootstrap.caf._tuq
    method_1376(arg0: number[]): void {
        for (let var1 = this.field_1829.getFirst(); var1 !== undefined; var1 = this.field_1829.getNext()) {
            const var2 = var1.getParticlesValue();
            for (
                let var3 = (var2 as { getFirst: () => unknown }).getFirst();
                var3 !== undefined;
                var3 = (var2 as { getNext: () => unknown }).getNext()
            ) {
                const var4 = (var3 as typeof var3 & { method_942: () => unknown }).method_942();
                (var3 as typeof var3 & { field_1448: number }).field_1448 = -(
                    arg0[2] * (var4 as number[])[0] +
                    arg0[6] * (var4 as number[])[1] +
                    arg0[10] * (var4 as number[])[2] +
                    arg0[14]
                );
                if ((var3 as typeof var3 & { field_1448: number }).field_1448 !== Infinity && (var3 as typeof var3 & { field_1448: number }).field_1448 > 0) {
                    if ((var3 as typeof var3 & { field_1448: number }).field_1448 < field_5307) {
                        field_5307 = (var3 as typeof var3 & { field_1448: number }).field_1448;
                    }
                    if ((var3 as typeof var3 & { field_1448: number }).field_1448 > field_5308) {
                        field_5308 = (var3 as typeof var3 & { field_1448: number }).field_1448;
                    }
                }
            }
        }
    }

    // 831 obf: bootstrap.caf._tur
    method_1377(): void {
        const var1 = Math.max(1, Math.ceil((field_5308 - field_5307) / (field_5303 - 1)));
        for (let var2 = 0; var2 < field_5306; var2++) {
            field_5305[var2 * (field_5304 + 1)] = 0;
        }
        for (let var3 = this.field_1829.getFirst(); var3 !== undefined; var3 = this.field_1829.getNext()) {
            this.field_936.method_1135();
            const var4 = var3.getParticlesValue();
            for (let var5 = var4.getFirst(); var5 !== undefined; var5 = var4.getNext()) {
                if (var5.field_1448 !== Infinity && var5.field_1448 > 0) {
                    const var6 = Math.floor((var5.field_1448 - field_5307) / var1);
                    const var7 = field_5305[var6 * (field_5304 + 1)];
                    if (var7 < field_5304) {
                        field_5305[var6 * (field_5304 + 1)]++;
                        field_5305[var6 * (field_5304 + 1) + 1 + var7] = var5.getID();
                    }
                }
            }
        }
        field_5306 = Math.ceil((field_5308 - field_5307) / var1);
    }

    // 831 obf: bootstrap.caf._tus
    method_1378(arg0: GLProgram | undefined, arg1: number, arg2?: ViewTransforms): void {
        const var1 = this.field_936.gl;
        const var2 = arg0!.method_398();
        var1.bindBuffer(var1.ARRAY_BUFFER, field_5312);
        var1.bufferData(this.field_936.gl.ARRAY_BUFFER, field_5313, this.field_936.gl.DYNAMIC_DRAW);
        var1.vertexAttribPointer(arg0!.method_412(ShaderElement.field_827.id), 3, var1.FLOAT, false, field_5311, 0);
        var1.vertexAttribPointer(arg0!.method_412(ShaderElement.field_829.id), 4, var1.UNSIGNED_BYTE, true, field_5311, 28);
        if (var2.isEnabled(EffectType.field_666)) {
            var1.vertexAttribPointer(arg0!.method_412(ShaderElement.field_834.id), 4, var1.FLOAT, false, field_5311, 12);
            var1.vertexAttribPointer(arg0!.method_412(ShaderElement.field_843.id), 4, var1.UNSIGNED_BYTE, false, field_5311, 32);
        }
        var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, field_5316);
        var1.drawElements(this.field_936.field_1348 as number, arg1 * 6, var1.UNSIGNED_SHORT, 0);
        this.field_936.method_841();
        this.field_936.method_842(arg1 * 2);
        this.field_936.method_1128(arg1);
        this.field_936.method_1129();
    }

    // 831 obf: bootstrap.caf._tut
    method_1028(arg0: unknown, arg1: number[], arg2: number[], arg3: number[], arg4?: boolean): undefined {
        if (!ParticleManager.method_981()) {
            return;
        }
        let var1: ParticleEmitter | undefined = undefined;
        for (let var2 = this.field_1829.getFirst(); var2 !== undefined; var2 = this.field_1829.getNext()) {
            if (var2.method_1347() === arg0) {
                var1 = var2;
                break;
            }
        }
        if (var1 === undefined) {
            var1 = ParticleEmitter({ field_1791: arg0 });
            this.field_1829.method_979(var1);
            this.field_1828 = true;
        }
        if (arg4 !== undefined && arg4 === true) {
            var1.method_1352();
        }
        var1.method_1361(arg1, arg2, arg3);
    }

    // 831 obf: bootstrap.caf._tuw
    method_1379(arg0?: unknown, arg1?: unknown): void {}

    // 831 obf: bootstrap.caf._tux
    method_1380(): void {
        for (let var1 = this.field_1829.getFirst(); var1 !== undefined; var1 = this.field_1829.getNext()) {
            var1.method_420();
            (this.field_1829.remove as ((arg0: typeof var1) => void) & typeof this.field_1829.remove)(var1);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 831 obf: bootstrap.caf.c
class ParticleSystemCInstanceImpl {
    // 831 obf: bootstrap.caf.c._jvm
    field_1825: { method_925: (arg0: undefined, arg1: undefined) => void } | undefined;
    // 831 obf: bootstrap.caf.c._bh
    field_936: { method_484: () => void } | undefined;
    // 831 obf: bootstrap.caf.c._brj
    field_1350: { method_505: (arg0: undefined) => void } | undefined;
    // 831 obf: bootstrap.caf.c._tue
    field_1826: undefined;
    // 831 obf: bootstrap.caf.c._brm
    field_1015: undefined;
    // 831 obf: bootstrap.caf.c._tuf
    field_1827: undefined;
    // 831 obf: bootstrap.bor._brf
    shaderTypeID: unknown;
    // 831 obf: bootstrap.bor._dxl
    field_1023: unknown;
    // 831 obf: bootstrap.bor._bsk
    drawEyeDepth!: number;
    // 831 obf: bootstrap.bor._gcr
    field_1105!: boolean;
    // 831 obf: bootstrap.bor._pah
    field_1106!: number;
    // 831 obf: bootstrap.bor._gct
    field_1107!: boolean;

    // 831 obf: bootstrap.caf.c.<init>
    constructor() {
        (BrowserRuntime.method_36 as (arg0: ParticleSystemCInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_1825 = undefined;
        this.field_936 = undefined;
        this.field_1350 = undefined;
        this.field_1826 = undefined;
        this.field_1015 = undefined;
        this.field_1827 = undefined;
    }

    // 831 obf: bootstrap.caf.c._bcq
    execute(): void {
        this.field_1350!.method_505(this.field_1826);
        this.field_1825!.method_925(this.field_1015, this.field_1827);
        this.field_936!.method_484();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 831 obf: bootstrap.caf.d
const method_4542 = () => {
    return new ParticleSystemCInstanceImpl();
};
