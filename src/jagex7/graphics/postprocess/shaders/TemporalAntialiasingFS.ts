import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: bootstrap.ccj.a
// 858 obf: bootstrap.ccj
export class TemporalAntialiasingFS {
    private constructor() {}

    // 858 obf: bootstrap.ccj._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.ccj._nc
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jf;\n\nuniform sampler2D _dc;\nuniform sampler2D _de;\nuniform vec2 _hc;\nuniform vec2 _hd;\nuniform float _hf;\nuniform float _hg;\n\nvoid main(void) {\n	vec2 _qy=_hc/_hd;\n	_qy=vec2(_jf.x*_qy.x, _jf.y*_qy.y+1.0-_qy.y);\n	vec2 _qz=vec2(1.0,1.0)/_hd;\n	vec2 _rb=_qz*0.5;\n	vec4 _rd=vec4(0,0,0,0);\n	_rd+=texture2D(_dc,_qy-_rb*_hf)*8.0;\n	_rd+=texture2D(_dc,_qy-_rb*_hf+_qz*vec2(-1.0,0.0))*(-1.0);\n	_rd+=texture2D(_dc,_qy-_rb*_hf+_qz*vec2(1.0,0.0))*(-1.0);\n	_rd+=texture2D(_dc,_qy-_rb*_hf+_qz*vec2(0.0,-1.0))*(-1.0);\n	_rd+=texture2D(_dc,_qy-_rb*_hf+_qz*vec2(0.0,1.0))*(-1.0);\n	_rd/=4.0;\n	vec4 _rf=vec4(0,0,0,0);\n	_rf+=texture2D(_de,_qy+_rb*_hf)*8.0;\n	_rf+=texture2D(_de,_qy+_rb*_hf+_qz*vec2(-1.0,0.0))*(-1.0);\n	_rf+=texture2D(_de,_qy+_rb*_hf+_qz*vec2(1.0,0.0))*(-1.0);\n	_rf+=texture2D(_de,_qy+_rb*_hf+_qz*vec2(0.0,-1.0))*(-1.0);\n	_rf+=texture2D(_de,_qy+_rb*_hf+_qz*vec2(0.0,1.0))*(-1.0);\n	_rf/=4.0;\n	gl_FragColor=vec4(mix(_rd.rgb, _rf.rgb, _hg),1.0);\n}';
    }

    // 858 obf: bootstrap.ccj._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        var1.push(ShaderElement.field_182);
        var1.push(ShaderElement.field_183);
        var1.push(ShaderElement.field_184);
        var1.push(ShaderElement.field_185);
        return var1;
    }
}
