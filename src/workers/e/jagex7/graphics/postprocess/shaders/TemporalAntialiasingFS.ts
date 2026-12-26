import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 780 obf: e.dwd.a
// 780 obf: e.dwd
export class TemporalAntialiasingFS {
    private constructor() {}

    // 780 obf: e.dwd._oi
    static method_5204(): string {
        return '';
    }

    // 780 obf: e.dwd._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\nuniform sampler2D _cy;\nuniform vec2 _gw;\nuniform vec2 _gx;\nuniform float _gz;\nuniform float _ha;\n\nvoid main(void) {\n	vec2 _nk=_gw/_gx;\n	_nk=vec2(_jc.x*_nk.x, _jc.y*_nk.y+1.0-_nk.y);\n	vec2 _baa=vec2(1.0,1.0)/_gx;\n	vec2 _bab=_baa*0.5;\n	vec4 _bac=vec4(0,0,0,0);\n	_bac+=texture2D(_cw,_nk-_bab*_gz)*8.0;\n	_bac+=texture2D(_cw,_nk-_bab*_gz+_baa*vec2(-1.0,0.0))*(-1.0);\n	_bac+=texture2D(_cw,_nk-_bab*_gz+_baa*vec2(1.0,0.0))*(-1.0);\n	_bac+=texture2D(_cw,_nk-_bab*_gz+_baa*vec2(0.0,-1.0))*(-1.0);\n	_bac+=texture2D(_cw,_nk-_bab*_gz+_baa*vec2(0.0,1.0))*(-1.0);\n	_bac/=4.0;\n	vec4 _bae=vec4(0,0,0,0);\n	_bae+=texture2D(_cy,_nk+_bab*_gz)*8.0;\n	_bae+=texture2D(_cy,_nk+_bab*_gz+_baa*vec2(-1.0,0.0))*(-1.0);\n	_bae+=texture2D(_cy,_nk+_bab*_gz+_baa*vec2(1.0,0.0))*(-1.0);\n	_bae+=texture2D(_cy,_nk+_bab*_gz+_baa*vec2(0.0,-1.0))*(-1.0);\n	_bae+=texture2D(_cy,_nk+_bab*_gz+_baa*vec2(0.0,1.0))*(-1.0);\n	_bae/=4.0;\n	gl_FragColor=vec4(mix(_bac.rgb, _bae.rgb, _ha),1.0);\n}';
    }

    // 780 obf: e.dwd._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        var1.push(ShaderElement.field_6955);
        var1.push(ShaderElement.field_6956);
        var1.push(ShaderElement.field_6957);
        var1.push(ShaderElement.field_6958);
        return var1;
    }
}
