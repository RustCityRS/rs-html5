// 858 bootstrap.bgh (module 501)
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { DrawCommand } from '../../../graphics/runetek7/renderer/DrawCommand';
import type { SceneManager } from './SceneManager';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { AssetBuilder } from '../assetbuilder/AssetBuilder';
import type { AssetBuilder2 } from '../assetbuilder/AssetBuilder2';
import type { WorldMapAreaMetadata } from './worldmap/WorldMapAreaMetadata';
import type { MapDefaults } from '../config/defaults/MapDefaults';
import type { EffectState, PostProcessPass } from '../../../graphics/runetek7/effects/EffectState';
import type { BuildMode } from './BuildMode';
import type { CoordFine } from '../../shared/movement/CoordFine';
import type { Entity } from './Entity';
import type { EnvironmentOverride } from './EnvironmentOverride';
import type { TextureCube } from '../../../hal/render/textures/TextureCube';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { LightSource } from './entities/LightSource';
import { mat4 } from '../../../glMatrix/mat4';
import { AABB } from '../../../math/primitives/AABB';
import { SceneGraph } from '../../../graphics/runetek7/scenegraph/SceneGraph';
import { LODLevel } from '../lod/LODLevel';
import { LODConstants } from '../lod/LODConstants';
import { MapEnvironmentSettings } from '../map/MapEnvironmentSettings';
import { MapConstants } from '../../../constants/MapConstants';
import { vec3 } from '../../../glMatrix/vec3';
import { Frustum } from '../../../math/primitives/Frustum';
import { RenderPassType } from '../../../graphics/runetek7/constants/RenderPassType';
import { DrawableQueue } from '../../../graphics/runetek7/renderer/DrawableQueue';
import { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import { HeightMap } from './HeightMap';
import { LinkMap } from './LinkMap';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { SceneTimeOverride } from './SceneTimeOverride';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { ScreenSpace } from './ScreenSpace';
import { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import { LinkMapConstants } from './LinkMapConstants';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { AlphaMode } from '../../../graphics/runetek7/constants/AlphaMode';
import { Js5Archive } from '../config/Js5Archive';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { CoordGrid } from '../../shared/movement/CoordGrid';
import { DebugMonitor } from '../../../core/debug/DebugMonitor';
import { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { MapSquare, type CompositeZone } from './entities/MapSquare';
import { EntityType } from './EntityType';

export interface SceneCamera {
    getAspectRatio(width: number, height: number): number;
    getFieldOfView(): number;
    getNear(): number;
    getDistanceForLOD(): number;
    getViewMatrix(out: Float32Array): void;
    getViewDirection(out: Float32Array): void;
    getCameraPosition(out: Float32Array): void;
}

export interface SceneViewport {
    x: number;
    y: number;
    w: number;
    h: number;
}
export interface SceneInsets {
    left: number;
    top: number;
    right: number;
    bottom: number;
}
interface WorldOptions {
    sceneManager: typeof SceneManager;
    rt7Core: typeof RT7Core;
    js5ResourceProvider: typeof Js5ResourceProvider;
    configProvider: typeof ConfigProvider;
    assetBuilder: typeof AssetBuilder;
    assetBuilder2?: AssetBuilder2;
    worldMapArea: WorldMapAreaMetadata;
    zoneMappings?: number[][][];
    effectState: EffectState;
    rebuildType: BuildMode;
    mapDefaults?: MapDefaults;
    member8271?: boolean;
}
interface WorldMapLabel {
    grid: CoordGrid;
    mapElementId: number;
    members: boolean;
}
export interface WorldMapLighting {
    member1605: number;
    member1606: number;
    worldMap3DViewLightingX: number;
    worldMap3DViewLightingY: number;
    worldMap3DViewLightingZ: number;
    member1537?: boolean;
}

export class World {
    private readonly shadowEye: Float32Array;
    private readonly sceneManager: typeof SceneManager;
    private readonly renderDevice: typeof RT7Core;
    private readonly js5ResourceProvider: typeof Js5ResourceProvider;
    private readonly configProvider: typeof ConfigProvider;
    private readonly assetBuilder: typeof AssetBuilder;
    private readonly assetBuilder2: AssetBuilder2 | undefined;

    private readonly environmentFadeDuration = 250;
    private readonly defaultMapAmbient = 0.6;
    private readonly defaultMapLightMax = 2;
    private readonly defaultMapLightX = 0.5;
    private readonly defaultMapLightY = 1;
    private readonly defaultMapLightZ = 0.5;
    private readonly position = new Float32Array(3);
    private readonly targetScreenPosition = new Float32Array(4);
    private readonly expandedBounds = AABB.acquire(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));

    private readonly currentWorldMapArea: WorldMapAreaMetadata;

    private worldMapLabels: WorldMapLabel[] | null = null;

    private readonly sceneGraph = new SceneGraph({});

    private readonly effectState: EffectState;

    private environmentOverride: EnvironmentOverride | undefined;

    private readonly mapDefaults: MapDefaults | undefined;

    private minSquareX: number;
    private minSquareZ: number;
    private maxSquareX: number;
    private maxSquareZ: number;
    private loadMinSquareX = -1;
    private loadMaxSquareX = -1;
    private loadMinSquareZ = -1;
    private loadMaxSquareZ = -1;
    private previousMinSquareX = -1;
    private previousMaxSquareX = -1;
    private previousMinSquareZ = -1;
    private previousMaxSquareZ = -1;
    private squaresLengthX: number;
    private squaresLengthZ: number;
    private squaresLen: number;
    private squares: (MapSquare | undefined)[][] | undefined;
    private currentSquare: MapSquare | undefined;

    private readonly worldOrigin = [0, 0];

    private lastZoneX = -1;
    private lastZoneZ = -1;
    private heightMap: HeightMap;
    private linkMap: LinkMap;
    private zoneMappings: number[][][] | undefined;
    private centreBuildStart: number | undefined;
    private sceneBuildStart: number | undefined;
    private rebuildType: BuildMode | undefined;
    private worldMapMode = false;
    private b7 = false;
    private environment: MapEnvironmentSettings | undefined;
    private environmentDirty = false;
    private nextLightId = 0;

    private readonly lights: Record<number, LightSource | undefined> = {};

    private environmentCube: TextureCube | null | undefined;
    private skyboxCube: TextureCube | null | undefined;
    private worldMap3DViewLighting: WorldMapLighting | undefined;

    private readonly mapSquareQueue: { square: MapSquare; fineX: number; fineZ: number }[] = [];

    private rebuildSquares = false;

    private readonly overriddenEnvironment = new MapEnvironmentSettings({
        useDefaults: true
    });
    private readonly near = MapConstants.FINE_PER_TILE / 2;
    private readonly cameraPosition = vec3.create();
    private readonly cameraDirection = vec3.create();
    private readonly projectionMatrix = mat4.create();

    private sceneProjectionMatrix = this.projectionMatrix;

    private readonly frustum = new Frustum();
    private readonly viewMatrix = mat4.create();
    private readonly viewProjectionMatrix = mat4.create();

    private levelCount: number = MapConstants.LEVELS;
    private focusLevel = 0;

    private readonly viewportSize = {
        width: -1,
        height: -1
    };
    private readonly shadowMapProjMatrix = mat4.create();
    private readonly shadowCullProjection = mat4.create();
    private readonly shadowMapViewMatrix = mat4.create();
    private readonly tempShadowProjMatrix = mat4.create();
    private readonly shadowMapFrustum = new Frustum();
    private readonly tempFrustum = new Frustum();
    private readonly shadowUp = new Float32Array([0, 1, 0]);
    private readonly shadowAxisScale = new Float32Array([1, 1, -1]);
    private readonly shadowFrustumCorners: Float32Array[] = new Array(8);
    private readonly shadowFrustumCenter = vec3.create();
    private readonly shadowEyeOffset = vec3.create();
    private readonly temp1Vec3 = vec3.create();

    private reflectionPlaneHeight = 0;
    private waterHeight = 0;
    private targetReflectionWeight = 1;
    private reflectionWeight = 0;

    private readonly reflectionViewMatrix = mat4.create();
    private readonly reflectionDirection = vec3.create();
    private readonly reflectionFrustum = new Frustum();
    private readonly reflectionNormal = new Float32Array([0, 1, 0]);

    private reflectionMatrix: Float32Array = mat4.create();

    private readonly reflectedEye = vec3.create();

    private lastDrawTime = 0;
    private inverseProjection = mat4.create();
    private reflectionFadeDuration = 100;
    private renderScale = 1;

    private readonly temporalRenderScale = 0.75;

    private temporalFrameParity = false;
    private temporalBufferA: Framebuffer | null = null;
    private temporalBufferB: Framebuffer | null = null;
    private primaryFramebuffer: Framebuffer | null = null;
    private secondaryFramebuffer: Framebuffer | null = null;

    private readonly alphaFirstNodes = new Array<GraphNode>(50);

    private alphaFirstCount = 0;

    private readonly alphaLastNodes = new Array<GraphNode>(1000);

    private alphaLastCount = 0;
    private useDrawQueues = true;
    private drawQueuesEnabled = true;

    private readonly renderPassQueues: DrawableQueue[] = Array(RenderPassType.ENUM_SIZE);
    private readonly drawableQueueManager: DrawableQueueManager;
    private readonly pickableEntities = new Array<Entity | undefined>(1000);

    private pickableCount = 0;

    private readonly geometryTargetIndex = 0;
    private readonly shadowMapTargetIndex = 1;
    private readonly frustums: Frustum[] = new Array(4);

    private frustumCount = 0;

    private readonly resetRadius = MapConstants.FINE_PER_TILE * 16;
    private readonly resetBounds = AABB.acquire(new Float32Array(3), new Float32Array(3));
    private readonly aV = false;

    private bq = false;
    private aR = false;
    private aD: number | undefined;
    private bY: number | undefined;

    constructor(options: WorldOptions) {
        this.shadowEye = vec3.create();
        for (let bh = 0; bh < 8; bh++) {
            this.shadowFrustumCorners[bh] = vec3.create();
        }
        this.shadowEye = vec3.create();
        this.renderPassQueues[RenderPassType.member2811] = new DrawableQueue(1000, 50, 1000);
        this.renderPassQueues[RenderPassType.GLOBAL_ENVIRONMENTMAPPING] = new DrawableQueue(1000, 50, 1000);
        this.renderPassQueues[RenderPassType.member2812] = new DrawableQueue(1000, 50, 1000);
        this.renderPassQueues[RenderPassType.member96] = new DrawableQueue(1000, 50, 1000);
        this.renderPassQueues[RenderPassType.member416] = new DrawableQueue(1000, 50, 1000);
        this.renderPassQueues[RenderPassType.member117] = new DrawableQueue(1000, 50, 1000);
        this.drawableQueueManager = new DrawableQueueManager(
            this.renderPassQueues,
            RenderPassType.member2812,
            DrawableQueue.DrawableGroup.OPAQUE
        );
        this.sceneManager = options.sceneManager;
        this.renderDevice = options.rt7Core;
        this.js5ResourceProvider = options.js5ResourceProvider;
        this.configProvider = options.configProvider;
        this.assetBuilder = options.assetBuilder;
        this.assetBuilder2 = options.assetBuilder2;
        this.currentWorldMapArea = options.worldMapArea;
        this.effectState = options.effectState;
        this.rebuildType = options.rebuildType;
        if (options.zoneMappings !== undefined) {
            this.zoneMappings = options.zoneMappings;
        }
        if (options.mapDefaults !== undefined) {
            this.mapDefaults = options.mapDefaults;
        }
        this.init();
    }

    getSceneManager() {
        return this.sceneManager;
    }

    getCurrentWorldMapArea() {
        return this.currentWorldMapArea;
    }

    getWorldMapLabels() {
        return this.worldMapLabels;
    }

    getSceneRootNode() {
        return this.sceneGraph.getRootNode();
    }

    getEffectState() {
        return this.effectState;
    }

    getMaxSquareX() {
        return this.maxSquareX;
    }

    getMaxSquareZ() {
        return this.maxSquareZ;
    }

    getSquare(squareX: number, squareZ: number) {
        if (this.squares === undefined || this.squares[squareX - this.minSquareX] === undefined) {
            return undefined;
        }
        return this.squares[squareX - this.minSquareX][squareZ - this.minSquareZ];
    }

    getWorldOrigin() {
        return this.worldOrigin;
    }

    getHeightMap() {
        return this.heightMap;
    }

    getLinkMap() {
        return this.linkMap;
    }

    getRebuildType() {
        return this.rebuildType;
    }

    isCurrentSquareReady() {
        return this.currentSquare !== undefined && this.currentSquare.getBuiltLOD() <= LODLevel.MEDIUM;
    }

    setWorldMapWorld(enabled: boolean) {
        this.worldMapMode = enabled;
    }

    isWorldMapWorld() {
        return this.worldMapMode;
    }

    member8231() {
        this.b7 = !this.b7;
    }

    allocateLightId() {
        return this.nextLightId++;
    }

    registerLight(lightId: number, light: LightSource) {
        this.lights[lightId] = light;
    }

    unregisterLight(lightId: number) {
        this.lights[lightId] = undefined;
    }

    getLight(lightId: number) {
        return this.lights[lightId];
    }

    setWorldMap3DView(enabled: boolean) {
        this.mapSquareQueue.length = 0;
        if (enabled === true) {
            this.worldMap3DViewLighting = {
                member1605: this.defaultMapAmbient,
                member1606: this.defaultMapLightMax,
                worldMap3DViewLightingX: this.defaultMapLightX,
                worldMap3DViewLightingY: this.defaultMapLightY,
                worldMap3DViewLightingZ: this.defaultMapLightZ
            };
            this.collectMapSquares(this.sceneGraph.getRootNode());
        } else {
            this.worldMap3DViewLighting = undefined;
        }
        LODConstants.member4691(enabled);
        this.environmentDirty = true;
        this.rebuildSquares = true;
    }

    setWorldMap3DViewLighting(ambient: number, maxLight: number, x: number, y: number, z: number) {
        this.worldMap3DViewLighting.member1605 = ambient;
        this.worldMap3DViewLighting.member1606 = maxLight;
        this.worldMap3DViewLighting.worldMap3DViewLightingX = x;
        this.worldMap3DViewLighting.worldMap3DViewLightingY = y;
        this.worldMap3DViewLighting.worldMap3DViewLightingZ = z;
        this.worldMap3DViewLighting.member1537 = true;
    }

    getMapSquareQueue() {
        return this.mapSquareQueue;
    }

    requestSquareRebuild() {
        this.rebuildSquares = true;
    }

    getNear() {
        return this.near;
    }

    getProjectionMatrix() {
        return this.projectionMatrix;
    }

    getSceneProjectionMatrix() {
        return this.sceneProjectionMatrix;
    }

    getViewMatrix() {
        return this.viewMatrix;
    }

    getViewProjectionMatrix() {
        return this.viewProjectionMatrix;
    }

    getFrustum() {
        return this.frustum;
    }

    getLevelCount() {
        return this.levelCount;
    }

    getFocusLevel() {
        return this.focusLevel;
    }

    getViewportSize() {
        return this.viewportSize;
    }

    setReflectionFadeDuration(duration: number) {
        if (duration < 1) {
            duration = 1;
        }
        this.reflectionFadeDuration = duration;
    }

    getRenderScale() {
        return this.renderScale;
    }

    toggleDrawQueues() {
        this.drawQueuesEnabled = !this.drawQueuesEnabled;
    }

    isDrawQueueEnabled() {
        return this.drawQueuesEnabled;
    }

    registerPickableEntity(entity: Entity) {
        this.pickableEntities[this.pickableCount++] = entity;
    }

    getOptions() {
        return this.sceneManager.getOptions();
    }

    member8242(cG: number) {}

    member8243() {
        return this.aV;
    }

    member8244(cG: boolean, cH: number, cI: number) {
        this.bq = cG;
    }

    member8245(cH: boolean, cI: number, cK: number, cG: number, cJ: number) {
        this.aR = cH;
        this.aD = cG;
        this.bY = cJ;
    }

    updateZoneMappings(mappings: number[][][], rebuildType: BuildMode) {
        if (this.zoneMappings === undefined) {
            throw new Error('1709 ');
        }
        this.zoneMappings = mappings;
        this.rebuildType = rebuildType;
        for (let squareX = this.minSquareX; squareX <= this.maxSquareX; squareX++) {
            for (let squareZ = this.minSquareZ; squareZ <= this.maxSquareZ; squareZ++) {
                const square = this.squares[squareX - this.minSquareX][squareZ - this.minSquareZ];
                if (square === undefined) {
                    continue;
                }
                const zones = this.buildZoneMappings(this.zoneMappings, squareX, squareZ);
                if (!square.member4737(zones)) {
                    square.member4739(zones);
                }
            }
        }
    }

    destroy() {
        this.primaryFramebuffer?.decRefCount();
        this.secondaryFramebuffer?.decRefCount();
        this.temporalBufferA?.decRefCount();
        this.temporalBufferB?.decRefCount();
        this.primaryFramebuffer = this.secondaryFramebuffer = this.temporalBufferA = this.temporalBufferB = null;
        for (let cH = 0; cH < this.squares.length; cH++) {
            for (let cI = 0; cI < this.squares[cH].length; cI++) {
                if (this.squares[cH][cI] !== undefined) {
                    this.destroyMapSquare(this.squares[cH][cI]);
                }
            }
        }
        this.squares = undefined;
        this.sceneGraph.reset();
        for (let cG = 0; cG < this.pickableEntities.length; cG++) {
            this.pickableEntities[cG] = undefined;
        }
        this.pickableCount = 0;
        for (let cG = 0; cG < this.alphaLastNodes.length; cG++) {
            this.alphaLastNodes[cG] = undefined;
        }
        this.alphaFirstCount = this.alphaLastCount = 0;
    }

    reset() {
        this.destroy();
        this.init();
    }

    useFloatFramebuffer() {
        const cG = this.effectState.isEffectEnabled(EffectId.member502);
        return this.renderDevice.isColourBufferFloatSupported() && cG;
    }

    mainLogic() {
        this.effectState.mainLogic();
        if (!this.isCurrentSquareReady()) {
            GameShell.member3548(false);
        }
    }

    prepareFramebuffers(temporalAA: boolean, passCount: number, width: number, height: number) {
        const cG = this.useFloatFramebuffer();
        if ((!temporalAA && passCount > 1) || (temporalAA && passCount > 2)) {
            if (
                this.secondaryFramebuffer === null ||
                this.secondaryFramebuffer.getWidth() !== width ||
                this.secondaryFramebuffer.getHeight() !== height ||
                this.secondaryFramebuffer.isFramebufferFloat() !== cG
            ) {
                if (this.secondaryFramebuffer !== null) {
                    this.secondaryFramebuffer.decRefCount();
                }
                this.secondaryFramebuffer = this.renderDevice.createTexture(width, height, true, false, cG);
                this.secondaryFramebuffer.incRefCount();
            }
        } else if (this.secondaryFramebuffer !== null) {
            this.secondaryFramebuffer.decRefCount();
            this.secondaryFramebuffer = null;
        }
        if (
            this.primaryFramebuffer === null ||
            (temporalAA && (this.temporalBufferA === null || this.temporalBufferB === null)) ||
            this.primaryFramebuffer.getWidth() !== width ||
            this.primaryFramebuffer.getHeight() !== height ||
            this.primaryFramebuffer.isFramebufferFloat() !== cG
        ) {
            if (this.primaryFramebuffer !== null) {
                this.primaryFramebuffer.decRefCount();
            }
            if (this.temporalBufferA !== null) {
                this.temporalBufferA.decRefCount();
            }
            if (this.temporalBufferB !== null) {
                this.temporalBufferB.decRefCount();
            }
            this.primaryFramebuffer = this.renderDevice.createTexture(width, height, true, false, cG);
            this.primaryFramebuffer.incRefCount();
            if (temporalAA) {
                let cM = width * this.temporalRenderScale,
                    cJ = height * this.temporalRenderScale;
                if (cM <= 0) {
                    cM = 1;
                }
                if (cJ <= 0) {
                    cJ = 1;
                }
                this.temporalBufferA = this.renderDevice.createTexture(cM, cJ, true, false, cG);
                this.temporalBufferA.incRefCount();
                this.temporalBufferB = this.renderDevice.createTexture(cM, cJ, true, false, cG);
                this.temporalBufferB.incRefCount();
            } else {
                this.temporalBufferA = null;
                this.temporalBufferB = null;
            }
        }
    }

    mainDraw(
        gameCycle: number,
        time: number,
        camera: SceneCamera,
        focus: CoordFine,
        levelCount: number,
        viewport: SceneViewport,
        insets: SceneInsets
    ) {
        let colorTexture: Texture2D | undefined;

        this.useDrawQueues = this.drawQueuesEnabled;
        const deltaTime = time - this.lastDrawTime;
        this.lastDrawTime = time;
        // Visibility bounds and picking share the interface's coordinate system.
        this.resizeViewport(viewport.w, viewport.h);
        this.levelCount = levelCount;
        this.focusLevel = focus.level;
        this.pickableCount = 0;
        this.alphaFirstCount = this.alphaLastCount = 0;
        EffectManager.member1267(this.effectState);
        const effect = this.effectState.getEffect(EffectId.member407);
        effect.setFrameParity(this.temporalFrameParity);
        let temporalAA = effect.isEnabled();
        const postProcessPasses: PostProcessPass[] = this.isWorldMap3DView() ? [] : this.effectState.member1027();
        const scale =
            this.isWorldMap3DView() || temporalAA
                ? 1
                : this.renderDevice.getSceneScale(viewport.w, viewport.h, this.effectState.isEffectEnabled(EffectId.FXAA));
        const width = viewport.w * scale;
        const height = viewport.h * scale;
        this.prepareFramebuffers(temporalAA, postProcessPasses.length, width, height);
        camera.getViewMatrix(this.viewMatrix);
        camera.getCameraPosition(this.cameraPosition);
        camera.getViewDirection(this.cameraDirection);
        const near = this.isWorldMap3DView() ? this.cameraPosition[1] - 50 : camera.getNear();
        const lodDistance = this.isWorldMap3DView() ? this.cameraPosition[1] + 50 : camera.getDistanceForLOD();
        if (temporalAA) {
            this.renderScale = this.temporalRenderScale;
            const jitter = this.temporalFrameParity ? -0.5 : 0.5;
            mat4.member350(
                jitter,
                jitter,
                width * this.temporalRenderScale,
                height * this.temporalRenderScale,
                camera.getFieldOfView() / 2,
                camera.getAspectRatio(viewport.w, viewport.h),
                near,
                lodDistance,
                this.projectionMatrix
            );
            mat4.perspective(
                camera.getFieldOfView() / 2,
                camera.getAspectRatio(viewport.w, viewport.h),
                near,
                lodDistance,
                this.sceneProjectionMatrix
            );
        } else {
            this.renderScale = 1;
            mat4.perspective(
                camera.getFieldOfView() / 2,
                camera.getAspectRatio(viewport.w, viewport.h),
                near,
                lodDistance,
                this.projectionMatrix
            );
            this.sceneProjectionMatrix = this.projectionMatrix;
        }
        this.frustum.update(this.viewMatrix, this.projectionMatrix);
        mat4.multiply(this.sceneProjectionMatrix, this.viewMatrix, this.viewProjectionMatrix);
        let sceneTime = time;
        if (SceneTimeOverride.getTime() !== -1) {
            sceneTime = SceneTimeOverride.getTime();
        }
        const buildProgress = this.loadScene(gameCycle, focus.position, time);
        this.frustumCount = 0;
        this.frustums[this.frustumCount] = this.frustum;
        this.frustumCount++;
        let reflectWater = false;
        if (this.currentSquare !== undefined) {
            if (this.effectState.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                this.updateShadowMap(
                    this.renderDevice,
                    camera.getFieldOfView(),
                    camera.getAspectRatio(viewport.w, viewport.h),
                    camera.getNear()
                );
                this.frustums[this.frustumCount] = this.shadowMapFrustum;
                this.frustumCount++;
            }
            if (ReflectionManager.member1020()) {
                reflectWater = this.updateReflectionPlane(width, height, this.cameraPosition, deltaTime);
                if (reflectWater) {
                    this.frustums[this.frustumCount] = this.reflectionFrustum;
                    this.frustumCount++;
                }
            }
        }
        this.sceneGraph.visibilityTestFrustums(gameCycle, this.frustums, undefined, this.frustumCount, this.geometryTargetIndex);
        this.resetBounds.minPoint[0] = focus.position[0] - this.resetRadius;
        this.resetBounds.minPoint[1] = focus.position[1] - this.resetRadius;
        this.resetBounds.minPoint[2] = focus.position[2] - this.resetRadius;
        this.resetBounds.maxPoint[0] = focus.position[0] + this.resetRadius;
        this.resetBounds.maxPoint[1] = focus.position[1] + this.resetRadius;
        this.resetBounds.maxPoint[2] = focus.position[2] + this.resetRadius;
        this.resetNode(this.sceneGraph.getRootNode());
        const cutout = this.effectState.getEffect(EffectId.member102);

        if (this.currentSquare !== undefined) {
            if (
                this.effectState.isEffectEnabled(EffectId.member102) &&
                this.sceneGraph.intersectLine(this.cameraPosition, focus.position, gameCycle, 0)
            ) {
                vec3.set(focus.position, this.targetScreenPosition);
                ScreenSpace.member8220(this.targetScreenPosition, this, true);
                this.targetScreenPosition[0] = ((this.targetScreenPosition[0] + 1) * this.renderDevice.getCanvasWidth() * scale) / 2;
                this.targetScreenPosition[1] = ((this.targetScreenPosition[1] + 1) * this.renderDevice.getCanvasHeight() * scale) / 2;
                cutout.member843(this.targetScreenPosition[0], this.targetScreenPosition[1], 100 * scale, this.targetScreenPosition[2]);
            } else {
                cutout.member843(0, 0, 0, 0);
            }
            if (this.effectState.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                this.renderShadowMap(gameCycle, focus, sceneTime);
            }
            if (reflectWater && ReflectionManager.member1020()) {
                this.renderReflections(gameCycle, focus, sceneTime, width, height);
            }
            if (!this.isWorldMap3DView()) {
                this.updateEnvironment(focus, camera.getNear(), camera.getDistanceForLOD());
            }
        }
        this.sceneGraph.visibilityTest2(gameCycle, this.frustum, this.shadowMapTargetIndex);
        let skybox = undefined;
        if (!this.isWorldMap3DView() && this.effectState.isEffectEnabled(EffectId.SKYBOX)) {
            skybox = this.effectState.getEffect(EffectId.SKYBOX);
        } else {
            EffectManager.member1267(this.effectState);
        }
        const viewTransforms = new ViewTransforms(this.projectionMatrix, this.viewMatrix, this.cameraDirection, this.cameraPosition);
        const ssaoEnabled = this.effectState.isEffectEnabled(EffectId.member96);
        const depthOfFieldEnabled = this.effectState.isEffectEnabled(EffectId.member416);
        const wobbleEnabled = this.effectState.isEffectEnabled(EffectId.member117);
        if (this.useDrawQueues) {
            this.drawableQueueManager.member8219(RenderPassType.member2812);
            this.drawableQueueManager.member8201(RenderPassType.member96, ssaoEnabled);
            this.drawableQueueManager.member8201(RenderPassType.member416, depthOfFieldEnabled);
            this.drawableQueueManager.member8201(RenderPassType.member117, wobbleEnabled);
            if (skybox !== undefined) {
                this.drawableQueueManager.drawSortMode = DrawableQueue.DrawableGroup.OPAQUE;
                skybox.gatherDrawCommands(this.drawableQueueManager, this.effectState, this.frustum, this.cameraPosition, false);
            }
            this.drawSceneGraph(
                this.drawableQueueManager,
                gameCycle,
                focus.position,
                viewTransforms,
                this.viewMatrix,
                this.projectionMatrix,
                this.shadowMapTargetIndex,
                sceneTime,
                levelCount
            );
            this.sortDrawables(this.renderPassQueues[RenderPassType.member2812]);
        }
        let sceneTarget: Framebuffer | null, temporalTarget: Framebuffer | null, resolveTarget: Framebuffer | null;
        if (postProcessPasses.length <= 1) {
            sceneTarget = this.primaryFramebuffer;
        } else {
            sceneTarget = postProcessPasses.length & 1 ? this.primaryFramebuffer : this.secondaryFramebuffer;
        }
        if (temporalAA) {
            if (this.temporalFrameParity) {
                temporalTarget = this.temporalBufferA;
            } else {
                temporalTarget = this.temporalBufferB;
            }
            resolveTarget = temporalTarget;
            this.temporalFrameParity = !this.temporalFrameParity;
        } else {
            resolveTarget = sceneTarget;
        }
        this.renderDevice.bindOnscreenFramebuffer(resolveTarget);
        this.renderDevice.setViewport(0, 0, width, height);
        this.renderDevice.gl.clear(this.renderDevice.gl.COLOR_BUFFER_BIT | this.renderDevice.gl.DEPTH_BUFFER_BIT);
        if (temporalAA || scale > 1) {
            this.renderDevice.pushViewportClipping();
            this.renderDevice.setClipping(0, 0, width * this.renderScale, height * this.renderScale);
        }
        if (this.useDrawQueues) {
            this.drawOpaqueDrawList(this.renderPassQueues[RenderPassType.member2812]);
        } else {
            if (skybox !== undefined) {
                skybox.perform(this.effectState, this.frustum, this.cameraPosition, false);
            }
            this.drawScenePass(
                gameCycle,
                focus.position,
                viewTransforms,
                this.viewMatrix,
                this.projectionMatrix,
                this.shadowMapTargetIndex,
                sceneTime,
                levelCount,
                true,
                false,
                false
            );
        }
        if (ReflectionManager.member1020() && reflectWater) {
            this.renderDevice.pushViewportClipping();
            ReflectionManager.member1193(resolveTarget);
            this.renderDevice.bindOnscreenFramebuffer(resolveTarget);
            this.renderDevice.popViewportClipping();
        }
        if (this.useDrawQueues) {
            this.drawAlphaDrawList(this.renderPassQueues[RenderPassType.member2812]);
            this.renderPassQueues[RenderPassType.member2812].clearAllGroups();
        } else {
            this.drawScenePass(
                gameCycle,
                focus.position,
                viewTransforms,
                this.viewMatrix,
                this.projectionMatrix,
                this.shadowMapTargetIndex,
                sceneTime,
                levelCount,
                false,
                true,
                true
            );
        }
        if (wobbleEnabled) {
            this.renderWobble(gameCycle, focus, sceneTime, temporalAA ? temporalTarget : resolveTarget, viewTransforms);
        }
        if (ssaoEnabled) {
            this.renderAmbientOcclusion(gameCycle, focus, sceneTime, temporalAA ? temporalTarget : resolveTarget, viewTransforms);
        }
        if (depthOfFieldEnabled) {
            this.renderDepthOfField(gameCycle, focus, sceneTime, temporalAA ? temporalTarget : resolveTarget, viewTransforms);
        }
        // Crop the render target in texels and resolve directly into the logical scene rectangle.
        const visibleWidth = viewport.w - insets.left - insets.right;
        const visibleHeight = viewport.h - insets.top - insets.bottom;
        const source = [insets.left * scale, insets.top * scale, visibleWidth * scale, visibleHeight * scale];
        const destination = [viewport.x + insets.left, viewport.y + insets.top, visibleWidth, visibleHeight];
        if (temporalAA || scale > 1) {
            this.renderDevice.popViewportClipping();
        }
        if (postProcessPasses.length === 0) {
            this.renderDevice.member3221(resolveTarget, null, false, 1, source, destination);
        } else {
            while (postProcessPasses.length > 0) {
                const pass = postProcessPasses.shift();

                if (temporalAA) {
                    colorTexture = temporalTarget.getColorTexture();
                    temporalAA = false;
                } else {
                    colorTexture =
                        postProcessPasses.length % 2 === 0
                            ? this.primaryFramebuffer.getColorTexture()
                            : this.secondaryFramebuffer.getColorTexture();
                }
                if (postProcessPasses.length > 0) {
                    pass.perform(colorTexture, postProcessPasses.length % 2 === 0 ? this.secondaryFramebuffer : this.primaryFramebuffer);
                } else {
                    pass.perform(colorTexture, null, source, destination);
                }
            }
        }
        return buildProgress;
    }

    updateReflectionVisibility(entity: Entity) {
        const worldBoundingBox = entity.getNode().getWorldBoundingBox();
        const minSquareX = Math.floor(worldBoundingBox.minPoint[0] / MapConstants.FINE_PER_SQUARE);
        const minSquareZ = Math.floor(worldBoundingBox.minPoint[2] / MapConstants.FINE_PER_SQUARE);
        const maxSquareX = Math.floor(worldBoundingBox.maxPoint[0] / MapConstants.FINE_PER_SQUARE);
        const maxSquareZ = Math.floor(worldBoundingBox.maxPoint[2] / MapConstants.FINE_PER_SQUARE);
        let waitingForWater = false;
        let visibleInReflection = false;
        entity.member4080(visibleInReflection);
        waterSquares: for (let squareX = minSquareX; squareX <= maxSquareX; ++squareX) {
            for (let squareZ = minSquareZ; squareZ <= maxSquareZ; ++squareZ) {
                const square = this.getSquare(squareX, squareZ);
                if (square === undefined) {
                    continue;
                }
                const waterContainer = square.getWaterContainer();
                if (waterContainer === null) {
                    waitingForWater = true;
                    continue;
                }
                const waterPatches = waterContainer.getWaterPatches();
                if (waterPatches === null) {
                    waitingForWater = true;
                    continue;
                }
                for (let index = 0; index < waterPatches.length; ++index) {
                    const patch = waterPatches[index];
                    if (!patch.member2286.getGeometryReady()) {
                        waitingForWater = true;
                        continue;
                    }
                    if (!patch.member2286.hasVisibleSurface) {
                        continue;
                    }
                    const waterBounds = patch.getNode().getWorldBoundingBox();
                    const distanceSquared = this.horizontalEdgeDistanceSquared(worldBoundingBox, waterBounds);
                    visibleInReflection ||= distanceSquared <= MapConstants.FINE_PER_TILE * 20 * MapConstants.FINE_PER_TILE * 20;
                    if (visibleInReflection) {
                        break waterSquares;
                    }
                }
            }
        }
        if (!visibleInReflection && waitingForWater) {
            return false;
        }
        entity.member4080(visibleInReflection);
        return true;
    }

    drawDebugTextures() {
        const cV = 4294967295;
        const cL = true;
        let cR = 0;
        const cT = 256;
        const effect = this.effectState.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (effect !== null && effect.isEnabled()) {
            const cH = effect.member983();
            if (cH !== null) {
                this.renderDevice.guiManager.member3774(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cH, cL);
                cR += 1;
            }
        }
        const cU = this.effectState.getEffect(EffectId.member96);
        if (cU !== null && cU.isEnabled()) {
            const cN = cU.member1000();
            if (cN !== null) {
                this.renderDevice.guiManager.member3598(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cN, cL);
                cR += 1;
            }
        }
        const cX = this.effectState.getEffect(EffectId.member416);
        if (cX !== null && cX.isEnabled()) {
            const cJ = cX.getDepthTexture();
            if (cJ !== null) {
                this.renderDevice.guiManager.member3774(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cJ, cL);
                cR += 1;
            }
        }
        const cG = this.effectState.getEffect(EffectId.member117);
        if (cG !== null && cG.isEnabled()) {
            const cK = cG.getWobbleTexture();
            if (cK !== null) {
                this.renderDevice.guiManager.member3598(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cK, cL);
                cR += 1;
            }
        }
        const cI = ReflectionManager.member1201();
        if (cI !== null) {
            this.renderDevice.guiManager.member3598(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cI, cL);
            cR += 1;
        }
        const cS = this.effectState.getEffect(EffectId.member502);
        if (cS !== null && cS.isEnabled()) {
            const cM = cS.getBrightPassTexture();
            if (cM !== null) {
                this.renderDevice.guiManager.member3598(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cM, cL);
                cR += 1;
            }
            const cQ = cS.getDownsampleTexture();
            if (cQ !== null) {
                this.renderDevice.guiManager.member3598(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cQ, cL);
                cR += 1;
            }
            const cP = cS.getHorizontalBlurTexture();
            if (cP !== null) {
                this.renderDevice.guiManager.member3598(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cP, cL);
                cR += 1;
            }
            const cO = cS.getVerticalBlurTexture();
            if (cO !== null) {
                this.renderDevice.guiManager.member3598(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cO, cL);
                cR += 1;
            }
        }
    }

    setEnvironmentOverride(focus: CoordFine, override: EnvironmentOverride, duration: number, near: number, lodDistance: number) {
        this.environmentOverride = override;
        if (this.currentSquare === undefined) {
            return;
        }
        const loader = this.currentSquare.getEnvironmentLoader();
        if (loader === null) {
            return;
        }
        let settings = loader.member3223(
            Math.floor((focus.position[0] / MapConstants.FINE_PER_ZONE) % MapConstants.ZONES_PER_SQUARE),
            Math.floor((focus.position[2] / MapConstants.FINE_PER_ZONE) % MapConstants.ZONES_PER_SQUARE)
        );
        if (settings === null) {
            return;
        }
        if (this.environmentOverride !== undefined) {
            this.overriddenEnvironment.copyFrom(settings);
            this.overriddenEnvironment.applyOverride(this.environmentOverride);
            settings = this.overriddenEnvironment;
        }
        if (!settings.equals(this.environment)) {
            this.applyEnvironment(settings, this.environment === undefined, duration, near, lodDistance);
            this.environment = settings;
        }
    }

    updateFogDepth(near: number, lodDistance: number) {
        const effect = this.effectState.getEffect(EffectId.member500);
        if (this.environment !== undefined) {
            effect.member878(LODConstants.member4692(this.environment.getFogDepth(), near, lodDistance), this.environmentFadeDuration);
        } else {
            effect.member878(LODConstants.member4692(0, near, lodDistance), this.environmentFadeDuration);
        }
    }

    setSkyboxId(skyboxId: number) {
        if (this.environment !== undefined) {
            this.environment.setSkyboxId(skyboxId);
            this.skyboxCube = null;
        }
    }

    loadSceneAt(gameCycle: number, time: number, position: Float32Array) {
        return this.loadScene(gameCycle, position, time);
    }

    pickEntities(x: number, y: number, hits: Entity[]) {
        for (let index = 0; index < this.pickableCount; index++) {
            const capsule = this.pickableEntities[index].member4066();
            if (capsule.member4101(x, y)) {
                hits.push(this.pickableEntities[index]);
            }
        }
    }

    collectPointLights(coord: CoordFine, lights: LightSource[], useCamera: boolean) {
        let position = coord.position;
        if (useCamera) {
            position = this.cameraPosition;
        }
        const centreX = Math.floor(position[0] / MapConstants.FINE_PER_SQUARE) - this.minSquareX;
        const centreZ = Math.floor(position[2] / MapConstants.FINE_PER_SQUARE) - this.minSquareZ;
        if (this.squares === undefined) {
            return 0;
        }
        if (centreX < 0 || centreX >= this.squares.length) {
            return 0;
        }
        if (centreZ < 0 || centreZ >= this.squares[centreX].length) {
            return 0;
        }
        let count = 0;
        let cG = centreX,
            cS = centreX;
        if (position[0] % MapConstants.FINE_PER_SQUARE > MapConstants.FINE_PER_SQUARE - MapConstants.FINE_PER_TILE * 8) {
            cS++;
        } else if (position[0] % MapConstants.FINE_PER_SQUARE < MapConstants.FINE_PER_TILE * 8) {
            cG--;
        }
        let cV = centreZ,
            cR = centreZ;
        if (position[2] % MapConstants.FINE_PER_SQUARE > MapConstants.FINE_PER_SQUARE - MapConstants.FINE_PER_TILE * 8) {
            cR++;
        } else if (position[2] % MapConstants.FINE_PER_SQUARE < MapConstants.FINE_PER_TILE * 8) {
            cV--;
        }
        for (let squareX = cG; squareX <= cS; squareX++) {
            for (let squareZ = cV; squareZ <= cR; squareZ++) {
                if (squareX < 0 || squareX >= this.squares.length) {
                    continue;
                }
                if (squareZ < 0 || squareZ >= this.squares[squareX].length) {
                    continue;
                }
                const square = this.squares[squareX][squareZ];
                if (square === undefined || square.getLOD() > LODLevel.LOW || square.getLOD() > LODConstants.member4687()) {
                    continue;
                }
                const lightSources = square.getLightSources();
                if (lightSources === null) {
                    return -1;
                }
                for (let index = 0; index < lightSources.length; index++) {
                    if (this.selectPointLight(lights, count, lightSources[index], coord.level, position, useCamera)) {
                        count++;
                    }
                }
            }
        }
        return count;
    }

    resolveLights(ids: ArrayLike<number>) {
        if (ids === undefined) {
            return undefined;
        } else {
            const lights: LightSource[] = [];
            for (let index = 0; index < ids.length; index++) {
                const light = this.lights[ids[index]];
                if (light !== undefined) {
                    lights.push(light);
                }
            }
            return lights;
        }
    }

    isWorldMap3DView() {
        return this.worldMap3DViewLighting !== undefined;
    }

    private resizeViewport(width: number, height: number) {
        this.viewportSize.width = width;
        this.viewportSize.height = height;
    }

    private init() {
        this.sceneGraph.getRootNode();
        const worldMapArea = this.currentWorldMapArea.getBounds(this.zoneMappings !== undefined);
        this.minSquareX = Math.floor(worldMapArea.displayMinX / MapConstants.TILES_PER_SQUARE);
        this.maxSquareX = Math.floor(worldMapArea.displayMaxX / MapConstants.TILES_PER_SQUARE);
        this.squaresLengthX = this.maxSquareX - this.minSquareX;
        this.minSquareZ = Math.floor(worldMapArea.displayMinZ / MapConstants.TILES_PER_SQUARE);
        this.maxSquareZ = Math.floor(worldMapArea.displayMaxZ / MapConstants.TILES_PER_SQUARE);
        this.squaresLengthZ = this.maxSquareZ - this.minSquareZ;
        if (this.squaresLengthX > this.squaresLengthZ) {
            this.squaresLen = this.squaresLengthX;
        } else {
            this.squaresLen = this.squaresLengthZ;
        }
        this.squares = new Array(this.squaresLengthX + 1);
        this.heightMap = new HeightMap({
            squares: this.squares,
            squaresMinX: this.minSquareX,
            squaresMaxX: this.maxSquareX,
            squaresMinZ: this.minSquareZ,
            squaresMaxZ: this.maxSquareZ
        });
        this.linkMap = new LinkMap({
            squares: this.squares,
            squaresMinX: this.minSquareX,
            squaresMaxX: this.maxSquareX,
            squaresMinZ: this.minSquareZ,
            squaresMaxZ: this.maxSquareZ
        });
        for (let x = this.minSquareX; x <= this.maxSquareX; x++) {
            this.squares[x - this.minSquareX] = new Array(this.squaresLengthZ + 1);
        }
    }

    private buildZoneMappings(packedZones: number[][][], squareX: number, squareZ: number) {
        const area = this.currentWorldMapArea.getBounds(packedZones !== undefined);
        const result = new Array<CompositeZone[][]>(MapConstants.LEVELS);
        for (let level = 0; level < MapConstants.LEVELS; level++) {
            result[level] = new Array(MapConstants.ZONES_PER_SQUARE);
            for (let zoneX = 0; zoneX < MapConstants.ZONES_PER_SQUARE; zoneX++) {
                result[level][zoneX] = new Array(MapConstants.ZONES_PER_SQUARE);
                for (let zoneZ = 0; zoneZ < MapConstants.ZONES_PER_SQUARE; zoneZ++) {
                    const sourceZoneX =
                        squareX * MapConstants.ZONES_PER_SQUARE + zoneX - Math.floor(area.displayMinX / MapConstants.TILES_PER_ZONE);
                    const sourceZoneZ =
                        squareZ * MapConstants.ZONES_PER_SQUARE + zoneZ - Math.floor(area.displayMinZ / MapConstants.TILES_PER_ZONE);
                    if (
                        sourceZoneX >= 0 &&
                        sourceZoneX < packedZones[level].length &&
                        sourceZoneZ >= 0 &&
                        sourceZoneZ < packedZones[level][sourceZoneX].length
                    ) {
                        const packed = packedZones[level][sourceZoneX][sourceZoneZ];
                        if (packed !== -1) {
                            result[level][zoneX][zoneZ] = {
                                level: (packed >> 24) & 3,
                                zoneX: (packed >> 14) & 1023,
                                zoneZ: (packed >> 3) & 2047,
                                zoneAngle: (packed >> 1) & 3
                            };
                        }
                    }
                }
            }
        }
        return result;
    }

    private resetNode(node: GraphNode) {
        const worldBoundingBox = node.getWorldBoundingBox();
        if (worldBoundingBox !== undefined && !worldBoundingBox.intersectsBox(this.resetBounds)) {
            return;
        }
        const entity = node.getEntity();
        if (entity !== undefined && entity.member4093 !== undefined) {
            entity.member4093();
        }
        const children = node.getChildren();
        if (children !== undefined) {
            for (let cK = 0; cK < children.length; cK++) {
                this.resetNode(children[cK]);
            }
        }
    }

    private updateShadowMap(renderer: typeof RT7Core, fieldOfView: number, aspectRatio: number, near: number) {
        mat4.perspective(fieldOfView / 2, aspectRatio, near, MapConstants.FINE_PER_SQUARE * 0.5, this.tempShadowProjMatrix);
        this.tempFrustum.update(this.viewMatrix, this.tempShadowProjMatrix);
        this.tempFrustum.getNearBottomLeftCorner(this.shadowFrustumCorners[0]);
        this.tempFrustum.getNearBottomRightCorner(this.shadowFrustumCorners[1]);
        this.tempFrustum.getNearTopLeftCorner(this.shadowFrustumCorners[2]);
        this.tempFrustum.getNearTopRightCorner(this.shadowFrustumCorners[3]);
        this.tempFrustum.getFarBottomLeftCorner(this.shadowFrustumCorners[4]);
        this.tempFrustum.getFarBottomRightCorner(this.shadowFrustumCorners[5]);
        this.tempFrustum.getFarTopLeftCorner(this.shadowFrustumCorners[6]);
        this.tempFrustum.getFarTopRightCorner(this.shadowFrustumCorners[7]);
        vec3.identity(this.shadowFrustumCenter);
        for (let cornerIndex = 0; cornerIndex < this.shadowFrustumCorners.length; cornerIndex++) {
            vec3.add(this.shadowFrustumCenter, this.shadowFrustumCorners[cornerIndex]);
        }
        vec3.scale(this.shadowFrustumCenter, 1 / 8);
        const cK = this.effectState.member1016();
        vec3.scale(cK, MapConstants.FINE_PER_SQUARE, this.shadowEyeOffset);
        vec3.add(this.shadowFrustumCenter, this.shadowEyeOffset, this.shadowEye);
        mat4.lookAt(this.shadowEye, this.shadowFrustumCenter, this.shadowUp, this.shadowMapViewMatrix);
        mat4.inverse(this.shadowMapViewMatrix);
        let minX = Number.MAX_VALUE;
        let minY = Number.MAX_VALUE;
        let minZ = Number.MAX_VALUE;
        let maxX = -Number.MAX_VALUE;
        let maxY = -Number.MAX_VALUE;
        let maxZ = -Number.MAX_VALUE;
        for (let i = 0; i < this.shadowFrustumCorners.length; i++) {
            const corner = this.shadowFrustumCorners[i];
            mat4.multiplyVec3(this.shadowMapViewMatrix, corner, this.temp1Vec3);
            minX = this.temp1Vec3[0] < minX ? this.temp1Vec3[0] : minX;
            maxX = this.temp1Vec3[0] > maxX ? this.temp1Vec3[0] : maxX;
            minY = this.temp1Vec3[1] < minY ? this.temp1Vec3[1] : minY;
            maxY = this.temp1Vec3[1] > maxY ? this.temp1Vec3[1] : maxY;
            minZ = this.temp1Vec3[2] < minZ ? this.temp1Vec3[2] : minZ;
            maxZ = this.temp1Vec3[2] > maxZ ? this.temp1Vec3[2] : maxZ;
        }
        const sunLightShadows = this.effectState.getEffect(EffectId.SUNLIGHT_SHADOWS);
        this.position[0] = Math.abs(maxX - minX) / sunLightShadows.getShadowMapResolution();
        this.position[1] = Math.abs(maxY - minY) / sunLightShadows.getShadowMapResolution();
        minX = Math.floor(minX / this.position[0]) * this.position[0];
        minY = Math.floor(minY / this.position[1]) * this.position[1];
        maxX = Math.floor(maxX / this.position[0]) * this.position[0];
        maxY = Math.floor(maxY / this.position[1]) * this.position[1];
        if (this.renderDevice.isDepthTextureSupported()) {
            mat4.ortho(minX, maxX, minY, maxY, minZ, maxZ + MapConstants.FINE_PER_SQUARE * 2, this.shadowMapProjMatrix);
        } else {
            mat4.ortho(
                minX,
                maxX,
                minY,
                maxY,
                minZ - MapConstants.FINE_PER_ZONE * 2,
                maxZ + MapConstants.FINE_PER_SQUARE * 2,
                this.shadowMapProjMatrix
            );
        }
        mat4.ortho(minX, maxX, minY, maxY, minZ - MapConstants.FINE_PER_ZONE * 2, maxZ, this.shadowCullProjection);
        mat4.inverse(this.shadowMapViewMatrix);
        mat4.scale(this.shadowMapViewMatrix, this.shadowAxisScale);
        mat4.inverse(this.shadowMapViewMatrix);
        this.shadowMapFrustum.update(this.shadowMapViewMatrix, this.shadowCullProjection);
        sunLightShadows.member959(MapConstants.FINE_PER_SQUARE * 0.4);
        sunLightShadows.member961(MapConstants.FINE_PER_SQUARE * 0.5 - sunLightShadows.member960());
    }

    private renderShadowMap(gameCycle: number, focus: CoordFine, time: number) {
        this.sceneGraph.visibilityTest2(gameCycle, this.shadowMapFrustum, this.shadowMapTargetIndex);
        this.effectState.beginEffect(EffectId.SUNLIGHT_SHADOWS, {
            shadowMapViewMatrix: this.shadowMapViewMatrix,
            shadowMapProjMatrix: this.shadowMapProjMatrix
        });
        const viewTransforms = new ViewTransforms(
            this.shadowMapProjMatrix,
            this.shadowMapViewMatrix,
            this.cameraDirection,
            this.cameraPosition
        );
        if (this.useDrawQueues) {
            this.drawableQueueManager.member8219(RenderPassType.member2811);
            this.drawSceneGraph(
                this.drawableQueueManager,
                gameCycle,
                focus.position,
                viewTransforms,
                this.viewMatrix,
                this.projectionMatrix,
                this.shadowMapTargetIndex,
                time,
                MapConstants.LEVELS
            );
            this.sortDrawables(this.renderPassQueues[RenderPassType.member2811]);
            this.drawDrawableQueue(this.renderPassQueues[RenderPassType.member2811], true, true, true);
            this.renderPassQueues[RenderPassType.member2811].clearAllGroups();
        } else {
            this.drawScenePass(
                gameCycle,
                focus.position,
                viewTransforms,
                this.viewMatrix,
                this.projectionMatrix,
                this.shadowMapTargetIndex,
                time,
                MapConstants.LEVELS,
                true,
                true,
                true
            );
        }
        this.effectState.endEffect(EffectId.SUNLIGHT_SHADOWS);
    }

    private renderAmbientOcclusion(gameCycle: number, focus: CoordFine, time: number, target: Framebuffer, view: ViewTransforms) {
        const cG = this.effectState.getEffect(EffectId.member96).member1001();
        if (cG !== null) {
            this.renderDevice.bindOnscreenFramebuffer(cG);
            cG.setDepthRenderbuffer(target);
        }
        this.effectState.beginEffect(EffectId.member96);
        if (this.useDrawQueues) {
            this.sortDrawables(this.renderPassQueues[RenderPassType.member96]);
            this.drawDrawableQueue(this.renderPassQueues[RenderPassType.member96], true, false, true);
            this.renderPassQueues[RenderPassType.member96].clearAllGroups();
        } else {
            this.drawScenePass(
                gameCycle,
                focus.position,
                view,
                this.viewMatrix,
                this.projectionMatrix,
                this.shadowMapTargetIndex,
                time,
                MapConstants.LEVELS,
                true,
                false,
                true
            );
        }
        this.effectState.endEffect(EffectId.member96, {
            projectionMatrix: this.projectionMatrix
        });
    }

    private renderDepthOfField(gameCycle: number, focus: CoordFine, time: number, target: Framebuffer, view: ViewTransforms) {
        this.inverseProjection = mat4.inverse(view.projectionMatrix, this.inverseProjection);
        this.effectState.beginEffect(EffectId.member416, {
            inverseProjection: this.inverseProjection
        });
        if (this.useDrawQueues) {
            this.sortDrawables(this.renderPassQueues[RenderPassType.member416]);
            this.drawDrawableQueue(this.renderPassQueues[RenderPassType.member416], true, true, true);
            this.renderPassQueues[RenderPassType.member416].clearAllGroups();
        } else {
            this.drawScenePass(
                gameCycle,
                focus.position,
                view,
                this.viewMatrix,
                this.projectionMatrix,
                this.shadowMapTargetIndex,
                time,
                MapConstants.LEVELS,
                true,
                false,
                true
            );
        }
        this.effectState.endEffect(EffectId.member416, {
            projectionMatrix: this.projectionMatrix
        });
    }

    private renderWobble(gameCycle: number, focus: CoordFine, time: number, target: Framebuffer, view: ViewTransforms) {
        const cH = this.effectState.getEffect(EffectId.member117).getWobbleBuffer();
        if (cH !== null) {
            this.renderDevice.bindOnscreenFramebuffer(cH);
            cH.setDepthRenderbuffer(target);
        }
        this.effectState.beginEffect(EffectId.member117);
        if (this.useDrawQueues) {
            this.sortDrawables(this.renderPassQueues[RenderPassType.member117]);
            this.drawDrawableQueue(this.renderPassQueues[RenderPassType.member117], true, true, true);
            this.renderPassQueues[RenderPassType.member117].clearAllGroups();
        } else {
            this.drawScenePass(
                gameCycle,
                focus.position,
                view,
                this.viewMatrix,
                this.projectionMatrix,
                this.shadowMapTargetIndex,
                time,
                MapConstants.LEVELS,
                true,
                false,
                true
            );
        }
        this.effectState.endEffect(EffectId.member117, {
            projectionMatrix: this.projectionMatrix
        });
    }

    private updateReflectionPlane(width: number, height: number, eye: Float32Array, deltaTime: number) {
        ReflectionManager.member1189(width, height);
        const eyeSquareX = Math.floor(eye[0] / MapConstants.FINE_PER_SQUARE) - this.minSquareX;
        const eyeSquareZ = Math.floor(eye[2] / MapConstants.FINE_PER_SQUARE) - this.minSquareZ;
        let minX = eyeSquareX - 1;
        if (minX < 0) {
            minX = 0;
        }
        let maxX = eyeSquareX + 1;
        if (maxX > this.squaresLengthX) {
            maxX = this.squaresLengthX;
        }
        let minZ = eyeSquareZ - 1;
        if (minZ < 0) {
            minZ = 0;
        }
        let maxZ = eyeSquareZ + 1;
        if (maxZ > this.squaresLengthZ) {
            maxZ = this.squaresLengthZ;
        }
        let nearestWaterHeight = -Number.MAX_VALUE;
        let nearestDistance = Number.MAX_VALUE;
        let maxWaterHeight = -Number.MAX_VALUE;
        let hasWater = false;
        for (let squareX = minX; squareX <= maxX; ++squareX) {
            for (let squareZ = minZ; squareZ <= maxZ; ++squareZ) {
                const square = this.squares[squareX][squareZ];
                if (square === undefined) {
                    continue;
                }
                const waterContainer = square.getWaterContainer();
                if (waterContainer === null) {
                    continue;
                }
                if (!waterContainer.member4516()) {
                    continue;
                }
                hasWater = true;
                const heightAtSquare = waterContainer.member4520();
                if (heightAtSquare > maxWaterHeight) {
                    maxWaterHeight = heightAtSquare;
                }
                const reflection = waterContainer.member4517(this.frustum, this.viewMatrix, eye);
                if (reflection !== undefined && reflection[0] !== undefined && reflection[1] < nearestDistance) {
                    nearestWaterHeight = reflection[0];
                    nearestDistance = reflection[1];
                }
            }
        }
        if (!hasWater) {
            return false;
        }
        const fadeStep = deltaTime / this.reflectionFadeDuration;
        const weightDelta = this.targetReflectionWeight - this.reflectionWeight;
        if (weightDelta > 0) {
            this.reflectionWeight += fadeStep;
            if (this.reflectionWeight >= 1) {
                this.reflectionWeight = 1;
            }
        } else if (weightDelta < 0) {
            this.reflectionWeight -= fadeStep;
        }
        if (this.reflectionWeight <= 0) {
            this.reflectionWeight = 0;
            this.targetReflectionWeight = 1;
            this.reflectionPlaneHeight = nearestWaterHeight;
        }
        if (nearestWaterHeight !== this.reflectionPlaneHeight) {
            if (Math.abs(nearestWaterHeight - this.reflectionPlaneHeight) < 128) {
                this.reflectionPlaneHeight = nearestWaterHeight;
            } else {
                this.targetReflectionWeight = 0;
            }
        }
        this.waterHeight = maxWaterHeight;
        this.reflectionMatrix = mat4.member355(this.reflectionNormal, -this.reflectionPlaneHeight);
        mat4.member340(this.reflectionMatrix, this.cameraDirection, this.reflectionDirection);
        mat4.multiplyVec3(this.reflectionMatrix, this.cameraPosition, this.reflectedEye);
        mat4.multiply(this.viewMatrix, this.reflectionMatrix, this.reflectionViewMatrix);
        this.reflectionFrustum.update(this.reflectionViewMatrix, this.projectionMatrix);
        return true;
    }

    private renderReflections(gameCycle: number, focus: CoordFine, time: number, width: number, height: number) {
        ReflectionManager.member1181(this.reflectionPlaneHeight - this.waterHeight);
        ReflectionManager.member1183(this.reflectionWeight);
        this.sceneGraph.visibilityTest2(gameCycle, this.reflectionFrustum, this.shadowMapTargetIndex);
        ReflectionManager.member1191();
        let skyboxEffect = undefined;
        let cN = false;
        if (this.effectState.isEffectEnabled(EffectId.SKYBOX)) {
            skyboxEffect = this.effectState.getEffect(EffectId.SKYBOX);
            if (
                this.environment !== undefined &&
                this.environment.usesEnvironmentMapForReflections() &&
                this.environmentCube !== null &&
                this.skyboxCube !== null
            ) {
                cN = true;
                skyboxEffect.member946(this.environmentCube);
            }
        }
        const viewTransforms = new ViewTransforms(
            this.projectionMatrix,
            this.reflectionViewMatrix,
            this.reflectionDirection,
            this.cameraPosition
        );
        if (this.useDrawQueues) {
            this.drawableQueueManager.member8219(RenderPassType.GLOBAL_ENVIRONMENTMAPPING);
            if (skyboxEffect !== undefined) {
                this.drawableQueueManager.drawSortMode = DrawableQueue.DrawableGroup.OPAQUE;
                skyboxEffect.gatherDrawCommands(
                    this.drawableQueueManager,
                    this.effectState,
                    this.reflectionFrustum,
                    this.reflectedEye,
                    true
                );
            }
            this.drawSceneGraph(
                this.drawableQueueManager,
                gameCycle,
                focus.position,
                viewTransforms,
                this.viewMatrix,
                this.projectionMatrix,
                this.shadowMapTargetIndex,
                time,
                MapConstants.LEVELS
            );
            this.sortDrawables(this.renderPassQueues[RenderPassType.GLOBAL_ENVIRONMENTMAPPING]);
            this.drawDrawableQueue(this.renderPassQueues[RenderPassType.GLOBAL_ENVIRONMENTMAPPING], true, true, true);
            this.renderPassQueues[RenderPassType.GLOBAL_ENVIRONMENTMAPPING].clearAllGroups();
        } else {
            if (skyboxEffect !== undefined) {
                skyboxEffect.perform(this.effectState, this.reflectionFrustum, this.reflectedEye, true);
            }
            this.drawScenePass(
                gameCycle,
                focus.position,
                viewTransforms,
                this.viewMatrix,
                this.projectionMatrix,
                this.shadowMapTargetIndex,
                time,
                MapConstants.LEVELS,
                true,
                true,
                true
            );
        }
        if (cN) {
            const effect = this.effectState.getEffect(EffectId.SKYBOX);
            effect.member946(undefined);
        }
        ReflectionManager.member1199(width, height);
    }

    private horizontalEdgeDistanceSquared(box: AABB, other: AABB) {
        let distanceSquared = 0;
        const cQ = box.minPoint[0] - other.maxPoint[0];
        const cP = box.maxPoint[0] - other.maxPoint[0];
        const cO = box.minPoint[0] - other.minPoint[0];
        const dx = Math.min(Math.abs(cQ), Math.min(Math.abs(cP), Math.abs(cO)));
        if (dx > 0) {
            distanceSquared += dx * dx;
        }
        const cL = box.minPoint[2] - other.maxPoint[2];
        const cK = box.maxPoint[2] - other.maxPoint[2];
        const cJ = box.minPoint[2] - other.minPoint[2];
        const dz = Math.min(Math.abs(cL), Math.min(Math.abs(cK), Math.abs(cJ)));
        if (dz > 0) {
            distanceSquared += dz * dz;
        }
        return distanceSquared;
    }

    private drawAlphaFirstDrawList(drawableQueue: DrawableQueue) {
        const drawList = drawableQueue.alphaFirstDrawList.data;
        for (let i = 0; i < drawableQueue.alphaFirstDrawList.drawCount; ++i) {
            drawList[i].execute();
        }
    }

    private drawAlphaLastDrawList(drawableQueue: DrawableQueue) {
        const drawList = drawableQueue.alphaLastDrawList.data;
        for (let i = 0; i < drawableQueue.alphaLastDrawList.drawCount; ++i) {
            drawList[i].execute();
        }
    }

    private drawAlphaDrawList(drawableQueue: DrawableQueue) {
        this.drawAlphaFirstDrawList(drawableQueue);
        this.drawAlphaLastDrawList(drawableQueue);
    }

    private drawOpaqueDrawList(drawableQueue: DrawableQueue) {
        const list = drawableQueue.opaqueDrawList.data;
        for (let i = 0; i < drawableQueue.opaqueDrawList.drawCount; ++i) {
            list[i].execute();
        }
    }

    private drawDrawableQueue(drawableQueue: DrawableQueue, drawOpaque: boolean, drawAlphaFirst: boolean, drawAlphaLast: boolean) {
        if (drawOpaque) {
            this.drawOpaqueDrawList(drawableQueue);
        }
        if (drawAlphaFirst) {
            this.drawAlphaFirstDrawList(drawableQueue);
        }
        if (drawAlphaLast) {
            this.drawAlphaLastDrawList(drawableQueue);
        }
    }

    private drawSceneNode(
        queues: DrawableQueueManager,
        node: GraphNode,
        cycle: number,
        focusPosition: Float32Array,
        viewTransforms: ViewTransforms,
        viewMatrix: Float32Array,
        projectionMatrix: Float32Array,
        targetIndex: number,
        time: number,
        levelCount: number
    ) {
        if (node.getVisibilityTestCycle(targetIndex) !== cycle) {
            return;
        }
        const entity = node.getEntity();
        if (
            entity !== undefined &&
            entity.mainDraw !== undefined &&
            !LinkMapConstants.member1178(entity.member4081(), entity.getRoofRemovalLevel(), levelCount)
        ) {
            const worldTransform = node.getWorldTransform();
            node.computeEyeDepth(viewTransforms.viewMatrix);
            entity.member3408(cycle, worldTransform, viewMatrix, projectionMatrix, time);
            if (entity.member4075() && entity.member4077()) {
                const drawSortMode = entity.getDrawSortMode();
                queues.drawEyeDepth = node.getEyeDepth();
                if ((drawSortMode & DrawableSortFlags.FLAG_ALPHA_LAST) !== 0) {
                    const cT = entity.getDrawSortMode();
                    queues.drawSortMode = DrawableQueue.DrawableGroup.ALPHA_LAST;
                    entity.gatherDrawCommands(
                        queues,
                        viewTransforms,
                        worldTransform,
                        time,
                        (cT & DrawableSortFlags.member4143) === DrawableSortFlags.member4143 ? undefined : AlphaMode.BLENDED
                    );
                } else if ((drawSortMode & DrawableSortFlags.FLAG_ALPHA_FIRST) !== 0) {
                    queues.drawSortMode = DrawableQueue.DrawableGroup.ALPHA_FIRST;
                    entity.gatherDrawCommands(queues, viewTransforms, worldTransform, time, AlphaMode.BLENDED);
                }
                if ((drawSortMode & DrawableSortFlags.FLAG_OPAQUE) !== 0) {
                    queues.drawSortMode = DrawableQueue.DrawableGroup.OPAQUE;
                    entity.gatherDrawCommands(queues, viewTransforms, worldTransform, time, AlphaMode.OPAQUE);
                }
            }
        }
        const children = node.getChildren();
        if (children !== undefined) {
            for (let childIndex = 0; childIndex < children.length; childIndex++) {
                this.drawSceneNode(
                    queues,
                    children[childIndex],
                    cycle,
                    focusPosition,
                    viewTransforms,
                    viewMatrix,
                    projectionMatrix,
                    targetIndex,
                    time,
                    levelCount
                );
            }
        }
    }

    private sortOpaqueDrawList(first: DrawCommand, second: DrawCommand) {
        if (first.priority !== second.priority) {
            return first.priority - second.priority;
        }
        if (first.shaderTypeID !== second.shaderTypeID) {
            return first.shaderTypeID - second.shaderTypeID;
        }
        if (first.member425 !== second.member425) {
            return Number(first.member425) - Number(second.member425);
        }
        return first.drawEyeDepth - second.drawEyeDepth;
    }

    private sortAlphaDrawList(first: DrawCommand, second: DrawCommand) {
        if (first.drawEyeDepth !== second.drawEyeDepth) {
            return first.drawEyeDepth - second.drawEyeDepth;
        }
        if (first.member865 !== second.member865) {
            return first.member865 - second.member865;
        }
        if (first.member864 !== second.member864) {
            return Number(first.member864) - Number(second.member864);
        }
        if (first.member866 !== second.member866) {
            return Number(first.member866) - Number(second.member866);
        }
        if (first.shaderTypeID !== second.shaderTypeID) {
            return first.shaderTypeID - second.shaderTypeID;
        }
        if (first.member425 !== second.member425) {
            return Number(first.member425) - Number(second.member425);
        }
        return 0;
    }

    private sortDrawables(drawableQueue: DrawableQueue) {
        drawableQueue.opaqueDrawList.data.length = drawableQueue.opaqueDrawList.drawCount;
        drawableQueue.opaqueDrawList.data.sort(this.sortOpaqueDrawList);
        drawableQueue.alphaFirstDrawList.data.length = drawableQueue.alphaFirstDrawList.drawCount;
        drawableQueue.alphaFirstDrawList.data.sort(this.sortAlphaDrawList);
        drawableQueue.alphaLastDrawList.data.length = drawableQueue.alphaLastDrawList.drawCount;
        drawableQueue.alphaLastDrawList.data.sort(this.sortAlphaDrawList);
    }

    private drawSceneGraph(
        queues: DrawableQueueManager,
        gameCycle: number,
        focusPosition: Float32Array,
        viewTransforms: ViewTransforms,
        viewMatrix: Float32Array,
        projectionMatrix: Float32Array,
        targetIndex: number,
        time: number,
        levelCount: number
    ) {
        this.drawSceneNode(
            queues,
            this.sceneGraph.getRootNode(),
            gameCycle,
            focusPosition,
            viewTransforms,
            viewMatrix,
            projectionMatrix,
            targetIndex,
            time,
            levelCount
        );
    }

    private sortByEyeDepth(drawable1: GraphNode, drawable2: GraphNode) {
        return drawable1.getEyeDepth() - drawable2.getEyeDepth();
    }

    private drawScenePass(
        gameCycle: number,
        position: Float32Array,
        view: ViewTransforms,
        viewMatrix: Float32Array,
        projectionMatrix: Float32Array,
        targetIndex: number,
        time: number,
        levelCount: number,
        drawOpaque: boolean,
        drawAlphaFirst: boolean,
        drawAlphaLast: boolean
    ) {
        if (drawOpaque) {
            this.drawVisibleNode(
                gameCycle,
                this.sceneGraph.getRootNode(),
                view,
                viewMatrix,
                projectionMatrix,
                targetIndex,
                time,
                levelCount
            );
        }
        if (drawAlphaFirst) {
            this.alphaFirstNodes.length = this.alphaFirstCount;
            this.alphaFirstNodes.sort(this.sortByEyeDepth);
            for (let index = 0; index < this.alphaFirstCount; index++) {
                this.alphaFirstNodes[index]
                    .getEntity()
                    .mainDraw(view, this.alphaFirstNodes[index].getWorldTransform(), time, AlphaMode.BLENDED);
            }
            this.alphaFirstCount = 0;
        }
        if (drawAlphaLast) {
            this.alphaLastNodes.length = this.alphaLastCount;
            this.alphaLastNodes.sort(this.sortByEyeDepth);
            for (let index = 0; index < this.alphaLastCount; index++) {
                const drawSortMode = this.alphaLastNodes[index].getEntity().getDrawSortMode();
                this.alphaLastNodes[index]
                    .getEntity()
                    .mainDraw(
                        view,
                        this.alphaLastNodes[index].getWorldTransform(),
                        time,
                        (drawSortMode & DrawableSortFlags.member4143) === DrawableSortFlags.member4143 ? undefined : AlphaMode.BLENDED
                    );
            }
            this.alphaLastCount = 0;
        }
    }

    private drawVisibleNode(
        gameCycle: number,
        node: GraphNode,
        view: ViewTransforms,
        viewMatrix: Float32Array,
        projectionMatrix: Float32Array,
        targetIndex: number,
        time: number,
        levelCount: number
    ) {
        if (node.getVisibilityTestCycle(targetIndex) !== gameCycle) {
            return;
        }
        const entity = node.getEntity();
        if (
            entity !== undefined &&
            entity.mainDraw !== undefined &&
            !LinkMapConstants.member1178(entity.member4081(), entity.getRoofRemovalLevel(), levelCount)
        ) {
            const worldTransform = node.getWorldTransform();
            node.computeEyeDepth(view.viewMatrix);
            entity.member3408(gameCycle, worldTransform, viewMatrix, projectionMatrix, time);
            if (entity.member4075() && entity.member4077()) {
                const drawSortMode = entity.getDrawSortMode();
                if ((drawSortMode & DrawableSortFlags.FLAG_ALPHA_LAST) !== 0) {
                    this.alphaLastNodes[this.alphaLastCount++] = node;
                } else if ((drawSortMode & DrawableSortFlags.FLAG_ALPHA_FIRST) !== 0) {
                    this.alphaFirstNodes[this.alphaFirstCount++] = node;
                }
                if ((drawSortMode & DrawableSortFlags.FLAG_OPAQUE) !== 0) {
                    entity.mainDraw(view, worldTransform, time, AlphaMode.OPAQUE);
                }
            }
        }
        const children = node.getChildren();
        if (children !== undefined) {
            for (let cI = 0; cI < children.length; cI++) {
                this.drawVisibleNode(gameCycle, children[cI], view, viewMatrix, projectionMatrix, targetIndex, time, levelCount);
            }
        }
    }

    private updateEnvironment(focus: CoordFine, near: number, lodDistance: number) {
        const loader = this.currentSquare.getEnvironmentLoader();
        if (loader !== null) {
            let settings = loader.member3223(
                Math.floor((focus.position[0] / MapConstants.FINE_PER_ZONE) % MapConstants.ZONES_PER_SQUARE),
                Math.floor((focus.position[2] / MapConstants.FINE_PER_ZONE) % MapConstants.ZONES_PER_SQUARE)
            );
            if (settings !== null) {
                if (this.environmentOverride !== undefined) {
                    this.overriddenEnvironment.copyFrom(settings);
                    this.overriddenEnvironment.applyOverride(this.environmentOverride);
                    settings = this.overriddenEnvironment;
                }
            }
            if (settings !== null && (!settings.equals(this.environment) || this.environmentDirty)) {
                this.applyEnvironment(settings, this.environment === undefined, this.environmentFadeDuration, near, lodDistance);
                this.environment = settings;
                this.environmentDirty = false;
            }
        }
        if (this.environmentCube === null) {
            let defaultCubeId = undefined;
            if (this.mapDefaults !== undefined) {
                defaultCubeId = this.mapDefaults.environmentCubeId;
            }
            this.environmentCube = this.environment.getEnvironmentTexture(this.js5ResourceProvider, defaultCubeId);
            if (this.environmentCube !== null && this.environmentCube !== undefined) {
                const effect = this.effectState.getEffect(EffectId.member501);
                effect.member1005(this.environmentCube);
            }
        }
        if (this.skyboxCube === null) {
            this.skyboxCube = this.environment.getSkyboxTexture(this.configProvider, this.js5ResourceProvider);
            if (this.skyboxCube !== null && this.skyboxCube !== undefined) {
                const skybox = this.effectState.getEffect(EffectId.SKYBOX);
                skybox.member945(this.skyboxCube, this.environmentFadeDuration);
            }
        }
        this.updateFogDepth(near, lodDistance);
    }

    private applyEnvironment(settings: MapEnvironmentSettings, immediate: boolean, duration: number, near: number, lodDistance: number) {
        if (immediate) {
            duration = 0;
        }
        const fogColour = settings.getFogColour();
        this.effectState.member1008(
            new Float32Array([
                ((fogColour >> 24) & 255) / 255,
                ((fogColour >> 16) & 255) / 255,
                ((fogColour >> 8) & 255) / 255,
                (fogColour & 255) / 255
            ]),
            duration
        );
        const sunColour = settings.getSunColour();
        let ambient = settings.getSunAmbientIntensity();
        ambient = (0.7 + 0.3) * ambient;
        this.effectState.member1009(
            new Float32Array([
                (((sunColour >> 24) & 255) / 255) * ambient,
                (((sunColour >> 16) & 255) / 255) * ambient,
                (((sunColour >> 8) & 255) / 255) * ambient
            ]),
            duration
        );
        const diffuse = settings.getSunDiffuseIntensity();
        this.effectState.member1010(
            new Float32Array([
                (((sunColour >> 24) & 255) / 255) * diffuse,
                (((sunColour >> 16) & 255) / 255) * diffuse,
                (((sunColour >> 8) & 255) / 255) * diffuse
            ]),
            duration
        );
        const shadow = settings.getSunShadowIntensity();
        this.effectState.member1011(
            new Float32Array([
                (((sunColour >> 24) & 255) / 255) * shadow,
                (((sunColour >> 16) & 255) / 255) * shadow,
                (((sunColour >> 8) & 255) / 255) * shadow
            ]),
            duration
        );
        const sunDir = settings.getSunDir();
        this.effectState.member1012(sunDir, duration);
        const effect = this.effectState.getEffect(EffectId.member500);
        effect.member879(new Float32Array([0, 0, 0, 0]), duration);
        effect.member878(LODConstants.member4692(settings.getFogDepth(), near, lodDistance), duration);
        let defaultCubeId = undefined;
        if (this.mapDefaults !== undefined) {
            defaultCubeId = this.mapDefaults.environmentCubeId;
        }
        this.environmentCube = settings.getEnvironmentTexture(this.js5ResourceProvider, defaultCubeId);
        if (this.environmentCube !== null && this.environmentCube !== undefined) {
            const environmentEffect = this.effectState.getEffect(EffectId.member501);
            environmentEffect.member1005(this.environmentCube);
        }
        const bloom = this.effectState.getEffect(EffectId.member502);
        bloom.setBloom([settings.getBloomThreshold(), settings.getBloomIntensity(), settings.getBloomWhitePointSq()], duration);
        const levels = this.effectState.getEffect(EffectId.LEVELS);
        levels.setLevels(
            [
                settings.getLevelExponent(),
                settings.getInputBlackLevel(),
                settings.getInputWhiteLevel(),
                settings.getOutputBlackLevel(),
                settings.getOutputWhiteLevel()
            ],
            duration
        );
        const colourCorrection = this.effectState.getEffect(EffectId.member503);
        colourCorrection.setColourRemaps(settings.getColourRemappingMaps(), settings.getColourRemappingWeights(), duration);
        this.skyboxCube = settings.getSkyboxTexture(this.configProvider, this.js5ResourceProvider);
        if (this.skyboxCube !== null && this.skyboxCube !== undefined) {
            const skybox = this.effectState.getEffect(EffectId.SKYBOX);
            skybox.member945(this.skyboxCube, duration);
        }
    }

    private loadScene(gameCycle: number, position: Float32Array, time: number) {
        let centreReady: boolean;
        let buildMessage: string;
        let buildTimeElement: HTMLElement | null;

        if (position[0] === 0 && position[1] === 0 && position[2] === 0) {
            return;
        }
        this.loadMinSquareX = -1;
        this.loadMaxSquareX = -1;
        this.loadMinSquareZ = -1;
        this.loadMaxSquareZ = -1;
        if (this.worldMapLabels === null && this.js5ResourceProvider.indexReady(Js5Archive.JS5_WORLDMAPLABELS)) {
            const index = this.js5ResourceProvider.getIndex(Js5Archive.JS5_WORLDMAPLABELS);
            const groupId = index.getGroupId(this.currentWorldMapArea.getDebugName());
            if (groupId !== undefined) {
                const labelsReady = this.js5ResourceProvider.groupReady(Js5Archive.JS5_WORLDMAPLABELS, groupId);
                if (labelsReady) {
                    const packet = this.js5ResourceProvider.getFile(Js5Archive.JS5_WORLDMAPLABELS, groupId, 0, Js5FetchPriority.SHARED);
                    if (packet !== undefined) {
                        const labelCount = packet.g2();
                        this.worldMapLabels = new Array(labelCount);
                        for (let c6 = 0; c6 < labelCount; c6++) {
                            this.worldMapLabels[c6] = {
                                grid: new CoordGrid(packet.g4()),
                                mapElementId: packet.g2(),
                                members: packet.g1() === 1
                            };
                        }
                    }
                }
            } else {
                this.worldMapLabels = new Array(0);
            }
        }
        const zoneX = Math.floor(position[0] / MapConstants.FINE_PER_ZONE);
        const zoneZ = Math.floor(position[2] / MapConstants.FINE_PER_ZONE);
        let zoneChanged = false;
        if (zoneX !== this.lastZoneX || zoneZ !== this.lastZoneZ) {
            zoneChanged = true;
            if (this.sceneBuildStart === undefined) {
                this.sceneBuildStart = Date.now();
            }
            if (this.centreBuildStart === undefined) {
                this.centreBuildStart = Date.now();
            }
        }
        this.lastZoneX = zoneX;
        this.lastZoneZ = zoneZ;
        const buildBudget = 9;
        let remainingBudget = buildBudget;
        if (this.rebuildSquares) {
            remainingBudget = 99999;
        }
        centreReady = true;
        const loadSquareX = Math.floor(position[0] / MapConstants.FINE_PER_SQUARE) - this.minSquareX;
        const loadSquareZ = Math.floor(position[2] / MapConstants.FINE_PER_SQUARE) - this.minSquareZ;
        const cK = LODConstants.member4687();
        let loadRadius = 0;
        if (cK === LODLevel.MAX) {
            loadRadius = Math.floor(LODConstants.getDistanceForMax() / MapConstants.FINE_PER_SQUARE);
        } else if (cK === LODLevel.HIGH) {
            loadRadius = Math.floor(LODConstants.getDistanceForHigh() / MapConstants.FINE_PER_SQUARE);
        } else if (cK === LODLevel.MEDIUM) {
            loadRadius = Math.floor(LODConstants.getDistanceForMedium() / MapConstants.FINE_PER_SQUARE);
        } else if (cK === LODLevel.LOW) {
            loadRadius = Math.floor(LODConstants.getDistanceForLow() / MapConstants.FINE_PER_SQUARE);
        } else if (cK === LODLevel.MIN) {
            loadRadius = Math.floor(LODConstants.getDistanceForMin(position[1]) / MapConstants.FINE_PER_SQUARE);
        }
        if (this.isWorldMap3DView()) {
            loadRadius = Math.max(this.squaresLengthX, this.squaresLengthZ);
        }
        if (loadRadius < 1) {
            loadRadius = 1;
        }
        centreReady = loadSquareX >= 0 && loadSquareX <= this.squaresLengthX && loadSquareZ >= 0 && loadSquareZ <= this.squaresLengthZ;
        if (loadSquareX >= 0 && loadSquareX <= this.squaresLengthX && loadSquareZ >= 0 && loadSquareZ <= this.squaresLengthZ) {
            if (
                !this.createMapSquare(
                    loadSquareX,
                    loadSquareZ,
                    gameCycle,
                    this.renderDevice,
                    this.js5ResourceProvider,
                    this.configProvider,
                    this.assetBuilder,
                    position,
                    0,
                    loadRadius,
                    this.minSquareX + loadSquareX,
                    this.minSquareZ + loadSquareZ,
                    zoneChanged,
                    time
                )
            ) {
                centreReady = false;
                remainingBudget--;
            }
            this.currentSquare = this.squares[loadSquareX][loadSquareZ];
            this.worldOrigin[0] = loadSquareX + this.minSquareX;
            this.worldOrigin[1] = loadSquareZ + this.minSquareZ;
        }
        if (centreReady && this.centreBuildStart !== undefined) {
            buildMessage = 'Centre map square build took: ' + (Date.now() - this.centreBuildStart) + 'ms';
            buildTimeElement = DebugMonitor.document.getElementById('lastcentrebuildtime');
            if (buildTimeElement !== null) {
                buildTimeElement.textContent = buildMessage;
            }
            this.centreBuildStart = undefined;
        }
        this.loadMinSquareX = loadSquareX - loadRadius;
        this.loadMaxSquareX = loadSquareX + loadRadius;
        this.loadMinSquareZ = loadSquareZ - loadRadius;
        this.loadMaxSquareZ = loadSquareZ + loadRadius;
        member8260: for (let delta = 1; delta <= loadRadius; delta++) {
            let minLoadSquareX = loadSquareX - delta;
            if (minLoadSquareX < 0) {
                minLoadSquareX = 0;
            }
            let maxLoadSquareX = loadSquareX + delta;
            if (maxLoadSquareX > this.squaresLengthX) {
                maxLoadSquareX = this.squaresLengthX;
            }
            let minLoadSquareZ = loadSquareZ - delta + 1;
            if (minLoadSquareZ < 0) {
                minLoadSquareZ = 0;
            }
            let maxLoadSquareZ = loadSquareZ + delta - 1;
            if (maxLoadSquareZ > this.squaresLengthZ) {
                maxLoadSquareZ = this.squaresLengthZ;
            }
            if (loadSquareZ + delta >= 0 && loadSquareZ + delta <= this.squaresLengthZ) {
                for (let squareX = minLoadSquareX; squareX <= maxLoadSquareX; squareX++) {
                    if (
                        !this.createMapSquare(
                            squareX,
                            loadSquareZ + delta,
                            gameCycle,
                            this.renderDevice,
                            this.js5ResourceProvider,
                            this.configProvider,
                            this.assetBuilder,
                            position,
                            delta,
                            loadRadius,
                            this.minSquareX + loadSquareX,
                            this.minSquareZ + loadSquareZ,
                            zoneChanged,
                            time
                        )
                    ) {
                        remainingBudget--;
                        if (remainingBudget === 0) {
                            break member8260;
                        }
                    }
                }
            }
            if (loadSquareZ - delta >= 0 && loadSquareZ - delta <= this.squaresLengthZ) {
                for (let squareX = minLoadSquareX; squareX <= maxLoadSquareX; squareX++) {
                    if (
                        !this.createMapSquare(
                            squareX,
                            loadSquareZ - delta,
                            gameCycle,
                            this.renderDevice,
                            this.js5ResourceProvider,
                            this.configProvider,
                            this.assetBuilder,
                            position,
                            delta,
                            loadRadius,
                            this.minSquareX + loadSquareX,
                            this.minSquareZ + loadSquareZ,
                            zoneChanged,
                            time
                        )
                    ) {
                        remainingBudget--;
                        if (remainingBudget === 0) {
                            break member8260;
                        }
                    }
                }
            }
            if (loadSquareX + delta >= 0 && loadSquareX + delta <= this.squaresLengthX) {
                for (let squareZ = minLoadSquareZ; squareZ <= maxLoadSquareZ; squareZ++) {
                    if (
                        !this.createMapSquare(
                            loadSquareX + delta,
                            squareZ,
                            gameCycle,
                            this.renderDevice,
                            this.js5ResourceProvider,
                            this.configProvider,
                            this.assetBuilder,
                            position,
                            delta,
                            loadRadius,
                            this.minSquareX + loadSquareX,
                            this.minSquareZ + loadSquareZ,
                            zoneChanged,
                            time
                        )
                    ) {
                        remainingBudget--;
                        if (remainingBudget === 0) {
                            break member8260;
                        }
                    }
                }
            }
            if (loadSquareX - delta >= 0 && loadSquareX - delta <= this.squaresLengthX) {
                for (let squareZ = minLoadSquareZ; squareZ <= maxLoadSquareZ; squareZ++) {
                    if (
                        !this.createMapSquare(
                            loadSquareX - delta,
                            squareZ,
                            gameCycle,
                            this.renderDevice,
                            this.js5ResourceProvider,
                            this.configProvider,
                            this.assetBuilder,
                            position,
                            delta,
                            loadRadius,
                            this.minSquareX + loadSquareX,
                            this.minSquareZ + loadSquareZ,
                            zoneChanged,
                            time
                        )
                    ) {
                        remainingBudget--;
                        if (remainingBudget === 0) {
                            break member8260;
                        }
                    }
                }
            }
        }
        for (let squareZ = this.loadMaxSquareZ + 1; squareZ <= this.previousMaxSquareZ; squareZ++) {
            for (let squareX = this.previousMinSquareX; squareX <= this.previousMaxSquareX; squareX++) {
                if (squareX >= 0 && squareZ >= 0 && squareX <= this.squaresLengthX && squareZ <= this.squaresLengthZ) {
                    this.destroyMapSquare(this.squares[squareX][squareZ]);
                    this.squares[squareX][squareZ] = undefined;
                }
            }
        }
        for (let squareZ = this.loadMinSquareZ - 1; squareZ >= this.previousMinSquareZ; squareZ--) {
            for (let squareX = this.previousMinSquareX; squareX <= this.previousMaxSquareX; squareX++) {
                if (squareX >= 0 && squareZ >= 0 && squareX <= this.squaresLengthX && squareZ <= this.squaresLengthZ) {
                    this.destroyMapSquare(this.squares[squareX][squareZ]);
                    this.squares[squareX][squareZ] = undefined;
                }
            }
        }
        for (let squareX = this.loadMaxSquareX + 1; squareX <= this.previousMaxSquareX; squareX++) {
            for (let squareZ = this.previousMinSquareZ; squareZ <= this.previousMaxSquareZ; squareZ++) {
                if (squareX >= 0 && squareZ >= 0 && squareX <= this.squaresLengthX && squareZ <= this.squaresLengthZ) {
                    this.destroyMapSquare(this.squares[squareX][squareZ]);
                    this.squares[squareX][squareZ] = undefined;
                }
            }
        }
        for (let squareX = this.loadMinSquareX - 1; squareX >= this.previousMinSquareX; squareX--) {
            for (let squareZ = this.previousMinSquareZ; squareZ <= this.previousMaxSquareZ; squareZ++) {
                if (squareX >= 0 && squareZ >= 0 && squareX <= this.squaresLengthX && squareZ <= this.squaresLengthZ) {
                    this.destroyMapSquare(this.squares[squareX][squareZ]);
                    this.squares[squareX][squareZ] = undefined;
                }
            }
        }
        this.previousMinSquareX = this.loadMinSquareX;
        this.previousMaxSquareX = this.loadMaxSquareX;
        this.previousMinSquareZ = this.loadMinSquareZ;
        this.previousMaxSquareZ = this.loadMaxSquareZ;
        let squareCount = 0,
            readyCount = 0,
            partialCount = 0;
        for (let squareX = this.loadMinSquareX; squareX <= this.loadMaxSquareX; squareX++) {
            for (let squareZ = this.loadMinSquareZ; squareZ <= this.loadMaxSquareZ; squareZ++) {
                if (squareX >= 0 && squareZ >= 0 && squareX <= this.squaresLengthX && squareZ <= this.squaresLengthZ) {
                    const square = this.squares[squareX][squareZ];
                    if (square !== undefined) {
                        squareCount++;
                        if (square.isLODCurrent()) {
                            readyCount++;
                        } else if (square.getBuiltLOD() <= LODLevel.MEDIUM) {
                            partialCount++;
                        }
                    }
                }
            }
        }
        this.rebuildSquares = false;
        if (this.isWorldMap3DView()) {
            this.worldMap3DViewLighting.member1537 = false;
        }
        if (remainingBudget === buildBudget && this.sceneBuildStart !== undefined) {
            buildMessage = 'All map squares build took: ' + (Date.now() - this.sceneBuildStart) + 'ms';
            buildTimeElement = DebugMonitor.document.getElementById('lastmapbuildtime');
            if (buildTimeElement !== null) {
                buildTimeElement.textContent = buildMessage;
            }
            this.sceneBuildStart = undefined;
        }
        if (squareCount === 0) {
            return 0;
        } else {
            return ((readyCount + partialCount / 2) / squareCount) * 100;
        }
    }

    private createMapSquare(
        squareX: number,
        squareZ: number,
        gameCycle: number,
        renderer: typeof RT7Core,
        resources: typeof Js5ResourceProvider,
        configs: typeof ConfigProvider,
        builder: typeof AssetBuilder,
        position: Float32Array,
        distance: number,
        loadRadius: number,
        worldSquareX: number,
        worldSquareZ: number,
        zoneChanged: boolean,
        time: number
    ) {
        let square = this.squares[squareX][squareZ];
        if (square === undefined) {
            const node = new GraphNode();
            let zones = undefined;
            if (this.zoneMappings !== undefined) {
                zones = this.buildZoneMappings(this.zoneMappings, this.minSquareX + squareX, this.minSquareZ + squareZ);
            }
            square = this.squares[squareX][squareZ] = new MapSquare(
                node,
                this.sceneGraph.getRootNode(),
                this,
                this.minSquareX + squareX,
                this.minSquareZ + squareZ,
                zones
            );
            node.setEntity(square);
            this.position[0] = (this.minSquareX + squareX) * MapConstants.FINE_PER_SQUARE;
            this.position[1] = 0;
            this.position[2] = (this.minSquareZ + squareZ) * MapConstants.FINE_PER_SQUARE;
            node.setPosition(this.position);
            this.sceneGraph.getRootNode().addChild(node);
            if (this.isWorldMap3DView()) {
                square.setTerrainImpostor(renderer, squareX, squareZ);
            }
        }
        const squareNode = square.getNode();
        const aabb = squareNode.getWorldBoundingBox();
        let lod: number;
        if (this.isWorldMap3DView()) {
            this.expandedBounds.setAabb(aabb);
            this.expandedBounds.scale(2);
            const heightSquared = this.cameraPosition[1] * this.cameraPosition[1];
            const outsideFrustum = !this.frustum.intersectsBox(this.expandedBounds);
            lod = LODConstants.getWorldMapLODForDistance(heightSquared, outsideFrustum);
        } else {
            lod = LODConstants.getLODForDistance(aabb.member1809(position));
        }
        square.setLOD(lod);
        if (
            !square.isLODCurrent() ||
            zoneChanged ||
            this.rebuildSquares ||
            (this.isWorldMap3DView() && this.worldMap3DViewLighting.member1537 === true)
        ) {
            const ready = square.build(
                gameCycle,
                renderer,
                resources,
                configs,
                builder,
                this.assetBuilder2,
                position,
                distance,
                loadRadius,
                worldSquareX,
                worldSquareZ,
                time,
                this.rebuildType.member4421,
                this.worldMap3DViewLighting
            );
            if (ready && this.isWorldMap3DView()) {
                squareNode.getTranslation(this.position);
                this.mapSquareQueue.push({
                    square: square,
                    fineX: this.position[0],
                    fineZ: this.position[2]
                });
                square.clearTerrainImpostor();
            }
            return ready;
        } else {
            return true;
        }
    }

    private destroyMapSquare(square: MapSquare) {
        if (square !== undefined) {
            square.destroy();
            const node = square.getNode();
            this.sceneGraph.getRootNode().removeChild(node);
        }
    }

    private selectPointLight(
        lights: LightSource[],
        count: number,
        candidate: LightSource,
        level: number,
        position: Float32Array,
        useCamera: boolean
    ) {
        if (!candidate.member4543(level)) {
            return false;
        }
        let distanceSquared: number;
        if (useCamera) {
            distanceSquared = candidate.member4542(this.cameraPosition);
            if (distanceSquared >= (MapConstants.FINE_PER_SQUARE / 2) * (MapConstants.FINE_PER_SQUARE / 2)) {
                return false;
            }
            if (!this.frustum.intersectsBox(candidate.getAABB())) {
                return false;
            }
        } else {
            distanceSquared = candidate.member4541(position);
            if (distanceSquared === -1) {
                return false;
            }
        }
        if (count === lights.length) {
            let furthestDistance = 0;
            let furthestIndex = 0;
            for (let index = 0; index < count; index++) {
                const distance = lights[index].member4542(position);
                if (distance > furthestDistance) {
                    furthestDistance = distance;
                    furthestIndex = index;
                }
            }
            if (distanceSquared < furthestDistance) {
                lights[furthestIndex] = candidate;
            }
            return false;
        } else {
            lights[count] = candidate;
            return true;
        }
    }

    private collectMapSquares(node: GraphNode) {
        const entity = node.getEntity();
        if (entity instanceof MapSquare && entity.getEntityType() === EntityType.MAPSQUARE) {
            node.getTranslation(this.position);
            this.mapSquareQueue.push({
                square: entity,
                fineX: this.position[0],
                fineZ: this.position[2]
            });
            return;
        }
        const children = node.getChildren();
        if (children !== undefined) {
            for (let index = 0; index < children.length; index++) {
                this.collectMapSquares(children[index]);
            }
        }
    }
}
