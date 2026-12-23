// 858 bootstrap.wg (module 280)
import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { createClientWorker } from '../../../host/ClientWorker';
import { CapabilityQueryType } from './CapabilityQueryType';

interface WebGLLimits extends Record<string, number> {
    maxVertexUniformVectors: number;
    maxFragmentUniformVectors: number;
    maxTextureSize: number;
    maxVertexTextureImageUnits: number;
    maxVertexAttribs: number;
    maxVaryingVectors: number;
    anisotropyMax?: number;
}

export interface WebGLCapabilities {
    extensions: Record<string, boolean>;
    params: WebGLLimits;
}

interface ProbeResult {
    supported: boolean;
    error?: string;
    data?: WebGLCapabilities;
}

type ProbeCallback = (result: ProbeResult) => void;
type Feature = keyof typeof probes;
type FeatureSet = Record<Feature, ProbeResult>;
type FeatureSettings = { webGL?: WebGLContextAttributes; fileSystem?: number };
type ProbeSettings = WebGLContextAttributes | number;

const supported: ProbeResult = { supported: true };
const unsupported: ProbeResult = { supported: false };
const cache: Partial<Record<Feature, ProbeResult | null>> = {};
const previousSettings: Partial<Record<Feature, ProbeSettings>> = {};
let pendingProbes = 0;

export class WebGLSupportQuery {
    static readonly MIN_TEXTURE_SIZE = 2048;
    static readonly MIN_FRAGMENT_UNIFORM_VECTORS = 221;
    static readonly MIN_VERTEX_UNIFORM_VECTORS = 251;

    static isTypedArraysSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('typedArrays', callback);
    }

    static testTypedArrays(settings?: undefined, callback?: ProbeCallback) {
        return query('typedArrays', settings, callback);
    }

    static isWebGLSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('webGL', callback);
    }

    static testWebGL(settings?: WebGLContextAttributes, callback?: ProbeCallback) {
        return query('webGL', settings, callback);
    }

    static isWebWorkersSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('webWorkers', callback);
    }

    static testWebWorkers(settings?: undefined, callback?: ProbeCallback) {
        return query('webWorkers', settings, callback);
    }

    static isBlobSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('blob', callback);
    }

    static testBlob(settings?: undefined, callback?: ProbeCallback) {
        return query('blob', settings, callback);
    }

    static isBlobBuilderSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('blobBuilder', callback);
    }

    static testBlobBuilder(settings?: undefined, callback?: ProbeCallback) {
        return query('blobBuilder', settings, callback);
    }

    static isWebSocketsSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('webSockets', callback);
    }

    static testWebSockets(settings?: undefined, callback?: ProbeCallback) {
        return query('webSockets', settings, callback);
    }

    static isWebSocketsOnWebWorkersSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('webSocketsOnWebWorkers', callback);
    }

    static testWebSocketsOnWebWorkers(settings?: undefined, callback?: ProbeCallback) {
        return query('webSocketsOnWebWorkers', settings, callback);
    }

    static isFileSystemSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('fileSystem', callback);
    }

    static testFileSystem(settings?: number, callback?: ProbeCallback) {
        return query('fileSystem', settings, callback);
    }

    static isIndexedDBSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('indexedDB', callback);
    }

    static testIndexedDB(settings?: undefined, callback?: ProbeCallback) {
        return query('indexedDB', settings, callback);
    }

    static isWebSQLSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('webSQL', callback);
    }

    static testWebSQL(settings?: undefined, callback?: ProbeCallback) {
        return query('webSQL', settings, callback);
    }

    static isLocalStorageSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('localStorage', callback);
    }

    static testLocalStorage(settings?: undefined, callback?: ProbeCallback) {
        return query('localStorage', settings, callback);
    }

    static isSessionStorageSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('sessionStorage', callback);
    }

    static testSessionStorage(settings?: undefined, callback?: ProbeCallback) {
        return query('sessionStorage', settings, callback);
    }

    static isWebAudioSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('webAudio', callback);
    }

    static testWebAudio(settings?: undefined, callback?: ProbeCallback) {
        return query('webAudio', settings, callback);
    }

    static isOggVorbisSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('oggVorbis', callback);
    }

    static testOggVorbis(settings?: undefined, callback?: ProbeCallback) {
        return query('oggVorbis', settings, callback);
    }

    static isFullscreenSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('fullscreen', callback);
    }

    static testFullscreen(settings?: undefined, callback?: ProbeCallback) {
        return query('fullscreen', settings, callback);
    }

    static isRequestAnimationFrameSupported(callback?: ProbeCallback): boolean | null {
        return checkSupport('requestAnimationFrame', callback);
    }

    static testRequestAnimationFrame(settings?: undefined, callback?: ProbeCallback) {
        return query('requestAnimationFrame', settings, callback);
    }

    static testFeatureSet(settings: FeatureSettings | undefined, complete: (result: FeatureSet) => void): void {
        if (pendingProbes > 0) {
            throw new Error('1558 ');
        }

        const results = {} as FeatureSet;
        for (const feature of Object.keys(probes) as Feature[]) {
            const options = feature === 'fileSystem' || feature === 'webGL' ? settings?.[feature] : undefined;
            const result = query(feature, options, (value) => {
                cache[feature] = results[feature] = value;
                if (--pendingProbes === 0) {
                    complete(results);
                }
            });
            results[feature] = result;
            if (result === null) {
                pendingProbes++;
            }
        }
        if (pendingProbes === 0) {
            complete(results);
        }
    }
}

