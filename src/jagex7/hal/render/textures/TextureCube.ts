// 858 f.dxw, g.eub, bootstrap.fa (module 153)
import { ArrayBufferRecycler } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';
export class TextureCube extends RenderResource {
    declare rt7Core: any;
    declare member1542: any;
    declare width: any;
    declare height: any;
    declare glTextureId: number;
    declare textureMemoryUsage: number;
    declare mipmap: boolean;
    declare filter: boolean;
    declare flipY: boolean;
    constructor(rt7Core, width, height, d, mipmap, filter?: any, flipY?: any) {
        super();
        if (rt7Core === undefined || width === undefined || height === undefined || d === undefined) {
            throw new Error('1130 ');
        }
        this.rt7Core = rt7Core;
        if (d.byteLength !== width * height * 6 * 4) {
            throw new Error('1131 ');
        }
        this.member1542 = d;
        this.width = width;
        this.height = height;
        this.glTextureId = -1;
        this.textureMemoryUsage = 0;
        this.mipmap = true;
        if (mipmap !== undefined) {
            this.mipmap = mipmap;
        }
        if (this.mipmap && this.width !== this.height) {
            throw new Error('1132 ');
        }
        this.filter = true;
        if (filter !== undefined) {
            this.filter = filter;
        }
        this.flipY = false;
        if (flipY !== undefined) {
            this.flipY = flipY;
        }
        this.initRenderResource(RenderResourceTracker.member64);
    }
    destroy() {
        if (this.glTextureId !== -1) {
            this.rt7Core.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler.member489(this.member1542);
            this.member1542 = undefined;
        }
    }
    getTexMemoryUsage() {
        return this.textureMemoryUsage;
    }
    uploadState() {
        const gl = this.rt7Core.gl;
        this.glTextureId = gl.createTexture();
        this.rt7Core.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, gl.TEXTURE_CUBE_MAP);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, this.flipY);
        const d = this.member1542.byteLength / 6;
        for (let b = 0; b < 6; b++) {
            const c = new Uint8Array(this.member1542, d * b, d);
            this.textureMemoryUsage += d;
            gl.texImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X + b, 0, gl.RGBA, this.width, this.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, c);
        }
        if (this.filter) {
            gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        } else {
            gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        }
        if (this.mipmap) {
            gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_NEAREST);
            gl.generateMipmap(gl.TEXTURE_CUBE_MAP);
        } else if (this.filter) {
            gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        } else {
            gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        }
        gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        this.member1542 = undefined;
    }
    getTextureId() {
        if (this.glTextureId === -1) {
            throw new Error('1133 ');
        }
        return this.glTextureId;
    }
}
