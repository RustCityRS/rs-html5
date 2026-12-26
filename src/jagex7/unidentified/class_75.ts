import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 822 obf: bootstrap.bwf.a
// 822 obf: bootstrap.bwf
export class class_75 {
    private constructor() {}

    // 822 obf: bootstrap.bwf._lrh
    static method_220(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'uniform vec4 _cg;\n';
        var1 += 'uniform vec3 _ci;\n';
        var1 += 'uniform vec3 _ck;\n';
        var1 += 'uniform vec3 _cl;\n';
        var1 += 'uniform vec4 _cm;\n';
        return var1;
    }

    // 822 obf: bootstrap.bwf._lri
    static method_221(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'varying vec3 _rb;\n';
        var1 += 'varying vec3 _rc;\n';
        return var1;
    }

    // 822 obf: bootstrap.bwf._lrk
    static method_222(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'float _re(float _rg) {\n';
        var1 += '	return 1.0 + (_rg * _rg);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'float _ri(float _rg, vec4 _rk) {\n';
        var1 += '	float _rl = inversesqrt(_rk.z - _rk.w * _rg);\n';
        var1 += '	return _rk.y * (_rl * _rl * _rl);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _ro(float _rn, vec3 _rq) {\n';
        var1 += '	return vec3(exp(-_rq * _rn).x);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _rr(vec3 _rs, vec3 _rt, vec3 _ru, vec3 _rv, vec3 _rw, vec3 _rx, vec4 _rz) {\n';
        var1 += '	float _rg=dot(_rt, _ru);\n';
        var1 += '	float _sa=_re(_rg);\n';
        var1 += '	float _sb=_ri(_rg, _rz);\n';
        var1 += '	//Not using _sa will make that scattering look the same in all directions\n';
        var1 += '	vec3 _sc=_rv * (1.0 - _rs.xyz) * (/*_rw * _sa + _rx **/ _sb);\n';
        var1 += '	return _sc;\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'void ComputeInOutScattering(vec3 _ie, float _pl, vec3 _se, out vec3 _sg, out vec3 _sc) {\n';
        var1 += '	vec3 _sh=normalize(_ie);\n';
        var1 += '	\n';
        var1 += '	_sg=_ro(_pl, _cl);\n';
        var1 += '	_sc=_rr(_sg, _sh, _se, _cg.xyz, _ci, _ck, _cm);\n';
        var1 += '}\n\n';
        return var1;
    }

    // 822 obf: bootstrap.bwf._lrm
    static method_223(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'vec3 _sj(vec3 _ib, vec3 _if, vec3 _sc) {\n';
        var1 += '	return vec3(_ib*_if+_sc);\n';
        var1 += '}\n\n';
        return var1;
    }
}
