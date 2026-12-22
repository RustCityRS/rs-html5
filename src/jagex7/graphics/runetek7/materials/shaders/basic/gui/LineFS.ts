// 858 f.dnr, g.fac, bootstrap.bu (module 58)
export class LineFS {
    static member283() {
        return '';
    }
    static getSource(b) {
        let c = '';
        c += 'precision mediump float;\n';
        c += 'varying vec4 vVertexAlbedo;\n';
        c += 'void main(void) {\n';
        c += 'gl_FragColor=vVertexAlbedo;\n';
        c += '}';
        return c;
    }
    static getShaderConstants(b) {
        const c = new Array(0);
        return c;
    }
}
