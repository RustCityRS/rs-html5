import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 783 obf: bootstrap.uh.a
// 783 obf: bootstrap.uh
export class class_151 {
    private constructor() {}

    // 783 obf: bootstrap.uh._lij
    static method_669(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'uniform vec4 _cm;\n';
        var1 += 'uniform vec3 _cn;\n';
        var1 += 'uniform vec3 _co;\n';
        var1 += 'uniform vec3 _cp;\n';
        var1 += 'uniform vec4 _cr;\n';
        return var1;
    }

    // 783 obf: bootstrap.uh._lil
    static method_670(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'varying vec3 _rh;\n';
        var1 += 'varying vec3 _ri;\n';
        return var1;
    }

    // 783 obf: bootstrap.uh._lin
    static method_671(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'float _rk(float _rm) {\n';
        var1 += '	return 1.0 + (_rm * _rm);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'float _ro(float _rm, vec4 _rq) {\n';
        var1 += '	float _rs = inversesqrt(_rq.z - _rq.w * _rm);\n';
        var1 += '	return _rq.y * (_rs * _rs * _rs);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _rv(float _ru, vec3 _rx) {\n';
        var1 += '	return vec3(exp(-_rx * _ru).x);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _ry(vec3 _rz, vec3 _sa, vec3 _sc, vec3 _se, vec3 _sg, vec3 _sh, vec4 _si) {\n';
        var1 += '	float _rm=dot(_sa, _sc);\n';
        var1 += '	float _sk=_rk(_rm);\n';
        var1 += '	float _sl=_ro(_rm, _si);\n';
        var1 += '	//Not using _sk will make that scattering look the same in all directions\n';
        var1 += '	vec3 _sn=_se * (1.0 - _rz.xyz) * (/*_sg * _sk + _sh **/ _sl);\n';
        var1 += '	return _sn;\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'void ComputeInOutScattering(vec3 _ip, float _pt, vec3 _so, out vec3 _sp, out vec3 _sn) {\n';
        var1 += '	vec3 _sq=normalize(_ip);\n';
        var1 += '	\n';
        var1 += '	_sp=_rv(_pt, _cp);\n';
        var1 += '	_sn=_ry(_sp, _sq, _so, _cm.xyz, _cn, _co, _cr);\n';
        var1 += '}\n\n';
        return var1;
    }

    // 783 obf: bootstrap.uh._liq
    static method_672(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'vec3 _sr(vec3 _il, vec3 _iq, vec3 _sn) {\n';
        var1 += '	return vec3(_il*_iq+_sn);\n';
        var1 += '}\n\n';
        return var1;
    }
}
