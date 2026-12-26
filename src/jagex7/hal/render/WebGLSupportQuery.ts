import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { CapabilityQueryType } from './CapabilityQueryType';

// 789 obf: bootstrap.bxa

// 789 obf: bootstrap.bxa.y
let method_4236: (arg0: () => void, arg1: (arg0: number | undefined) => void) => void;

// 789 obf: bootstrap.bxa.h
const field_4638 = {
    // 789 obf: bootstrap.bxa.supported
    supported: true
};
// 789 obf: bootstrap.bxa.e
const field_4639 = {
    // 789 obf: bootstrap.bxa.supported
    supported: false
};
// 789 obf: bootstrap.bxa.d
const field_4640 = false;
// 789 obf: bootstrap.bxa.o
// 789 obf: bootstrap.bxa
export class WebGLSupportQuery {
    private constructor() {}

    // 789 obf: bootstrap.bxa.testFeatureSet
    static testFeatureSet: (arg0: unknown[], arg1: (arg0: unknown) => void) => void;

    // 789 obf: bootstrap.bxa.MIN_TEXTURE_SIZE
    static MIN_TEXTURE_SIZE: number;

    // 789 obf: bootstrap.bxa.MIN_FRAGMENT_UNIFORM_VECTORS
    static MIN_FRAGMENT_UNIFORM_VECTORS: number;

    // 789 obf: bootstrap.bxa.MIN_VERTEX_UNIFORM_VECTORS
    static MIN_VERTEX_UNIFORM_VECTORS: number;
}

// 789 obf: bootstrap.bxa.m
let field_4643 = 0;

// 789 obf: bootstrap.bxa.setLocalStorageCallbacks
(
    window as typeof window & { setLocalStorageCallbacks: (arg0: () => void, arg1: (arg0: number | undefined) => void) => void }
).setLocalStorageCallbacks = (arg0: () => void, arg1: (arg0: number | undefined) => void): void => {
    method_4236(arg0, arg1);
};

// 789 obf: bootstrap.bxa.q
const method_4237 = (arg0: unknown, arg1: unknown, arg2: (arg0: unknown) => void) => {
    const var1 = (field_4642 as typeof field_4642 & unknown[])[arg0 as number];
    if (var1 === undefined) {
        return undefined;
    }
    if ((var1 as typeof var1 & { result: unknown }).result === null) {
        return null;
    }
    if ((var1 as typeof var1 & { result: unknown }).result === undefined || (arg1 !== undefined && (var1 as typeof var1 & { settings: unknown }).settings !== arg1)) {
        (var1 as typeof var1 & { settings: unknown }).settings = arg1;
        try {
            (var1 as typeof var1 & { result: unknown }).result = (
                var1 as ((arg0: typeof arg1, arg1_2: typeof arg2) => unknown) & typeof var1
            )(arg1, arg2);
        } catch ($ex) {
            (var1 as typeof var1 & { result: { supported: boolean; error: unknown } }).result = {
                supported: false,
                error: ($ex as { field_788: unknown }).field_788
            };
        }
    }
    return (var1 as typeof var1 & { result: unknown }).result;
};

// 789 obf: bootstrap.bxa.r
const method_4238 =
    (arg0: (null | undefined)[], arg1: unknown, arg2: (arg0: (null | undefined)[]) => void) =>
    (arg0_2: unknown): void => {
        (field_4642 as typeof field_4642 & { result: unknown }[])[arg1 as number].result = arg0[arg1 as number] = arg0_2 as
            null | undefined;
        field_4643--;
        if (field_4643 === 0) {
            arg2(arg0);
        }
    };

// 789 obf: bootstrap.bxa.testFeatureSet
WebGLSupportQuery.testFeatureSet = (arg0: unknown[], arg1: (arg0: unknown) => void): void => {
    if (field_4643 > 0) {
        throw new Error('1116 ');
    }
    const var1: Record<number, null | undefined> = {};
    for (const var2 in field_4642) {
        (var1 as typeof var1 & Record<string, unknown>)[var2] = method_4237(
            var2,
            arg0 !== undefined ? (arg0 as typeof arg0 & Record<string, unknown>)[var2] : undefined,
            method_4238(var1 as (null | undefined)[], var2, arg1)
        );
        if ((var1 as typeof var1 & Record<string, unknown>)[var2] === null) {
            field_4643++;
        }
    }
    if (field_4643 === 0) {
        arg1(var1);
    }
};
// 789 obf: bootstrap.bxa.f
const field_4644 = (WebGLSupportQuery as typeof WebGLSupportQuery & { getFeatureSet: unknown }).getFeatureSet;

