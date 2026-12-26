import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { CapabilityQueryType } from './CapabilityQueryType';

// 780 obf: bootstrap.brs

// 780 obf: bootstrap.brs.v
let method_4068: (arg0: () => void, arg1: (arg0: number | undefined) => void) => void;

// 780 obf: bootstrap.brs.g
const field_4360 = {
    // 780 obf: bootstrap.brs.supported
    supported: true
};
// 780 obf: bootstrap.brs.d
const field_4361 = {
    // 780 obf: bootstrap.brs.supported
    supported: false
};
// 780 obf: bootstrap.brs.c
const field_4362 = false;
// 780 obf: bootstrap.brs.n
// 780 obf: bootstrap.brs
export class WebGLSupportQuery {
    private constructor() {}

    // 780 obf: bootstrap.brs.testFeatureSet
    static testFeatureSet: (arg0: unknown[], arg1: (arg0: unknown) => void) => void;

    // 780 obf: bootstrap.brs.MIN_TEXTURE_SIZE
    static MIN_TEXTURE_SIZE: number;

    // 780 obf: bootstrap.brs.MIN_FRAGMENT_UNIFORM_VECTORS
    static MIN_FRAGMENT_UNIFORM_VECTORS: number;

    // 780 obf: bootstrap.brs.MIN_VERTEX_UNIFORM_VECTORS
    static MIN_VERTEX_UNIFORM_VECTORS: number;
}

// 780 obf: bootstrap.brs.k
let field_4365 = 0;

// 780 obf: bootstrap.brs.setLocalStorageCallbacks
(
    window as typeof window & { setLocalStorageCallbacks: (arg0: () => void, arg1: (arg0: number | undefined) => void) => void }
).setLocalStorageCallbacks = (arg0: () => void, arg1: (arg0: number | undefined) => void): void => {
    method_4068(arg0, arg1);
};

// 780 obf: bootstrap.brs.o
const method_4069 = (arg0: unknown, arg1: unknown, arg2: (arg0: unknown) => void) => {
    const var1 = (field_4364 as typeof field_4364 & unknown[])[arg0 as number];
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
                error: ($ex as { message: unknown }).message
            };
        }
    }
    return (var1 as typeof var1 & { result: unknown }).result;
};

// 780 obf: bootstrap.brs.p
const method_4070 =
    (arg0: (null | undefined)[], arg1: unknown, arg2: (arg0: (null | undefined)[]) => void) =>
    (arg0_2: unknown): void => {
        (field_4364 as typeof field_4364 & { result: unknown }[])[arg1 as number].result = arg0[arg1 as number] = arg0_2 as
            null | undefined;
        field_4365--;
        if (field_4365 === 0) {
            arg2(arg0);
        }
    };

// 780 obf: bootstrap.brs.testFeatureSet
WebGLSupportQuery.testFeatureSet = (arg0: unknown[], arg1: (arg0: unknown) => void): void => {
    if (field_4365 > 0) {
        throw new Error('1292 ');
    }
    const var1: Record<number, null | undefined> = {};
    for (const var2 in field_4364) {
        (var1 as typeof var1 & Record<string, unknown>)[var2] = method_4069(
            var2,
            arg0 !== undefined ? (arg0 as typeof arg0 & Record<string, unknown>)[var2] : undefined,
            method_4070(var1 as (null | undefined)[], var2, arg1)
        );
        if ((var1 as typeof var1 & Record<string, unknown>)[var2] === null) {
            field_4365++;
        }
    }
    if (field_4365 === 0) {
        arg1(var1);
    }
};
// 780 obf: bootstrap.brs.e
const field_4366 = (WebGLSupportQuery as typeof WebGLSupportQuery & { getFeatureSet: unknown }).getFeatureSet;

// 780 obf: bootstrap.brs.MIN_TEXTURE_SIZE
WebGLSupportQuery.MIN_TEXTURE_SIZE = 2048;
// 780 obf: bootstrap.brs.MIN_FRAGMENT_UNIFORM_VECTORS
WebGLSupportQuery.MIN_FRAGMENT_UNIFORM_VECTORS = 221;
// 780 obf: bootstrap.brs.MIN_VERTEX_UNIFORM_VECTORS
WebGLSupportQuery.MIN_VERTEX_UNIFORM_VECTORS = 251;

