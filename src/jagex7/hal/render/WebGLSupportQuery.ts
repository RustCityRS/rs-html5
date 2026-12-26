import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { CapabilityQueryType } from './CapabilityQueryType';

// 831 obf: bootstrap.cb

// 831 obf: bootstrap.cb.z
let method_4050: (arg0: () => void, arg1: (arg0: number | undefined) => void) => void;

// 831 obf: bootstrap.cb.h
const field_4398 = {
    // 831 obf: bootstrap.cb.supported
    supported: true
};
// 831 obf: bootstrap.cb.d
const field_4399 = {
    // 831 obf: bootstrap.cb.supported
    supported: false
};
// 831 obf: bootstrap.cb.c
const field_4400 = false;
// 831 obf: bootstrap.cb.q
// 831 obf: bootstrap.cb
export class WebGLSupportQuery {
    private constructor() {}

    // 831 obf: bootstrap.cb.testFeatureSet
    static testFeatureSet: (arg0: unknown[], arg1: (arg0: unknown) => void) => void;

    // 831 obf: bootstrap.cb.MIN_TEXTURE_SIZE
    static MIN_TEXTURE_SIZE: number;

    // 831 obf: bootstrap.cb.MIN_FRAGMENT_UNIFORM_VECTORS
    static MIN_FRAGMENT_UNIFORM_VECTORS: number;

    // 831 obf: bootstrap.cb.MIN_VERTEX_UNIFORM_VECTORS
    static MIN_VERTEX_UNIFORM_VECTORS: number;
}

// 831 obf: bootstrap.cb.m
let field_4403 = 0;

// 831 obf: bootstrap.cb.setLocalStorageCallbacks
(
    window as typeof window & { setLocalStorageCallbacks: (arg0: () => void, arg1: (arg0: number | undefined) => void) => void }
).setLocalStorageCallbacks = (arg0: () => void, arg1: (arg0: number | undefined) => void): void => {
    method_4050(arg0, arg1);
};

// 831 obf: bootstrap.cb.r
const method_4051 = (arg0: unknown, arg1: unknown, arg2: (arg0: unknown) => void) => {
    const var1 = (field_4402 as typeof field_4402 & unknown[])[arg0 as number];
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
                error: ($ex as { field_387: unknown }).field_387
            };
        }
    }
    return (var1 as typeof var1 & { result: unknown }).result;
};

// 831 obf: bootstrap.cb.s
const method_4052 =
    (arg0: (null | undefined)[], arg1: unknown, arg2: (arg0: (null | undefined)[]) => void) =>
    (arg0_2: unknown): void => {
        (field_4402 as typeof field_4402 & { result: unknown }[])[arg1 as number].result = arg0[arg1 as number] = arg0_2 as
            null | undefined;
        field_4403--;
        if (field_4403 === 0) {
            arg2(arg0);
        }
    };

// 831 obf: bootstrap.cb.testFeatureSet
WebGLSupportQuery.testFeatureSet = (arg0: unknown[], arg1: (arg0: unknown) => void): void => {
    if (field_4403 > 0) {
        throw new Error('689 ');
    }
    const var1: Record<number, null | undefined> = {};
    for (const var2 in field_4402) {
        (var1 as typeof var1 & Record<string, unknown>)[var2] = method_4051(
            var2,
            arg0 !== undefined ? (arg0 as typeof arg0 & Record<string, unknown>)[var2] : undefined,
            method_4052(var1 as (null | undefined)[], var2, arg1)
        );
        if ((var1 as typeof var1 & Record<string, unknown>)[var2] === null) {
            field_4403++;
        }
    }
    if (field_4403 === 0) {
        arg1(var1);
    }
};
// 831 obf: bootstrap.cb.e
const field_4404 = (WebGLSupportQuery as typeof WebGLSupportQuery & { getFeatureSet: unknown }).getFeatureSet;

// 831 obf: bootstrap.cb.MIN_TEXTURE_SIZE
WebGLSupportQuery.MIN_TEXTURE_SIZE = 2048;
// 831 obf: bootstrap.cb.MIN_FRAGMENT_UNIFORM_VECTORS
WebGLSupportQuery.MIN_FRAGMENT_UNIFORM_VECTORS = 221;
// 831 obf: bootstrap.cb.MIN_VERTEX_UNIFORM_VECTORS
WebGLSupportQuery.MIN_VERTEX_UNIFORM_VECTORS = 251;

