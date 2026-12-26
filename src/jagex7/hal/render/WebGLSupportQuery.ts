import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { CapabilityQueryType } from './CapabilityQueryType';

// 822 obf: bootstrap.bjq

// 822 obf: bootstrap.bjq.z
let method_4358: (arg0: () => void, arg1: (arg0: number | undefined) => void) => void;

// 822 obf: bootstrap.bjq.h
const field_4801 = {
    // 822 obf: bootstrap.bjq.supported
    supported: true
};
// 822 obf: bootstrap.bjq.d
const field_4802 = {
    // 822 obf: bootstrap.bjq.supported
    supported: false
};
// 822 obf: bootstrap.bjq.c
const field_4803 = false;
// 822 obf: bootstrap.bjq.o
// 822 obf: bootstrap.bjq
export class WebGLSupportQuery {
    private constructor() {}

    // 822 obf: bootstrap.bjq.testFeatureSet
    static testFeatureSet: (arg0: unknown[], arg1: (arg0: unknown) => void) => void;

    // 822 obf: bootstrap.bjq.MIN_TEXTURE_SIZE
    static MIN_TEXTURE_SIZE: number;

    // 822 obf: bootstrap.bjq.MIN_FRAGMENT_UNIFORM_VECTORS
    static MIN_FRAGMENT_UNIFORM_VECTORS: number;

    // 822 obf: bootstrap.bjq.MIN_VERTEX_UNIFORM_VECTORS
    static MIN_VERTEX_UNIFORM_VECTORS: number;
}

// 822 obf: bootstrap.bjq.m
let field_4806 = 0;

// 822 obf: bootstrap.bjq.setLocalStorageCallbacks
(
    window as typeof window & { setLocalStorageCallbacks: (arg0: () => void, arg1: (arg0: number | undefined) => void) => void }
).setLocalStorageCallbacks = (arg0: () => void, arg1: (arg0: number | undefined) => void): void => {
    method_4358(arg0, arg1);
};

// 822 obf: bootstrap.bjq.q
const method_4359 = (arg0: unknown, arg1: unknown, arg2: (arg0: unknown) => void) => {
    const var1 = (field_4805 as typeof field_4805 & unknown[])[arg0 as number];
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
                error: ($ex as { field_970: unknown }).field_970
            };
        }
    }
    return (var1 as typeof var1 & { result: unknown }).result;
};

// 822 obf: bootstrap.bjq.s
const method_4360 =
    (arg0: (null | undefined)[], arg1: unknown, arg2: (arg0: (null | undefined)[]) => void) =>
    (arg0_2: unknown): void => {
        (field_4805 as typeof field_4805 & { result: unknown }[])[arg1 as number].result = arg0[arg1 as number] = arg0_2 as
            null | undefined;
        field_4806--;
        if (field_4806 === 0) {
            arg2(arg0);
        }
    };

// 822 obf: bootstrap.bjq.testFeatureSet
WebGLSupportQuery.testFeatureSet = (arg0: unknown[], arg1: (arg0: unknown) => void): void => {
    if (field_4806 > 0) {
        throw new Error('1426 ');
    }
    const var1: Record<number, null | undefined> = {};
    for (const var2 in field_4805) {
        (var1 as typeof var1 & Record<string, unknown>)[var2] = method_4359(
            var2,
            arg0 !== undefined ? (arg0 as typeof arg0 & Record<string, unknown>)[var2] : undefined,
            method_4360(var1 as (null | undefined)[], var2, arg1)
        );
        if ((var1 as typeof var1 & Record<string, unknown>)[var2] === null) {
            field_4806++;
        }
    }
    if (field_4806 === 0) {
        arg1(var1);
    }
};
// 822 obf: bootstrap.bjq.e
const field_4807 = (WebGLSupportQuery as typeof WebGLSupportQuery & { getFeatureSet: unknown }).getFeatureSet;

// 822 obf: bootstrap.bjq.MIN_TEXTURE_SIZE
WebGLSupportQuery.MIN_TEXTURE_SIZE = 2048;
// 822 obf: bootstrap.bjq.MIN_FRAGMENT_UNIFORM_VECTORS
WebGLSupportQuery.MIN_FRAGMENT_UNIFORM_VECTORS = 221;
// 822 obf: bootstrap.bjq.MIN_VERTEX_UNIFORM_VECTORS
WebGLSupportQuery.MIN_VERTEX_UNIFORM_VECTORS = 251;