function checkSupport(name: Feature, callback?: ProbeCallback): boolean | null {
    const result = query(name, undefined, callback);
    return result === null ? null : result.supported;
}

// A null result marks a worker or quota probe that will complete asynchronously.
function query(name: Feature, settings?: ProbeSettings, callback?: ProbeCallback): ProbeResult | null {
    const cached = cache[name];
    if (cached === null) {
        return null;
    }
    if (cached !== undefined && (settings === undefined || previousSettings[name] === settings)) {
        return cached;
    }

    previousSettings[name] = settings;
    try {
        if (name === 'webGL') {
            return (cache[name] = probes.webGL(settings as WebGLContextAttributes));
        }
        if (name === 'fileSystem') {
            return (cache[name] = probes.fileSystem(settings as number, callback));
        }
        if (name === 'webSocketsOnWebWorkers') {
            return (cache[name] = probes.webSocketsOnWebWorkers(callback));
        }
        return (cache[name] = probes[name]());
    } catch (error) {
        return (cache[name] = { supported: false, error: (error as QuotaError).member3463 });
    }
}

const probes = {
    typedArrays: () => (window.ArrayBuffer ? supported : unsupported),
    webGL(options?: WebGLContextAttributes): ProbeResult {
        if (!window.WebGLRenderingContext) {
            return unsupported;
        }
        const canvas = document.createElement('canvas');
        const gl = (canvas.getContext('webgl', options) ||
            canvas.getContext('experimental-webgl', options)) as WebGLRenderingContext | null;
        if (!gl) {
            return unsupported;
        }
        const extensions: Record<string, boolean> = {};
        const supportedExtensions = gl.getSupportedExtensions();
        for (let index = 0; index < supportedExtensions.length; index++) {
            extensions[supportedExtensions[index]] = true;
        }
        if (extensions.OES_texture_float === true && extensions.WEBGL_color_buffer_float === undefined) {
            gl.getExtension('OES_texture_float');
            const targetTexture = gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D, targetTexture);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 2, 2, 0, gl.RGBA, gl.FLOAT, null);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            const framebuffer = gl.createFramebuffer();
            gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
            gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, targetTexture, 0);
            if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) {
                extensions.WEBGL_color_buffer_float = true;
            } else {
                console.log('FD: FP FBO render target test failed!');
            }
            if (extensions.OES_texture_float_linear === undefined) {
                try {
                    const program = gl.createProgram();
                    const vertexShader = gl.createShader(gl.VERTEX_SHADER);
                    gl.attachShader(program, vertexShader);
                    gl.shaderSource(vertexShader, 'attribute vec2 aPosition;\n void main() {\n gl_Position=vec4(aPosition,0.0,1.0);\n }');
                    gl.compileShader(vertexShader);
                    if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)) {
                        throw new Error('1559 ');
                    }
                    const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
                    gl.attachShader(program, fragmentShader);
                    gl.shaderSource(
                        fragmentShader,
                        'uniform sampler2D uFPTex;\n void main() {\n gl_FragColor=texture2D(uFPTex,vec2(1.0,1.0));\n }'
                    );
                    gl.compileShader(fragmentShader);
                    if (!gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS)) {
                        throw new Error('1560 ');
                    }
                    gl.linkProgram(program);
                    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
                        throw new Error('1561 ');
                    }
                    gl.useProgram(program);
                    if (Float32Array === undefined) {
                        return unsupported;
                    }
                    const pixels = new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1]);
                    const texture = gl.createTexture();
                    gl.bindTexture(gl.TEXTURE_2D, texture);
                    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 2, 2, 0, gl.RGBA, gl.FLOAT, pixels);
                    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
                    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
                    const vertices = new Float32Array([1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1]);
                    const vertexBuffer = gl.createBuffer();
                    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
                    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
                    const attribLocation = gl.getAttribLocation(program, 'aPosition');
                    const uniformLocation = gl.getUniformLocation(program, 'uFPTex');
                    gl.enableVertexAttribArray(attribLocation);
                    gl.vertexAttribPointer(attribLocation, 2, gl.FLOAT, false, 0, 0);
                    gl.uniform1i(uniformLocation, 0);
                    gl.drawArrays(gl.TRIANGLES, 0, 6);
                    const readback = new Uint8Array(4 * 4);
                    gl.readPixels(0, 0, 2, 2, gl.RGBA, gl.UNSIGNED_BYTE, readback);
                    if (Math.abs(readback[0] - 127) < 10) {
                        extensions.OES_texture_float_linear = true;
                    }
                } catch (error) {
                    console.log(error);
                    if (error instanceof Error) {
                        console.log(error.stack);
                    }
                }
            }
            gl.deleteTexture(targetTexture);
            gl.deleteFramebuffer(framebuffer);
            gl.bindTexture(gl.TEXTURE_2D, null);
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        }
        const params: WebGLLimits = {
            maxVertexUniformVectors: gl.getParameter(gl.MAX_VERTEX_UNIFORM_VECTORS),
            maxFragmentUniformVectors: gl.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS),
            maxTextureSize: gl.getParameter(gl.MAX_TEXTURE_SIZE),
            maxVertexTextureImageUnits: gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
            maxVertexAttribs: gl.getParameter(gl.MAX_VERTEX_ATTRIBS),
            maxVaryingVectors: gl.getParameter(gl.MAX_VARYING_VECTORS)
        };
        const anisotropic: EXT_texture_filter_anisotropic | null =
            gl.getExtension('EXT_texture_filter_anisotropic') ||
            gl.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
            gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
        if (anisotropic !== null) {
            params.anisotropyMax = gl.getParameter(anisotropic.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
        }
        return { supported: true, data: { extensions, params } };
    },
    webWorkers: () => (window.Worker ? supported : unsupported),
    blob(): ProbeResult {
        if (!WebGLSupportQuery.isTypedArraysSupported()) {
            return unsupported;
        }
        const BlobConstructor: typeof Blob | undefined = BrowserRuntime.getPrefixedProperty(window, 'Blob');
        if (BlobConstructor === undefined) {
            return unsupported;
        }
        const blob = new BlobConstructor([new Uint8Array([123])], { type: 'application/octet-binary' });
        return blob?.size === 1 ? supported : unsupported;
    },
    blobBuilder(): ProbeResult {
        if (!WebGLSupportQuery.isTypedArraysSupported()) {
            return unsupported;
        }
        const createBuilder: (() => BlobBuilder) | undefined = BrowserRuntime.getPrefixedProperty(window, 'BlobBuilder');
        if (createBuilder === undefined) {
            return unsupported;
        }
        const builder = createBuilder();
        builder.append(new ArrayBuffer(1));
        return builder.getBlob('application/octet-binary')?.size === 1 ? supported : unsupported;
    },
    webSockets(): ProbeResult {
        if (!window.WebSocket) {
            return unsupported;
        }
        if ('binaryType' in WebSocket.prototype) {
            return supported;
        }
        try {
            const protocol = location.protocol === 'https:' ? 'wss' : 'ws';
            return new WebSocket(protocol + '://.').binaryType ? supported : unsupported;
        } catch {
            return unsupported;
        }
    },
    webSocketsOnWebWorkers(complete: ProbeCallback): ProbeResult | null {
        if (!WebGLSupportQuery.isWebWorkersSupported() || !WebGLSupportQuery.isWebSocketsSupported()) {
            return unsupported;
        }
        const worker = createClientWorker('CapabilitiesWorker');
        worker.postMessage = BrowserRuntime.getPrefixedProperty(worker, 'postMessage');
        let timedOut = false;
        const timer = window.setTimeout(() => {
            timedOut = true;
            complete(unsupported);
        }, 10000);
        worker.onmessage = ({ data }: MessageEvent<ProbeResult & { messageType: number }>) => {
            if (timedOut) {
                return;
            }
            clearTimeout(timer);
            worker.terminate();
            if (data && data.messageType === CapabilityQueryType.member58) {
                complete({ supported: data.supported, data: data.data, error: data.error });
            } else {
                complete(unsupported);
            }
        };
        worker.postMessage(CapabilityQueryType.member58);
        return null;
    },
    fileSystem(size: number, complete: ProbeCallback): ProbeResult | null {
        if (BrowserRuntime.getPrefixedProperty(window, 'requestFileSystem') === undefined) {
            return unsupported;
        }
        if (!WebGLSupportQuery.isBlobSupported() && !WebGLSupportQuery.isBlobBuilderSupported()) {
            return unsupported;
        }
        if (size < 0) {
            return supported;
        }

        const storage: PersistentStorage | undefined = BrowserRuntime.getPrefixedProperty(navigator, 'persistentStorage');
        const info: StorageInfo | undefined = storage === undefined ? BrowserRuntime.getPrefixedProperty(window, 'storageInfo') : undefined;

        function onGranted(granted: number): void {
            if (granted < size) {
                complete(unsupported);
                reportQuotaStatus(QUOTA_TOO_SMALL);
            } else {
                complete(supported);
                reportQuotaStatus(QUOTA_GRANTED);
            }
        }

        function onRequestFailed(error: QuotaError): void {
            complete({ supported: false, error: '1 ' + error.member3463 });
            reportQuotaStatus(QUOTA_REQUEST_FAILED);
        }

        function requestQuota(): void {
            if (storage !== undefined) {
                storage.requestQuota(size, onGranted, onRequestFailed);
            } else {
                info.requestQuota(info.PERSISTENT, size, onGranted, onRequestFailed);
            }
        }

        function onQueryFailed(error: QuotaError): void {
            complete({ supported: false, error: '2 ' + error.member3463 });
            reportQuotaStatus(QUOTA_QUERY_FAILED);
        }

        if (storage !== undefined) {
            storage.queryUsageAndQuota(requestQuota, onQueryFailed);
        } else if (info !== undefined) {
            info.queryUsageAndQuota(info.PERSISTENT, requestQuota, onQueryFailed);
        } else {
            setTimeout(() => {
                complete(unsupported);
                reportQuotaStatus(QUOTA_QUERY_FAILED);
            }, 0);
        }
        quotaRequested = true;
        onQuotaRequest?.();
        return null;
    },
    indexedDB(): ProbeResult {
        const indexedDB: IDBFactory | undefined = BrowserRuntime.getPrefixedProperty(window, 'indexedDB');
        if (indexedDB === undefined) {
            return unsupported;
        }
        const name = 'jagex-checkModernIdb';
        const modern = indexedDB.open(name, 1).onupgradeneeded === null;
        if (indexedDB.deleteDatabase) {
            indexedDB.deleteDatabase(name);
        }
        return modern ? supported : unsupported;
    },
    webSQL: () => (BrowserRuntime.getPrefixedProperty(window, 'openDatabase') !== undefined ? supported : unsupported),
    localStorage: () => testStorage('localStorage'),
    sessionStorage: () => testStorage('sessionStorage'),
    webAudio: () => (BrowserRuntime.getPrefixedProperty(window, 'audioContext') !== undefined ? supported : unsupported),
    oggVorbis(): ProbeResult {
        const audio = document.createElement('audio');
        return audio.canPlayType && audio.canPlayType('audio/ogg; codecs="vorbis"') !== '' ? supported : unsupported;
    },
    fullscreen(): ProbeResult {
        for (const name of ['exitFullscreen', 'cancelFullscreen', 'cancelFullScreen']) {
            if (BrowserRuntime.getPrefixedProperty(document, name) !== undefined) {
                return supported;
            }
        }
        return unsupported;
    },
    requestAnimationFrame: () =>
        BrowserRuntime.getPrefixedProperty(window, 'requestAnimationFrame') !== undefined ? supported : unsupported
};

