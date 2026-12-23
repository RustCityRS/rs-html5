// 858 f.doy, g.ewt, bootstrap.zg (module 52)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';
import { ShaderElement } from '../../ShaderElement';

export class TerrainVS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let d = '';
        d += 'precision mediump float;\n';
        if (b.isEnabled(EffectType.member96)) {
            d += 'attribute vec3 aVertexPosition;\n';
            d += 'attribute vec3 _hn;\n';
            d += 'uniform mat4 uModelMatrix;\n';
            d += 'uniform mat4 uViewMatrix;\n';
            d += 'uniform mat4 uProjectionMatrix;\n';
            if (b.isEnabled(EffectType.member88) || b.isEnabled(EffectType.member89)) {
                d += 'uniform mat3 _f;\n';
            }
            if (b.isEnabled(EffectType.member107)) {
                d += 'uniform float _eo;\n';
            }
            if (b.isEnabled(EffectType.member108)) {
                d += 'uniform float _eq;\n';
            }
            d += 'varying vec4 _lc;\n';
            d += 'void main(void) {\n';
            d += 'vec4 _pt=uModelMatrix*vec4(aVertexPosition,1.0);\n';
            if (b.isEnabled(EffectType.member107)) {
                d += '_pt.y=clamp(_pt.y,_eo,999999.99);\n';
            }
            if (b.isEnabled(EffectType.member108)) {
                d += '_pt.y=clamp(_pt.y,-999999.99,_eq);\n';
            }
            d += '_pt=uProjectionMatrix*uViewMatrix*_pt;\n';
            d += '_lc.xyz=_f*_hn;\n';
            d += '_lc=uViewMatrix*_lc;\n';
            d += '_lc.w=_pt.z/_pt.w;\n';
            d += 'gl_Position=_pt;\n';
            d += '}\n';
        } else {
            d += 'attribute vec3 aVertexPosition;\n';
            if (b.isEnabled(EffectType.member109)) {
                d += 'attribute vec4 _ho;\n';
            }
            if (b.isEnabled(EffectType.member88) || b.isEnabled(EffectType.member89)) {
                d += 'attribute vec3 _hn;\n';
            }
            if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
                d += 'attribute vec4 _hx;\n';
                d += 'attribute vec4 _ib;\n';
                d += 'attribute vec4 _ie;\n';
                d += 'attribute vec3 _hu;\n';
            }
            if (b.isEnabled(EffectType.member101)) {
                d += 'attribute vec4 _ik;\n';
            }
            if (!b.isEnabled(EffectType.member117) && !b.isEnabled(EffectType.member110) && b.isEnabled(EffectType.LIGHT_SCATTERING)) {
                d += 'uniform vec3 uCameraPosition;\n';
                d += 'uniform vec3 _o;\n';
            }
            d += 'uniform mat4 uModelMatrix;\n';
            d += 'uniform mat4 uViewMatrix;\n';
            d += 'uniform mat4 uProjectionMatrix;\n';
            if (b.isEnabled(EffectType.member88) || b.isEnabled(EffectType.member89)) {
                d += 'uniform mat3 _f;\n';
            }
            if (b.isEnabled(EffectType.member109)) {
                d += 'uniform vec4 _fo;\n';
            }
            if (b.isEnabled(EffectType.member107)) {
                d += 'uniform float _eo;\n';
            }
            if (b.isEnabled(EffectType.member108)) {
                d += 'uniform float _eq;\n';
            }
            if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
                d += LightScatteringEffectShader.buildVSUniforms(b);
            }
            if (b.isEnabled(EffectType.member109)) {
                d += 'varying vec4 vVertexAlbedo;\n';
            }
            let c = false;
            if (b.isEnabled(EffectType.member89)) {
                c = true;
            }
            if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
                d += 'varying mat4 vTextureMeta;\n';
            }
            if (b.isEnabled(EffectType.member101)) {
                d += 'varying vec4 _pv;\n';
            }
            if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
                d += LightScatteringEffectShader.buildVaryings(b);
            }
            let e = false;
            if (b.isEnabled(EffectType.SHADOW_MAP)) {
                e = true;
            }
            if (c || e) {
                d += 'varying vec3 _lc;\n';
                d += 'varying vec4 _pw;\n';
            }
            if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
                d += LightScatteringEffectShader.buildVSFunctions(b);
            }
            d += 'void main(void) {\n';
            d += 'vec4 _pt=uModelMatrix*vec4(aVertexPosition,1.0);\n';
            if (b.isEnabled(EffectType.member89)) {
                d += '_lc=_f*_hn;\n';
                d += '_pw.xyz=_pt.xyz;\n';
            }
            if (b.isEnabled(EffectType.member109)) {
                d += 'vVertexAlbedo=_ho;\n';
                d += 'vVertexAlbedo+=_fo;\n';
            }
            if (b.isEnabled(EffectType.member107)) {
                d += '_pt.y=clamp(_pt.y,_eo,999999.99);\n';
            }
            if (b.isEnabled(EffectType.member108)) {
                d += '_pt.y=clamp(_pt.y,-999999.99,_eq);\n';
            }
            d += 'gl_Position=uProjectionMatrix*uViewMatrix*_pt;\n';
            if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
                d += 'vTextureMeta=mat4(_hx,_ib,_ie,vec4(_hu,0));\n';
            }
            if (b.isEnabled(EffectType.member101)) {
                d += '_pv=_ik/256.0;\n';
            }
            if (!b.isEnabled(EffectType.member117) && !b.isEnabled(EffectType.member110) && b.isEnabled(EffectType.LIGHT_SCATTERING)) {
                d += 'vec3 fragDirection=_pw.xyz-uCameraPosition;\n';
                d += 'ComputeInOutScattering(fragDirection, length(fragDirection), _o, vOutScattering, vInScattering);\n';
            }
            if (b.isEnabled(EffectType.member110)) {
                d += 'const float _pn=-1.0;\n';
                d += 'gl_Position.z=max(_pn, gl_Position.z);\n';
            }
            if (b.isEnabled(EffectType.SHADOW_MAP)) {
                d += 'float worldDistance=length(uViewMatrix*_pt);\n';
                d += '_pw.w=worldDistance;\n';
            }
            d += '}\n';
        }
        return d;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.aVertexPosition);
        if (!b.isEnabled(EffectType.member96) && b.isEnabled(EffectType.member109)) {
            c.push(ShaderElement.member265);
        }
        if (b.isEnabled(EffectType.member96) || b.isEnabled(EffectType.member88) || b.isEnabled(EffectType.member89)) {
            c.push(ShaderElement.member264);
        }
        if (!b.isEnabled(EffectType.member96)) {
            if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
                c.push(ShaderElement.uTextureAtlas);
                c.push(ShaderElement.member272);
                c.push(ShaderElement.member274);
                c.push(ShaderElement.member268);
            }
            if (b.isEnabled(EffectType.member101)) {
                c.push(ShaderElement.member278);
            }
        }
        if (
            !b.isEnabled(EffectType.member96) &&
            !b.isEnabled(EffectType.member117) &&
            !b.isEnabled(EffectType.member110) &&
            b.isEnabled(EffectType.LIGHT_SCATTERING)
        ) {
            c.push(ShaderElement.uCameraPosition);
            c.push(ShaderElement.member150);
        }
        c.push(ShaderElement.uViewMatrix);
        c.push(ShaderElement.uModelMatrix);
        c.push(ShaderElement.uProjectionMatrix);
        if (b.isEnabled(EffectType.member96) || b.isEnabled(EffectType.member88) || b.isEnabled(EffectType.member89)) {
            c.push(ShaderElement.member145);
        }
        if (!b.isEnabled(EffectType.member96) && b.isEnabled(EffectType.member109)) {
            c.push(ShaderElement.member230);
        }
        if (b.isEnabled(EffectType.member107)) {
            c.push(ShaderElement.member213);
        }
        if (b.isEnabled(EffectType.member108)) {
            c.push(ShaderElement.member214);
        }
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c.push(ShaderElement.member182);
            c.push(ShaderElement.member183);
            c.push(ShaderElement.member184);
            c.push(ShaderElement.member185);
            c.push(ShaderElement.member186);
        }
        return c;
    }
}
