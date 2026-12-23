// 858 bootstrap.ec (module 326)
import '../../core/memory/BufferHeap';
import { mat4 } from '../../glMatrix/mat4';
import { WebGLSupportQuery, type WebGLCapabilities } from '../../hal/render/WebGLSupportQuery';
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
import type { Js5ArchiveSettings } from '../../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ShaderHistory } from './materials/shaders/ShaderHistory';

type Archive = Js5ArchiveSettings;
type Rectangle = [x: number, y: number, width: number, height: number];
type MutableRect = number[] | Int32Array | Float32Array;
interface TextureUnit {
    textureUnit: number;
    primaryTextureUnit?: boolean;
    member534?: boolean;
}

interface RT7Options {
    canvasContainerElementID: string;
    canvasElementID: string;
    antialias?: boolean;
    supersampling?: boolean;
    js5ResourceProvider: typeof Js5ResourceProvider;
    texturesDiffusePngJs5: Archive;
    texturesHdrPngJs5: Archive;
    modelsJs5: Archive;
    spritesJs5: Archive;
    basesJs5: Archive;
    animsJs5: Archive;
    materialsJs5: Archive;
    configBillboardJs5: Archive;
    configParticleJs5: Archive;
    member2048: number;
    member2049: number;
    member2140?: Archive;
    member2141?: Archive;
    member472?: boolean;
    member473?: ShaderHistory;
    member474?: readonly number[];
    member3823?: () => void;
    member3824?: boolean;
}

let canvasContainerElement: HTMLElement;
let canvasElement: HTMLCanvasElement;
let gl: WebGLRenderingContext;
let contextLost = false;
let notifyContextLost: (() => void) | undefined;
let capabilities: WebGLCapabilities;
let oesVaoExt: OES_vertex_array_object | undefined;
let textureFilterAnisotropic: EXT_texture_filter_anisotropic | null = null;
let contextLossExtension: WEBGL_lose_context | undefined;
let anisotropyMin = 1;
let anisotropyMax = anisotropyMin;
let anisotropy = anisotropyMin;
let anisotropicFiltering = false;

let blendState = false;
let scissorTestEnabled = false;
let depthMask = false;
let depthTestEnabled = false;
let boundFramebufferWidth = -1;
let boundFramebufferHeight = -1;
const viewports: Rectangle[] = [];
const clipRects: Rectangle[] = [];
const viewportSize = { width: 0, height: 0 };
const projectionMatrix = mat4.create();
let screenQuad: ScreenQuad;
let activeSlot: number | undefined;
const reservedSlots = new Array<boolean | undefined>(TextureUnits.MAX_TEXTURE_UNITS);
const boundTextureIDs = new Array<WebGLTexture | null | undefined>(TextureUnits.MAX_TEXTURE_UNITS);
const boundTextureTargets = new Array<number | undefined>(TextureUnits.MAX_TEXTURE_UNITS);

const debugEvents: string[] = [];
let modelsCount = 0;
let programBindsCount = 0;
let texBindsCount = 0;
let activeBatchesCount = 0;
let totalBatches = 0;
let trianglesCount = 0;
let particlesDrawn = 0;
let particleBatches = 0;
let particlesSkipped = 0;
let particleSystems = 0;
let particleEmitters = 0;
let enabledVAttAttrCount = 0;
let disabledVAttAttrCount = 0;

export class RT7Core {
    private static maxTargetSize = 0;
    private static supersampling?: boolean;

    static getSceneScale(width: number, height: number, antialiasing: boolean): 1 | 2 {
        // Resolve exactly four samples with a single bilinear lookup. Bound the cost
        // of the full-size colour, depth and post-processing targets on large displays.
        const enabled = this.supersampling ?? antialiasing;
        if (!enabled || width <= 0 || height <= 0 || Math.max(width, height) * 2 > this.maxTargetSize) {
            return 1;
        }
        return width * height * 4 <= 4096 * 4096 ? 2 : 1;
    }

    static viewportX = -1;
    static viewportY = -1;
    static viewportWidth = -1;
    static viewportHeight = -1;
    static cliprectLeft = -1;
    static clipRectTop = -1;
    static clipRectRight = -1;
    static clipRectBottom = -1;
    static clipRectWidth = -1;
    static clipRectHeight = -1;
    static polygonMode = 0;
    static member3818 = false;
    static gl: WebGLRenderingContext;
    static guiManager: typeof GUIManager;

    static member3803() {
        return capabilities.extensions.OES_vertex_array_object !== undefined;
    }

    static getOESVaoExt() {
        return oesVaoExt;
    }

    static isElementIndexUintSupported() {
        return capabilities.extensions.OES_element_index_uint !== undefined;
    }

    static isTextureFloatSupported() {
        return capabilities.extensions.OES_texture_float !== undefined && capabilities.extensions.OES_texture_float_linear !== undefined;
    }