// 789 obf: bootstrap.bxa.MIN_TEXTURE_SIZE
WebGLSupportQuery.MIN_TEXTURE_SIZE = 2048;
// 789 obf: bootstrap.bxa.MIN_FRAGMENT_UNIFORM_VECTORS
WebGLSupportQuery.MIN_FRAGMENT_UNIFORM_VECTORS = 221;
// 789 obf: bootstrap.bxa.MIN_VERTEX_UNIFORM_VECTORS
WebGLSupportQuery.MIN_VERTEX_UNIFORM_VECTORS = 251;

// 789 obf: bootstrap.bxa.n
let method_4239: () => unknown;
let method_4240: (arg0: number) => unknown;
// 789 obf: bootstrap.bxa.v
const field_4645 = 0;
// 789 obf: bootstrap.bxa.u
const field_4646 = 1;
// 789 obf: bootstrap.bxa.k
const field_4647 = 2;
// 789 obf: bootstrap.bxa.x
const field_4648 = 3;
// 789 obf: bootstrap.bxa.c
let field_4649 = false;
// 789 obf: bootstrap.bxa.j
let field_4650: number | undefined = undefined;

// 789 obf: bootstrap.bxa.y
method_4236 = (arg0: () => void, arg1: (arg0: number | undefined) => void): void => {
    if (field_4649) {
        arg0();
    }
    method_4239 = arg0;
    if (field_4650 !== undefined) {
        arg1(field_4650);
    }
    method_4240 = arg1;
};

// 789 obf: bootstrap.bxa.i
const method_4241 = (arg0: number): void => {
    field_4650 = arg0;
    if (method_4240 !== undefined) {
        method_4240(arg0);
    }
};

