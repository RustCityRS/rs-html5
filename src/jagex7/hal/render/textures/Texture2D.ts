// 858 f.dps, g.erp, bootstrap.vr (module 76)
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { ArrayBufferRecycler } from '../../../core/memory/ArrayBufferRecycler';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';
export class Texture2D extends RenderResource {
    declare rt7Core: any;
    declare rgba: any;
    declare width: any;
    declare height: any;
    declare glTextureId: number;
    declare textureMemoryUsage: number;
    declare flipY: boolean;
    declare mipmap: boolean;
    declare filter: boolean;
    declare floatTexels: boolean;
    declare mipmapsDirty: boolean;
    declare depthTexture: any;
    declare member547: any;
    constructor(rt7Core, width, height, rgba, mipmap, filter?: any, flipY?: any, floatTexels?: any, depthTexture?: any) {
        super();
        if (rt7Core === undefined || width === undefined || height === undefined || rgba === undefined) {
            throw new Error('1010 ');
        }
        this.rt7Core = rt7Core;
        this.rgba = rgba;
        this.width = width;
        this.height = height;
        this.glTextureId = -1;
        this.textureMemoryUsage = 0;
        this.flipY = true;
        if (flipY !== undefined) {
            this.flipY = flipY;
        }
        this.mipmap = true;
        if (mipmap !== undefined) {
            this.mipmap = mipmap;
        }
        if (this.width !== this.height && this.mipmap) {
            throw new Error('1011 ');
        }
        this.filter = true;
        if (filter !== undefined) {
            this.filter = filter;
        }
        this.floatTexels = false;
        if (floatTexels !== undefined) {
            this.floatTexels = floatTexels;
        }
        if (this.floatTexels && !this.rt7Core.isTextureFloatSupported()) {
            throw new Error('1012 ');
        }
        this.mipmapsDirty = false;
        if (depthTexture === undefined) {
            depthTexture = false;
        }
        this.depthTexture = depthTexture;
        if (this.rgba === undefined) {
            this.mipmap = false;
            this.flipY = false;
        }
        this.initRenderResource(RenderResourceTracker.member63);
    }
    destroy() {
        if (this.glTextureId !== -1) {
            this.rt7Core.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler.member489(this.rgba);
            this.rgba = null;
        }
    }
    getTexMemoryUsage() {
        return this.textureMemoryUsage;
    }
    getData() {
        return this.rgba;
    }
    getWidth() {
        return this.width;
    }
    getHeight() {
        return this.height;
    }
    getTextureId() {
        if (this.glTextureId === -1) {
            throw new Error('1013 ');
        }
        return this.glTextureId;
    }
    isFloatTexture() {
        return this.floatTexels;
    }
    isMipmapsDirty() {
        return this.mipmapsDirty;
    }
    member561() {
        if (this.member547 === undefined) {
            this.member547 = this.rt7Core.member562(this.width, this.height, this.rgba);
        }
        return this.member547;
    }
    uploadState(c?: any) {
        if (this.rt7Core.gl === undefined) {
            return;
        }
        const gl = this.rt7Core.gl;
        this.glTextureId = gl.createTexture();
        this.rt7Core.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, gl.TEXTURE_2D);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, this.flipY);
        if (!this.depthTexture) {
            let b = null;
            if (this.rgba !== null) {
                this.textureMemoryUsage = this.rgba.byteLength;
                if (this.floatTexels) {
                    b = new Float32Array(this.rgba);
                } else {
                    b = new Uint8Array(this.rgba);
                }
            }
            var d;
            if (this.floatTexels) {
                d = gl.FLOAT;
            } else {
                d = gl.UNSIGNED_BYTE;
            }
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, this.width, this.height, 0, gl.RGBA, d, b);
            if (this.filter) {
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            } else {
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
            }
            if (this.mipmap) {
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, this.filter ? gl.LINEAR_MIPMAP_LINEAR : gl.NEAREST_MIPMAP_NEAREST);
                gl.hint(gl.GENERATE_MIPMAP_HINT, gl.NICEST);
                gl.generateMipmap(gl.TEXTURE_2D);
            } else if (this.filter) {
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            } else {
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
            }
            if (this.rt7Core.member564() && this.rt7Core.getTextureAnistropicFilter()) {
                gl.texParameterf(gl.TEXTURE_2D, this.rt7Core.member566().TEXTURE_MAX_ANISOTROPY_EXT, this.rt7Core.member567());
            }
        } else {
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT, this.width, this.height, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        }
        this.setFilterAnistropic(false);
        if (c !== undefined) {
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, c);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, c);
        } else {
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        }
        this.rgba = null;
    }
    updateRegion(x, y, width, height, regenerateMipmaps: boolean, pixels) {
        if (this.rt7Core.gl !== undefined) {
            if (this.glTextureId === -1) {
                throw new Error('1014 ');
            }
            const gl = this.rt7Core.gl;
            var pixelType;
            if (this.floatTexels) {
                pixelType = gl.FLOAT;
            } else {
                pixelType = gl.UNSIGNED_BYTE;
            }
            this.rt7Core.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, gl.TEXTURE_2D);
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, this.flipY);
            gl.texSubImage2D(gl.TEXTURE_2D, 0, x, y, width, height, gl.RGBA, pixelType, pixels);
            if (this.mipmap) {
                this.mipmapsDirty = true;
                if (regenerateMipmaps) this.generateMipmaps();
            }
        } else {
            const b = new Uint32Array(this.rgba);
            const g = new Uint32Array(pixels.buffer);
            for (let i = 0; i < height; i++) {
                let c = i;
                if (this.flipY) {
                    c = height - i - 1;
                }
                for (let e = 0; e < width; e++) {
                    b[x + e + (y + i) * this.width] = g[e + c * width];
                }
            }
            this.member547 = undefined;
        }
    }
    generateMipmaps() {
        if (this.mipmapsDirty && this.mipmap) {
            const gl = this.rt7Core.gl;
            this.rt7Core.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, gl.TEXTURE_2D);
            gl.hint(gl.GENERATE_MIPMAP_HINT, gl.NICEST);
            gl.generateMipmap(gl.TEXTURE_2D);
            this.mipmapsDirty = false;
        }
    }
    setFilterAnistropic(bind) {
        if (!this.rt7Core.getTextureAnistropicFilter()) {
            return;
        }
        if (bind) {
            this.rt7Core.bindTexture(TextureUnits.TEXTURE_OPS, this.getTextureId(), this.rt7Core.gl.TEXTURE_2D);
        }
        const maxAnisotropy = this.rt7Core.member564() ? this.rt7Core.getMaxAnisotropy() : 1;
        this.rt7Core.gl.texParameterf(this.rt7Core.gl.TEXTURE_2D, this.rt7Core.member566().TEXTURE_MAX_ANISOTROPY_EXT, maxAnisotropy);
    }
}