// 822 obf: bootstrap.bjq.r
const field_4805 = {
    // 822 obf: bootstrap.bjq.typedArrays
    typedArrays() {
        if (!window.ArrayBuffer) {
            return field_4802;
        } else {
            return field_4801;
        }
    },

    // 822 obf: bootstrap.bjq.webGL
    webGL(arg0: WebGLContextAttributes | undefined) {
        if (!window.WebGLRenderingContext) {
            return field_4802;
        }
        const var1 = document.createElement('canvas');
        const var2 = var1.getContext('webgl', arg0) || (var1.getContext('experimental-webgl', arg0) as WebGLRenderingContext | null);
        if (!var2) {
            return field_4802;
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
                        throw new Error('1427 ');
                    }
                    const var10 = var2.createShader(var2.FRAGMENT_SHADER);
                    (var2 as typeof var2 & { attachShader: (arg0: unknown, arg1: unknown) => void }).attachShader(var8, var10);
                    (var2 as typeof var2 & { shaderSource: (arg0: unknown, arg1: string) => void }).shaderSource(
                        var10,
                        'uniform sampler2D uFPTex;\n void main() {\n gl_FragColor=texture2D(uFPTex,vec2(1.0,1.0));\n }'
                    );
                    (var2 as typeof var2 & { compileShader: (arg0: unknown) => void }).compileShader(var10);
                    if (!(var2 as typeof var2 & { getShaderParameter: (arg0: unknown, arg1: unknown) => unknown }).getShaderParameter(var10, var2.COMPILE_STATUS)) {
                        throw new Error('1428 ');
                    }
                    var2.linkProgram(var8);
                    if (!var2.getProgramParameter(var8, var2.LINK_STATUS)) {
                        throw new Error('1429 ');
                    }
                    var2.useProgram(var8);
                    if (Float32Array === undefined) {
                        return field_4802;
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
            // 822 obf: bootstrap.maxVertexUniformVectors
            maxVertexUniformVectors: unknown;
            // 822 obf: bootstrap.maxFragmentUniformVectors
            maxFragmentUniformVectors: unknown;
            // 822 obf: bootstrap.maxTextureSize
            maxTextureSize: unknown;
            // 822 obf: bootstrap.maxVertexTextureImageUnits
            maxVertexTextureImageUnits: unknown;
            // 822 obf: bootstrap.maxVertexAttribs
            maxVertexAttribs: unknown;
            // 822 obf: bootstrap.maxVaryingVectors
            maxVaryingVectors: unknown;
            // 822 obf: bootstrap.anisotropyMax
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

    // 822 obf: bootstrap.bjq.webWorkers
    webWorkers() {
        if (!window.Worker) {
            return field_4802;
        } else {
            return field_4801;
        }
    },

    // 822 obf: bootstrap.bjq.blob
    blob() {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isTypedArraysSupported: () => unknown }).isTypedArraysSupported()) {
            return field_4802;
        }
        const var1 = BrowserRuntime.method_17(window, 'Blob');
        if (var1 === undefined) {
            return field_4802;
        }
        const var2 = new ArrayBuffer(1);
        const var3 = new Uint8Array(var2);
        var3[0] = 123;
        const var4 = new var1([var3], { type: 'application/octet-binary' });
        if (var4 === undefined) {
            return field_4802;
        }
        if (var4.size !== 1) {
            return field_4802;
        }
        return field_4801;
    },

    // 822 obf: bootstrap.bjq.blobBuilder
    blobBuilder() {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isTypedArraysSupported: () => unknown }).isTypedArraysSupported()) {
            return field_4802;
        }
        const var1 = BrowserRuntime.method_17(window, 'BlobBuilder');
        if (var1 === undefined) {
            return field_4802;
        }
        const var2 = new ArrayBuffer(1);
        const var3 = var1();
        var3.append(var2);
        const blob = var3.getBlob('application/octet-binary');
        if (blob === undefined) {
            return field_4802;
        }
        if (blob.size !== 1) {
            return field_4802;
        }
        return field_4801;
    },

    // 822 obf: bootstrap.bjq.webSockets
    webSockets() {
        if (!window.WebSocket) {
            return field_4802;
        }
        if ('binaryType' in WebSocket.prototype) {
            return field_4801;
        }
        try {
            if (!new WebSocket(('https:' == location.protocol ? 'wss' : 'ws') + '://.').binaryType) {
                return field_4802;
            } else {
                return field_4801;
            }
        } catch ($ex) {
            return field_4802;
        }
    }
} as {
    // 822 obf: bootstrap.bjq.typedArrays
    typedArrays: () => { supported: boolean };

    // 822 obf: bootstrap.bjq.webGL
    webGL: (arg0: unknown) =>
        | { supported: boolean }
        | {
              supported: true;
              data: {
                  extensions: {};
                  params: {
                      // 822 obf: bootstrap.maxVertexUniformVectors
                      maxVertexUniformVectors: unknown;
                      // 822 obf: bootstrap.maxFragmentUniformVectors
                      maxFragmentUniformVectors: unknown;
                      // 822 obf: bootstrap.maxTextureSize
                      maxTextureSize: unknown;
                      // 822 obf: bootstrap.maxVertexTextureImageUnits
                      maxVertexTextureImageUnits: unknown;
                      // 822 obf: bootstrap.maxVertexAttribs
                      maxVertexAttribs: unknown;
                      // 822 obf: bootstrap.maxVaryingVectors
                      maxVaryingVectors: unknown;
                      // 822 obf: bootstrap.anisotropyMax
                      anisotropyMax: unknown;
                  };
              };
          };

    // 822 obf: bootstrap.bjq.webWorkers
    webWorkers: () => { supported: boolean };

    // 822 obf: bootstrap.bjq.blob
    blob: () => { supported: boolean };

    // 822 obf: bootstrap.bjq.blobBuilder
    blobBuilder: () => { supported: boolean };

    // 822 obf: bootstrap.bjq.webSockets
    webSockets: () => { supported: boolean };

    // 822 obf: bootstrap.bjq.webSocketsOnWebWorkers
    webSocketsOnWebWorkers: (
        arg0: unknown,
        arg1: (arg0: { supported: boolean } | { supported: unknown; data: unknown; error: unknown }) => void
    ) => { supported: boolean } | null;

    // 822 obf: bootstrap.bjq.fileSystem
    fileSystem: (
        arg0: number,
        arg1: (arg0: { supported: boolean } | { supported: boolean; error: string }) => void
    ) => { supported: boolean } | null;

    // 822 obf: bootstrap.bjq.indexedDB
    indexedDB: () => { supported: boolean };

    // 822 obf: bootstrap.bjq.webSQL
    webSQL: () => { supported: boolean };

    // 822 obf: bootstrap.bjq.localStorage
    localStorage: () => { supported: boolean };

    // 822 obf: bootstrap.bjq.sessionStorage
    sessionStorage: () => { supported: boolean };

    // 822 obf: bootstrap.bjq.webAudio
    webAudio: () => { supported: boolean };

    // 822 obf: bootstrap.bjq.oggVorbis
    oggVorbis: () => { supported: boolean };

    // 822 obf: bootstrap.bjq.fullscreen
    fullscreen: () => { supported: boolean };

    // 822 obf: bootstrap.bjq.requestAnimationFrame
    requestAnimationFrame: () => { supported: boolean };
};