// 831 obf: bootstrap.cb.o
const field_4402 = {
    // 831 obf: bootstrap.cb.typedArrays
    typedArrays() {
        if (!window.ArrayBuffer) {
            return field_4399;
        } else {
            return field_4398;
        }
    },

    // 831 obf: bootstrap.cb.webGL
    webGL(arg0: WebGLContextAttributes | undefined) {
        if (!window.WebGLRenderingContext) {
            return field_4399;
        }
        const var1 = document.createElement('canvas');
        const var2 = var1.getContext('webgl', arg0) || (var1.getContext('experimental-webgl', arg0) as WebGLRenderingContext | null);
        if (!var2) {
            return field_4399;
        }
        const var3: Record<string, boolean | undefined> = {};
        const var4 = var2.getSupportedExtensions()!;
        for (let var5 = 0; var5 < var4.length; var5++) {
            var3[var4[var5]] = true;
        }
        if (var3.OES_texture_float === true && var3.WEBGL_color_buffer_float === undefined) {
            var2.getExtension('OES_texture_float');
            const var6 = var2.createTexture();
            var2.bindTexture(var2.TEXTURE_2D, var6);
            var2.texImage2D(var2.TEXTURE_2D, 0, var2.RGBA, 2, 2, 0, var2.RGBA, var2.FLOAT, null);
            var2.texParameteri(var2.TEXTURE_2D, var2.TEXTURE_MAG_FILTER, var2.LINEAR);
            var2.texParameteri(var2.TEXTURE_2D, var2.TEXTURE_MIN_FILTER, var2.LINEAR);
            const var7 = var2.createFramebuffer();
            var2.bindFramebuffer(var2.FRAMEBUFFER, var7);

            var2.framebufferTexture2D(var2.FRAMEBUFFER, var2.COLOR_ATTACHMENT0, var2.TEXTURE_2D, var6, 0);
            if (var2.checkFramebufferStatus(var2.FRAMEBUFFER) === var2.FRAMEBUFFER_COMPLETE) {
                var3.WEBGL_color_buffer_float = true;
            } else {
                console.log('FD: FP FBO render target test failed!');
            }
            if (var3.OES_texture_float_linear === undefined) {
                try {
                    const var8 = var2.createProgram();
                    const var9 = var2.createShader(var2.VERTEX_SHADER);
                    (var2 as typeof var2 & { attachShader: (arg0: unknown, arg1: unknown) => void }).attachShader(var8, var9);
                    (var2 as typeof var2 & { shaderSource: (arg0: unknown, arg1: string) => void }).shaderSource(
                        var9,
                        'attribute vec2 aPosition;\n void main() {\n gl_Position=vec4(aPosition,0.0,1.0);\n }'
                    );
                    (var2 as typeof var2 & { compileShader: (arg0: unknown) => void }).compileShader(var9);
                    if (!(var2 as typeof var2 & { getShaderParameter: (arg0: unknown, arg1: unknown) => unknown }).getShaderParameter(var9, var2.COMPILE_STATUS)) {
                        throw new Error('690 ');
                    }
                    const var10 = var2.createShader(var2.FRAGMENT_SHADER);
                    (var2 as typeof var2 & { attachShader: (arg0: unknown, arg1: unknown) => void }).attachShader(var8, var10);
                    (var2 as typeof var2 & { shaderSource: (arg0: unknown, arg1: string) => void }).shaderSource(
                        var10,
                        'uniform sampler2D uFPTex;\n void main() {\n gl_FragColor=texture2D(uFPTex,vec2(1.0,1.0));\n }'
                    );
                    (var2 as typeof var2 & { compileShader: (arg0: unknown) => void }).compileShader(var10);
                    if (!(var2 as typeof var2 & { getShaderParameter: (arg0: unknown, arg1: unknown) => unknown }).getShaderParameter(var10, var2.COMPILE_STATUS)) {
                        throw new Error('691 ');
                    }
                    var2.linkProgram(var8);
                    if (!var2.getProgramParameter(var8, var2.LINK_STATUS)) {
                        throw new Error('692 ');
                    }
                    var2.useProgram(var8);
                    if (Float32Array === undefined) {
                        return field_4399;
                    }
                    const var11 = new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1]);
                    const var12 = var2.createTexture();
                    var2.bindTexture(var2.TEXTURE_2D, var12);
                    var2.texImage2D(var2.TEXTURE_2D, 0, var2.RGBA, 2, 2, 0, var2.RGBA, var2.FLOAT, var11);
                    var2.texParameteri(var2.TEXTURE_2D, var2.TEXTURE_MAG_FILTER, var2.LINEAR);
                    var2.texParameteri(var2.TEXTURE_2D, var2.TEXTURE_MIN_FILTER, var2.LINEAR);
                    const var13 = new Float32Array([1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1]);
                    const var14 = var2.createBuffer();
                    var2.bindBuffer(var2.ARRAY_BUFFER, var14);
                    var2.bufferData(var2.ARRAY_BUFFER, var13, var2.STATIC_DRAW);
                    const var15 = var2.getAttribLocation(var8, 'aPosition');
                    const var16 = var2.getUniformLocation(var8, 'uFPTex');
                    var2.enableVertexAttribArray(var15);

                    var2.vertexAttribPointer(var15, 2, var2.FLOAT, false, 0, 0);
                    var2.uniform1i(var16, 0);
                    var2.drawArrays(var2.TRIANGLES, 0, 6);
                    const var17 = new Uint8Array(16);

                    var2.readPixels(0, 0, 2, 2, var2.RGBA, var2.UNSIGNED_BYTE, var17);
                    if (Math.abs(var17[0] - 127) < 10) {
                        var3.OES_texture_float_linear = true;
                    }
                } catch ($ex) {
                    console.log($ex);
                    console.log(($ex as { stack: unknown }).stack);
                }
            }
            var2.deleteTexture(var6);
            var2.deleteFramebuffer(var7);
            var2.bindTexture(var2.TEXTURE_2D, null);
            var2.bindFramebuffer(var2.FRAMEBUFFER, null);
        }
        const var18 = {} as {
            // 831 obf: bootstrap.maxVertexUniformVectors
            maxVertexUniformVectors: unknown;
            // 831 obf: bootstrap.maxFragmentUniformVectors
            maxFragmentUniformVectors: unknown;
            // 831 obf: bootstrap.maxTextureSize
            maxTextureSize: unknown;
            // 831 obf: bootstrap.maxVertexTextureImageUnits
            maxVertexTextureImageUnits: unknown;
            // 831 obf: bootstrap.maxVertexAttribs
            maxVertexAttribs: unknown;
            // 831 obf: bootstrap.maxVaryingVectors
            maxVaryingVectors: unknown;
            // 831 obf: bootstrap.anisotropyMax
            anisotropyMax: unknown;
        };
        var18.maxVertexUniformVectors = var2.getParameter(var2.MAX_VERTEX_UNIFORM_VECTORS);
        var18.maxFragmentUniformVectors = var2.getParameter(var2.MAX_FRAGMENT_UNIFORM_VECTORS);
        var18.maxTextureSize = var2.getParameter(var2.MAX_TEXTURE_SIZE);
        var18.maxVertexTextureImageUnits = var2.getParameter(var2.MAX_VERTEX_TEXTURE_IMAGE_UNITS);
        var18.maxVertexAttribs = var2.getParameter(var2.MAX_VERTEX_ATTRIBS);
        var18.maxVaryingVectors = var2.getParameter(var2.MAX_VARYING_VECTORS);
        const var19: EXT_texture_filter_anisotropic | null =
            var2.getExtension('EXT_texture_filter_anisotropic') ||
            var2.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
            var2.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
        if (var19 !== null) {
            var18.anisotropyMax = var2.getParameter(var19.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
        }
        return {
            supported: true,
            data: {
                extensions: var3,
                params: var18
            }
        };
    },

    // 831 obf: bootstrap.cb.webWorkers
    webWorkers() {
        if (!window.Worker) {
            return field_4399;
        } else {
            return field_4398;
        }
    },

    // 831 obf: bootstrap.cb.blob
    blob() {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isTypedArraysSupported: () => unknown }).isTypedArraysSupported()) {
            return field_4399;
        }
        const var1 = BrowserRuntime.method_37(window, 'Blob');
        if (var1 === undefined) {
            return field_4399;
        }
        const var2 = new ArrayBuffer(1);
        const var3 = new Uint8Array(var2);
        var3[0] = 123;
        const var4 = new var1([var3], { type: 'application/octet-binary' });
        if (var4 === undefined) {
            return field_4399;
        }
        if (var4.size !== 1) {
            return field_4399;
        }
        return field_4398;
    },

    // 831 obf: bootstrap.cb.blobBuilder
    blobBuilder() {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isTypedArraysSupported: () => unknown }).isTypedArraysSupported()) {
            return field_4399;
        }
        const var1 = BrowserRuntime.method_37(window, 'BlobBuilder');
        if (var1 === undefined) {
            return field_4399;
        }
        const var2 = new ArrayBuffer(1);
        const var3 = var1();
        var3.append(var2);
        const blob = var3.getBlob('application/octet-binary');
        if (blob === undefined) {
            return field_4399;
        }
        if (blob.size !== 1) {
            return field_4399;
        }
        return field_4398;
    },

    // 831 obf: bootstrap.cb.webSockets
    webSockets() {
        if (!window.WebSocket) {
            return field_4399;
        }
        if ('binaryType' in WebSocket.prototype) {
            return field_4398;
        }
        try {
            if (!new WebSocket(('https:' == location.protocol ? 'wss' : 'ws') + '://.').binaryType) {
                return field_4399;
            } else {
                return field_4398;
            }
        } catch ($ex) {
            return field_4399;
        }
    }
} as {
    // 831 obf: bootstrap.cb.typedArrays
    typedArrays: () => { supported: boolean };

    // 831 obf: bootstrap.cb.webGL
    webGL: (arg0: unknown) =>
        | { supported: boolean }
        | {
              supported: true;
              data: {
                  extensions: {};
                  params: {
                      // 831 obf: bootstrap.maxVertexUniformVectors
                      maxVertexUniformVectors: unknown;
                      // 831 obf: bootstrap.maxFragmentUniformVectors
                      maxFragmentUniformVectors: unknown;
                      // 831 obf: bootstrap.maxTextureSize
                      maxTextureSize: unknown;
                      // 831 obf: bootstrap.maxVertexTextureImageUnits
                      maxVertexTextureImageUnits: unknown;
                      // 831 obf: bootstrap.maxVertexAttribs
                      maxVertexAttribs: unknown;
                      // 831 obf: bootstrap.maxVaryingVectors
                      maxVaryingVectors: unknown;
                      // 831 obf: bootstrap.anisotropyMax
                      anisotropyMax: unknown;
                  };
              };
          };

    // 831 obf: bootstrap.cb.webWorkers
    webWorkers: () => { supported: boolean };

    // 831 obf: bootstrap.cb.blob
    blob: () => { supported: boolean };

    // 831 obf: bootstrap.cb.blobBuilder
    blobBuilder: () => { supported: boolean };

    // 831 obf: bootstrap.cb.webSockets
    webSockets: () => { supported: boolean };

    // 831 obf: bootstrap.cb.webSocketsOnWebWorkers
    webSocketsOnWebWorkers: (
        arg0: unknown,
        arg1: (arg0: { supported: boolean } | { supported: unknown; data: unknown; error: unknown }) => void
    ) => { supported: boolean } | null;

    // 831 obf: bootstrap.cb.fileSystem
    fileSystem: (
        arg0: number,
        arg1: (arg0: { supported: boolean } | { supported: boolean; error: string }) => void
    ) => { supported: boolean } | null;

    // 831 obf: bootstrap.cb.indexedDB
    indexedDB: () => { supported: boolean };

    // 831 obf: bootstrap.cb.webSQL
    webSQL: () => { supported: boolean };

    // 831 obf: bootstrap.cb.localStorage
    localStorage: () => { supported: boolean };

    // 831 obf: bootstrap.cb.sessionStorage
    sessionStorage: () => { supported: boolean };

    // 831 obf: bootstrap.cb.webAudio
    webAudio: () => { supported: boolean };

    // 831 obf: bootstrap.cb.oggVorbis
    oggVorbis: () => { supported: boolean };

    // 831 obf: bootstrap.cb.fullscreen
    fullscreen: () => { supported: boolean };

    // 831 obf: bootstrap.cb.requestAnimationFrame
    requestAnimationFrame: () => { supported: boolean };
};

