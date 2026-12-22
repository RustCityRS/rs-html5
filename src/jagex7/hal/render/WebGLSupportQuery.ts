// 858 bootstrap.wg (module 280)
import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { createClientWorker } from '../../../host/ClientWorker';
import { CapabilityQueryType } from './CapabilityQueryType';
const i = {
    supported: true
};
const d = {
    supported: false
};
const c = false;
export class WebGLSupportQuery {
    static isTypedArraysSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('typedArrays', callback);
    }
    static testTypedArrays(settings?: any, callback?: (result: any) => void) {
        return query('typedArrays', settings, callback);
    }
    static isWebGLSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('webGL', callback);
    }
    static testWebGL(settings?: any, callback?: (result: any) => void) {
        return query('webGL', settings, callback);
    }
    static isWebWorkersSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('webWorkers', callback);
    }
    static testWebWorkers(settings?: any, callback?: (result: any) => void) {
        return query('webWorkers', settings, callback);
    }
    static isBlobSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('blob', callback);
    }
    static testBlob(settings?: any, callback?: (result: any) => void) {
        return query('blob', settings, callback);
    }
    static isBlobBuilderSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('blobBuilder', callback);
    }
    static testBlobBuilder(settings?: any, callback?: (result: any) => void) {
        return query('blobBuilder', settings, callback);
    }
    static isWebSocketsSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('webSockets', callback);
    }
    static testWebSockets(settings?: any, callback?: (result: any) => void) {
        return query('webSockets', settings, callback);
    }
    static isWebSocketsOnWebWorkersSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('webSocketsOnWebWorkers', callback);
    }
    static testWebSocketsOnWebWorkers(settings?: any, callback?: (result: any) => void) {
        return query('webSocketsOnWebWorkers', settings, callback);
    }
    static isFileSystemSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('fileSystem', callback);
    }
    static testFileSystem(settings?: any, callback?: (result: any) => void) {
        return query('fileSystem', settings, callback);
    }
    static isIndexedDBSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('indexedDB', callback);
    }
    static testIndexedDB(settings?: any, callback?: (result: any) => void) {
        return query('indexedDB', settings, callback);
    }
    static isWebSQLSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('webSQL', callback);
    }
    static testWebSQL(settings?: any, callback?: (result: any) => void) {
        return query('webSQL', settings, callback);
    }
    static isLocalStorageSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('localStorage', callback);
    }
    static testLocalStorage(settings?: any, callback?: (result: any) => void) {
        return query('localStorage', settings, callback);
    }
    static isSessionStorageSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('sessionStorage', callback);
    }
    static testSessionStorage(settings?: any, callback?: (result: any) => void) {
        return query('sessionStorage', settings, callback);
    }
    static isWebAudioSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('webAudio', callback);
    }
    static testWebAudio(settings?: any, callback?: (result: any) => void) {
        return query('webAudio', settings, callback);
    }
    static isOggVorbisSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('oggVorbis', callback);
    }
    static testOggVorbis(settings?: any, callback?: (result: any) => void) {
        return query('oggVorbis', settings, callback);
    }
    static isFullscreenSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('fullscreen', callback);
    }
    static testFullscreen(settings?: any, callback?: (result: any) => void) {
        return query('fullscreen', settings, callback);
    }
    static isRequestAnimationFrameSupported(callback?: (result: any) => void): boolean | null {
        return checkSupport('requestAnimationFrame', callback);
    }
    static testRequestAnimationFrame(settings?: any, callback?: (result: any) => void) {
        return query('requestAnimationFrame', settings, callback);
    }
    declare static MIN_TEXTURE_SIZE: number;
    declare static MIN_FRAGMENT_UNIFORM_VECTORS: number;
    declare static MIN_VERTEX_UNIFORM_VECTORS: number;
    static testFeatureSet(D, E) {
        if (n > 0) {
            throw new Error('1558 ');
        }
        const B = {} as Record<string, any>;
        for (let C in probes) {
            B[C] = query(C, D !== undefined ? D[C] : undefined, s(B, C, E));
            if (B[C] === null) {
                n++;
            }
        }
        if (n === 0) {
            E(B);
        }
    }
}
var probes = {} as {
    typedArrays: () => any;
    webGL: (Q?: any) => any;
    webWorkers: () => any;
    blob: () => any;
    blobBuilder: () => any;
    webSockets: () => any;
    webSocketsOnWebWorkers: (F?: any, E?: any) => any;
    fileSystem: (C?: any, E?: any) => any;
    indexedDB: () => any;
    webSQL: () => any;
    localStorage: () => any;
    sessionStorage: () => any;
    webAudio: () => any;
    oggVorbis: () => any;
    fullscreen: () => any;
    requestAnimationFrame: () => any;
};
var n = 0;
window.setLocalStorageCallbacks = function (C, B) {
    z(C, B);
};
function query(B: string, D: any, F?: (result: any) => void) {
    const C = probes[B];
    if (C === undefined) {
        return undefined;
    }
    if (C.result === null) {
        return null;
    }
    if (C.result === undefined || (D !== undefined && C.settings !== D)) {
        C.settings = D;
        try {
            C.result = C(D, F);
        } catch (E) {
            C.result = {
                supported: false,
                error: E.member3463
            };
        }
    }
    return C.result;
}
var s = function (B, C, D) {
    return function (E) {
        probes[C].result = B[C] = E;
        n--;
        if (n === 0) {
            D(B);
        }
    };
};