// 789 obf: bootstrap.bxa.a
const field_4642: {
    // 789 obf: bootstrap.bxa.typedArrays
    typedArrays: () => { supported: boolean };

    // 789 obf: bootstrap.bxa.webGL
    webGL: (arg0: unknown) =>
        | { supported: boolean }
        | {
              supported: true;
              data: {
                  extensions: {};
                  params: {
                      // 789 obf: bootstrap.maxVertexUniformVectors
                      maxVertexUniformVectors: unknown;
                      // 789 obf: bootstrap.maxFragmentUniformVectors
                      maxFragmentUniformVectors: unknown;
                      // 789 obf: bootstrap.maxTextureSize
                      maxTextureSize: unknown;
                      // 789 obf: bootstrap.maxVertexTextureImageUnits
                      maxVertexTextureImageUnits: unknown;
                      // 789 obf: bootstrap.maxVertexAttribs
                      maxVertexAttribs: unknown;
                      // 789 obf: bootstrap.maxVaryingVectors
                      maxVaryingVectors: unknown;
                      // 789 obf: bootstrap.anisotropyMax
                      anisotropyMax: unknown;
                  };
              };
          };

    // 789 obf: bootstrap.bxa.webWorkers
    webWorkers: () => { supported: boolean };

    // 789 obf: bootstrap.bxa.blob
    blob: () => { supported: boolean };

    // 789 obf: bootstrap.bxa.webSockets
    webSockets: () => { supported: boolean };

    // 789 obf: bootstrap.bxa.webSocketsOnWebWorkers
    webSocketsOnWebWorkers: (
        arg0: unknown,
        arg1: (arg0: { supported: boolean } | { supported: unknown; data: unknown; error: unknown }) => void
    ) => { supported: boolean } | null;

    // 789 obf: bootstrap.bxa.fileSystem
    fileSystem: () => { supported: boolean };

    // 789 obf: bootstrap.bxa.fileSystemQuota
    fileSystemQuota: (
        arg0: number,
        arg1: (arg0: { supported: boolean } | { supported: boolean; error: string }) => void
    ) => { supported: boolean } | null;

    // 789 obf: bootstrap.bxa.indexedDB
    indexedDB: () => { supported: boolean };

    // 789 obf: bootstrap.bxa.webSQL
    webSQL: () => { supported: boolean };

    // 789 obf: bootstrap.bxa.webAudio
    webAudio: () => { supported: boolean };

    // 789 obf: bootstrap.bxa.oggVorbis
    oggVorbis: () => { supported: boolean };

    // 789 obf: bootstrap.bxa.fullscreen
    fullscreen: () => { supported: boolean };

    // 789 obf: bootstrap.bxa.requestAnimationFrame
    requestAnimationFrame: () => { supported: boolean };
} = {
    // 789 obf: bootstrap.bxa.typedArrays
    typedArrays() {
        if (!window.ArrayBuffer) {
            return field_4639;
        } else {
            return field_4638;
        }
    },

    // 789 obf: bootstrap.bxa.webGL
    webGL(arg0: unknown) {
        if (!window.WebGLRenderingContext) {
            return field_4639;
        }
        const var1 = document.createElement('canvas');
        const var2 = var1.getContext('webgl', arg0) || (var1.getContext('experimental-webgl', arg0) as WebGLRenderingContext | null);
        if (!var2) {
            return field_4639;
        }
        const var3: { WEBGL_color_buffer_float?: boolean; OES_texture_float_linear?: boolean } = {};
        const var4 = (var2 as typeof var2 & { getSupportedExtensions: () => unknown }).getSupportedExtensions();
        for (let var5 = 0; var5 < (var4 as { length: number }).length; var5++) {
            (var3 as typeof var3 & boolean[])[(var4 as number[])[var5]] = true;
        }
        if ((var3 as typeof var3 & { OES_texture_float: boolean }).OES_texture_float === true && var3.WEBGL_color_buffer_float === undefined) {
            (var2 as typeof var2 & { getExtension: (arg0: string) => void }).getExtension('OES_texture_float');
            const var6 = (var2 as typeof var2 & { createTexture: () => unknown }).createTexture();
            (var2 as typeof var2 & { bindTexture: (arg0: unknown, arg1: unknown) => void }).bindTexture(
                (var2 as typeof var2 & { TEXTURE_2D: unknown }).TEXTURE_2D,
                var6
            );
            (
                var2 as typeof var2 & {
                    texImage2D: (
                        arg0: unknown,
                        arg1: number,
                        arg2: unknown,
                        arg3: number,
                        arg4: number,
                        arg5: number,
                        arg6: unknown,
                        arg7: unknown,
                        arg8: unknown
                    ) => void;
                }
            ).texImage2D(
                (var2 as typeof var2 & { TEXTURE_2D: unknown }).TEXTURE_2D,
                0,
                (var2 as typeof var2 & { RGBA: unknown }).RGBA,
                2,
                2,
                0,
                (var2 as typeof var2 & { RGBA: unknown }).RGBA,
                (var2 as typeof var2 & { FLOAT: unknown }).FLOAT,
                null
            );
            (var2 as typeof var2 & { texParameteri: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).texParameteri(
                (var2 as typeof var2 & { TEXTURE_2D: unknown }).TEXTURE_2D,
                (var2 as typeof var2 & { TEXTURE_MAG_FILTER: unknown }).TEXTURE_MAG_FILTER,
                (var2 as typeof var2 & { LINEAR: unknown }).LINEAR
            );
            (var2 as typeof var2 & { texParameteri: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).texParameteri(
                (var2 as typeof var2 & { TEXTURE_2D: unknown }).TEXTURE_2D,
                (var2 as typeof var2 & { TEXTURE_MIN_FILTER: unknown }).TEXTURE_MIN_FILTER,
                (var2 as typeof var2 & { LINEAR: unknown }).LINEAR
            );
            const var7 = (var2 as typeof var2 & { createFramebuffer: () => unknown }).createFramebuffer();
            (var2 as typeof var2 & { bindFramebuffer: (arg0: unknown, arg1: unknown) => void }).bindFramebuffer(
                (var2 as typeof var2 & { FRAMEBUFFER: unknown }).FRAMEBUFFER,
                var7
            );
            (
                var2 as typeof var2 & {
                    framebufferTexture2D: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void;
                }
            ).framebufferTexture2D(
                (var2 as typeof var2 & { FRAMEBUFFER: unknown }).FRAMEBUFFER,
                (var2 as typeof var2 & { COLOR_ATTACHMENT0: unknown }).COLOR_ATTACHMENT0,
                (var2 as typeof var2 & { TEXTURE_2D: unknown }).TEXTURE_2D,
                var6,
                0
            );
            if ((var2 as typeof var2 & { checkFramebufferStatus: (arg0: unknown) => unknown }).checkFramebufferStatus((var2 as typeof var2 & { FRAMEBUFFER: unknown }).FRAMEBUFFER) === (var2 as typeof var2 & { FRAMEBUFFER_COMPLETE: unknown }).FRAMEBUFFER_COMPLETE) {
                var3.WEBGL_color_buffer_float = true;
            } else {
                console.log('FD: FP FBO render target test failed!');
            }
            if (var3.OES_texture_float_linear === undefined) {
                try {
                    const var8 = (var2 as typeof var2 & { createProgram: () => unknown }).createProgram();
                    const var9 = (var2 as typeof var2 & { createShader: (arg0: unknown) => unknown }).createShader(
                        (var2 as typeof var2 & { VERTEX_SHADER: unknown }).VERTEX_SHADER
                    );
                    (var2 as typeof var2 & { attachShader: (arg0: unknown, arg1: unknown) => void }).attachShader(var8, var9);
                    (var2 as typeof var2 & { shaderSource: (arg0: unknown, arg1: string) => void }).shaderSource(
                        var9,
                        'attribute vec2 aPosition;\n void main() {\n gl_Position=vec4(aPosition,0.0,1.0);\n }'
                    );
                    (var2 as typeof var2 & { compileShader: (arg0: unknown) => void }).compileShader(var9);
                    if (!(var2 as typeof var2 & { getShaderParameter: (arg0: unknown, arg1: unknown) => unknown }).getShaderParameter(var9, (var2 as typeof var2 & { COMPILE_STATUS: unknown }).COMPILE_STATUS)) {
                        throw new Error('1117 ');
                    }
                    const var10 = (var2 as typeof var2 & { createShader: (arg0: unknown) => unknown }).createShader(
                        (var2 as typeof var2 & { FRAGMENT_SHADER: unknown }).FRAGMENT_SHADER
                    );
                    (var2 as typeof var2 & { attachShader: (arg0: unknown, arg1: unknown) => void }).attachShader(var8, var10);
                    (var2 as typeof var2 & { shaderSource: (arg0: unknown, arg1: string) => void }).shaderSource(
                        var10,
                        'uniform sampler2D uFPTex;\n void main() {\n gl_FragColor=texture2D(uFPTex,vec2(1.0,1.0));\n }'
                    );
                    (var2 as typeof var2 & { compileShader: (arg0: unknown) => void }).compileShader(var10);
                    if (!(var2 as typeof var2 & { getShaderParameter: (arg0: unknown, arg1: unknown) => unknown }).getShaderParameter(var10, (var2 as typeof var2 & { COMPILE_STATUS: unknown }).COMPILE_STATUS)) {
                        throw new Error('1118 ');
                    }
                    (var2 as typeof var2 & { linkProgram: (arg0: unknown) => void }).linkProgram(var8);
                    if (!(var2 as typeof var2 & { getProgramParameter: (arg0: unknown, arg1: unknown) => unknown }).getProgramParameter(var8, (var2 as typeof var2 & { LINK_STATUS: unknown }).LINK_STATUS)) {
                        throw new Error('1119 ');
                    }
                    (var2 as typeof var2 & { useProgram: (arg0: unknown) => void }).useProgram(var8);
                    if (Float32Array === undefined) {
                        return field_4639;
                    }
                    const var11 = new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1]);
                    const var12 = (var2 as typeof var2 & { createTexture: () => unknown }).createTexture();
                    (var2 as typeof var2 & { bindTexture: (arg0: unknown, arg1: unknown) => void }).bindTexture(
                        (var2 as typeof var2 & { TEXTURE_2D: unknown }).TEXTURE_2D,
                        var12
                    );
                    (
                        var2 as typeof var2 & {
                            texImage2D: (
                                arg0: unknown,
                                arg1: number,
                                arg2: unknown,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: unknown,
                                arg7: unknown,
                                arg8: Float32Array<ArrayBuffer>
                            ) => void;
                        }
                    ).texImage2D(
                        (var2 as typeof var2 & { TEXTURE_2D: unknown }).TEXTURE_2D,
                        0,
                        (var2 as typeof var2 & { RGBA: unknown }).RGBA,
                        2,
                        2,
                        0,
                        (var2 as typeof var2 & { RGBA: unknown }).RGBA,
                        (var2 as typeof var2 & { FLOAT: unknown }).FLOAT,
                        var11
                    );
                    (var2 as typeof var2 & { texParameteri: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).texParameteri(
                        (var2 as typeof var2 & { TEXTURE_2D: unknown }).TEXTURE_2D,
                        (var2 as typeof var2 & { TEXTURE_MAG_FILTER: unknown }).TEXTURE_MAG_FILTER,
                        (var2 as typeof var2 & { LINEAR: unknown }).LINEAR
                    );
                    (var2 as typeof var2 & { texParameteri: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).texParameteri(
                        (var2 as typeof var2 & { TEXTURE_2D: unknown }).TEXTURE_2D,
                        (var2 as typeof var2 & { TEXTURE_MIN_FILTER: unknown }).TEXTURE_MIN_FILTER,
                        (var2 as typeof var2 & { LINEAR: unknown }).LINEAR
                    );
                    const var13 = new Float32Array([1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1]);
                    const var14 = (var2 as typeof var2 & { createBuffer: () => unknown }).createBuffer();
                    (var2 as typeof var2 & { bindBuffer: (arg0: unknown, arg1: unknown) => void }).bindBuffer(
                        (var2 as typeof var2 & { ARRAY_BUFFER: unknown }).ARRAY_BUFFER,
                        var14
                    );
                    (
                        var2 as typeof var2 & { bufferData: (arg0: unknown, arg1: Float32Array<ArrayBuffer>, arg2: unknown) => void }
                    ).bufferData(
                        (var2 as typeof var2 & { ARRAY_BUFFER: unknown }).ARRAY_BUFFER,
                        var13,
                        (var2 as typeof var2 & { STATIC_DRAW: unknown }).STATIC_DRAW
                    );
                    const var15 = (var2 as typeof var2 & { getAttribLocation: (arg0: unknown, arg1: string) => unknown }).getAttribLocation(
                        var8,
                        'aPosition'
                    );
                    const var16 = (
                        var2 as typeof var2 & { getUniformLocation: (arg0: unknown, arg1: string) => unknown }
                    ).getUniformLocation(var8, 'uFPTex');
                    (var2 as typeof var2 & { enableVertexAttribArray: (arg0: unknown) => void }).enableVertexAttribArray(var15);
                    (
                        var2 as typeof var2 & {
                            vertexAttribPointer: (
                                arg0: unknown,
                                arg1: number,
                                arg2: unknown,
                                arg3: boolean,
                                arg4: number,
                                arg5: number
                            ) => void;
                        }
                    ).vertexAttribPointer(var15, 2, (var2 as typeof var2 & { FLOAT: unknown }).FLOAT, false, 0, 0);
                    (var2 as typeof var2 & { uniform1i: (arg0: unknown, arg1: number) => void }).uniform1i(var16, 0);
                    (var2 as typeof var2 & { drawArrays: (arg0: unknown, arg1: number, arg2: number) => void }).drawArrays(
                        (var2 as typeof var2 & { TRIANGLES: unknown }).TRIANGLES,
                        0,
                        6
                    );
                    const var17 = new Uint8Array(16);
                    (
                        var2 as typeof var2 & {
                            readPixels: (
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown,
                                arg6: Uint8Array<ArrayBuffer>
                            ) => void;
                        }
                    ).readPixels(
                        0,
                        0,
                        2,
                        2,
                        (var2 as typeof var2 & { RGBA: unknown }).RGBA,
                        (var2 as typeof var2 & { UNSIGNED_BYTE: unknown }).UNSIGNED_BYTE,
                        var17
                    );
                    if (Math.abs(var17[0] - 127) < 10) {
                        var3.OES_texture_float_linear = true;
                    }
                } catch ($ex) {
                    console.log($ex);
                    console.log(($ex as { stack: unknown }).stack);
                }
            }
            (var2 as typeof var2 & { deleteTexture: (arg0: unknown) => void }).deleteTexture(var6);
            (var2 as typeof var2 & { deleteFramebuffer: (arg0: unknown) => void }).deleteFramebuffer(var7);
            (var2 as typeof var2 & { bindTexture: (arg0: unknown, arg1: unknown) => void }).bindTexture(
                (var2 as typeof var2 & { TEXTURE_2D: unknown }).TEXTURE_2D,
                null
            );
            (var2 as typeof var2 & { bindFramebuffer: (arg0: unknown, arg1: unknown) => void }).bindFramebuffer(
                (var2 as typeof var2 & { FRAMEBUFFER: unknown }).FRAMEBUFFER,
                null
            );
        }
        const var18 = {} as {
            // 789 obf: bootstrap.maxVertexUniformVectors
            maxVertexUniformVectors: unknown;
            // 789 obf: bootstrap.maxFragmentUniformVectors
            maxFragmentUniformVectors: unknown;
            // 789 obf: bootstrap.maxTextureSize
            maxTextureSize: unknown;
            // 789 obf: bootstrap.maxVertexTextureImageUnits
            maxVertexTextureImageUnits: unknown;
            // 789 obf: bootstrap.maxVertexAttribs
            maxVertexAttribs: unknown;
            // 789 obf: bootstrap.maxVaryingVectors
            maxVaryingVectors: unknown;
            // 789 obf: bootstrap.anisotropyMax
            anisotropyMax: unknown;
        };
        var18.maxVertexUniformVectors = (var2 as typeof var2 & { getParameter: (arg0: unknown) => unknown }).getParameter(
            (var2 as typeof var2 & { MAX_VERTEX_UNIFORM_VECTORS: unknown }).MAX_VERTEX_UNIFORM_VECTORS
        );
        var18.maxFragmentUniformVectors = (var2 as typeof var2 & { getParameter: (arg0: unknown) => unknown }).getParameter(
            (var2 as typeof var2 & { MAX_FRAGMENT_UNIFORM_VECTORS: unknown }).MAX_FRAGMENT_UNIFORM_VECTORS
        );
        var18.maxTextureSize = (var2 as typeof var2 & { getParameter: (arg0: unknown) => unknown }).getParameter(
            (var2 as typeof var2 & { MAX_TEXTURE_SIZE: unknown }).MAX_TEXTURE_SIZE
        );
        var18.maxVertexTextureImageUnits = (var2 as typeof var2 & { getParameter: (arg0: unknown) => unknown }).getParameter(
            (var2 as typeof var2 & { MAX_VERTEX_TEXTURE_IMAGE_UNITS: unknown }).MAX_VERTEX_TEXTURE_IMAGE_UNITS
        );
        var18.maxVertexAttribs = (var2 as typeof var2 & { getParameter: (arg0: unknown) => unknown }).getParameter(
            (var2 as typeof var2 & { MAX_VERTEX_ATTRIBS: unknown }).MAX_VERTEX_ATTRIBS
        );
        var18.maxVaryingVectors = (var2 as typeof var2 & { getParameter: (arg0: unknown) => unknown }).getParameter(
            (var2 as typeof var2 & { MAX_VARYING_VECTORS: unknown }).MAX_VARYING_VECTORS
        );
        const var19: EXT_texture_filter_anisotropic | null =
            (var2 as typeof var2 & { getExtension: (arg0: string) => EXT_texture_filter_anisotropic | null }).getExtension(
                'EXT_texture_filter_anisotropic'
            ) ||
            (var2 as typeof var2 & { getExtension: (arg0: string) => EXT_texture_filter_anisotropic | null }).getExtension(
                'MOZ_EXT_texture_filter_anisotropic'
            ) ||
            (var2 as typeof var2 & { getExtension: (arg0: string) => EXT_texture_filter_anisotropic | null }).getExtension(
                'WEBKIT_EXT_texture_filter_anisotropic'
            );
        if (var19 !== null) {
            var18.anisotropyMax = (var2 as typeof var2 & { getParameter: (arg0: number) => unknown }).getParameter(
                var19.MAX_TEXTURE_MAX_ANISOTROPY_EXT
            );
        }
        return {
            supported: true,
            data: {
                extensions: var3,
                params: var18
            }
        };
    },

    // 789 obf: bootstrap.bxa.webWorkers
    webWorkers() {
        if (!window.Worker) {
            return field_4639;
        } else {
            return field_4638;
        }
    },

    // 789 obf: bootstrap.bxa.blob
    blob() {
        try {
            const var1 = new Array<string>('Hello', 'World');
            const var2 = new Blob(var1, { type: 'text/plain' });
            return field_4638;
        } catch ($ex) {
            return field_4639;
        }
    },

    // 789 obf: bootstrap.bxa.webSockets
    webSockets() {
        if (!window.WebSocket) {
            return field_4639;
        }
        if ('binaryType' in WebSocket.prototype) {
            return field_4638;
        }
        try {
            if (!new WebSocket(('https:' == location.protocol ? 'wss' : 'ws') + '://.').binaryType) {
                return field_4639;
            } else {
                return field_4638;
            }
        } catch ($ex) {
            return field_4639;
        }
    },

    // 789 obf: bootstrap.bxa.webSocketsOnWebWorkers
    webSocketsOnWebWorkers(
        arg0: unknown,
        arg1: (arg0: { supported: boolean } | { supported: unknown; data: unknown; error: unknown }) => void
    ) {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
            return field_4639;
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
            return field_4639;
        }
        const var1 = new Worker(arg0 + 'c.js');
        var1.postMessage = BrowserRuntime.method_37(var1, 'postMessage');
        let var2 = false;
        const var3 = window.setTimeout((): void => {
            var2 = true;
            arg1(field_4639);
        }, 1e4);
        var1.onmessage = (arg0: {
            // 789 obf: bootstrap.data
            data: { messageType: number; supported: unknown; data: unknown; error: unknown };
        }) => {
            if (var2) {
                return;
            }
            clearTimeout(var3);
            var1.terminate();
            if (arg0.data && arg0.data.messageType === CapabilityQueryType.field_763) {
                arg1({
                    supported: arg0.data.supported,
                    data: arg0.data.data,
                    error: arg0.data.error
                });
            } else {
                arg1(field_4639);
            }
        };
        var1.postMessage(CapabilityQueryType.field_763);
        return null;
    },

    // 789 obf: bootstrap.bxa.fileSystem
    fileSystem() {
        if (BrowserRuntime.method_37(window, 'requestFileSystem') !== undefined) {
            return field_4638;
        } else {
            return field_4639;
        }
    },

    // 789 obf: bootstrap.bxa.fileSystemQuota
    fileSystemQuota(arg0: number, arg1: (arg0: { supported: boolean } | { supported: boolean; error: string }) => void) {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            return field_4639;
        }
        if (arg0 < 0) {
            return field_4638;
        }
        const method_7496 = (arg0_2?: unknown, arg1_2?: unknown): void => {
            const method_7497 = (arg0_2: number): void => {
                if (arg0_2 < arg0) {
                    arg1(field_4639);
                    method_4241(field_4648);
                } else {
                    arg1(field_4638);
                    method_4241(field_4645);
                }
            };

            const method_7498 = (arg0: {
                // 789 obf: bootstrap._bwv
                field_788: unknown;
            }): void => {
                arg1({
                    supported: false,
                    error: '1 ' + arg0.field_788
                });
                method_4241(field_4646);
            };
            if (BrowserRuntime.method_37(navigator, 'persistentStorage') !== undefined) {
                (
                    BrowserRuntime.method_37(navigator, 'persistentStorage')!.requestQuota as ((
                        arg0: number,
                        arg1: typeof method_7497,
                        arg2: typeof method_7498
                    ) => void) &
                        ((bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void) => void)
                )(arg0, method_7497, method_7498);
            } else {
                (
                    BrowserRuntime.method_37(window, 'storageInfo')!.requestQuota as ((
                        arg0: number,
                        arg1: number,
                        arg2: typeof method_7497,
                        arg3: typeof method_7498
                    ) => void) &
                        ((storage: number, bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void) => void)
                )(BrowserRuntime.method_37(window, 'storageInfo')!.PERSISTENT, arg0, method_7497, method_7498);
            }
        };

        const method_7499 = (arg0: {
            // 789 obf: bootstrap._bwv
            field_788: unknown;
        }): void => {
            arg1({
                supported: false,
                error: '2 ' + arg0.field_788
            });
            method_4241(field_4647);
        };
        if (BrowserRuntime.method_37(navigator, 'persistentStorage') !== undefined) {
            (
                BrowserRuntime.method_37(navigator, 'persistentStorage')!.queryUsageAndQuota as ((
                    arg0: typeof method_7496,
                    arg1: typeof method_7499
                ) => void) &
                    ((ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void) => void)
            )(method_7496, method_7499);
        } else {
            (
                BrowserRuntime.method_37(window, 'storageInfo')!.queryUsageAndQuota as ((
                    arg0: number,
                    arg1: typeof method_7496,
                    arg2: typeof method_7499
                ) => void) &
                    ((storage: number, ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void) => void)
            )(BrowserRuntime.method_37(window, 'storageInfo')!.PERSISTENT, method_7496, method_7499);
        }
        field_4649 = true;
        if (method_4239 !== undefined) {
            method_4239();
        }
        return null;
    },

    // 789 obf: bootstrap.bxa.indexedDB
    indexedDB() {
        if (BrowserRuntime.method_37(window, 'indexedDB') !== undefined) {
            return field_4638;
        } else {
            return field_4639;
        }
    },

    // 789 obf: bootstrap.bxa.webSQL
    webSQL() {
        if (BrowserRuntime.method_37(window, 'openDatabase') !== undefined) {
            return field_4638;
        } else {
            return field_4639;
        }
    },

    // 789 obf: bootstrap.bxa.webAudio
    webAudio() {
        if (BrowserRuntime.method_37(window, 'audioContext') !== undefined) {
            return field_4638;
        } else {
            return field_4639;
        }
    },

    // 789 obf: bootstrap.bxa.oggVorbis
    oggVorbis() {
        const var1 = document.createElement('audio');
        if (var1.canPlayType && var1.canPlayType('audio/ogg; codecs="vorbis"') != '') {
            return field_4638;
        } else {
            return field_4639;
        }
    },

    // 789 obf: bootstrap.bxa.fullscreen
    fullscreen() {
        if (BrowserRuntime.method_37(document, 'exitFullscreen') !== undefined || BrowserRuntime.method_37(document, 'cancelFullscreen') !== undefined || BrowserRuntime.method_37(document, 'cancelFullScreen') !== undefined) {
            return field_4638;
        } else {
            return field_4639;
        }
    },

    // 789 obf: bootstrap.bxa.requestAnimationFrame
    requestAnimationFrame() {
        if (BrowserRuntime.method_37(window, 'requestAnimationFrame') !== undefined) {
            return field_4638;
        } else {
            return field_4639;
        }
    }
};

