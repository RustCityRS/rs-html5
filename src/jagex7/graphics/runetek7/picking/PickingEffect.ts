// 858 f.dnp, g.eug, bootstrap.bvh (module 106)
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { RT7Core } from '../RT7Core';
import { Effect, type EffectParameters, type EffectContext } from '../effects/Effect';
import { EffectId } from '../effects/EffectId';

export class PickingEffect extends Effect {
    private readonly rt7Core: typeof RT7Core;

    private i: number;
    private g: number;
    private h: Framebuffer | null = null;
    private d: Uint8Array | null = null;

    private readonly b = new Float32Array([0, 0, 0]);

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.member505
        });
        this.rt7Core = options.rt7Core;
    }

    member908() {
        return this.h;
    }

    member909() {
        return this.d;
    }

    member910() {
        this.b[0]++;
        if (this.b[0] === 255) {
            this.b[0] = 0;
            this.b[1]++;
            if (this.b[1] === 255) {
                this.b[1] = 0;
                this.b[2]++;
            }
        }
        return this.b;
    }

    enableInner() {}

    disableInner() {
        this.clearInner();
    }

    clearInner() {
        this.h.decRefCount();
        this.h = null;
    }

    member583() {}

    beginInner(k: EffectContext) {
        if (!this.isEnabled()) {
            throw new Error('942 ');
        }
        this.i = Math.floor(this.rt7Core.viewportWidth / 4);
        this.g = Math.floor(this.rt7Core.viewportHeight / 4);
        if (this.h === null || this.h.getWidth() !== this.i || this.h.getHeight() !== this.g) {
            if (this.h !== null) {
                this.h.decRefCount();
            }
            this.h = this.rt7Core.createTexture(this.i, this.g, true, false, false);
            this.h.incRefCount();
            this.d = new Uint8Array(this.i * this.g * 4);
        }
        this.rt7Core.bindOnscreenFramebuffer(this.h);
        this.rt7Core.setViewport(0, 0, this.h.getWidth(), this.h.getHeight());
        this.rt7Core.gl.clear(this.rt7Core.gl.COLOR_BUFFER_BIT | this.rt7Core.gl.DEPTH_BUFFER_BIT);
        this.b[0] = 0;
        this.b[1] = 0;
        this.b[2] = 0;
    }

    endInner() {
        if (!this.isEnabled()) {
            throw new Error('943 ');
        }
        this.rt7Core.gl.readPixels(0, 0, this.i, this.g, this.rt7Core.gl.RGBA, this.rt7Core.gl.UNSIGNED_BYTE, this.d);
        this.rt7Core.bindOnscreenFramebuffer(null);
    }

    member911() {
        if (this.h === null) {
            return null;
        } else {
            return this.h.getColorTexture();
        }
    }
}