    static isColourBufferFloatSupported() {
        return RT7Core.isTextureFloatSupported() && capabilities.extensions.WEBGL_color_buffer_float !== undefined;
    }

    static isDepthTextureSupported() {
        return (
            capabilities.extensions.WEBKIT_WEBGL_depth_texture !== undefined || capabilities.extensions.WEBGL_depth_texture !== undefined
        );
    }

    static getTextureAnistropicFilter() {
        return textureFilterAnisotropic !== null;
    }

    static member567() {
        return anisotropyMin;
    }

    static getMaxAnistropy() {
        return anisotropyMax;
    }

    static getMaxAnisotropy() {
        return anisotropy;
    }

    static member3806(value: number) {
        anisotropy = Math.max(anisotropyMin, Math.min(anisotropyMax, value));
        TextureManager.applyAnisotropicFilter();
    }

    static member564() {
        return anisotropicFiltering;
    }

    static member3807(enabled: boolean) {
        anisotropicFiltering = enabled;
        TextureManager.applyAnisotropicFilter();
    }

    static member566() {
        return textureFilterAnisotropic;
    }

    static member3808() {
        return capabilities.extensions.WEBGL_lose_context !== undefined;
    }

    static member3809() {
        if (contextLossExtension !== undefined) {
            contextLossExtension.loseContext();
        } else {
            throw new Error('1336 ');
        }
    }

    static member3810() {
        if (contextLossExtension !== undefined) {
            contextLossExtension.restoreContext();
        } else {
            throw new Error('1337 ');
        }
    }

    static getMaxTextureSize() {
        return capabilities.params.maxTextureSize;
    }

    static setWireframe(enabled: boolean) {
        RT7Core.polygonMode = enabled ? gl.LINE_STRIP : gl.TRIANGLES;
    }

    static isWireframe() {
        return RT7Core.polygonMode === gl.LINE_STRIP;
    }

    static member3819(enabled: boolean) {
        RT7Core.member3818 = enabled;
    }

    static member1625() {
        return RT7Core.member3818;
    }

