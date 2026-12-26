import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 854 obf: g.ewg.a
// 854 obf: g.ewg
export class BrightPassFS {
    private constructor() {}

    // 854 obf: g.ewg._oi
    static method_6448(): string {
        return '';
    }

    // 854 obf: g.ewg._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform sampler2D _cs;\nuniform float _cv;\n\nconst vec3 _ix=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _pq=texture2D(_cs,_iw);\n	gl_FragColor=_pq*step(_cv,dot(_ix,_pq.rgb));\n}';
    }

    // 854 obf: g.ewg._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_8575);
        return var1;
    }
}
