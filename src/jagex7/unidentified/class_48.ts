import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.brv.a
// 854 obf: bootstrap.brv
export class class_48 {
    private constructor() {}

    // 854 obf: bootstrap.brv._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.brv._no
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iu;\n\nuniform sampler2D _cs;\nuniform sampler2D _cu;\nuniform vec2 _gt;\nuniform vec2 _gv;\nuniform float _gw;\nuniform float _gx;\n\nvoid main(void) {\n	vec2 _qx=_gt/_gv;\n	_qx=vec2(_iu.x*_qx.x, _iu.y*_qx.y+1.0-_qx.y);\n	vec2 _qz=vec2(1.0,1.0)/_gv;\n	vec2 _rb=_qz*0.5;\n	vec4 _rd=vec4(0,0,0,0);\n	_rd+=texture2D(_cs,_qx-_rb*_gw)*8.0;\n	_rd+=texture2D(_cs,_qx-_rb*_gw+_qz*vec2(-1.0,0.0))*(-1.0);\n	_rd+=texture2D(_cs,_qx-_rb*_gw+_qz*vec2(1.0,0.0))*(-1.0);\n	_rd+=texture2D(_cs,_qx-_rb*_gw+_qz*vec2(0.0,-1.0))*(-1.0);\n	_rd+=texture2D(_cs,_qx-_rb*_gw+_qz*vec2(0.0,1.0))*(-1.0);\n	_rd/=4.0;\n	vec4 _rf=vec4(0,0,0,0);\n	_rf+=texture2D(_cu,_qx+_rb*_gw)*8.0;\n	_rf+=texture2D(_cu,_qx+_rb*_gw+_qz*vec2(-1.0,0.0))*(-1.0);\n	_rf+=texture2D(_cu,_qx+_rb*_gw+_qz*vec2(1.0,0.0))*(-1.0);\n	_rf+=texture2D(_cu,_qx+_rb*_gw+_qz*vec2(0.0,-1.0))*(-1.0);\n	_rf+=texture2D(_cu,_qx+_rb*_gw+_qz*vec2(0.0,1.0))*(-1.0);\n	_rf/=4.0;\n	gl_FragColor=vec4(mix(_rd.rgb, _rf.rgb, _gx),1.0);\n}';
    }

    // 854 obf: bootstrap.brv._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_148);
        var1.push(ShaderElement.field_149);
        var1.push(ShaderElement.field_214);
        var1.push(ShaderElement.field_215);
        var1.push(ShaderElement.field_216);
        var1.push(ShaderElement.field_217);
        return var1;
    }
}