probes.typedArrays = function () {
    if (!window.ArrayBuffer) {
        return d;
    } else {
        return i;
    }
};
WebGLSupportQuery.MIN_TEXTURE_SIZE = 2048;
WebGLSupportQuery.MIN_FRAGMENT_UNIFORM_VECTORS = 221;
WebGLSupportQuery.MIN_VERTEX_UNIFORM_VECTORS = 251;
probes.webGL = function (Q) {
    if (!window.WebGLRenderingContext) {
        return d;
    }
    const C = document.createElement('canvas');
    const gl = (C.getContext('webgl', Q) || C.getContext('experimental-webgl', Q)) as WebGLRenderingContext | null;
    if (!gl) {
        return d;
    }
    const P: Record<string, boolean> = {};
    const supportedExtensions = gl.getSupportedExtensions();
    for (let V = 0; V < supportedExtensions.length; V++) {
        P[supportedExtensions[V]] = true;
    }
    if (P.OES_texture_float === true && P.WEBGL_color_buffer_float === undefined) {
        gl.getExtension('OES_texture_float');
        const S = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, S);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 2, 2, 0, gl.RGBA, gl.FLOAT, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        const L = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, L);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, S, 0);
        if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) {
            P.WEBGL_color_buffer_float = true;
        } else {
            console.log('FD: FP FBO render target test failed!');
        }
        if (P.OES_texture_float_linear === undefined) {
            try {
                const M = gl.createProgram();
                const F = gl.createShader(gl.VERTEX_SHADER);
                gl.attachShader(M, F);
                gl.shaderSource(F, 'attribute vec2 aPosition;\n void main() {\n gl_Position=vec4(aPosition,0.0,1.0);\n }');
                gl.compileShader(F);
                if (!gl.getShaderParameter(F, gl.COMPILE_STATUS)) {
                    throw new Error('1559 ');
                }
                const B = gl.createShader(gl.FRAGMENT_SHADER);
                gl.attachShader(M, B);
                gl.shaderSource(B, 'uniform sampler2D uFPTex;\n void main() {\n gl_FragColor=texture2D(uFPTex,vec2(1.0,1.0));\n }');
                gl.compileShader(B);
                if (!gl.getShaderParameter(B, gl.COMPILE_STATUS)) {
                    throw new Error('1560 ');
                }
                gl.linkProgram(M);
                if (!gl.getProgramParameter(M, gl.LINK_STATUS)) {
                    throw new Error('1561 ');
                }
                gl.useProgram(M);
                if (Float32Array === undefined) {
                    return d;
                }
                const D = new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1]);
                const J = gl.createTexture();
                gl.bindTexture(gl.TEXTURE_2D, J);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 2, 2, 0, gl.RGBA, gl.FLOAT, D);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
                const H = new Float32Array([1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1]);
                const U = gl.createBuffer();
                gl.bindBuffer(gl.ARRAY_BUFFER, U);
                gl.bufferData(gl.ARRAY_BUFFER, H, gl.STATIC_DRAW);
                const attribLocation = gl.getAttribLocation(M, 'aPosition');
                const uniformLocation = gl.getUniformLocation(M, 'uFPTex');
                gl.enableVertexAttribArray(attribLocation);
                gl.vertexAttribPointer(attribLocation, 2, gl.FLOAT, false, 0, 0);
                gl.uniform1i(uniformLocation, 0);
                gl.drawArrays(gl.TRIANGLES, 0, 6);
                const R = new Uint8Array(4 * 4);
                gl.readPixels(0, 0, 2, 2, gl.RGBA, gl.UNSIGNED_BYTE, R);
                if (Math.abs(R[0] - 127) < 10) {
                    P.OES_texture_float_linear = true;
                }
            } catch (G) {
                console.log(G);
                console.log(G.stack);
            }
        }
        gl.deleteTexture(S);
        gl.deleteFramebuffer(L);
        gl.bindTexture(gl.TEXTURE_2D, null);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    const T = {} as {
        maxVertexUniformVectors: any;
        maxFragmentUniformVectors: any;
        maxTextureSize: any;
        maxVertexTextureImageUnits: any;
        maxVertexAttribs: any;
        maxVaryingVectors: any;
        anisotropyMax: any;
    };
    T.maxVertexUniformVectors = gl.getParameter(gl.MAX_VERTEX_UNIFORM_VECTORS);
    T.maxFragmentUniformVectors = gl.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS);
    T.maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    T.maxVertexTextureImageUnits = gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS);
    T.maxVertexAttribs = gl.getParameter(gl.MAX_VERTEX_ATTRIBS);
    T.maxVaryingVectors = gl.getParameter(gl.MAX_VARYING_VECTORS);
    const I =
        gl.getExtension('EXT_texture_filter_anisotropic') ||
        gl.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
        gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
    if (I !== null) {
        T.anisotropyMax = gl.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    }
    return {
        supported: true,
        data: {
            extensions: P,
            params: T
        }
    };
};
probes.webWorkers = function () {
    if (!window.Worker) {
        return d;
    } else {
        return i;
    }
};
probes.blob = function () {
    if (!WebGLSupportQuery.isTypedArraysSupported()) {
        return d;
    }
    const prefixedProperty = BrowserRuntime.getPrefixedProperty(window, 'Blob');
    if (prefixedProperty === undefined) {
        return d;
    }
    const D = new ArrayBuffer(1);
    const E = new Uint8Array(D);
    E[0] = 123;
    const B = new prefixedProperty([E], {
        type: 'application/octet-binary'
    });
    if (B === undefined) {
        return d;
    }
    if (B.size !== 1) {
        return d;
    }
    return i;
};
probes.blobBuilder = function () {
    if (!WebGLSupportQuery.isTypedArraysSupported()) {
        return d;
    }
    const prefixedProperty = BrowserRuntime.getPrefixedProperty(window, 'BlobBuilder');
    if (prefixedProperty === undefined) {
        return d;
    }
    const B = new ArrayBuffer(1);
    const C = prefixedProperty();
    C.append(B);
    const blob = C.getBlob('application/octet-binary');
    if (blob === undefined) {
        return d;
    }
    if (blob.size !== 1) {
        return d;
    }
    return i;
};
probes.webSockets = function () {
    if (!window.WebSocket) {
        return d;
    }
    if ('binaryType' in WebSocket.prototype) {
        return i;
    }
    try {
        if (!new WebSocket(('https:' == location.protocol ? 'wss' : 'ws') + '://.').binaryType) {
            return d;
        } else {
            return i;
        }
    } catch (B) {
        return d;
    }
};
probes.webSocketsOnWebWorkers = function (_settings, E) {
    if (!WebGLSupportQuery.isWebWorkersSupported()) {
        return d;
    }
    if (!WebGLSupportQuery.isWebSocketsSupported()) {
        return d;
    }
    const worker = createClientWorker('CapabilitiesWorker');
    worker.postMessage = BrowserRuntime.getPrefixedProperty(worker, 'postMessage');
    let B = false;
    const D = window.setTimeout(function () {
        B = true;
        E(d);
    }, 10000);
    worker.onmessage = function (G) {
        if (B) {
            return;
        }
        clearTimeout(D);
        worker.terminate();
        if (G.data && G.data.messageType === CapabilityQueryType.member58) {
            E({
                supported: G.data.supported,
                data: G.data.data,
                error: G.data.error
            });
        } else {
            E(d);
        }
    };
    worker.postMessage(CapabilityQueryType.member58);
    return null;
};
let o, A;
const x = 0;
const v = 1;
const m = 2;
const y = 3;
let b = false;
let k = undefined;
var z = function (C, B) {
    if (b) {
        C();
    }
    o = C;
    if (k !== undefined) {
        B(k);
    }
    A = B;
};
const j = function (B) {
    k = B;
    if (A !== undefined) {
        A(B);
    }
};
probes.fileSystem = function (C, E) {
    if (BrowserRuntime.getPrefixedProperty(window, 'requestFileSystem') === undefined) {
        return d;
    }
    if (!WebGLSupportQuery.isBlobSupported() && !WebGLSupportQuery.isBlobBuilderSupported()) {
        return d;
    }
    if (C < 0) {
        return i;
    }
    const D = function (I, G) {
        const F = function (J) {
            if (J < C) {
                E(d);
                j(y);
            } else {
                E(i);
                j(x);
            }
        };
        const H = function (J) {
            E({
                supported: false,
                error: '1 ' + J.member3463
            });
            j(v);
        };
        if (BrowserRuntime.getPrefixedProperty(navigator, 'persistentStorage') !== undefined) {
            BrowserRuntime.getPrefixedProperty(navigator, 'persistentStorage').requestQuota(C, F, H);
        } else {
            BrowserRuntime.getPrefixedProperty(window, 'storageInfo').requestQuota(
                BrowserRuntime.getPrefixedProperty(window, 'storageInfo').PERSISTENT,
                C,
                F,
                H
            );
        }
    };
    const B = function (F) {
        E({
            supported: false,
            error: '2 ' + F.member3463
        });
        j(m);
    };
    if (BrowserRuntime.getPrefixedProperty(navigator, 'persistentStorage') !== undefined) {
        BrowserRuntime.getPrefixedProperty(navigator, 'persistentStorage').queryUsageAndQuota(D, B);
    } else if (BrowserRuntime.getPrefixedProperty(window, 'storageInfo') !== undefined) {
        BrowserRuntime.getPrefixedProperty(window, 'storageInfo').queryUsageAndQuota(
            BrowserRuntime.getPrefixedProperty(window, 'storageInfo').PERSISTENT,
            D,
            B
        );
    } else {
        setTimeout(function () {
            E(d);
            j(m);
        }, 0);
    }
    b = true;
    if (o !== undefined) {
        o();
    }
    return null;
};
probes.indexedDB = function () {
    if (BrowserRuntime.getPrefixedProperty(window, 'indexedDB') !== undefined) {
        const C = 'jagex-checkModernIdb';
        const B = BrowserRuntime.getPrefixedProperty(window, 'indexedDB').open(C, 1).onupgradeneeded === null;
        if (BrowserRuntime.getPrefixedProperty(window, 'indexedDB').deleteDatabase) {
            BrowserRuntime.getPrefixedProperty(window, 'indexedDB').deleteDatabase(C);
        }
        return B ? i : d;
    } else {
        return d;
    }
};
probes.webSQL = function () {
    if (BrowserRuntime.getPrefixedProperty(window, 'openDatabase') !== undefined) {
        return i;
    } else {
        return d;
    }
};
probes.localStorage = function () {
    const prefixedProperty = BrowserRuntime.getPrefixedProperty(window, 'localStorage');
    if (prefixedProperty === undefined) {
        return d;
    }
    try {
        prefixedProperty.setItem('foo', 'bar');
        prefixedProperty.removeItem('foo');
        return i;
    } catch (C) {
        return d;
    }
};
probes.sessionStorage = function () {
    const prefixedProperty = BrowserRuntime.getPrefixedProperty(window, 'sessionStorage');
    if (prefixedProperty === undefined) {
        return d;
    }
    try {
        prefixedProperty.setItem('foo', 'bar');
        prefixedProperty.removeItem('foo');
        return i;
    } catch (C) {
        return d;
    }
};
probes.webAudio = function () {
    if (BrowserRuntime.getPrefixedProperty(window, 'audioContext') !== undefined) {
        return i;
    } else {
        return d;
    }
};
probes.oggVorbis = function () {
    const B = document.createElement('audio');
    if (B.canPlayType && B.canPlayType('audio/ogg; codecs="vorbis"') != '') {
        return i;
    } else {
        return d;
    }
};
probes.fullscreen = function () {
    if (
        BrowserRuntime.getPrefixedProperty(document, 'exitFullscreen') !== undefined ||
        BrowserRuntime.getPrefixedProperty(document, 'cancelFullscreen') !== undefined ||
        BrowserRuntime.getPrefixedProperty(document, 'cancelFullScreen') !== undefined
    ) {
        return i;
    } else {
        return d;
    }
};
probes.requestAnimationFrame = function () {
    if (BrowserRuntime.getPrefixedProperty(window, 'requestAnimationFrame') !== undefined) {
        return i;
    } else {
        return d;
    }
};
function checkSupport(name: string, callback?: (result: any) => void): boolean | null {
    const result = query(name, undefined, callback);
    return result === null ? null : result.supported;
}
