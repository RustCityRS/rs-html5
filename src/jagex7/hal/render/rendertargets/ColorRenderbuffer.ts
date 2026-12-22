// 858 bootstrap.bet (module 304)
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';
export class ColorRenderbuffer extends RenderResource {
    declare rt7Core: any;
    declare gl: any;
    declare floatTexels: any;
    declare width: any;
    declare height: any;
    declare colorTexture: any;
    constructor(params) {
        super();
        this.init(params);
        this.initRenderResource(RenderResourceTracker.TYPE_FRAMEBUFFER);
    }
    init(params) {
        if (params.rt7Core !== undefined && params.floatTexels !== undefined && params.width !== undefined && params.height !== undefined) {
            this.rt7Core = params.rt7Core;
            this.gl = this.rt7Core.gl;
            this.floatTexels = params.floatTexels;
            this.width = params.width;
            this.height = params.height;
            this.colorTexture = this.createColorTexture();
        } else if (params.reuseColor !== undefined) {
            this.colorTexture = params.reuseColor;
            this.rt7Core = this.colorTexture.rt7Core;
            this.gl = this.rt7Core.gl;
            this.floatTexels = this.colorTexture.floatTexels;
            this.width = this.colorTexture.width;
            this.height = this.colorTexture.height;
        } else {
            throw new Error('990 ');
        }
    }
    destroy() {
        if (this.colorTexture !== undefined) {
            this.colorTexture.decRefCount();
            this.colorTexture = undefined;
        }
    }
    isFloatTexture() {
        return this.floatTexels;
    }
    getWidth() {
        return this.width;
    }
    getHeight() {
        return this.height;
    }
    getColorTexture() {
        return this.colorTexture;
    }
    attachRenderbuffer() {
        this.incRefCount();
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.getTextureId(),
                0
            );
        }
    }
    detachRenderbuffer() {
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
        this.decRefCount();
    }
    createColorTexture() {
        const colorTexture = new Texture2D(this.rt7Core, this.width, this.height, null, false, true, true, this.floatTexels, false);
        colorTexture.uploadState();
        colorTexture.incRefCount();
        return colorTexture;
    }
    resetColorTexture() {
        this.setColorTexture(this.createColorTexture());
    }
    setColorTexture(colorTexture) {
        if (this.colorTexture !== undefined) {
            this.colorTexture.decRefCount();
        }
        this.colorTexture = colorTexture;
        if (this.colorTexture !== undefined) {
            this.colorTexture.incRefCount();
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.getTextureId(),
                0
            );
        } else {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
    }
    getFboMemoryUsage() {
        if (this.colorTexture !== undefined) {
            return this.colorTexture.getTexMemoryUsage();
        }
        return 0;
    }
}