// 780 obf: bootstrap.brs.m
let method_4071: () => void;
let method_4072: (arg0: number) => void;
// 780 obf: bootstrap.brs.t
const field_4367 = 0;
// 780 obf: bootstrap.brs.s
const field_4368 = 1;
// 780 obf: bootstrap.brs.j
const field_4369 = 2;
// 780 obf: bootstrap.brs.u
const field_4370 = 3;
// 780 obf: bootstrap.brs.b
let field_4371 = false;
// 780 obf: bootstrap.brs.i
let field_4372: number | undefined = undefined;

// 780 obf: bootstrap.brs.v
method_4068 = (arg0: () => void, arg1: (arg0: number | undefined) => void): void => {
    if (field_4371) {
        arg0();
    }
    method_4071 = arg0;
    if (field_4372 !== undefined) {
        arg1(field_4372);
    }
    method_4072 = arg1;
};

// 780 obf: bootstrap.brs.h
const method_4073 = (arg0: number): void => {
    field_4372 = arg0;
    if (method_4072 !== undefined) {
        method_4072(arg0);
    }
};

// 780 obf: bootstrap.brs.y
const field_4364: {
    // 780 obf: bootstrap.brs.typedArrays
    typedArrays: () => { supported: boolean };

    // 780 obf: bootstrap.brs.webGL
    webGL: (arg0: unknown) =>
        | { supported: boolean }
        | {
              supported: true;
              data: {
                  extensions: {};
                  params: {
                      // 780 obf: bootstrap.maxVertexUniformVectors
                      maxVertexUniformVectors: unknown;
                      // 780 obf: bootstrap.maxFragmentUniformVectors
                      maxFragmentUniformVectors: unknown;
                      // 780 obf: bootstrap.maxTextureSize
                      maxTextureSize: unknown;
                      // 780 obf: bootstrap.maxVertexTextureImageUnits
                      maxVertexTextureImageUnits: unknown;
                      // 780 obf: bootstrap.maxVertexAttribs
                      maxVertexAttribs: unknown;
                      // 780 obf: bootstrap.maxVaryingVectors
                      maxVaryingVectors: unknown;
                      // 780 obf: bootstrap.anisotropyMax
                      anisotropyMax: unknown;
                  };
              };
          };

    // 780 obf: bootstrap.brs.webWorkers
    webWorkers: () => { supported: boolean };

    // 780 obf: bootstrap.brs.blob
    blob: () => { supported: boolean };

    // 780 obf: bootstrap.brs.webSockets
    webSockets: () => { supported: boolean };

    // 780 obf: bootstrap.brs.webSocketsOnWebWorkers
    webSocketsOnWebWorkers: (
        arg0: string,
        arg1: (arg0: { supported: boolean } | { supported: unknown; data: unknown; error: unknown }) => void
    ) => { supported: boolean } | null;

    // 780 obf: bootstrap.brs.fileSystem
    fileSystem: () => { supported: boolean };

    // 780 obf: bootstrap.brs.fileSystemQuota
    fileSystemQuota: (
        arg0: number,
        arg1: (arg0: { supported: boolean } | { supported: boolean; error: string }) => void
    ) => { supported: boolean } | null;

    // 780 obf: bootstrap.brs.indexedDB
    indexedDB: () => { supported: boolean };

    // 780 obf: bootstrap.brs.webAudio
    webAudio: () => { supported: boolean };

    // 780 obf: bootstrap.brs.oggVorbis
    oggVorbis: () => { supported: boolean };

    // 780 obf: bootstrap.brs.fullscreen
    fullscreen: () => { supported: boolean };

    // 780 obf: bootstrap.brs.requestAnimationFrame
    requestAnimationFrame: () => { supported: boolean };
} = {
    // 780 obf: bootstrap.brs.typedArrays
    typedArrays() {
        if (!window.ArrayBuffer) {
            return field_4361;
        } else {
            return field_4360;
        }
    },

    // 780 obf: bootstrap.brs.webGL
    webGL(arg0: unknown) {
        if (!window.WebGLRenderingContext) {
            return field_4361;
        }
        const var1 = document.createElement('canvas');
        const var2 = var1.getContext('webgl', arg0) || (var1.getContext('experimental-webgl', arg0) as WebGLRenderingContext | null);
        if (!var2) {
            return field_4361;
        }
        const var3: { WEBGL_color_buffer_float?: boolean; OES_texture_float_linear?: boolean } = {};
        const var4 = (var2 as typeof var2 & { getSupportedExtensions: () => number[] }).getSupportedExtensions();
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
                        throw new Error('1293 ');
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
                        throw new Error('1294 ');
                    }
                    (var2 as typeof var2 & { linkProgram: (arg0: unknown) => void }).linkProgram(var8);
                    if (!(var2 as typeof var2 & { getProgramParameter: (arg0: unknown, arg1: unknown) => unknown }).getProgramParameter(var8, (var2 as typeof var2 & { LINK_STATUS: unknown }).LINK_STATUS)) {
                        throw new Error('1295 ');
                    }
                    (var2 as typeof var2 & { useProgram: (arg0: unknown) => void }).useProgram(var8);
                    if (Float32Array === undefined) {
                        return field_4361;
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
            // 780 obf: bootstrap.maxVertexUniformVectors
            maxVertexUniformVectors: unknown;
            // 780 obf: bootstrap.maxFragmentUniformVectors
            maxFragmentUniformVectors: unknown;
            // 780 obf: bootstrap.maxTextureSize
            maxTextureSize: unknown;
            // 780 obf: bootstrap.maxVertexTextureImageUnits
            maxVertexTextureImageUnits: unknown;
            // 780 obf: bootstrap.maxVertexAttribs
            maxVertexAttribs: unknown;
            // 780 obf: bootstrap.maxVaryingVectors
            maxVaryingVectors: unknown;
            // 780 obf: bootstrap.anisotropyMax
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

    // 780 obf: bootstrap.brs.webWorkers
    webWorkers() {
        if (!window.Worker) {
            return field_4361;
        } else {
            return field_4360;
        }
    },

    // 780 obf: bootstrap.brs.blob
    blob() {
        try {
            const var1 = new Array<unknown>(['Hello', 'World']);
            const var2 = new (Blob as (new (arg0: typeof var1, arg1: { type: string }) => Blob) & typeof Blob)(var1, {
                type: 'text/plain'
            });
            return field_4360;
        } catch ($ex) {
            return field_4361;
        }
    },

    // 780 obf: bootstrap.brs.webSockets
    webSockets() {
        if (!window.WebSocket) {
            return field_4361;
        }
        if ('binaryType' in WebSocket.prototype) {
            return field_4360;
        }
        try {
            if (!new WebSocket(('https:' == location.protocol ? 'wss' : 'ws') + '://.').binaryType) {
                return field_4361;
            } else {
                return field_4360;
            }
        } catch ($ex) {
            return field_4361;
        }
    },

    // 780 obf: bootstrap.brs.webSocketsOnWebWorkers
    webSocketsOnWebWorkers(
        arg0: string,
        arg1: (arg0: { supported: boolean } | { supported: unknown; data: unknown; error: unknown }) => void
    ) {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
            return field_4361;
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
            return field_4361;
        }
        const var1 = new Worker(arg0 + 'd.js');
        var1.postMessage = BrowserRuntime.method_17(var1, 'postMessage');
        let var2 = false;
        const var3 = window.setTimeout((): void => {
            var2 = true;
            arg1(field_4361);
        }, 1e4);
        var1.onmessage = (arg0: {
            // 780 obf: bootstrap.data
            data: { messageType: number; supported: unknown; data: unknown; error: unknown };
        }) => {
            if (var2) {
                return;
            }
            clearTimeout(var3);
            var1.terminate();
            if (arg0.data && arg0.data.messageType === CapabilityQueryType.field_663) {
                arg1({
                    supported: arg0.data.supported,
                    data: arg0.data.data,
                    error: arg0.data.error
                });
            } else {
                arg1(field_4361);
            }
        };
        var1.postMessage(CapabilityQueryType.field_663);
        return null;
    },

    // 780 obf: bootstrap.brs.fileSystem
    fileSystem() {
        if (BrowserRuntime.method_17(window, 'requestFileSystem') !== undefined) {
            return field_4360;
        } else {
            return field_4361;
        }
    },

    // 780 obf: bootstrap.brs.fileSystemQuota
    fileSystemQuota(arg0: number, arg1: (arg0: { supported: boolean } | { supported: boolean; error: string }) => void) {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            return field_4361;
        }
        if (arg0 < 0) {
            return field_4360;
        }
        const method_7311 = (arg0_2?: unknown, arg1_2?: unknown): void => {
            const method_7312 = (arg0_2: number): void => {
                if (arg0_2 < arg0) {
                    arg1(field_4361);
                    method_4073(field_4370);
                } else {
                    arg1(field_4360);
                    method_4073(field_4367);
                }
            };

            const method_7313 = (arg0: {
                // 780 obf: bootstrap.message
                message: string;
            }): void => {
                arg1({
                    supported: false,
                    error: '1 ' + arg0.message
                });
                method_4073(field_4368);
            };
            if (BrowserRuntime.method_17(navigator, 'persistentStorage') !== undefined) {
                BrowserRuntime.method_17(navigator, 'persistentStorage')!.requestQuota(arg0, method_7312, method_7313);
            } else {
                BrowserRuntime.method_17(window, 'storageInfo')!.requestQuota(
                    BrowserRuntime.method_17(window, 'storageInfo')!.PERSISTENT,
                    arg0,
                    method_7312,
                    method_7313
                );
            }
        };

        const method_7314 = (arg0: {
            // 780 obf: bootstrap.message
            message: string;
        }): void => {
            arg1({
                supported: false,
                error: '2 ' + arg0.message
            });
            method_4073(field_4369);
        };
        if (BrowserRuntime.method_17(navigator, 'persistentStorage') !== undefined) {
            BrowserRuntime.method_17(navigator, 'persistentStorage')!.queryUsageAndQuota(method_7311, method_7314);
        } else {
            BrowserRuntime.method_17(window, 'storageInfo')!.queryUsageAndQuota(
                BrowserRuntime.method_17(window, 'storageInfo')!.PERSISTENT,
                method_7311,
                method_7314
            );
        }
        field_4371 = true;
        if (method_4071 !== undefined) {
            method_4071();
        }
        return null;
    },

    // 780 obf: bootstrap.brs.indexedDB
    indexedDB() {
        if (BrowserRuntime.method_17(window, 'indexedDB') !== undefined) {
            return field_4360;
        } else {
            return field_4361;
        }
    },

    // 780 obf: bootstrap.brs.webAudio
    webAudio() {
        if (BrowserRuntime.method_17(window, 'audioContext') !== undefined) {
            return field_4360;
        } else {
            return field_4361;
        }
    },

    // 780 obf: bootstrap.brs.oggVorbis
    oggVorbis() {
        const var1 = document.createElement('audio');
        if (var1.canPlayType && var1.canPlayType('audio/ogg; codecs="vorbis"') != '') {
            return field_4360;
        } else {
            return field_4361;
        }
    },

    // 780 obf: bootstrap.brs.fullscreen
    fullscreen() {
        if (BrowserRuntime.method_17(document, 'exitFullscreen') !== undefined || BrowserRuntime.method_17(document, 'cancelFullscreen') !== undefined || BrowserRuntime.method_17(document, 'cancelFullScreen') !== undefined) {
            return field_4360;
        } else {
            return field_4361;
        }
    },

    // 780 obf: bootstrap.brs.requestAnimationFrame
    requestAnimationFrame() {
        if (BrowserRuntime.method_17(window, 'requestAnimationFrame') !== undefined) {
            return field_4360;
        } else {
            return field_4361;
        }
    }
};

