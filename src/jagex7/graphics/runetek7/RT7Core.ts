// 858 bootstrap.ec (module 326)
import { BufferHeap } from '../../core/memory/BufferHeap';
import { mat4 } from '../../glMatrix/mat4';
import { WebGLSupportQuery } from '../../hal/render/WebGLSupportQuery';
import { ScreenQuad } from './renderer/ScreenQuad';
import { RenderResourceTracker } from './RenderResourceTracker';
import { ShaderManager } from './materials/shaders/ShaderManager';
import { DrawCommandPool } from './renderer/DrawCommandPool';
import { EffectListPool } from './effects/EffectListPool';
import { MaterialManager } from './materials/MaterialManager';
import { TextureManager } from './materials/textures/TextureManager';
import { ParticleManager } from './particles/ParticleManager';
import { BillboardManager } from './model/billboards/BillboardManager';
import { EffectManager } from './effects/EffectManager';
import { GUIManager } from './gui/GUIManager';
import { AnimationManager } from './animation/AnimationManager';
import { ReflectionManager } from './reflection/ReflectionManager';
import { Framebuffer } from '../../hal/render/rendertargets/Framebuffer';
import { ShaderType } from './materials/shaders/ShaderType';
import { TextureUnits } from './materials/textures/TextureUnits';
import { ShaderElement } from './materials/shaders/ShaderElement';
import { Texture2D } from '../../hal/render/textures/Texture2D';
export class RT7Core {
    private static maxTargetSize = 0;
    private static supersampling?: boolean;

    static getSceneScale(width: number, height: number, antialiasing: boolean): 1 | 2 {
        // Resolve exactly four samples with a single bilinear lookup. Bound the cost
        // of the full-size colour, depth and post-processing targets on large displays.
        const enabled = this.supersampling ?? antialiasing;
        if (!enabled || width <= 0 || height <= 0 || Math.max(width, height) * 2 > this.maxTargetSize) return 1;
        return width * height * 4 <= 4096 * 4096 ? 2 : 1;
    }

