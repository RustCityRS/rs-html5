import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 854 obf: bootstrap.xl
export class DepthRenderbuffer {
    // 854 obf: bootstrap.xl._bns
    field_924: unknown;
    // 854 obf: bootstrap.xl._bi
    field_261!: { gl: WebGLRenderingContext; method_624: () => boolean };
    // 854 obf: bootstrap.xl.gl
    gl!: WebGLRenderingContext;
    // 854 obf: bootstrap.xl._eih
    floatTexels!: boolean;
    // 854 obf: bootstrap.xl.width
    width!: number;
    // 854 obf: bootstrap.xl.height
    height!: number;
    // 854 obf: bootstrap.xl._mjd
    field_1349: unknown;
    // 854 obf: bootstrap.xl._mjf
    field_1350: unknown;
    // 854 obf: bootstrap.xl._mnd
    field_1351!: number;
    // 854 obf: bootstrap.xl._mne
    field_1352!: number;
    // 854 obf: bootstrap.xl._mng
    field_1353: WebGLRenderbuffer | null | undefined;
    // 854 obf: bootstrap.xl._evc
    field_440: Texture2D | undefined;
    // 854 obf: bootstrap.fw._evd
    method_297!: typeof RenderResource.prototype.method_297;
    // 854 obf: bootstrap.fw._fui
    method_300!: typeof RenderResource.prototype.method_300;
    // 854 obf: bootstrap.fw._kfe
    method_129!: typeof RenderResource.prototype.method_129;
    // 854 obf: bootstrap.fw._kfg
    method_128!: typeof RenderResource.prototype.method_128;
    // 854 obf: bootstrap.fw._kfh
    method_301!: typeof RenderResource.prototype.method_301;
    // 854 obf: bootstrap.fw._boi
    method_298!: typeof RenderResource.prototype.method_298;
    // 854 obf: bootstrap.fw._kfb
    field_433: number | undefined;
    // 854 obf: bootstrap.fw._kfc
    field_434!: number;
    // 854 obf: bootstrap.fw._ftn
    field_435!: number;
    // 854 obf: bootstrap.fw._kfd
    field_436!: boolean;

    // 854 obf: bootstrap.xl.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261: { gl: WebGLRenderingContext; method_624: () => boolean };
        // 854 obf: bootstrap._eih
        floatTexels: boolean;
        // 854 obf: bootstrap._mjd
        field_1349: boolean;
        // 854 obf: bootstrap._mjf
        field_1350: boolean;
        // 854 obf: bootstrap.width
        width: number;
        // 854 obf: bootstrap.height
        height: number;
    }) {
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: DepthRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_424
        );
    }

    // 854 obf: bootstrap.xl._bg
    method_1(arg0: {
        // 854 obf: bootstrap._bi
        field_261: { gl: WebGLRenderingContext; method_624: () => boolean };
        // 854 obf: bootstrap._eih
        floatTexels: boolean;
        // 854 obf: bootstrap._mjd
        field_1349: boolean;
        // 854 obf: bootstrap._mjf
        field_1350: boolean;
        // 854 obf: bootstrap.width
        width: number;
        // 854 obf: bootstrap.height
        height: number;
    }): void {
        if (arg0.field_261 !== undefined && arg0.floatTexels !== undefined && arg0.field_1349 !== undefined && arg0.field_1350 != undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_261 = arg0.field_261;
            this.gl = this.field_261.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.field_1349 = arg0.field_1349;
            this.field_1350 = arg0.field_1350;
            if (this.field_1349 && this.field_1350) {
                this.field_1351 = this.gl.DEPTH_STENCIL_ATTACHMENT;
                this.field_1352 = this.gl.DEPTH_STENCIL;
            } else if (this.field_1349) {
                this.field_1351 = this.gl.DEPTH_ATTACHMENT;
                this.field_1352 = this.gl.DEPTH_COMPONENT16;
            } else if (this.field_1350) {
                this.field_1351 = this.gl.STENCIL_ATTACHMENT;
                this.field_1352 = this.gl.STENCIL_INDEX8;
            } else {
                throw new Error('1480 ');
            }

            if (this.field_261.method_624() && !this.field_1350) {
                this.field_440 = new (
                    Texture2D as (new (
                        arg0: { gl: WebGLRenderingContext; method_624: () => boolean },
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
                )(this.field_261, this.width, this.height, null, false, true, true, this.floatTexels, true);
                this.field_440.method_315();
                this.field_440.method_129();
            } else {
                this.field_1353 = this.gl.createRenderbuffer();
                this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.field_1353);
                this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.field_1352, this.width, this.height);
            }
        } else {
            throw new Error('1481 ');
        }
    }

    // 854 obf: bootstrap.xl._jl
    method_302(): void {
        if (this.field_1353 !== undefined) {
            this.gl.deleteRenderbuffer(this.field_1353);
            this.field_1353 = undefined;
        }
        if (this.field_440 !== undefined) {
            this.field_440.method_128();
            this.field_440 = undefined;
        }
    }

    // 854 obf: bootstrap.xl._eik
    method_312(): boolean {
        return this.floatTexels;
    }

    // 854 obf: bootstrap.xl._eil
    getWidth(): number {
        return this.width;
    }

    // 854 obf: bootstrap.xl._eim
    getHeight(): number {
        return this.height;
    }

    // 854 obf: bootstrap.xl._mnh
    method_1270(): WebGLRenderbuffer | null | undefined {
        return this.field_1353;
    }

    // 854 obf: bootstrap.xl._mni
    method_625(): Texture2D | undefined {
        return this.field_440;
    }

    // 854 obf: bootstrap.xl._eiq
    method_1261(): void {
        this.method_129();
        if (this.field_440 !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, this.field_440.method_130(), 0);
        } else if (this.field_1353 !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.field_1351, this.gl.RENDERBUFFER, this.field_1353);
        }
    }

    // 854 obf: bootstrap.xl._eis
    method_1262(): void {
        if (this.field_440 !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, null, 0);
        } else if (this.field_1353 !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.field_1351, this.gl.RENDERBUFFER, null);
        }

        this.method_128();
    }

    // 854 obf: bootstrap.xl._eiz
    method_299(): number {
        if (this.field_440 !== undefined) {
            return this.field_440.method_297();
        } else if (this.field_1349 && this.field_1350) {
            return this.width * this.height * 3;
        } else if (this.field_1349) {
            return this.width * this.height * 2;
        } else if (this.field_1350) {
            return this.width * this.height;
        }

        return 0;
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