interface BlobBuilder {
    append(buffer: ArrayBuffer): void;
    getBlob(type: string): Blob;
}

// The launcher can attach storage callbacks before or after the asynchronous quota check.
const QUOTA_GRANTED = 0;
const QUOTA_REQUEST_FAILED = 1;
const QUOTA_QUERY_FAILED = 2;
const QUOTA_TOO_SMALL = 3;
type QuotaStatus = 0 | 1 | 2 | 3;
type OnQuotaStatus = (status: QuotaStatus) => void;
type QuotaError = { member3463?: string };
type OnQuotaError = (error: QuotaError) => void;
type OnQuotaGranted = (size: number) => void;

interface PersistentStorage {
    queryUsageAndQuota(success: () => void, failure: OnQuotaError): void;
    requestQuota(size: number, success: OnQuotaGranted, failure: OnQuotaError): void;
}

interface StorageInfo {
    PERSISTENT: number;
    queryUsageAndQuota(type: number, success: () => void, failure: OnQuotaError): void;
    requestQuota(type: number, size: number, success: OnQuotaGranted, failure: OnQuotaError): void;
}

let quotaRequested = false;
let quotaStatus: QuotaStatus | undefined;
let onQuotaRequest: (() => void) | undefined;
let onQuotaStatus: OnQuotaStatus | undefined;

function setLocalStorageCallbacks(onRequest: () => void, onStatus: OnQuotaStatus): void {
    if (quotaRequested) {
        onRequest();
    }
    onQuotaRequest = onRequest;
    if (quotaStatus !== undefined) {
        onStatus(quotaStatus);
    }
    onQuotaStatus = onStatus;
}
window.setLocalStorageCallbacks = setLocalStorageCallbacks;

function reportQuotaStatus(status: QuotaStatus): void {
    quotaStatus = status;
    onQuotaStatus?.(status);
}

function testStorage(key: 'localStorage' | 'sessionStorage'): ProbeResult {
    const storage: Storage | undefined = BrowserRuntime.getPrefixedProperty(window, key);
    if (storage === undefined) {
        return unsupported;
    }
    try {
        storage.setItem('foo', 'bar');
        storage.removeItem('foo');
        return supported;
    } catch {
        return unsupported;
    }
}
