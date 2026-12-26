import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.baw.a
// 855 obf: bootstrap.baw
export class class_2 {
    private constructor() {}

    // 855 obf: bootstrap.baw._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.baw._nk
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _ix;\n\nuniform sampler2D _cx;\nuniform sampler2D _cy;\nuniform vec2 _gy;\nuniform vec2 _gz;\nuniform float _hb;\nuniform float _hc;\n\nvoid main(void) {\n	vec2 _qu=_gy/_gz;\n	_qu=vec2(_ix.x*_qu.x, _ix.y*_qu.y+1.0-_qu.y);\n	vec2 _qv=vec2(1.0,1.0)/_gz;\n	vec2 _qx=_qv*0.5;\n	vec4 _qy=vec4(0,0,0,0);\n	_qy+=texture2D(_cx,_qu-_qx*_hb)*8.0;\n	_qy+=texture2D(_cx,_qu-_qx*_hb+_qv*vec2(-1.0,0.0))*(-1.0);\n	_qy+=texture2D(_cx,_qu-_qx*_hb+_qv*vec2(1.0,0.0))*(-1.0);\n	_qy+=texture2D(_cx,_qu-_qx*_hb+_qv*vec2(0.0,-1.0))*(-1.0);\n	_qy+=texture2D(_cx,_qu-_qx*_hb+_qv*vec2(0.0,1.0))*(-1.0);\n	_qy/=4.0;\n	vec4 _qz=vec4(0,0,0,0);\n	_qz+=texture2D(_cy,_qu+_qx*_hb)*8.0;\n	_qz+=texture2D(_cy,_qu+_qx*_hb+_qv*vec2(-1.0,0.0))*(-1.0);\n	_qz+=texture2D(_cy,_qu+_qx*_hb+_qv*vec2(1.0,0.0))*(-1.0);\n	_qz+=texture2D(_cy,_qu+_qx*_hb+_qv*vec2(0.0,-1.0))*(-1.0);\n	_qz+=texture2D(_cy,_qu+_qx*_hb+_qv*vec2(0.0,1.0))*(-1.0);\n	_qz/=4.0;\n	gl_FragColor=vec4(mix(_qy.rgb, _qz.rgb, _hc),1.0);\n}';
    }

    // 855 obf: bootstrap.baw._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_219);
        var1.push(ShaderElement.field_284);
        var1.push(ShaderElement.field_285);
        var1.push(ShaderElement.field_286);
        var1.push(ShaderElement.field_287);
        return var1;
    }
}
