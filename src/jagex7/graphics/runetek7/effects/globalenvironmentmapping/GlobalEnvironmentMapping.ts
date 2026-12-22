// 858 f.dww, g.few, bootstrap.bgr (module 119)
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
export function GlobalEnvironmentMapping(b) {
    let c = null;
    let gl;
    let d = undefined;
    if (b.rt7Core !== undefined) {
        c = Effect({
            member526: EffectId.member501
        });
        gl = b.rt7Core;
    } else {
        throw new Error('932 ');
    }
    c.clearInner = function () {
        d = undefined;
    };
    c.member583 = function () {};
    c.member1005 = function (g) {
        if (d !== undefined) {
            d.decRefCount();
        }
        d = g;
        if (d !== undefined) {
            d.incRefCount();
        }
    };
    c.bind = function (g) {
        if (c.isEnabled() && d !== undefined) {
            var h = gl.bindTexture(TextureUnits.member501, d.getTextureId(), gl.gl.TEXTURE_CUBE_MAP);
            g.setUniform(ShaderElement.member188, h);
        } else {
            var h = gl.bindTexture(TextureUnits.member501, undefined, gl.gl.TEXTURE_CUBE_MAP);
            g.setUniform(ShaderElement.member188, h);
        }
    };
    b = undefined;
    return c;
}
