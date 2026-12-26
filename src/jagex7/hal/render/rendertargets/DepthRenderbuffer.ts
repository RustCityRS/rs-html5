import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 789 obf: bootstrap.mw
export class DepthRenderbuffer {
    // 789 obf: bootstrap.mw._bne
    field_1086: unknown;
    // 789 obf: bootstrap.mw._bj
    field_259!: { gl: WebGLRenderingContext; method_592: () => boolean };
    // 789 obf: bootstrap.mw.gl
    gl!: WebGLRenderingContext;
    // 789 obf: bootstrap.mw._ehz
    floatTexels!: boolean;
    // 789 obf: bootstrap.mw.width
    width!: number;
    // 789 obf: bootstrap.mw.height
    height!: number;
    // 789 obf: bootstrap.mw._lyn
    field_1343: unknown;
    // 789 obf: bootstrap.mw._lyo
    field_1344: unknown;
    // 789 obf: bootstrap.mw._mdm
    field_1345!: number;
    // 789 obf: bootstrap.mw._mdn
    field_1346!: number;
    // 789 obf: bootstrap.mw._mdo
    field_1347: WebGLRenderbuffer | null | undefined;
    // 789 obf: bootstrap.mw._eum
    field_263: Texture2D | undefined;
    // 789 obf: bootstrap.bim._eun
    method_162!: typeof RenderResource.prototype.method_162;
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
    // 789 obf: bootstrap.bim._jwz
    field_233: number | undefined;
    // 789 obf: bootstrap.bim._jxb
    field_234!: number;
    // 789 obf: bootstrap.bim._frx
    field_235!: number;
    // 789 obf: bootstrap.bim._jxc
    field_236!: boolean;

    // 789 obf: bootstrap.mw.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259: { gl: WebGLRenderingContext; method_592: () => boolean };
        // 789 obf: bootstrap._ehz
        floatTexels: boolean;
        // 789 obf: bootstrap._lyn
        field_1343: boolean;
        // 789 obf: bootstrap._lyo
        field_1344: boolean;
        // 789 obf: bootstrap.width
        width: number;
        // 789 obf: bootstrap.height
        height: number;
    }) {
        this.method_27(arg0);
        (BrowserRuntime.method_36 as (arg0: DepthRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_224
        );
    }

    // 789 obf: bootstrap.mw._bi
    method_27(arg0: {
        // 789 obf: bootstrap._bj
        field_259: { gl: WebGLRenderingContext; method_592: () => boolean };
        // 789 obf: bootstrap._ehz
        floatTexels: boolean;
        // 789 obf: bootstrap._lyn
        field_1343: boolean;
        // 789 obf: bootstrap._lyo
        field_1344: boolean;
        // 789 obf: bootstrap.width
        width: number;
        // 789 obf: bootstrap.height
        height: number;
    }): void {
        if (arg0.field_259 !== undefined && arg0.floatTexels !== undefined && arg0.field_1343 !== undefined && arg0.field_1344 != undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_259 = arg0.field_259;
            this.gl = this.field_259.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.field_1343 = arg0.field_1343;
            this.field_1344 = arg0.field_1344;
            if (this.field_1343 && this.field_1344) {
                this.field_1345 = this.gl.DEPTH_STENCIL_ATTACHMENT;
                this.field_1346 = this.gl.DEPTH_STENCIL;
            } else if (this.field_1343) {
                this.field_1345 = this.gl.DEPTH_ATTACHMENT;
                this.field_1346 = this.gl.DEPTH_COMPONENT16;
            } else if (this.field_1344) {
                this.field_1345 = this.gl.STENCIL_ATTACHMENT;
                this.field_1346 = this.gl.STENCIL_INDEX8;
            } else {
                throw new Error('911 ');
            }

            if (this.field_259.method_592() && !this.field_1344) {
                this.field_263 = new (
                    Texture2D as (new (
                        arg0: { gl: WebGLRenderingContext; method_592: () => boolean },
                        arg1: number,
                        arg2: number,
                        arg3: null,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: boolean,
                        arg7: boolean,
                        arg8: boolean
                    ) => Texture2D) &
                        typeof Texture2D
                )(this.field_259, this.width, this.height, null, false, true, true, this.floatTexels, true);
                this.field_263.method_182();
                this.field_263.method_166();
            } else {
                this.field_1347 = this.gl.createRenderbuffer();
                this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.field_1347);
                this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.field_1346, this.width, this.height);
            }
        } else {
            throw new Error('912 ');
        }
    }

    // 789 obf: bootstrap.mw._jc
    method_135(): void {
        if (this.field_1347 !== undefined) {
            this.gl.deleteRenderbuffer(this.field_1347);
            this.field_1347 = undefined;
        }
        if (this.field_263 !== undefined) {
            this.field_263.method_167();
            this.field_263 = undefined;
        }
    }

    // 789 obf: bootstrap.mw._eie
    method_179(): boolean {
        return this.floatTexels;
    }

    // 789 obf: bootstrap.mw._eif
    getWidth(): number {
        return this.width;
    }

    // 789 obf: bootstrap.mw._eih
    getHeight(): number {
        return this.height;
    }

    // 789 obf: bootstrap.mw._mdp
    method_1310(): WebGLRenderbuffer | null | undefined {
        return this.field_1347;
    }

    // 789 obf: bootstrap.mw._mdr
    method_591(): Texture2D | undefined {
        return this.field_263;
    }

    // 789 obf: bootstrap.mw._eij
    method_1305(): void {
        this.method_166();
        if (this.field_263 !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, this.field_263.method_178(), 0);
        } else if (this.field_1347 !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.field_1345, this.gl.RENDERBUFFER, this.field_1347);
        }
    }

    // 789 obf: bootstrap.mw._eik
    method_1306(): void {
        if (this.field_263 !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, null, 0);
        } else if (this.field_1347 !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.field_1345, this.gl.RENDERBUFFER, null);
        }

        this.method_167();
    }

    // 789 obf: bootstrap.mw._eiq
    method_164(): number {
        if (this.field_263 !== undefined) {
            return this.field_263.method_162();
        } else if (this.field_1343 && this.field_1344) {
            return this.width * this.height * 3;
        } else if (this.field_1343) {
            return this.width * this.height * 2;
        } else if (this.field_1344) {
            return this.width * this.height;
        }

        return 0;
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