    static init(client: RT7Options): void {
        const {
            js5ResourceProvider,
            texturesDiffusePngJs5,
            texturesHdrPngJs5,
            spritesJs5,
            materialsJs5,
            configBillboardJs5,
            configParticleJs5
        } = client;
        notifyContextLost = client.member3823;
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
        const result = WebGLSupportQuery.testWebGL(contextOptions);
        if (!result?.supported || !result.data) {
            throw new Error('1338 ');
        }
        capabilities = result.data;
        canvasContainerElement = document.getElementById(client.canvasContainerElementID);
        canvasElement = document.getElementById(client.canvasElementID) as HTMLCanvasElement;
        gl = (canvasElement.getContext('webgl', contextOptions) ||
            canvasElement.getContext('experimental-webgl', contextOptions)) as WebGLRenderingContext;
        canvasElement.width = canvasContainerElement.offsetWidth;
        canvasElement.height = canvasContainerElement.offsetHeight;
        RT7Core.gl = gl;
        RT7Core.supersampling = client.supersampling;
        const viewportLimits: Int32Array = gl.getParameter(gl.MAX_VIEWPORT_DIMS);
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
        contextLossExtension = gl.getExtension('WEBGL_lose_context');
        if (contextLossExtension === null) {
            contextLossExtension = undefined;
        }
        if (capabilities.params.anisotropyMax !== undefined) {
            anisotropyMax = capabilities.params.anisotropyMax;
            textureFilterAnisotropic =
                gl.getExtension('EXT_texture_filter_anisotropic') ||
                gl.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
                gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
            if (anisotropyMax > 1) {
                anisotropicFiltering = true;
                anisotropyMin = Math.min(anisotropyMin, anisotropyMax);
            } else {
                anisotropicFiltering = false;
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
            member2048: client.member2048,
            member2049: client.member2049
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
        RT7Core.guiManager = GUIManager;
        AnimationManager.init({
            js5ResourceProvider,
            member2140: client.member2140,
            member2141: client.member2141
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
        modelsCount = 0;
        programBindsCount = 0;
        texBindsCount = 0;
        activeBatchesCount = 0;
        totalBatches = 0;
        trianglesCount = 0;
        particlesDrawn = 0;
        particleBatches = 0;
        particlesSkipped = 0;
        particleSystems = 0;
        particleEmitters = 0;
        enabledVAttAttrCount = 0;
        disabledVAttAttrCount = 0;
    }

    static checkContextLost() {
        if (contextLost) {
            if (notifyContextLost !== undefined) {
                notifyContextLost();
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

    static setBlendState(enabled: boolean) {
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

    static setViewport(x: number, y: number, width: number, height: number) {
        RT7Core.viewportX = x;
        RT7Core.viewportY = y;
        RT7Core.viewportWidth = width;
        RT7Core.viewportHeight = height;
        y = RT7Core.getCanvasHeight() - (y + height);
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

    static setClipping(x: number, y: number, width: number, height: number) {
        RT7Core.setClipRect(x, y, width, height, true);
    }

    static setSubClipping(x: number, y: number, width: number, height: number) {
        RT7Core.setClipRect(x, y, width, height, false);
    }

    static getClipping(out: MutableRect) {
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
        RT7Core.setClipRect(rect[0], rect[1], rect[2], rect[3], true);
    }

    static isClipped(left: number, top: number, right: number, bottom: number) {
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
        gl.scissor(RT7Core.cliprectLeft, RT7Core.getCanvasHeight() - RT7Core.clipRectBottom, RT7Core.clipRectWidth, RT7Core.clipRectHeight);
    }

    static disableScissorTest() {
        if (scissorTestEnabled) {
            gl.disable(gl.SCISSOR_TEST);
            scissorTestEnabled = false;
        }
    }

    static disableDepth() {
        RT7Core.enableDepthTest();
        RT7Core.enableDepthMask();
    }

    static enableDepth() {
        RT7Core.disableDepthTest();
        RT7Core.disableDepthMask();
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

    static setDepthMask(enabled: boolean) {
        if (depthMask !== enabled) {
            depthMask = enabled;
            gl.depthMask(enabled);
        }
    }

    static bindTexture(type: TextureUnit, id: WebGLTexture | null | undefined, target: number) {
        const slot = type.textureUnit;
        if (boundTextureIDs[slot] === id && boundTextureTargets[slot] === target) {
            if (id === undefined) {
                reservedSlots[slot] = undefined;
            } else if (type.member534 !== true) {
                reservedSlots[slot] = false;
            }
            if (activeSlot !== slot && type.primaryTextureUnit) {
                gl.activeTexture(gl.TEXTURE0 + slot);
                activeSlot = slot;
            }
            return slot;
        }
        for (let otherSlot = 0; otherSlot < TextureUnits.MAX_TEXTURE_UNITS; otherSlot++) {
            if (boundTextureIDs[otherSlot] === id && boundTextureTargets[otherSlot] === target) {
                if (id === undefined) {
                    reservedSlots[otherSlot] = undefined;
                } else if (type.member534 !== true) {
                    reservedSlots[otherSlot] = false;
                }
                if (activeSlot !== otherSlot && type.primaryTextureUnit) {
                    gl.activeTexture(gl.TEXTURE0 + otherSlot);
                    activeSlot = otherSlot;
                }
                return otherSlot;
            }
        }
        if (reservedSlots[slot] === undefined) {
            gl.activeTexture(gl.TEXTURE0 + slot);
            activeSlot = slot;
            gl.bindTexture(target, id);
            boundTextureIDs[slot] = id;
            boundTextureTargets[slot] = target;
            if (id === undefined) {
                reservedSlots[slot] = undefined;
            } else if (type.member534 !== true) {
                reservedSlots[slot] = false;
            }
            RT7Core.incrementTexBindsCount();
            return slot;
        }
        for (let otherSlot = TextureUnits.member528; otherSlot < TextureUnits.MAX_TEXTURE_UNITS; otherSlot++) {
            if (reservedSlots[otherSlot] === undefined) {
                gl.activeTexture(gl.TEXTURE0 + otherSlot);
                activeSlot = otherSlot;
                gl.bindTexture(target, id);
                boundTextureIDs[otherSlot] = id;
                boundTextureTargets[otherSlot] = target;
                if (id === undefined) {
                    reservedSlots[slot] = undefined;
                } else if (type.member534 !== true) {
                    reservedSlots[otherSlot] = false;
                }
                RT7Core.incrementTexBindsCount();
                return otherSlot;
            }
        }
        throw new Error('1341 ');
    }

    static member587() {
        for (let slot = 0; slot < TextureUnits.MAX_TEXTURE_UNITS; slot++) {
            reservedSlots[slot] = undefined;
        }
    }

    static member2127() {
        modelsCount++;
    }

    static member3834() {
        return modelsCount;
    }

    static member468() {
        programBindsCount++;
    }

    static member3835() {
        return programBindsCount;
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

    static incrementTrianglesCount(count: number) {
        trianglesCount += count;
    }

    static getTrianglesCount() {
        return trianglesCount;
    }

    static member3421(count: number) {
        particlesDrawn += count;
    }

    static member2062() {
        return particlesDrawn;
    }

    static member3422() {
        particleBatches++;
    }

    static member3840() {
        return particleBatches;
    }

    static member3419(count: number) {
        particlesSkipped += count;
    }

    static member3841() {
        return particlesSkipped;
    }

    static member3418() {
        particleSystems++;
    }

    static member3842() {
        return particleSystems;
    }

    static member3420() {
        particleEmitters++;
    }

    static getParticleEmitters() {
        return particleEmitters;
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

    static pushDebugEvent(event: string) {
        debugEvents.push(event);
    }

    static clearDebugEvents() {
        debugEvents.length = 0;
    }

    static getDebugEvents() {
        return debugEvents;
    }

    static getCanvasWidth(): number {
        return boundFramebufferWidth !== -1 ? boundFramebufferWidth : canvasElement.width;
    }

    static getCanvasHeight(): number {
        return boundFramebufferHeight !== -1 ? boundFramebufferHeight : canvasElement.height;
    }

    private static setClipRect(x: number, y: number, width: number, height: number, force: boolean): void {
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
    }

    static createTexture(
        width: number,
        height: number,
        hasDepthAttachment: boolean,
        hasStencilAttachment: boolean,
        floatTexels: boolean,
        depthOnly?: boolean
    ): Framebuffer {
        if (floatTexels && !RT7Core.isColourBufferFloatSupported()) {
            throw new Error('1340 ');
        }
        return new Framebuffer({
            rt7Core: RT7Core,
            floatTexels,
            width,
            height,
            member3796: !depthOnly,
            hasDepthAttachment,
            hasStencilAttachment
        });
    }

    static member3221(
        input: Framebuffer | null | undefined,
        framebuffer: Framebuffer | null,
        clearColour: boolean,
        scale: number,
        source?: MutableRect,
        destination?: MutableRect
    ): void {
        if (input == null) {
            return;
        }
        RT7Core.blitTextureToFramebuffer(input.getColorTexture(), framebuffer, clearColour, scale, source, destination);
    }

    static blitTextureToFramebuffer(
        texture: Texture2D,
        framebuffer: Framebuffer | null,
        clearColour: boolean,
        scale: number,
        source?: MutableRect,
        destination?: MutableRect
    ): void {
        RT7Core.enableDepth();
        const scaledWidth = texture.getWidth() / scale;
        const scaledHeight = texture.getHeight() / scale;
        RT7Core.bindOnscreenFramebuffer(framebuffer);
        const width = RT7Core.getCanvasWidth();
        const height = RT7Core.getCanvasHeight();
        if (destination !== undefined) {
            if (scale !== 1) {
                destination[0] /= scale;
                destination[1] /= scale;
                destination[2] /= scale;
                destination[3] /= scale;
            }
            destination[1] = height - (destination[1] + destination[3]);
            if (
                source !== undefined &&
                (source[0] !== 0 || source[1] !== 0 || source[2] !== texture.getWidth() || source[3] !== texture.getHeight())
            ) {
                source[1] = texture.getHeight() - (source[1] + source[3]);
                const u0 = source[0] / texture.getWidth();
                const v0 = source[1] / texture.getHeight();
                const u1 = (source[0] + source[2]) / texture.getWidth();
                const v1 = (source[1] + source[3]) / texture.getHeight();
                screenQuad.set(destination[0], destination[1], destination[2], destination[3], u0, v0, u1, v1);
            } else {
                screenQuad.set(destination[0], destination[1], destination[2], destination[3], undefined, undefined, undefined, undefined);
            }
        } else {
            screenQuad.set(0, 0, scaledWidth, scaledHeight, undefined, undefined, undefined, undefined);
        }
        screenQuad.bind();
        const program = ShaderManager.getShader(ShaderType.member394.id, undefined);
        ShaderManager.bindShader(program, true);
        mat4.ortho(0, width, 0, height, 0.1, 5000, projectionMatrix);
        const textureId = RT7Core.bindTexture(TextureUnits.member539, texture.getTextureId(), gl.TEXTURE_2D);
        gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), textureId);
        RT7Core.setViewport(0, 0, width, height);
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
    }

    static bindOnscreenFramebuffer(framebuffer: Framebuffer | null): void {
        if (framebuffer !== null) {
            boundFramebufferWidth = framebuffer.getWidth();
            boundFramebufferHeight = framebuffer.getHeight();
            gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer.getFramebufferID());
        } else {
            boundFramebufferWidth = boundFramebufferHeight = -1;
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        }
    }
}

function onContextLost(event: Event): void {
    event.preventDefault();
    contextLost = true;
}

function onContextRestored(): void {}

function resetBoundTextures(): void {
    const texture = new Texture2D(RT7Core, 1, 1, new Uint32Array([1]).buffer, false);
    texture.uploadState();
    for (let slot = 0; slot < TextureUnits.MAX_TEXTURE_UNITS; slot++) {
        gl.activeTexture(gl.TEXTURE0 + slot);
        gl.bindTexture(gl.TEXTURE_2D, texture.getTextureId());
    }
}
