import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 831 obf: bootstrap.bao.a
// 831 obf: bootstrap.bao
export class class_2 {
    private constructor() {}

    // 831 obf: bootstrap.bao._lxm
    static method_341(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'uniform vec4 _ck;\n';
        var1 += 'uniform vec3 _cl;\n';
        var1 += 'uniform vec3 _cm;\n';
        var1 += 'uniform vec3 _co;\n';
        var1 += 'uniform vec4 _cp;\n';
        return var1;
    }

    // 831 obf: bootstrap.bao._lxn
    static method_342(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'varying vec3 _rp;\n';
        var1 += 'varying vec3 _rr;\n';
        return var1;
    }

    // 831 obf: bootstrap.bao._lxp
    static method_343(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'float _rs(float _rt) {\n';
        var1 += '	return 1.0 + (_rt * _rt);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'float _ru(float _rt, vec4 _rv) {\n';
        var1 += '	float _rw = inversesqrt(_rv.z - _rv.w * _rt);\n';
        var1 += '	return _rv.y * (_rw * _rw * _rw);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _sa(float _ry, vec3 _sc) {\n';
        var1 += '	return vec3(exp(-_sc * _ry).x);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _se(vec3 _sg, vec3 _si, vec3 _sk, vec3 _sl, vec3 _sn, vec3 _sp, vec4 _sr) {\n';
        var1 += '	float _rt=dot(_si, _sk);\n';
        var1 += '	float _st=_rs(_rt);\n';
        var1 += '	float _sv=_ru(_rt, _sr);\n';
        var1 += '	//Not using _st will make that scattering look the same in all directions\n';
        var1 += '	vec3 _sx=_sl * (1.0 - _sg.xyz) * (/*_sn * _st + _sp **/ _sv);\n';
        var1 += '	return _sx;\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'void ComputeInOutScattering(vec3 _iy, float _qg, vec3 _sy, out vec3 _sz, out vec3 _sx) {\n';
        var1 += '	vec3 _ta=normalize(_iy);\n';
        var1 += '	\n';
        var1 += '	_sz=_sa(_qg, _co);\n';
        var1 += '	_sx=_se(_sz, _ta, _sy, _ck.xyz, _cl, _cm, _cp);\n';
        var1 += '}\n\n';
        return var1;
    }

    // 831 obf: bootstrap.bao._lxq
    static method_344(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'vec3 _tc(vec3 _iv, vec3 _iz, vec3 _sx) {\n';
        var1 += '	return vec3(_iv*_iz+_sx);\n';
        var1 += '}\n\n';
        return var1;
    }
}