{
    field_4402.webSocketsOnWebWorkers = (
        arg0: unknown,
        arg1: (arg0: { supported: boolean } | { supported: unknown; data: unknown; error: unknown }) => void
    ) => {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
            return field_4399;
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
            return field_4399;
        }
        const var1 = new Worker(arg0 + 'c.js?1417682697647');
        var1.postMessage = BrowserRuntime.method_37(var1, 'postMessage');
        let var2 = false;
        const var3 = window.setTimeout((): void => {
            var2 = true;
            arg1(field_4399);
        }, 1e4);
        var1.onmessage = (arg0: {
            // 831 obf: bootstrap.data
            data: { messageType: number; supported: unknown; data: unknown; error: unknown };
        }) => {
            if (var2) {
                return;
            }
            clearTimeout(var3);
            var1.terminate();
            if (arg0.data && arg0.data.messageType === CapabilityQueryType.field_386) {
                arg1({
                    supported: arg0.data.supported,
                    data: arg0.data.data,
                    error: arg0.data.error
                });
            } else {
                arg1(field_4399);
            }
        };
        var1.postMessage(CapabilityQueryType.field_386);
        return null;
    };
}
// 831 obf: bootstrap.cb.n
let method_4053: () => unknown;
let method_4054: (arg0: number) => unknown;
// 831 obf: bootstrap.cb.x
const field_4405 = 0;
// 831 obf: bootstrap.cb.v
const field_4406 = 1;
// 831 obf: bootstrap.cb.k
const field_4407 = 2;
// 831 obf: bootstrap.cb.y
const field_4408 = 3;
// 831 obf: bootstrap.cb.b
let field_4409 = false;
// 831 obf: bootstrap.cb.j
let field_4410: number | undefined = undefined;