// 789 obf: bootstrap.bxa.t
const method_4242 =
    (arg0: {
        // 789 obf: bootstrap.charAt
        charAt: (arg0: number) => string;

        // 789 obf: bootstrap.slice
        slice: (arg0: number) => unknown;
    }) =>
    (arg0_2: unknown, arg1: unknown) => {
        return method_4237(arg0, arg0_2, arg1 as (arg0: unknown) => void);
    };

// 789 obf: bootstrap.bxa.s
const method_4243 =
    (arg0: {
        // 789 obf: bootstrap.charAt
        charAt: (arg0: number) => string;

        // 789 obf: bootstrap.slice
        slice: (arg0: number) => unknown;
    }) =>
    (arg0_2: unknown) => {
        const var1 = method_4237(arg0, undefined, arg0_2 as (arg0: unknown) => void);
        if (var1 === null) {
            return null;
        } else {
            return (var1 as typeof var1 & { supported: unknown }).supported;
        }
    };
for (const var1 in field_4642) {
    const var2 = var1.charAt(0).toUpperCase() + var1.slice(1);
    (WebGLSupportQuery as typeof WebGLSupportQuery & Record<string, unknown>)['test' + var2] = method_4242(var1);
    (WebGLSupportQuery as typeof WebGLSupportQuery & Record<string, unknown>)['is' + var2 + 'Supported'] = method_4243(var1);
}
