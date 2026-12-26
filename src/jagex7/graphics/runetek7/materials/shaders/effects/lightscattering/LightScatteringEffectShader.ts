import type { EffectList } from '../../../../effects/EffectList';
// 858 obf: bootstrap.yd.a
// 858 obf: bootstrap.yd
export class LightScatteringEffectShader {
    private constructor() {}

    // 858 obf: bootstrap.yd._lwe
    static buildVSUniforms(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'uniform vec4 _cp;\n';
        var1 += 'uniform vec3 _cr;\n';
        var1 += 'uniform vec3 _ct;\n';
        var1 += 'uniform vec3 _cv;\n';
        var1 += 'uniform vec4 _cw;\n';
        return var1;
    }

    // 858 obf: bootstrap.yd._lwg
    static buildVaryings(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'varying vec3 _rk;\n';
        var1 += 'varying vec3 _rl;\n';
        return var1;
    }

    // 858 obf: bootstrap.yd._lwi
    static buildVSFunctions(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'float _rm(float _rn) {\n';
        var1 += '	return 1.0 + (_rn * _rn);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'float _ro(float _rn, vec4 _rq) {\n';
        var1 += '	float _rr = inversesqrt(_rq.z - _rq.w * _rn);\n';
        var1 += '	return _rq.y * (_rr * _rr * _rr);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _rv(float _rt, vec3 _rw) {\n';
        var1 += '	return vec3(exp(-_rw * _rt).x);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _ry(vec3 _rz, vec3 _sa, vec3 _sc, vec3 _sd, vec3 _sf, vec3 _sh, vec4 _si) {\n';
        var1 += '	float _rn=dot(_sa, _sc);\n';
        var1 += '	float _sj=_rm(_rn);\n';
        var1 += '	float _sk=_ro(_rn, _si);\n';
        var1 += '	//Not using _sj will make that scattering look the same in all directions\n';
        var1 += '	vec3 _sm=_sd * (1.0 - _rz.xyz) * (/*_sf * _sj + _sh **/ _sk);\n';
        var1 += '	return _sm;\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'void ComputeInOutScattering(vec3 _iz, float _py, vec3 _sn, out vec3 _so, out vec3 _sm) {\n';
        var1 += '	vec3 _sq=normalize(_iz);\n';
        var1 += '	\n';
        var1 += '	_so=_rv(_py, _cv);\n';
        var1 += '	_sm=_ry(_so, _sq, _sn, _cp.xyz, _cr, _ct, _cw);\n';
        var1 += '}\n\n';
        return var1;
    }

    // 858 obf: bootstrap.yd._lwk
    static buildFSFunctions(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'vec3 _ss(vec3 _ix, vec3 _ja, vec3 _sm) {\n';
        var1 += '	return vec3(_ix*_ja+_sm);\n';
        var1 += '}\n\n';
        return var1;
    }
}
