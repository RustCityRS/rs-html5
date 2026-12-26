import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 789 obf: bootstrap.zb.a
// 789 obf: bootstrap.zb
export class class_183 {
    private constructor() {}

    // 789 obf: bootstrap.zb._lmx
    static method_462(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'uniform vec4 _cm;\n';
        var1 += 'uniform vec3 _cn;\n';
        var1 += 'uniform vec3 _co;\n';
        var1 += 'uniform vec3 _cq;\n';
        var1 += 'uniform vec4 _cs;\n';
        return var1;
    }

    // 789 obf: bootstrap.zb._lmz
    static method_463(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'varying vec3 _rl;\n';
        var1 += 'varying vec3 _rn;\n';
        return var1;
    }

    // 789 obf: bootstrap.zb._lnb
    static method_464(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'float _ro(float _rq) {\n';
        var1 += '	return 1.0 + (_rq * _rq);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'float _rs(float _rq, vec4 _rt) {\n';
        var1 += '	float _rv = inversesqrt(_rt.z - _rt.w * _rq);\n';
        var1 += '	return _rt.y * (_rv * _rv * _rv);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _rx(float _rw, vec3 _rz) {\n';
        var1 += '	return vec3(exp(-_rz * _rw).x);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _sb(vec3 _sd, vec3 _sf, vec3 _sh, vec3 _si, vec3 _sj, vec3 _sk, vec4 _sl) {\n';
        var1 += '	float _rq=dot(_sf, _sh);\n';
        var1 += '	float _sn=_ro(_rq);\n';
        var1 += '	float _so=_rs(_rq, _sl);\n';
        var1 += '	//Not using _sn will make that scattering look the same in all directions\n';
        var1 += '	vec3 _sp=_si * (1.0 - _sd.xyz) * (/*_sj * _sn + _sk **/ _so);\n';
        var1 += '	return _sp;\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'void ComputeInOutScattering(vec3 _im, float _px, vec3 _sr, out vec3 _ss, out vec3 _sp) {\n';
        var1 += '	vec3 _su=normalize(_im);\n';
        var1 += '	\n';
        var1 += '	_ss=_rx(_px, _cq);\n';
        var1 += '	_sp=_sb(_ss, _su, _sr, _cm.xyz, _cn, _co, _cs);\n';
        var1 += '}\n\n';
        return var1;
    }

    // 789 obf: bootstrap.zb._lnd
    static method_465(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'vec3 _sv(vec3 _ij, vec3 _in, vec3 _sp) {\n';
        var1 += '	return vec3(_ij*_in+_sp);\n';
        var1 += '}\n\n';
        return var1;
    }
}
