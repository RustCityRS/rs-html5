import { BrowserRuntime } from '../core/platform/BrowserRuntime';

import { RenderResource } from '../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../graphics/runetek7/materials/textures/TextureUnits';

// 789 obf: bootstrap.dm
export class class_126 {
    // 789 obf: bootstrap.dm._bj
    field_259: { gl: WebGLRenderingContext; bindTexture: (arg0: unknown, arg1: number, arg2: number) => void };
    // 789 obf: bootstrap.dm._hsy
    field_853: ArrayBuffer[] | undefined;
    // 789 obf: bootstrap.dm.width
    width: number;
    // 789 obf: bootstrap.dm.height
    height: number;
    // 789 obf: bootstrap.dm._eug
    glTextureId: number;
    // 789 obf: bootstrap.dm._euh
    field_261: number;
    // 789 obf: bootstrap.dm._euk
    mipmap: boolean;
    // 789 obf: bootstrap.dm.filter
    filter: boolean;
    // 789 obf: bootstrap.dm._euj
    field_262: boolean;
    // 789 obf: bootstrap.bim._fsu
    method_165!: typeof RenderResource.prototype.method_165;
    // 789 obf: bootstrap.bim._jxe
    method_166!: typeof RenderResource.prototype.method_166;
    // 789 obf: bootstrap.bim._jxf
    method_167!: typeof RenderResource.prototype.method_167;
    // 789 obf: bootstrap.bim._jxh
    method_168!: typeof RenderResource.prototype.method_168;
    // 789 obf: bootstrap.bim._bnu
    method_163!: typeof RenderResource.prototype.method_163;
    // 789 obf: bootstrap.bim._eiq
    method_164!: typeof RenderResource.prototype.method_164;
    // 789 obf: bootstrap.bim._jwz
    field_233: number | undefined;
    // 789 obf: bootstrap.bim._jxb
    field_234!: number;
    // 789 obf: bootstrap.bim._frx
    field_235!: number;
    // 789 obf: bootstrap.bim._jxc
    field_236!: boolean;

    // 789 obf: bootstrap.dm.<init>
    constructor(
        arg0: {
            // 789 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 789 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1: number,
        arg2: number,
        arg3: {
            // 789 obf: bootstrap.length
            length: number;
        },
        arg4: boolean,
        arg5?: boolean,
        arg6?: boolean
    );
    // 789 obf: bootstrap.dm.<init>
    constructor(
        arg0?: {
            // 789 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 789 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1?: number,
        arg2?: number,
        arg3?: {
            // 789 obf: bootstrap.length
            length: number;
        },
        arg4?: boolean,
        arg5?: boolean,
        arg6?: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('694 ');
        }
        this.field_259 = arg0;
        if (arg3.length !== 6) {
            throw new Error('695 ');
        }
        (this.field_853 as
            | ArrayBuffer[]
            | {
                  // 789 obf: bootstrap.length
                  length: number;
              }
            | undefined) = arg3;
        this.width = arg1;
        this.height = arg2;
        this.glTextureId = -1;
        this.field_261 = 0;
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.mipmap && this.width !== this.height) {
            throw new Error('696 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.field_262 = false;
        if (arg6 !== undefined) {
            this.field_262 = arg6;
        }
        (BrowserRuntime.method_36 as (arg0: class_126, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_223
        );
    }

    // 789 obf: bootstrap.dm._jc
    method_135(): void {
        if (this.glTextureId !== -1) {
            this.field_259.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            for (let var1 = 0; var1 < 6; var1++) {
                (
                    globalThis as typeof globalThis & { ArrayBufferRecycler: { method_170: (arg0: ArrayBuffer) => void } }
                ).ArrayBufferRecycler.method_170(this.field_853![var1]);
            }
            this.field_853 = undefined;
        }
    }

    // 789 obf: bootstrap.dm._eun
    method_162(): number {
        return this.field_261;
    }

    // 789 obf: bootstrap.dm._bqg
    method_182(): void {
        const var1 = this.field_259.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_259.bindTexture(TextureUnits.field_243, this.glTextureId, var1.TEXTURE_CUBE_MAP);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_262);
        for (let var2 = 0; var2 < 6; var2++) {
            const var3 = new Uint8Array(this.field_853![var2]);
            this.field_261 += this.field_853![var2].byteLength;
            var1.texImage2D(
                var1.TEXTURE_CUBE_MAP_POSITIVE_X + var2,
                0,
                var1.RGBA,
                this.width,
                this.height,
                0,
                var1.RGBA,
                var1.UNSIGNED_BYTE,
                var3
            );
        }
        if (this.filter) {
            var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MAG_FILTER, var1.LINEAR);
        } else {
            (
                globalThis as typeof globalThis & {
                    field_259: { gl: { texParameteri: (arg0: number, arg1: number, arg2: number) => void } };
                }
            ).field_259.gl.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MAG_FILTER, var1.NEAREST);
        }
        if (this.mipmap) {
            var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MIN_FILTER, var1.LINEAR_MIPMAP_NEAREST);
            var1.generateMipmap(var1.TEXTURE_CUBE_MAP);
        } else if (this.filter) {
            var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MIN_FILTER, var1.LINEAR);
        } else {
            var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MIN_FILTER, var1.NEAREST);
        }

        var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_WRAP_S, var1.CLAMP_TO_EDGE);
        var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_WRAP_T, var1.CLAMP_TO_EDGE);
        this.field_853 = undefined;
    }

    // 789 obf: bootstrap.dm._eup
    method_178(): number {
        if (this.glTextureId === -1) {
            throw new Error('697 ');
        }
        return this.glTextureId;
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