{
    field_4805.webSocketsOnWebWorkers = (
        arg0: unknown,
        arg1: (arg0: { supported: boolean } | { supported: unknown; data: unknown; error: unknown }) => void
    ) => {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
            return field_4802;
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
            return field_4802;
        }
        const var1 = new Worker(arg0 + 'd.js?1410195012810');
        var1.postMessage = BrowserRuntime.method_17(var1, 'postMessage');
        let var2 = false;
        const var3 = window.setTimeout((): void => {
            var2 = true;
            arg1(field_4802);
        }, 1e4);
        var1.onmessage = (arg0: {
            // 822 obf: bootstrap.data
            data: { messageType: number; supported: unknown; data: unknown; error: unknown };
        }) => {
            if (var2) {
                return;
            }
            clearTimeout(var3);
            var1.terminate();
            if (arg0.data && arg0.data.messageType === CapabilityQueryType.field_969) {
                arg1({
                    supported: arg0.data.supported,
                    data: arg0.data.data,
                    error: arg0.data.error
                });
            } else {
                arg1(field_4802);
            }
        };
        var1.postMessage(CapabilityQueryType.field_969);
        return null;
    };
}
// 822 obf: bootstrap.bjq.n
let method_4361: () => unknown;
let method_4362: (arg0: number) => unknown;
// 822 obf: bootstrap.bjq.x
const field_4808 = 0;
// 822 obf: bootstrap.bjq.v
const field_4809 = 1;
// 822 obf: bootstrap.bjq.k
const field_4810 = 2;
// 822 obf: bootstrap.bjq.y
const field_4811 = 3;
// 822 obf: bootstrap.bjq.b
let field_4812 = false;
// 822 obf: bootstrap.bjq.j
let field_4813: number | undefined = undefined;