// 831 obf: bootstrap.cb.z
method_4050 = (arg0: () => void, arg1: (arg0: number | undefined) => void): void => {
    if (field_4409) {
        arg0();
    }
    method_4053 = arg0;
    if (field_4410 !== undefined) {
        arg1(field_4410);
    }
    method_4054 = arg1;
};

// 831 obf: bootstrap.cb.i
const method_4055 = (arg0: number): void => {
    field_4410 = arg0;
    if (method_4054 !== undefined) {
        method_4054(arg0);
    }
};

// 831 obf: bootstrap.cb.fileSystem
field_4402.fileSystem = (arg0: number, arg1: (arg0: { supported: boolean } | { supported: boolean; error: string }) => void) => {
    if (BrowserRuntime.method_37(window, 'requestFileSystem') === undefined) {
        return field_4399;
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobSupported: () => unknown }).isBlobSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobBuilderSupported: () => unknown }).isBlobBuilderSupported()) {
        return field_4399;
    }
    if (arg0 < 0) {
        return field_4398;
    }
    const method_7544 = (arg0_2?: unknown, arg1_2?: unknown): void => {
        const method_7545 = (arg0_2: number): void => {
            if (arg0_2 < arg0) {
                arg1(field_4399);
                method_4055(field_4408);
            } else {
                arg1(field_4398);
                method_4055(field_4405);
            }
        };

        const method_7546 = (arg0: {
            // 831 obf: bootstrap._bxl
            field_387: unknown;
        }): void => {
            arg1({
                supported: false,
                error: '1 ' + arg0.field_387
            });
            method_4055(field_4406);
        };
        if (BrowserRuntime.method_37(navigator, 'persistentStorage') !== undefined) {
            (
                BrowserRuntime.method_37(navigator, 'persistentStorage')!.requestQuota as ((
                    arg0: number,
                    arg1: typeof method_7545,
                    arg2: typeof method_7546
                ) => void) &
                    ((bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void) => void)
            )(arg0, method_7545, method_7546);
        } else {
            (
                BrowserRuntime.method_37(window, 'storageInfo')!.requestQuota as ((
                    arg0: number,
                    arg1: number,
                    arg2: typeof method_7545,
                    arg3: typeof method_7546
                ) => void) &
                    ((storage: number, bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void) => void)
            )(BrowserRuntime.method_37(window, 'storageInfo')!.PERSISTENT, arg0, method_7545, method_7546);
        }
    };

    const method_7547 = (arg0: {
        // 831 obf: bootstrap._bxl
        field_387: unknown;
    }): void => {
        arg1({
            supported: false,
            error: '2 ' + arg0.field_387
        });
        method_4055(field_4407);
    };
    if (BrowserRuntime.method_37(navigator, 'persistentStorage') !== undefined) {
        (
            BrowserRuntime.method_37(navigator, 'persistentStorage')!.queryUsageAndQuota as ((
                arg0: typeof method_7544,
                arg1: typeof method_7547
            ) => void) &
                ((ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void) => void)
        )(method_7544, method_7547);
    } else if (BrowserRuntime.method_37(window, 'storageInfo') !== undefined) {
        (
            BrowserRuntime.method_37(window, 'storageInfo')!.queryUsageAndQuota as ((
                arg0: number,
                arg1: typeof method_7544,
                arg2: typeof method_7547
            ) => void) &
                ((storage: number, ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void) => void)
        )(BrowserRuntime.method_37(window, 'storageInfo')!.PERSISTENT, method_7544, method_7547);
    } else {
        setTimeout((): void => {
            arg1(field_4399);
            method_4055(field_4407);
        }, 0);
    }

    field_4409 = true;
    if (method_4053 !== undefined) {
        method_4053();
    }
    return null;
};

