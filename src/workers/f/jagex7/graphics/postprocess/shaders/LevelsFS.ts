import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 789 obf: f.eph.a
// 789 obf: f.eph
export class LevelsFS {
    private constructor() {}

    // 789 obf: f.eph._oi
    static method_6309(): string {
        return '';
    }

    // 789 obf: f.eph._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform sampler2D _cs;\nuniform float _db;\nuniform vec4 _dd;\n\nvec3 _pw(vec3 _px, float _pu, float _pv) {\n	return clamp((_px - _pu) / (_pv - _pu),0.0,1.0);\n}\nvec3 _qc(vec3 _px, float _py, float _qa) {\n	return mix(vec3(_py,_py,_py), vec3(_qa,_qa,_qa), _px);\n}\nvec3 _qe(vec3 _px, float _qd, float _pu, float _pv, float _py, float _qa) {\n	vec3 _qf = _pw(_px, _pu, _pv);\n	vec3 _qh = clamp(pow(_qf, vec3(_qd,_qd,_qd)),0.0,1.0);\n	return _qc(_qh, _py, _qa);\n}\n\nvoid main(void) {\n	vec3 _px=clamp(texture2D(_cs,_iw).rgb,0.0,1.0);\n	_px=_qe(_px,_db,_dd.x,_dd.y,_dd.z,_dd.w);\n	gl_FragColor=vec4(_px,1.0);\n}';
    }

    // 789 obf: f.eph._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_8371);
        var1.push(ShaderElement.field_8372);
        return var1;
    }
}