// 822 obf: bootstrap.bjq.z
method_4358 = (arg0: () => void, arg1: (arg0: number | undefined) => void): void => {
    if (field_4812) {
        arg0();
    }
    method_4361 = arg0;
    if (field_4813 !== undefined) {
        arg1(field_4813);
    }
    method_4362 = arg1;
};

// 822 obf: bootstrap.bjq.i
const method_4363 = (arg0: number): void => {
    field_4813 = arg0;
    if (method_4362 !== undefined) {
        method_4362(arg0);
    }
};

// 822 obf: bootstrap.bjq.fileSystem
field_4805.fileSystem = (arg0: number, arg1: (arg0: { supported: boolean } | { supported: boolean; error: string }) => void) => {
    if (BrowserRuntime.method_17(window, 'requestFileSystem') === undefined) {
        return field_4802;
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobSupported: () => unknown }).isBlobSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobBuilderSupported: () => unknown }).isBlobBuilderSupported()) {
        return field_4802;
    }
    if (arg0 < 0) {
        return field_4801;
    }
    const method_7657 = function method_4366(arg0_2?: unknown, arg1_2?: unknown): void {
        const method_7658 = (arg0_2: number): void => {
            if (arg0_2 < arg0) {
                arg1(field_4802);
                method_4363(field_4811);
            } else {
                arg1(field_4801);
                method_4363(field_4808);
            }
        };

        const method_7659 = (arg0: {
            // 822 obf: bootstrap._bwr
            field_970: unknown;
        }): void => {
            arg1({
                supported: false,
                error: '1 ' + arg0.field_970
            });
            method_4363(field_4809);
        };
        if (BrowserRuntime.method_17(navigator, 'persistentStorage') !== undefined) {
            (
                BrowserRuntime.method_17(navigator, 'persistentStorage')!.requestQuota as ((
                    arg0: number,
                    arg1: typeof method_7658,
                    arg2: typeof method_7659
                ) => void) &
                    ((bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void) => void)
            )(arg0, method_7658, method_7659);
        } else {
            (
                BrowserRuntime.method_17(window, 'storageInfo')!.requestQuota as ((
                    arg0: number,
                    arg1: number,
                    arg2: typeof method_7658,
                    arg3: typeof method_7659
                ) => void) &
                    ((storage: number, bytes: number, ready: (granted: number) => void, fail: (error: DOMException) => void) => void)
            )(BrowserRuntime.method_17(window, 'storageInfo')!.PERSISTENT, arg0, method_7658, method_7659);
        }
    };

    const method_7660 = (arg0: {
        // 822 obf: bootstrap._bwr
        field_970: unknown;
    }): void => {
        arg1({
            supported: false,
            error: '2 ' + arg0.field_970
        });
        method_4363(field_4810);
    };
    if (BrowserRuntime.method_17(navigator, 'persistentStorage') !== undefined) {
        (
            BrowserRuntime.method_17(navigator, 'persistentStorage')!.queryUsageAndQuota as ((
                arg0: typeof method_7657,
                arg1: typeof method_7660
            ) => void) &
                ((ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void) => void)
        )(method_7657, method_7660);
    } else if (BrowserRuntime.method_17(window, 'storageInfo') !== undefined) {
        (
            BrowserRuntime.method_17(window, 'storageInfo')!.queryUsageAndQuota as ((
                arg0: number,
                arg1: typeof method_7657,
                arg2: typeof method_7660
            ) => void) &
                ((storage: number, ready: (used: number, quota: number) => void, fail?: (error: DOMException) => void) => void)
        )(BrowserRuntime.method_17(window, 'storageInfo')!.PERSISTENT, method_7657, method_7660);
    } else {
        setTimeout((): void => {
            arg1(field_4802);
            method_4363(field_4810);
        }, 0);
    }

    field_4812 = true;
    if (method_4361 !== undefined) {
        method_4361();
    }
    return null;
};