// 831 obf: bootstrap.cb.indexedDB
field_4402.indexedDB = () => {
    if (BrowserRuntime.method_37(window, 'indexedDB') !== undefined) {
        const var1 = 'jagex-checkModernIdb';
        const var2 = BrowserRuntime.method_37(window, 'indexedDB').open(var1, 1).onupgradeneeded === null;
        if (!!BrowserRuntime.method_37(window, 'indexedDB').deleteDatabase) {
            BrowserRuntime.method_37(window, 'indexedDB').deleteDatabase(var1);
        }
        if (var2) {
            return field_4398;
        } else {
            return field_4399;
        }
    } else {
        return field_4399;
    }
};

// 831 obf: bootstrap.cb.webSQL
field_4402.webSQL = () => {
    if (BrowserRuntime.method_37(window, 'openDatabase') !== undefined) {
        return field_4398;
    } else {
        return field_4399;
    }
};

// 831 obf: bootstrap.cb.localStorage
field_4402.localStorage = () => {
    const var1 = BrowserRuntime.method_37(window, 'localStorage');
    if (var1 === undefined) {
        return field_4399;
    }
    try {
        var1.setItem('foo', 'bar');
        var1.removeItem('foo');
        return field_4398;
    } catch ($ex) {
        return field_4399;
    }
};

