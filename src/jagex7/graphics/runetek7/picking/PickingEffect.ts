// 858 f.dnp, g.eug, bootstrap.bvh (module 106)
import { Effect } from '../effects/Effect';
import { EffectId } from '../effects/EffectId';
export function PickingEffect(c) {
    let e = null;
    let rt7Core;
    if (c.rt7Core !== undefined) {
        e = Effect({
            member526: EffectId.member505
        });
        rt7Core = c.rt7Core;
    } else {
        throw new Error('941 ');
    }
    let i, g;
    let h = null;
    e.member908 = function () {
        return h;
    };
    let d = null;
    e.member909 = function () {
        return d;
    };
    const b = new Float32Array([0, 0, 0]);
    e.member910 = function () {
        b[0]++;
        if (b[0] === 255) {
            b[0] = 0;
            b[1]++;
            if (b[1] === 255) {
                b[1] = 0;
                b[2]++;
            }
        }
        return b;
    };
    e.enableInner = function () {};
    e.disableInner = function () {
        e.clearInner();
    };
    e.clearInner = function () {
        h.decRefCount();
        h = null;
    };
    e.member583 = function () {};
    e.member519 = function (k) {
        if (!e.isEnabled()) {
            throw new Error('942 ');
        }
        i = Math.floor(rt7Core.viewportWidth / 4);
        g = Math.floor(rt7Core.viewportHeight / 4);
        if (h === null || h.getWidth() !== i || h.getHeight() !== g) {
            if (h !== null) {
                h.decRefCount();
            }
            h = rt7Core.createTexture(i, g, true, false, false);
            h.incRefCount();
            d = new Uint8Array(i * g * 4);
        }
        rt7Core.bindOnscreenFramebuffer(h);
        rt7Core.setViewport(0, 0, h.getWidth(), h.getHeight());
        rt7Core.gl.clear(rt7Core.gl.COLOR_BUFFER_BIT | rt7Core.gl.DEPTH_BUFFER_BIT);
        b[0] = 0;
        b[1] = 0;
        b[2] = 0;
    };
    e.member521 = function () {
        if (!e.isEnabled()) {
            throw new Error('943 ');
        }
        rt7Core.gl.readPixels(0, 0, i, g, rt7Core.gl.RGBA, rt7Core.gl.UNSIGNED_BYTE, d);
        rt7Core.bindOnscreenFramebuffer(null);
    };
    e.member911 = function () {
        if (h === null) {
            return null;
        } else {
            return h.getColorTexture();
        }
    };
    c = undefined;
    return e;
}