    declare static viewportX: any;
    declare static viewportY: any;
    declare static viewportWidth: any;
    declare static viewportHeight: any;
    declare static cliprectLeft: any;
    declare static clipRectTop: any;
    declare static clipRectRight: any;
    declare static clipRectBottom: any;
    declare static clipRectWidth: any;
    declare static clipRectHeight: any;
    declare static polygonMode: any;
    declare static member3818: any;
    declare static getCanvasWidth: typeof getCanvasWidth;
    declare static getCanvasHeight: typeof getCanvasHeight;
    declare static createTexture: typeof createTexture;
    declare static member3221: typeof ax;
    declare static blitTextureToFramebuffer: typeof blitTextureToFramebuffer;
    declare static bindOnscreenFramebuffer: typeof bindOnscreenFramebuffer;
    declare static gl: typeof gl;
    declare static member3611: typeof GUIManager;
    static member3803() {
        return ah.data.extensions.OES_vertex_array_object !== undefined;
    }
    static getOESVaoExt() {
        return oesVaoExt;
    }
    static isElementIndexUintSupported() {
        return ah.data.extensions.OES_element_index_uint !== undefined;
    }
    static isTextureFloatSupported() {
        return ah.data.extensions.OES_texture_float !== undefined && ah.data.extensions.OES_texture_float_linear !== undefined;
    }
    static isColourBufferFloatSupported() {
        return aE() && ah.data.extensions.WEBGL_color_buffer_float !== undefined;
    }
    static isDepthTextureSupported() {
        return ah.data.extensions.WEBKIT_WEBGL_depth_texture !== undefined || ah.data.extensions.WEBGL_depth_texture !== undefined;
    }
    static getTextureAnistropicFilter() {
        return textureFilterAnisotropic !== null;
    }
    static member567() {
        return ay;
    }
    static getMaxAnistropy() {
        return anisotropyMax;
    }
    static getMaxAnisotropy() {
        return n;
    }
    static member3806(aK) {
        n = Math.max(ay, Math.min(anisotropyMax, aK));
        ab();
    }
    static member564() {
        return m;
    }
    static member3807(aK) {
        m = aK;
        ab();
    }
    static member566() {
        return textureFilterAnisotropic;
    }
    static member3808() {
        return ah.data.extensions.WEBGL_lose_context !== undefined;
    }
    static member3809() {
        if (extension !== undefined) {
            extension.member3809();
        } else {
            throw new Error('1336 ');
        }
    }
    static member3810() {
        if (extension !== undefined) {
            extension.member3810();
        } else {
            throw new Error('1337 ');
        }
    }
    static getMaxTextureSize() {
        return ah.data.params.maxTextureSize;
    }
    static setWireframe(aK) {
        RT7Core.polygonMode = aK ? gl.LINE_STRIP : gl.TRIANGLES;
    }
    static isWireframe() {
        return RT7Core.polygonMode === gl.LINE_STRIP;
    }
    static member3819(aK) {
        RT7Core.member3818 = aK;
    }
    static member1625() {
        return RT7Core.member3818;
    }
    static init(client) {
        js5ResourceProvider = client.js5ResourceProvider;
        texturesDiffusePngJs5 = client.texturesDiffusePngJs5;
        texturesHdrPngJs5 = client.texturesHdrPngJs5;
        modelsJs5 = client.modelsJs5;
        spritesJs5 = client.spritesJs5;
        basesJs5 = client.basesJs5;
        ao = client.member3822;
        an = client.member2140;
        am = client.member2141;
        materialsJs5 = client.materialsJs5;
        configBillboardJs5 = client.configBillboardJs5;
        configParticleJs5 = client.configParticleJs5;
        A = client.member2048;
        z = client.member2049;
        u = client.member3823;
        const contextOptions = {
            alpha: false,
            depth: true,
            stencil: false,
            antialias: false,
            premultipliedAlpha: true,
            preserveDrawingBuffer: false
        };
        if (client.member3824) {
            contextOptions.alpha = true;
        }
        if (client.antialias) {
            contextOptions.antialias = true;
        }
        ah = WebGLSupportQuery.testWebGL(contextOptions);
        if (!ah.supported) {
            throw new Error('1338 ');
        }
        canvasContainerElement = document.getElementById(client.canvasContainerElementID);
        canvasElement = document.getElementById(client.canvasElementID);
        gl = canvasElement.getContext('webgl', contextOptions) || canvasElement.getContext('experimental-webgl', contextOptions);
        canvasElement.width = canvasContainerElement.offsetWidth;
        canvasElement.height = canvasContainerElement.offsetHeight;
        RT7Core.gl = gl;
        RT7Core.supersampling = client.supersampling;
        const viewportLimits = gl.getParameter(gl.MAX_VIEWPORT_DIMS);
        RT7Core.maxTargetSize = Math.min(
            gl.getParameter(gl.MAX_TEXTURE_SIZE),
            gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),
            viewportLimits[0],
            viewportLimits[1]
        );
        canvasElement.addEventListener('webglcontextlost', onContextLost);
        canvasElement.addEventListener('webglcontextrestored', onContextRestored);
        RT7Core.setViewport(0, 0, canvasElement.width, canvasElement.height);
        oesVaoExt = gl.getExtension('OES_vertex_array_object');
        if (oesVaoExt === null) {
            oesVaoExt = undefined;
        }
        gl.getExtension('OES_element_index_uint');
        gl.getExtension('OES_texture_float');
        gl.getExtension('OES_texture_float_linear');
        gl.getExtension('WEBGL_color_buffer_float');
        gl.getExtension('OES_standard_derivatives');
        gl.getExtension('WEBKIT_WEBGL_depth_texture');
        gl.getExtension('WEBGL_depth_texture');
        extension = gl.getExtension('WEBGL_lose_context');
        if (extension === null) {
            extension = undefined;
        }
        if (ah.data.params.anisotropyMax !== undefined) {
            anisotropyMax = ah.data.params.anisotropyMax;
            textureFilterAnisotropic =
                gl.getExtension('EXT_texture_filter_anisotropic') ||
                gl.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
                gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
            if (anisotropyMax > 1) {
                m = true;
                ay = Math.min(ay, anisotropyMax);
            } else {
                m = false;
            }
        }
        screenQuad = new ScreenQuad(this);
        RenderResourceTracker.init();
        ShaderManager.init({
            rt7Core: RT7Core,
            member472: client.member472,
            member473: client.member473,
            member474: client.member474
        });
        DrawCommandPool.init();
        EffectListPool.init();
        MaterialManager.init({
            js5ResourceProvider,
            materialsJs5
        });
        TextureManager.init({
            rt7Core: RT7Core,
            js5ResourceProvider,
            texturesDiffusePngJs5,
            texturesHdrPngJs5,
            spritesJs5
        });
        ParticleManager.init({
            js5ResourceProvider,
            configParticleJs5,
            member2048: A,
            member2049: z
        });
        BillboardManager.init({
            js5ResourceProvider,
            configBillboardJs5
        });
        EffectManager.init({
            rt7Core: RT7Core,
            js5ResourceProvider
        });
        GUIManager.init({
            rt7Core: RT7Core,
            textureManager: TextureManager
        });
        RT7Core.member3611 = GUIManager;
        AnimationManager.init({
            js5ResourceProvider,
            member2140: an,
            member2141: am
        });
        ReflectionManager.init({
            rt7Core: RT7Core
        });
        RT7Core.polygonMode = gl.TRIANGLES;
        gl.enable(gl.CULL_FACE);
        gl.cullFace(gl.BACK);
        gl.depthMask(false);
        gl.disable(gl.DEPTH_TEST);
        depthMask = false;
        depthTestEnabled = false;
        this.member3807(false);
        resetBoundTextures();
    }
    static resetPool() {
        DrawCommandPool.resetPool();
        EffectListPool.resetPool();
        ShaderManager.resetPool();
    }
    static mainLogic() {
        RenderResourceTracker.service();
        if (canvasElement.width !== canvasContainerElement.offsetWidth) {
            canvasElement.width = canvasContainerElement.offsetWidth;
        }
        if (canvasElement.height !== canvasContainerElement.offsetHeight) {
            canvasElement.height = canvasContainerElement.offsetHeight;
        }
        ShaderManager.mainLogic();
        MaterialManager.mainLogic();
        TextureManager.mainLogic();
        ParticleManager.mainLogic();
        BillboardManager.mainLogic();
    }
    static mainDraw() {
        DrawCommandPool.member617();
        EffectListPool.clearPool();
        ShaderManager.mainDraw();
        TextureManager.mainDraw();
    }
    static member3825() {
        q = 0;
        a = 0;
        texBindsCount = 0;
        activeBatchesCount = 0;
        totalBatches = 0;
        trianglesCount = 0;
        o = 0;
        ad = 0;
        X = 0;
        aq = 0;
        D = 0;
        enabledVAttAttrCount = 0;
        disabledVAttAttrCount = 0;
    }
    static checkContextLost() {
        if (contextLost) {
            if (u !== undefined) {
                u();
            } else {
                throw new Error('1339 ');
            }
        }
    }
    static pushViewportClipping() {
        RT7Core.pushViewport();
        RT7Core.pushClipping();
    }
    static popViewportClipping() {
        RT7Core.popClipping();
        RT7Core.popViewport();
    }
    static getBlendState() {
        return blendState;
    }
    static setBlendState(enabled) {
        if (blendState !== enabled) {
            if (enabled) {
                gl.enable(gl.BLEND);
                gl.blendEquationSeparate(gl.FUNC_ADD, gl.FUNC_ADD);
                gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            } else {
                gl.disable(gl.BLEND);
            }
            blendState = enabled;
        }
    }
    static setViewport(x, y, width, height) {
        RT7Core.viewportX = x;
        RT7Core.viewportY = y;
        RT7Core.viewportWidth = width;
        RT7Core.viewportHeight = height;
        y = getCanvasHeight() - (y + height);
        RT7Core.gl.viewport(x, y, width, height);
    }
    static pushViewport() {
        viewports.push([RT7Core.viewportX, RT7Core.viewportY, RT7Core.viewportWidth, RT7Core.viewportHeight]);
    }
    static popViewport() {
        const viewport = viewports.pop();
        RT7Core.setViewport(viewport[0], viewport[1], viewport[2], viewport[3]);
    }
    static getViewportAspectRatio() {
        return RT7Core.viewportWidth / RT7Core.viewportHeight;
    }
    static getViewportSize() {
        viewportSize.width = RT7Core.viewportWidth;
        viewportSize.height = RT7Core.viewportHeight;
        return viewportSize;
    }
    static setClipping(x, y, width, height) {
        setClipRect(x, y, width, height, true);
    }
    static setSubClipping(x, y, width, height) {
        setClipRect(x, y, width, height, false);
    }
    static getClipping(out) {
        out[0] = RT7Core.cliprectLeft;
        out[1] = RT7Core.clipRectTop;
        out[2] = RT7Core.clipRectRight;
        out[3] = RT7Core.clipRectBottom;
    }
    static getClippingAspectRatio() {
        return RT7Core.clipRectWidth / RT7Core.clipRectHeight;
    }
    static pushClipping() {
        clipRects.push([RT7Core.cliprectLeft, RT7Core.clipRectTop, RT7Core.clipRectWidth, RT7Core.clipRectHeight]);
    }
    static popClipping() {
        const rect = clipRects.pop();
        setClipRect(rect[0], rect[1], rect[2], rect[3], true);
    }
    static isClipped(left, top, right, bottom) {
        if (RT7Core.cliprectLeft === -1) {
            return true;
        }
        if (left > RT7Core.clipRectRight || right < RT7Core.cliprectLeft || top > RT7Core.clipRectBottom || bottom < RT7Core.clipRectTop) {
            return false;
        }
        return true;
    }
    static enableScissorTest() {
        if (!scissorTestEnabled) {
            gl.enable(gl.SCISSOR_TEST);
            scissorTestEnabled = true;
        }
        gl.scissor(RT7Core.cliprectLeft, getCanvasHeight() - RT7Core.clipRectBottom, RT7Core.clipRectWidth, RT7Core.clipRectHeight);
    }
    static disableScissorTest() {
        if (scissorTestEnabled) {
            gl.disable(gl.SCISSOR_TEST);
            scissorTestEnabled = false;
        }
    }
    static disableDepth() {
        enableDepthTest();
        enableDepthMask();
    }
    static enableDepth() {
        disableDepthTest();
        disableDepthMask();
    }
    static enableDepthTest() {
        if (!depthTestEnabled) {
            depthTestEnabled = true;
            gl.enable(gl.DEPTH_TEST);
        }
    }
    static disableDepthTest() {
        if (depthTestEnabled) {
            depthTestEnabled = false;
            gl.disable(gl.DEPTH_TEST);
        }
    }
    static enableDepthMask() {
        if (!depthMask) {
            depthMask = true;
            gl.depthMask(true);
        }
    }
    static disableDepthMask() {
        if (depthMask) {
            depthMask = false;
            gl.depthMask(false);
        }
    }
    static getDepthMask() {
        return depthMask;
    }
    static setDepthMask(enabled) {
        if (depthMask !== enabled) {
            depthMask = enabled;
            gl.depthMask(enabled);
        }
    }
    static bindTexture(type, id, target) {
        const slot = type.textureUnit;
        if (boundTextureIDs[slot] === id && boundTextureTargets[slot] === target) {
            if (id === undefined) {
                e[slot] = undefined;
            } else if (type.member534 !== true) {
                e[slot] = false;
            }
            if (activeSlot !== slot && type.primaryTextureUnit) {
                gl.activeTexture(gl.TEXTURE0 + slot);
                activeSlot = slot;
            }
            return slot;
        }
        for (var otherSlot = 0; otherSlot < TextureUnits.MAX_TEXTURE_UNITS; otherSlot++) {
            if (boundTextureIDs[otherSlot] === id && boundTextureTargets[otherSlot] === target) {
                if (id === undefined) {
                    e[otherSlot] = undefined;
                } else if (type.member534 !== true) {
                    e[otherSlot] = false;
                }
                if (activeSlot !== otherSlot && type.primaryTextureUnit) {
                    gl.activeTexture(gl.TEXTURE0 + otherSlot);
                    activeSlot = otherSlot;
                }
                return otherSlot;
            }
        }
        if (e[slot] === undefined) {
            gl.activeTexture(gl.TEXTURE0 + slot);
            activeSlot = slot;
            gl.bindTexture(target, id);
            boundTextureIDs[slot] = id;
            boundTextureTargets[slot] = target;
            if (id === undefined) {
                e[slot] = undefined;
            } else if (type.member534 !== true) {
                e[slot] = false;
            }
            RT7Core.incrementTexBindsCount();
            return slot;
        }
        for (var otherSlot = TextureUnits.member528; otherSlot < TextureUnits.MAX_TEXTURE_UNITS; otherSlot++) {
            if (e[otherSlot] === undefined) {
                gl.activeTexture(gl.TEXTURE0 + otherSlot);
                activeSlot = otherSlot;
                gl.bindTexture(target, id);
                boundTextureIDs[otherSlot] = id;
                boundTextureTargets[otherSlot] = target;
                if (id === undefined) {
                    e[slot] = undefined;
                } else if (type.member534 !== true) {
                    e[otherSlot] = false;
                }
                RT7Core.incrementTexBindsCount();
                return otherSlot;
            }
        }
        throw new Error('1341 ');
    }
    static member587() {
        for (let aK = 0; aK < TextureUnits.MAX_TEXTURE_UNITS; aK++) {
            e[aK] = undefined;
        }
    }
    static member2127() {
        q++;
    }
    static member3834() {
        return q;
    }
    static member468() {
        a++;
    }
    static member3835() {
        return a;
    }
    static incrementTexBindsCount() {
        texBindsCount++;
    }
    static getTexBindsCount() {
        return texBindsCount;
    }
    static incrementActiveBatchesCount() {
        activeBatchesCount++;
    }
    static getActiveBatchesCount() {
        return activeBatchesCount;
    }
    static incrementTotalBatchesCount() {
        totalBatches++;
    }
    static getTotalBatchesCount() {
        return totalBatches;
    }
    static incrementTrianglesCount(count) {
        trianglesCount += count;
    }
    static getTrianglesCount() {
        return trianglesCount;
    }
    static member3421(aK) {
        o += aK;
    }
    static member2062() {
        return o;
    }
    static member3422() {
        ad++;
    }
    static member3840() {
        return ad;
    }
    static member3419(aK) {
        X += aK;
    }
    static member3841() {
        return X;
    }
    static member3418() {
        aq++;
    }
    static member3842() {
        return aq;
    }
    static member3420() {
        D++;
    }
    static member1892() {
        return D;
    }
    static member2046() {
        return ParticleManager.member2046();
    }
    static incrementEnabledVAttAttrCount() {
        enabledVAttAttrCount++;
    }
    static incrementDisabledVAttAttrCount() {
        disabledVAttAttrCount++;
    }
    static getEnabledVAttArrCount() {
        return enabledVAttAttrCount;
    }
    static getDisabledVAttArrCount() {
        return disabledVAttAttrCount;
    }
    static pushDebugEvent(event) {
        debugEvents.push(event);
    }
    static clearDebugEvents() {
        debugEvents.length = 0;
    }
    static getDebugEvents() {
        return debugEvents;
    }
}
var js5ResourceProvider = null;
var texturesDiffusePngJs5 = undefined;
var texturesHdrPngJs5 = undefined;
let modelsJs5 = undefined;
var spritesJs5 = undefined;
let basesJs5 = undefined;
let ao = undefined;
var an = undefined;
var am = undefined;
var materialsJs5 = undefined;
var configBillboardJs5 = undefined;
var configParticleJs5 = undefined;
var A = -1;
var z = -1;
var canvasContainerElement = null;
var canvasElement = null;
var gl = null;
var contextLost = false;
var ah;
var oesVaoExt = undefined;
const E = undefined;
var aE = RT7Core.isTextureFloatSupported;
const aD = RT7Core.isColourBufferFloatSupported;
const aB = RT7Core.isDepthTextureSupported;
var textureFilterAnisotropic = null;
var ay = 1;
var anisotropyMax = ay;
var n = ay;
var m = false;
var extension = undefined;
var u = undefined;
var blendState = false;
var viewports = new Array();
RT7Core.viewportX = -1;
RT7Core.viewportY = -1;
RT7Core.viewportWidth = -1;
RT7Core.viewportHeight = -1;
var scissorTestEnabled = false;
var clipRects = new Array();
RT7Core.cliprectLeft = -1;
RT7Core.clipRectTop = -1;
RT7Core.clipRectRight = -1;
RT7Core.clipRectBottom = -1;
RT7Core.clipRectWidth = -1;
RT7Core.clipRectHeight = -1;
var depthMask = false;
var depthTestEnabled = false;
var q = 0;
var a = 0;
var texBindsCount = 0;
var activeBatchesCount = 0;
var totalBatches = 0;
var trianglesCount = 0;
var o = 0;
var ad = 0;
var X = 0;
var aq = 0;
var D = 0;
var enabledVAttAttrCount = 0;
var disabledVAttAttrCount = 0;
let boundFramebufferWidth = -1;
let boundFramebufferHeight = -1;
const projectionMatrix = mat4.create();
let screenQuad = undefined;
RT7Core.polygonMode = 0;
RT7Core.member3818 = false;
var onContextLost = function (event) {
    event.preventDefault();
    contextLost = true;
};
var onContextRestored = function (event) {};
const getCanvasWidth = function () {
    if (boundFramebufferWidth !== -1) {
        return boundFramebufferWidth;
    }
    return canvasElement.width;
};
RT7Core.getCanvasWidth = getCanvasWidth;
var getCanvasHeight = function () {
    if (boundFramebufferHeight !== -1) {
        return boundFramebufferHeight;
    }
    return canvasElement.height;
};
RT7Core.getCanvasHeight = getCanvasHeight;
const setViewport = RT7Core.setViewport;
var viewportSize = {
    width: 0,
    height: 0
};
var setClipRect = function (x, y, width, height, force) {
    if (
        force ||
        x !== RT7Core.cliprectLeft ||
        y !== RT7Core.clipRectTop ||
        width !== RT7Core.clipRectWidth ||
        height !== RT7Core.clipRectHeight
    ) {
        if (force || RT7Core.cliprectLeft === -1) {
            RT7Core.cliprectLeft = x;
            RT7Core.clipRectTop = y;
            RT7Core.clipRectRight = x + width;
            RT7Core.clipRectBottom = y + height;
        } else {
            RT7Core.cliprectLeft = Math.max(RT7Core.cliprectLeft, x);
            RT7Core.clipRectTop = Math.max(RT7Core.clipRectTop, y);
            RT7Core.clipRectRight = Math.min(RT7Core.clipRectRight, x + width);
            RT7Core.clipRectBottom = Math.min(RT7Core.clipRectBottom, y + height);
        }
        RT7Core.clipRectWidth = RT7Core.clipRectRight - RT7Core.cliprectLeft;
        RT7Core.clipRectHeight = RT7Core.clipRectBottom - RT7Core.clipRectTop;
    }
};
const enableScissorTest = RT7Core.enableScissorTest;
const disableScissorTest = RT7Core.disableScissorTest;
const disableDepth = RT7Core.disableDepth;
const enableDepth = RT7Core.enableDepth;
var enableDepthTest = RT7Core.enableDepthTest;
var disableDepthTest = RT7Core.disableDepthTest;
var enableDepthMask = RT7Core.enableDepthMask;
var disableDepthMask = RT7Core.disableDepthMask;
const getDepthMask = RT7Core.getDepthMask;
const setDepthMask = RT7Core.setDepthMask;
const createTexture = function (width, height, aO, aL, aN, aQ) {
    if (aN && !aD()) {
        throw new Error('1340 ');
    }
    let aM = true;
    if (aQ) {
        aM = false;
    }
    return new Framebuffer({
        rt7Core: RT7Core,
        floatTexels: aN,
        width: width,
        height: height,
        member3796: aM,
        hasDepthAttachment: aO,
        hasStencilAttachment: aL
    });
};
RT7Core.createTexture = createTexture;
const ax = function (aO, aK, aL, aN, aM, aP) {
    if (aO === null || aO === undefined) {
        return;
    }
    blitTextureToFramebuffer(aO.getColorTexture(), aK, aL, aN, aM, aP);
};
RT7Core.member3221 = ax;
var blitTextureToFramebuffer = function (texture, framebuffer, clearColour, scale, aT, aK) {
    RT7Core.enableDepth();
    const aL = texture.getWidth() / scale;
    const aZ = texture.getHeight() / scale;
    RT7Core.bindOnscreenFramebuffer(framebuffer);
    const width = getCanvasWidth();
    const height = getCanvasHeight();
    if (aK !== undefined) {
        if (scale !== 1) {
            aK[0] /= scale;
            aK[1] /= scale;
            aK[2] /= scale;
            aK[3] /= scale;
        }
        aK[1] = height - (aK[1] + aK[3]);
        if (aT !== undefined && (aT[0] !== 0 || aT[1] !== 0 || aT[2] !== texture.getWidth() || aT[3] !== texture.getHeight())) {
            aT[1] = texture.getHeight() - (aT[1] + aT[3]);
            const aX = aT[0] / texture.getWidth();
            const aV = aT[1] / texture.getHeight();
            const aU = (aT[0] + aT[2]) / texture.getWidth();
            const aR = (aT[1] + aT[3]) / texture.getHeight();
            screenQuad.set(aK[0], aK[1], aK[2], aK[3], aX, aV, aU, aR);
        } else {
            screenQuad.set(aK[0], aK[1], aK[2], aK[3]);
        }
    } else {
        screenQuad.set(0, 0, aL, aZ);
    }
    screenQuad.bind();
    const program = ShaderManager.getShader(ShaderType.member394.id, undefined);
    ShaderManager.bindShader(program, true);
    mat4.ortho(0, width, 0, height, 0.1, 5000, projectionMatrix);
    const textureId = RT7Core.bindTexture(TextureUnits.member539, texture.getTextureId(), gl.TEXTURE_2D);
    gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), textureId);
    setViewport(0, 0, width, height);
    if (clearColour) {
        RT7Core.gl.clear(RT7Core.gl.COLOR_BUFFER_BIT);
    }
    RT7Core.setBlendState(false);
    RT7Core.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, projectionMatrix);
    RT7Core.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, RT7Core.gl.FLOAT, false, 16, 0);
    RT7Core.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, RT7Core.gl.FLOAT, false, 16, 8);
    RT7Core.gl.drawElements(RT7Core.gl.TRIANGLES, 6, RT7Core.gl.UNSIGNED_SHORT, 0);
    RT7Core.disableDepth();
    RT7Core.member587();
};
RT7Core.blitTextureToFramebuffer = blitTextureToFramebuffer;
const bindOnscreenFramebuffer = function (framebuffer) {
    if (framebuffer !== null) {
        boundFramebufferWidth = framebuffer.getWidth();
        boundFramebufferHeight = framebuffer.getHeight();
        gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer.getFramebufferID());
    } else {
        boundFramebufferWidth = boundFramebufferHeight = -1;
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
};
RT7Core.bindOnscreenFramebuffer = bindOnscreenFramebuffer;
var activeSlot = undefined;
var e = new Array(TextureUnits.MAX_TEXTURE_UNITS);
var boundTextureIDs = new Array(TextureUnits.MAX_TEXTURE_UNITS);
var boundTextureTargets = new Array(TextureUnits.MAX_TEXTURE_UNITS);
var resetBoundTextures = function () {
    const texture = new Texture2D(RT7Core, 1, 1, new Uint32Array([1]).buffer, false);
    texture.uploadState();
    for (let slot = 0; slot < TextureUnits.MAX_TEXTURE_UNITS; slot++) {
        gl.activeTexture(gl.TEXTURE0 + slot);
        gl.bindTexture(gl.TEXTURE_2D, texture.getTextureId());
    }
};
var ab = function () {
    TextureManager.applyAnisotropicFilter();
};
var debugEvents = new Array(0);
