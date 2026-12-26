import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 783 obf: g.ezn.a
// 783 obf: g.ezn
export class TemporalAntialiasingFS {
    private constructor() {}

    // 783 obf: g.ezn._oi
    static method_6225(): string {
        return '';
    }

    // 783 obf: g.ezn._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform sampler2D _cs;\nuniform sampler2D _cu;\nuniform vec2 _gn;\nuniform vec2 _go;\nuniform float _gp;\nuniform float _gr;\n\nvoid main(void) {\n	vec2 _mz=_gn/_go;\n	_mz=vec2(_iw.x*_mz.x, _iw.y*_mz.y+1.0-_mz.y);\n	vec2 _zi=vec2(1.0,1.0)/_go;\n	vec2 _zk=_zi*0.5;\n	vec4 _zl=vec4(0,0,0,0);\n	_zl+=texture2D(_cs,_mz-_zk*_gp)*8.0;\n	_zl+=texture2D(_cs,_mz-_zk*_gp+_zi*vec2(-1.0,0.0))*(-1.0);\n	_zl+=texture2D(_cs,_mz-_zk*_gp+_zi*vec2(1.0,0.0))*(-1.0);\n	_zl+=texture2D(_cs,_mz-_zk*_gp+_zi*vec2(0.0,-1.0))*(-1.0);\n	_zl+=texture2D(_cs,_mz-_zk*_gp+_zi*vec2(0.0,1.0))*(-1.0);\n	_zl/=4.0;\n	vec4 _zn=vec4(0,0,0,0);\n	_zn+=texture2D(_cu,_mz+_zk*_gp)*8.0;\n	_zn+=texture2D(_cu,_mz+_zk*_gp+_zi*vec2(-1.0,0.0))*(-1.0);\n	_zn+=texture2D(_cu,_mz+_zk*_gp+_zi*vec2(1.0,0.0))*(-1.0);\n	_zn+=texture2D(_cu,_mz+_zk*_gp+_zi*vec2(0.0,-1.0))*(-1.0);\n	_zn+=texture2D(_cu,_mz+_zk*_gp+_zi*vec2(0.0,1.0))*(-1.0);\n	_zn/=4.0;\n	gl_FragColor=vec4(mix(_zl.rgb, _zn.rgb, _gr),1.0);\n}';
    }

    // 783 obf: g.ezn._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        var1.push(ShaderElement.field_8313);
        var1.push(ShaderElement.field_8314);
        var1.push(ShaderElement.field_8315);
        var1.push(ShaderElement.field_8316);
        return var1;
    }
}