// 822 obf: bootstrap.bjq.indexedDB
field_4805.indexedDB = () => {
    if (BrowserRuntime.method_17(window, 'indexedDB') !== undefined) {
        const var1 = 'jagex-checkModernIdb';
        const var2 = BrowserRuntime.method_17(window, 'indexedDB').open(var1, 1).onupgradeneeded === null;
        if (!!BrowserRuntime.method_17(window, 'indexedDB').deleteDatabase) {
            BrowserRuntime.method_17(window, 'indexedDB').deleteDatabase(var1);
        }
        if (var2) {
            return field_4801;
        } else {
            return field_4802;
        }
    } else {
        return field_4802;
    }
};

// 822 obf: bootstrap.bjq.webSQL
field_4805.webSQL = () => {
    if (BrowserRuntime.method_17(window, 'openDatabase') !== undefined) {
        return field_4801;
    } else {
        return field_4802;
    }
};

// 822 obf: bootstrap.bjq.localStorage
field_4805.localStorage = () => {
    const var1 = BrowserRuntime.method_17(window, 'localStorage');
    if (var1 === undefined) {
        return field_4802;
    }
    try {
        var1.setItem('foo', 'bar');
        var1.removeItem('foo');
        return field_4801;
    } catch ($ex) {
        return field_4802;
    }
};

// 822 obf: bootstrap.bjq.sessionStorage
field_4805.sessionStorage = () => {
    const var1 = BrowserRuntime.method_17(window, 'sessionStorage');
    if (var1 === undefined) {
        return field_4802;
    }
    try {
        var1.setItem('foo', 'bar');
        var1.removeItem('foo');
        return field_4801;
    } catch ($ex) {
        return field_4802;
    }
};

// 822 obf: bootstrap.bjq.webAudio
field_4805.webAudio = () => {
    if (BrowserRuntime.method_17(window, 'audioContext') !== undefined) {
        return field_4801;
    } else {
        return field_4802;
    }
};

// 822 obf: bootstrap.bjq.oggVorbis
field_4805.oggVorbis = () => {
    const var1 = document.createElement('audio');
    if (var1.canPlayType && var1.canPlayType('audio/ogg; codecs="vorbis"') != '') {
        return field_4801;
    } else {
        return field_4802;
    }
};

// 822 obf: bootstrap.bjq.fullscreen
field_4805.fullscreen = () => {
    if (BrowserRuntime.method_17(document, 'exitFullscreen') !== undefined || BrowserRuntime.method_17(document, 'cancelFullscreen') !== undefined || BrowserRuntime.method_17(document, 'cancelFullScreen') !== undefined) {
        return field_4801;
    } else {
        return field_4802;
    }
};

// 822 obf: bootstrap.bjq.requestAnimationFrame
field_4805.requestAnimationFrame = () => {
    if (BrowserRuntime.method_17(window, 'requestAnimationFrame') !== undefined) {
        return field_4801;
    } else {
        return field_4802;
    }
};

// 822 obf: bootstrap.bjq.u
const method_4364 =
    (arg0: {
        // 822 obf: bootstrap.charAt
        charAt: (arg0: number) => string;

        // 822 obf: bootstrap.slice
        slice: (arg0: number) => unknown;
    }) =>
    (arg0_2: unknown, arg1: unknown) => {
        return method_4359(arg0, arg0_2, arg1 as (arg0: unknown) => void);
    };

// 822 obf: bootstrap.bjq.t
const method_4365 =
    (arg0: {
        // 822 obf: bootstrap.charAt
        charAt: (arg0: number) => string;

        // 822 obf: bootstrap.slice
        slice: (arg0: number) => unknown;
    }) =>
    (arg0_2: unknown) => {
        const var1 = method_4359(arg0, undefined, arg0_2 as (arg0: unknown) => void);
        if (var1 === null) {
            return null;
        } else {
            return (var1 as typeof var1 & { supported: unknown }).supported;
        }
    };
for (const var1 in field_4805) {
    const var2 = var1.charAt(0).toUpperCase() + var1.slice(1);
    (WebGLSupportQuery as typeof WebGLSupportQuery & Record<string, unknown>)['test' + var2] = method_4364(var1);
    (WebGLSupportQuery as typeof WebGLSupportQuery & Record<string, unknown>)['is' + var2 + 'Supported'] = method_4365(var1);
}