// 780 obf: bootstrap.brs.r
const method_4074 =
    (arg0: {
        // 780 obf: bootstrap.charAt
        charAt: (arg0: number) => string;

        // 780 obf: bootstrap.slice
        slice: (arg0: number) => unknown;
    }) =>
    (arg0_2: unknown, arg1: unknown) => {
        return method_4069(arg0, arg0_2, arg1 as (arg0: unknown) => void);
    };

// 780 obf: bootstrap.brs.q
const method_4075 =
    (arg0: {
        // 780 obf: bootstrap.charAt
        charAt: (arg0: number) => string;

        // 780 obf: bootstrap.slice
        slice: (arg0: number) => unknown;
    }) =>
    (arg0_2: unknown) => {
        const var1 = method_4069(arg0, undefined, arg0_2 as (arg0: unknown) => void);
        if (var1 === null) {
            return null;
        } else {
            return (var1 as typeof var1 & { supported: unknown }).supported;
        }
    };
for (const var1 in field_4364) {
    const var2 = var1.charAt(0).toUpperCase() + var1.slice(1);
    (WebGLSupportQuery as typeof WebGLSupportQuery & Record<string, unknown>)['test' + var2] = method_4074(var1);
    (WebGLSupportQuery as typeof WebGLSupportQuery & Record<string, unknown>)['is' + var2 + 'Supported'] = method_4075(var1);
}