// 831 obf: bootstrap.cb.sessionStorage
field_4402.sessionStorage = () => {
    const var1 = BrowserRuntime.method_37(window, 'sessionStorage');
    if (var1 === undefined) {
        return field_4399;
    }
    try {
        var1.setItem('foo', 'bar');
        var1.removeItem('foo');
        return field_4398;
    } catch ($ex) {
        return field_4399;
    }
};

// 831 obf: bootstrap.cb.webAudio
field_4402.webAudio = () => {
    if (BrowserRuntime.method_37(window, 'audioContext') !== undefined) {
        return field_4398;
    } else {
        return field_4399;
    }
};

// 831 obf: bootstrap.cb.oggVorbis
field_4402.oggVorbis = () => {
    const var1 = document.createElement('audio');
    if (var1.canPlayType && var1.canPlayType('audio/ogg; codecs="vorbis"') != '') {
        return field_4398;
    } else {
        return field_4399;
    }
};

// 831 obf: bootstrap.cb.fullscreen
field_4402.fullscreen = () => {
    if (BrowserRuntime.method_37(document, 'exitFullscreen') !== undefined || BrowserRuntime.method_37(document, 'cancelFullscreen') !== undefined || BrowserRuntime.method_37(document, 'cancelFullScreen') !== undefined) {
        return field_4398;
    } else {
        return field_4399;
    }
};

// 831 obf: bootstrap.cb.requestAnimationFrame
field_4402.requestAnimationFrame = () => {
    if (BrowserRuntime.method_37(window, 'requestAnimationFrame') !== undefined) {
        return field_4398;
    } else {
        return field_4399;
    }
};

// 831 obf: bootstrap.cb.u
const method_4056 =
    (arg0: {
        // 831 obf: bootstrap.charAt
        charAt: (arg0: number) => string;

        // 831 obf: bootstrap.slice
        slice: (arg0: number) => unknown;
    }) =>
    (arg0_2: unknown, arg1: unknown) => {
        return method_4051(arg0, arg0_2, arg1 as (arg0: unknown) => void);
    };

// 831 obf: bootstrap.cb.t
const method_4057 =
    (arg0: {
        // 831 obf: bootstrap.charAt
        charAt: (arg0: number) => string;

        // 831 obf: bootstrap.slice
        slice: (arg0: number) => unknown;
    }) =>
    (arg0_2: unknown) => {
        const var1 = method_4051(arg0, undefined, arg0_2 as (arg0: unknown) => void);
        if (var1 === null) {
            return null;
        } else {
            return (var1 as typeof var1 & { supported: unknown }).supported;
        }
    };
for (const var1 in field_4402) {
    const var2 = var1.charAt(0).toUpperCase() + var1.slice(1);
    (WebGLSupportQuery as typeof WebGLSupportQuery & Record<string, unknown>)['test' + var2] = method_4056(var1);
    (WebGLSupportQuery as typeof WebGLSupportQuery & Record<string, unknown>)['is' + var2 + 'Supported'] = method_4057(var1);
}
