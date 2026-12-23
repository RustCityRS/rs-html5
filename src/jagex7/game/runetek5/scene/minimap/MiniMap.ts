// 858 bootstrap.ge (module 587)
import type { MapElementType } from '../../config/meltype/MapElementType';
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import type { World } from '../World';
import type { LinkMap } from '../LinkMap';
import { CombinedLocation } from '../entities/CombinedLocation';
import { Location } from '../entities/Location';
import type { SpriteAtlasReference } from '../../../../graphics/runetek7/materials/sprites/SpriteAtlasReference';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { CoordFine } from '../../../shared/movement/CoordFine';
import { ViewTransforms } from '../../../../graphics/view/ViewTransforms';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { ViewCamera } from '../../../../graphics/view/ViewCamera';
import { quat4 } from '../../../../glMatrix/quat4';
import { MapConstants } from '../../../../constants/MapConstants';
import { MapSquareConstants } from '../MapSquareConstants';
import { Js5ConfigGroup } from '../../config/Js5ConfigGroup';
import { LODLevel } from '../../lod/LODLevel';
import { ShaderManager } from '../../../../graphics/runetek7/materials/shaders/ShaderManager';
import { EffectManager } from '../../../../graphics/runetek7/effects/EffectManager';
import { LODConstants } from '../../lod/LODConstants';
import { LocShape } from '../../config/loctype/LocShape';
import { MapElementHorizontalAlignment } from '../../config/meltype/MapElementHorizontalAlignment';
import { MapElementVerticalAlignment } from '../../config/meltype/MapElementVerticalAlignment';

interface MiniMapOptions {
    rt7Core: typeof RT7Core;
    configProvider: typeof ConfigProvider;
    width: number;
    height: number;
    iconScale?: number;
    member9057?: null;
}
interface MapIcon {
    mapElementId: number;
    fineX: number;
    fineZ: number;
}
interface MiniMapSquare {
    level: number;
    squareX: number;
    squareZ: number;
    terrainLOD: number;
    waterLOD: number;
    icons: MapIcon[];
    locationLODs?: Int8Array;
}
interface MapPolygon {
    vertices: Int32Array | number[];
    triangleIndices?: number[];
    fillColour?: number;
    edgeColours?: Uint32Array;
    edgeColourIndices?: Int32Array;
}
type DrawOverlay = (map: MiniMap, centre: CoordFine) => void;

export class MiniMap {
    readonly pixelsPerTile: number = 4;

    private readonly squaresPerFrame = 1;
    private readonly maxLocationNodes = 512;
    private readonly clearColour = {
        red: 0,
        green: 0,
        blue: 0,
        alpha: 0
    };

    private levelChanged = false;

    private readonly drawLocations = true;

    private readonly renderer: typeof RT7Core;
    private readonly configProvider: typeof ConfigProvider;

    private squareCount: number;
    private textureSize: number;
    private width: number;
    private height: number;

    private readonly iconScale: number;

    private mapBuffer: Framebuffer;
    private mapCentre: CoordFine | undefined;
    private previousCentre: CoordFine | undefined;
    private mapSizeFine: number;
    private maxTileZ: number;
    private maxSquareZ: number;
    private minTileZ: number;
    private minSquareZ: number;
    private maxTileX: number;
    private maxSquareX: number;
    private minTileX: number;
    private minSquareX: number;
    private previousBuffer: Framebuffer | undefined;
    private previousTextureSize: number;
    private needsRefresh = true;
    private needsSquareUpdate = false;

    private readonly staticIcons: MapIcon[] = new Array();
    private readonly visibleIcons: MapIcon[] = new Array();
    private readonly scaleBase = 100;

    private outputBuffer: Framebuffer;

    private readonly centre = new CoordFine();

    private rotation = 0;

    private readonly viewTransforms = new ViewTransforms(mat4.identity(), mat4.identity(), vec3.create(), vec3.create());
    private readonly mapProjection = mat4.identity();
    private readonly camera = new ViewCamera();
    private readonly drawPosition = new Float32Array(3);
    private readonly lineEnd = new Float32Array(3);
    private readonly cameraRotation = quat4.create();
    private readonly clipPosition = new Float32Array(4);
    private readonly viewProjection = mat4.create();
    private readonly screenPosition = {
        x: 0,
        y: 0
    };
    private readonly polygonPoints: number[] = new Array(0);
    private readonly xAxis = new Float32Array([1, 0, 0]);
    private readonly zAxis = new Float32Array([0, 0, 1]);
    private readonly pendingSquares: MiniMapSquare[] = new Array();
    private readonly drawnSquares: MiniMapSquare[] = new Array();

    constructor(options: MiniMapOptions) {
        this.renderer = options.rt7Core;
        this.configProvider = options.configProvider;
        this.width = options.width;
        this.height = options.height;
        this.iconScale = options.iconScale;
        this.squareCount = this.getSquareCount(this.width, this.height);
        this.textureSize = this.squareCount * MapConstants.TILES_PER_SQUARE * this.pixelsPerTile;
        this.previousTextureSize = this.textureSize;
        this.mapBuffer = this.renderer.createTexture(this.textureSize, this.textureSize, true, false, false);
        this.mapBuffer.incRefCount();
        this.outputBuffer = this.renderer.createTexture(this.width, this.height, true, true, false);
        this.outputBuffer.incRefCount();
    }

    getMapTexture() {
        return this.mapBuffer.getColorTexture();
    }

    invalidate() {
        this.resizeMap(this.squareCount);
    }

    getOutputTexture() {
        return this.outputBuffer.getColorTexture();
    }

    destroy() {
        this.mapBuffer.decRefCount();
        this.outputBuffer.decRefCount();
        if (this.previousBuffer !== undefined) {
            this.previousBuffer.decRefCount();
        }
    }

    resize(width: number, height: number) {
        if (width === this.width && height === this.height) {
            return;
        }
        this.viewTransforms.member3437();
        this.width = width;
        this.height = height;
        this.outputBuffer.decRefCount();
        this.outputBuffer = this.renderer.createTexture(this.width, this.height, true, true, false);
        this.outputBuffer.incRefCount();
        const squareCount = this.getSquareCount(this.width, this.height);
        if (squareCount !== this.squareCount) {
            this.resizeMap(squareCount);
        }
    }

    mainDraw(world: World, centre: CoordFine, rotation: number, scale: number, overlay?: DrawOverlay) {
        let deltaX: number;
        let deltaZ: number;

        if (!this.centre.equals(centre)) {
            this.viewTransforms.member3437();
        }
        if (this.centre.level !== centre.level) {
            this.levelChanged = true;
        }
        this.centre.set(centre);
        this.rotation = rotation;
        if (this.mapCentre !== undefined) {
            deltaX = Math.abs(centre.position[0] - this.mapCentre.position[0]);
            deltaZ = Math.abs(centre.position[2] - this.mapCentre.position[2]);
            if (
                centre.level !== this.mapCentre.level ||
                deltaX > MapConstants.FINE_PER_SQUARE ||
                deltaZ > MapConstants.FINE_PER_SQUARE ||
                this.mapCentre.level !== centre.level
            ) {
                this.resizeMap(this.squareCount);
            }
        }
        if (this.previousCentre !== undefined) {
            deltaX = Math.abs(centre.position[0] - this.previousCentre.position[0]) / MapConstants.FINE_PER_TILE;
            deltaZ = Math.abs(centre.position[2] - this.previousCentre.position[2]) / MapConstants.FINE_PER_TILE;
            if (deltaX > MapSquareConstants.member4434 || deltaZ > MapSquareConstants.member4434) {
                this.needsSquareUpdate = true;
            }
        }
        if (this.needsRefresh) {
            this.refreshMap(world, centre);
        }
        if (this.mapCentre !== undefined) {
            if (this.needsSquareUpdate) {
                this.updateSquares(world, this.mapCentre, centre);
            }
            this.drawOverlay(world, centre, rotation, scale, overlay);
        }
        this.renderer.guiManager.member3778(this.renderer.guiManager.member3782, -1, -1);
        return this.outputBuffer.getColorTexture();
    }

    drawMapElement(elementId: number, fineX: number, fineZ: number) {
        let configType = this.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, elementId);
        if (configType === null) {
            return;
        }
        if (configType.hasMultiMel()) {
            configType = configType.getMultiMel();
            if (configType === undefined || configType === null) {
                return;
            }
        }
        if (!configType.isVisible()) {
            return;
        }
        if (!configType.getMinimap()) {
            return;
        }
        if (configType.getPolygon() !== undefined) {
            this.drawPolygon(configType.getPolygon(), fineX, fineZ);
            return;
        }
        const texture = configType.getTexture(this.renderer, false);
        if (texture === undefined || texture === null) {
            return;
        }
        let iconScale = this.iconScale;
        if (configType.getMinimapScale() > 0) {
            iconScale = configType.getMinimapScale();
        }
        const scale = iconScale / this.scaleBase;
        let left = 0;
        let right = 0;
        let top = 0;
        let bottom = 0;
        const horizontalAlignment = configType.getHorizontalAlignment();
        if (horizontalAlignment === MapElementHorizontalAlignment.member6015) {
            left = 0;
            right = texture.width * scale;
        } else if (horizontalAlignment === MapElementHorizontalAlignment.member6016) {
            left = Math.floor(texture.width / 2) * scale;
            right = Math.ceil(texture.width / 2) * scale;
        } else if (horizontalAlignment === MapElementHorizontalAlignment.member6017) {
            left = texture.width * scale;
            right = 0;
        }
        const verticalAlignment = configType.getVerticalAlignment();
        if (verticalAlignment === MapElementVerticalAlignment.member8975) {
            top = 0;
            bottom = texture.height * scale;
        } else if (verticalAlignment === MapElementVerticalAlignment.member8976) {
            top = Math.floor(texture.height / 2) * scale;
            bottom = Math.ceil(texture.height / 2) * scale;
        } else if (verticalAlignment === MapElementVerticalAlignment.member8977) {
            top = texture.height * scale;
            bottom = 0;
        }
        this.drawIconTexture(texture, fineX, fineZ, left, top, right, bottom);
    }

    drawIconTexture(texture: Texture2D, fineX: number, fineZ: number, left: number, top: number, right: number, bottom: number) {
        this.project(fineX, fineZ, this.viewProjection);
        this.renderer.guiManager.member3598(
            this.screenPosition.x - left,
            this.screenPosition.y - top,
            this.screenPosition.x + right,
            this.screenPosition.y + bottom,
            4294967295,
            0,
            0,
            1,
            1,
            texture,
            false
        );
    }

    drawSprite(sprite: SpriteAtlasReference, fineX: number, fineZ: number, _offsetX?: number, _offsetY?: number) {
        this.drawPosition[0] = fineX;
        this.drawPosition[2] = fineZ;
        const atlas = sprite.member1539();
        const region = atlas.member1285(sprite.member1494());
        this.renderer.guiManager.member3776(
            this.drawPosition,
            region.member1292,
            region.member1293,
            this.viewTransforms.projectionMatrix,
            this.viewTransforms.viewMatrix,
            4294967295,
            region.member493,
            region.member494,
            region.member495,
            region.member496,
            atlas.getTexture2D(),
            false
        );
    }

    drawEdgeArrow(bearing: number, sprite: SpriteAtlasReference, width: number, height: number, position: Float32Array) {
        vec3.set(position, this.drawPosition);
        this.rotateRelativePosition(this.centre.position, this.drawPosition, this.rotation);
        const halfWidthFine = ((this.width / this.pixelsPerTile) * MapConstants.FINE_PER_TILE) / 2;
        const halfHeightFine = ((this.height / this.pixelsPerTile) * MapConstants.FINE_PER_TILE) / 2;
        const targetAngle = Math.atan(Math.abs(this.drawPosition[2]) / Math.abs(this.drawPosition[0]));
        const cornerAngle = Math.atan(halfHeightFine / halfWidthFine);
        let edge = 0;
        let angle: number;
        if (targetAngle < cornerAngle) {
            angle = this.rotation - bearing;
            edge = this.width / 2;
        } else {
            angle = Math.PI / 2 - this.rotation + bearing;
            edge = this.height / 2;
        }
        let distance = (edge * Math.sin(Math.PI / 2)) / Math.sin(angle);
        distance = Math.abs(distance);
        const left = this.width / 2 - width / 2;
        const top = this.height / 2 - height / 2 - distance + height / 2;
        const right = this.width / 2 + width / 2;
        const bottom = this.height / 2 + height / 2 - distance + height / 2;
        const atlas = sprite.member1539();
        const region = atlas.member1285(sprite.member1494());
        this.renderer.guiManager.member3775(
            left,
            top,
            right,
            bottom,
            4294967295,
            region.member493,
            region.member494,
            region.member495,
            region.member496,
            atlas.getTexture2D(),
            false,
            bearing - this.rotation,
            this.width / 2,
            this.height / 2
        );
    }

    rotateRelativePosition(origin: Float32Array, position: Float32Array, angle: number) {
        const sin = Math.sin(angle);
        const cos = Math.cos(angle);
        position[0] -= origin[0];
        position[2] -= origin[2];
        const x = position[0] * cos - position[2] * sin;
        const z = position[0] * sin + position[2] * cos;
        position[0] = x;
        position[2] = z;
    }

    containsPosition(position: Float32Array, _angle: number) {
        vec3.set(position, this.drawPosition);
        this.rotateRelativePosition(this.centre.position, this.drawPosition, this.rotation);
        const halfWidth = ((this.width / this.pixelsPerTile) * MapConstants.FINE_PER_TILE) / 2;
        if (this.drawPosition[0] > halfWidth || this.drawPosition[0] < -halfWidth) {
            return false;
        }
        const halfHeight = ((this.height / this.pixelsPerTile) * MapConstants.FINE_PER_TILE) / 2;
        if (this.drawPosition[2] > halfHeight || this.drawPosition[2] < -halfHeight) {
            return false;
        }
        return true;
    }

    private getSquareCount(width: number, height: number) {
        let span = Math.ceil(Math.max(width, height) / (MapConstants.TILES_PER_SQUARE * this.pixelsPerTile));
        span = Math.ceil(Math.sqrt(span * span + span * span));
        return span + 1;
    }

    private resizeMap(squareCount: number) {
        this.squareCount = squareCount;
        if (!this.needsRefresh) {
            this.previousTextureSize = this.textureSize;
            if (this.previousBuffer !== undefined) {
                this.previousBuffer.decRefCount();
            }
            this.previousBuffer = this.mapBuffer;
        }
        this.textureSize = this.squareCount * MapConstants.TILES_PER_SQUARE * this.pixelsPerTile;
        this.mapBuffer = this.renderer.createTexture(this.textureSize, this.textureSize, true, false, false);
        this.mapBuffer.incRefCount();
        this.needsRefresh = true;
    }

    private bindMapBuffer(world: World, centre: CoordFine) {
        mat4.ortho(
            -this.mapSizeFine / 2,
            this.mapSizeFine / 2,
            -this.mapSizeFine / 2,
            this.mapSizeFine / 2,
            MapConstants.FINE_PER_TILE,
            MapConstants.FINE_PER_SQUARE,
            this.viewTransforms.projectionMatrix
        );
        mat4.ortho(
            -this.mapSizeFine / 2,
            this.mapSizeFine / 2,
            this.mapSizeFine / 2,
            -this.mapSizeFine / 2,
            MapConstants.FINE_PER_TILE,
            MapConstants.FINE_PER_SQUARE,
            this.mapProjection
        );
        quat4.fromAngleAxis(this.xAxis, -Math.PI / 2, this.cameraRotation);
        this.camera.setOrientation(this.cameraRotation);
        this.camera.setPosition(centre.position);
        this.camera.getViewMatrix(this.viewTransforms.viewMatrix);
        this.camera.getViewDirection(this.viewTransforms.member3435);
        this.renderer.bindOnscreenFramebuffer(this.mapBuffer);
        this.renderer.setViewport(0, 0, this.textureSize, this.textureSize);
        this.renderer.setClipping(0, 0, this.textureSize, this.textureSize);
    }

    private refreshMap(world: World, centre: CoordFine) {
        let aH: MapElementType | null;

        const aE = world.getWorldMapLabels();
        if (aE === null) {
            return;
        }
        for (let aY = 0; aY < aE.length; aY++) {
            aH = this.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, aE[aY].mapElementId);
            if (aH === null) {
                return;
            }
        }
        centre.position[1] += MapConstants.FINE_PER_SQUARE / 2;
        centre = new CoordFine(centre);
        const aV = this.squareCount;
        const aJ = this.maxSquareZ;
        const aS = this.maxSquareX;
        this.mapSizeFine = this.squareCount * MapConstants.FINE_PER_SQUARE;
        this.maxTileZ = (centre.position[2] + this.mapSizeFine / 2) / MapConstants.FINE_PER_TILE;
        this.maxSquareZ = Math.floor(this.maxTileZ / MapConstants.TILES_PER_SQUARE);
        this.minTileZ = (centre.position[2] - this.mapSizeFine / 2) / MapConstants.FINE_PER_TILE;
        this.minSquareZ = Math.floor(this.minTileZ / MapConstants.TILES_PER_SQUARE);
        this.maxTileX = (centre.position[0] + this.mapSizeFine / 2) / MapConstants.FINE_PER_TILE;
        this.maxSquareX = Math.floor(this.maxTileX / MapConstants.TILES_PER_SQUARE);
        this.minTileX = (centre.position[0] - this.mapSizeFine / 2) / MapConstants.FINE_PER_TILE;
        this.minSquareX = Math.floor(this.minTileX / MapConstants.TILES_PER_SQUARE);
        centre.position[0] = (this.minSquareX + this.squareCount / 2) * MapConstants.FINE_PER_SQUARE;
        centre.position[2] = (this.minSquareZ + this.squareCount / 2) * MapConstants.FINE_PER_SQUARE;
        this.bindMapBuffer(world, centre);
        this.renderer.gl.clearColor(this.clearColour.red, this.clearColour.green, this.clearColour.blue, this.clearColour.alpha);
        this.renderer.gl.clear(this.renderer.gl.COLOR_BUFFER_BIT | this.renderer.gl.DEPTH_BUFFER_BIT);
        if (this.previousBuffer !== undefined) {
            const aW = ((centre.position[0] - this.mapCentre.position[0]) / MapConstants.FINE_PER_TILE) * this.pixelsPerTile;
            const aF = ((this.mapCentre.position[2] - centre.position[2]) / MapConstants.FINE_PER_TILE) * this.pixelsPerTile;
            const aQ = this.textureSize / 2 - this.previousTextureSize / 2 - aW;
            const aT = this.textureSize / 2 - this.previousTextureSize / 2 - aF;
            const aO = this.textureSize / 2 + this.previousTextureSize / 2 - aW;
            const aK = this.textureSize / 2 + this.previousTextureSize / 2 - aF;
            this.renderer.guiManager.member3775(
                aQ,
                aT,
                aO,
                aK,
                4294967295,
                0,
                0,
                1,
                1,
                this.previousBuffer.getColorTexture(),
                true,
                0,
                this.textureSize / 2,
                this.textureSize / 2
            );
            this.renderer.guiManager.member1630();
            this.renderer.gl.clear(this.renderer.gl.DEPTH_BUFFER_BIT);
        }
        if (aV !== this.squareCount || aJ !== this.maxSquareZ || aS !== this.maxSquareX) {
            const aU = centre.position[0] / MapConstants.FINE_PER_SQUARE;
            const aR = centre.position[2] / MapConstants.FINE_PER_SQUARE;
            this.drawnSquares.push.apply(this.drawnSquares, this.pendingSquares);
            this.pendingSquares.length = 0;
            for (let aZ = this.minSquareX; aZ < this.maxSquareX; aZ++) {
                for (let aX = this.minSquareZ; aX < this.maxSquareZ; aX++) {
                    let aD = undefined;
                    for (let aP = 0; aP != this.drawnSquares.length; ++aP) {
                        if (this.drawnSquares[aP].squareX === aZ && this.drawnSquares[aP].squareZ === aX) {
                            aD = this.drawnSquares[aP];
                            break;
                        }
                    }
                    if (aD === undefined) {
                        aD = {
                            level: centre.level,
                            squareX: aZ,
                            squareZ: aX,
                            terrainLOD: LODLevel.NONE,
                            waterLOD: LODLevel.NONE,
                            icons: new Array()
                        };
                    }
                    this.pendingSquares.push(aD);
                }
            }
            this.drawnSquares.length = 0;
            this.pendingSquares.sort((a1, a0) => {
                const a3 = Math.abs(a1.squareX - aU) + Math.abs(a1.squareZ - aR);
                const a2 = Math.abs(a0.squareX - aU) + Math.abs(a0.squareZ - aR);
                const a5 = (LODLevel.NONE - a1.terrainLOD) * LODLevel.NONE + (LODLevel.NONE - a1.waterLOD);
                const a4 = (LODLevel.NONE - a0.terrainLOD) * LODLevel.NONE + (LODLevel.NONE - a0.waterLOD);
                return (a5 - a4) * this.squareCount + (a3 - a2);
            });
        }
        if (this.levelChanged) {
            for (let aP = 0; aP != this.pendingSquares.length; ++aP) {
                this.pendingSquares[aP].terrainLOD = LODLevel.NONE;
            }
            this.levelChanged = false;
        }
        this.staticIcons.length = 0;
        for (let aY = 0; aY < aE.length; aY++) {
            const aN = aE[aY].grid;
            if (aN.level !== centre.level) {
                continue;
            }
            let aM = false;
            if (
                aN.x >= this.minTileX &&
                aN.x <= this.maxTileX &&
                aN.z >= this.minTileZ &&
                aN.z <= this.maxTileZ &&
                world.getSquare(Math.floor(aN.x / MapConstants.TILES_PER_SQUARE), Math.floor(aN.z / MapConstants.TILES_PER_SQUARE)) !==
                    undefined
            ) {
                aM = true;
            } else {
                aH = this.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, aE[aY].mapElementId);
                const aL = aH.getPolygon();
                if (aL !== undefined) {
                    if (
                        aN.x + aL.maxTileX < this.minTileX ||
                        aN.x + aL.minTileX > this.maxTileX ||
                        aN.z + aL.maxTileZ < this.minTileZ ||
                        aN.z + aL.minTileX > this.maxTileZ
                    ) {
                        continue;
                    }
                    aM = true;
                }
            }
            if (aM) {
                this.staticIcons.push({
                    mapElementId: aE[aY].mapElementId,
                    fineX: aN.x * MapConstants.FINE_PER_TILE,
                    fineZ: aN.z * MapConstants.FINE_PER_TILE
                });
            }
        }
        this.needsRefresh = false;
        this.needsSquareUpdate = true;
        if (this.mapCentre === undefined) {
            this.mapCentre = new CoordFine(centre);
        } else {
            this.mapCentre.set(centre);
        }
    }

    private updateSquares(world: World, centre: CoordFine, previous: CoordFine) {
        if (ShaderManager.isWarmingUp() || ShaderManager.hasDeferredShaders()) {
            return true;
        }
        this.bindMapBuffer(world, this.mapCentre);
        const effectState = EffectManager.getEffectState();
        EffectManager.member1267(EffectManager.member1265());
        const aJ = effectState.member1020();
        effectState.member1022();
        this.renderer.guiManager.member3778(this.renderer.guiManager.member3783, this.textureSize, this.textureSize);
        this.needsSquareUpdate = this.pendingSquares.length > this.squaresPerFrame;
        this.visibleIcons.length = 0;
        this.visibleIcons.push.apply(this.visibleIcons, this.staticIcons);
        for (let aI = 0; aI < Math.min(this.pendingSquares.length, this.squaresPerFrame); ++aI) {
            const aH = this.pendingSquares.shift();
            if (!this.drawSquare(world, aH, centre)) {
                this.needsSquareUpdate = true;
                this.pendingSquares.push(aH);
            } else {
                this.drawnSquares.push(aH);
            }
        }
        for (let aI = 0; aI < this.pendingSquares.length; ++aI) {
            if (this.pendingSquares[aI].icons !== undefined) {
                this.visibleIcons.push.apply(this.visibleIcons, this.pendingSquares[aI].icons);
            }
        }
        for (let aI = 0; aI < this.drawnSquares.length; ++aI) {
            if (this.drawnSquares[aI].icons !== undefined) {
                this.visibleIcons.push.apply(this.visibleIcons, this.drawnSquares[aI].icons);
            }
        }
        this.renderer.guiManager.member1630();
        this.renderer.bindOnscreenFramebuffer(null);
        if (aJ) {
            effectState.member1021();
        }
        EffectManager.member1267(effectState);
        if (!this.needsSquareUpdate) {
            if (this.previousCentre === undefined) {
                this.previousCentre = new CoordFine(previous);
            } else {
                this.previousCentre.set(previous);
            }
        }
    }

    private invalidateAdjacentSquares(squareX: number, squareZ: number) {
        this.pendingSquares.push.apply(this.pendingSquares, this.drawnSquares);
        this.drawnSquares.length = 0;
        for (let index = 0; index < this.pendingSquares.length; ++index) {
            const square = this.pendingSquares[index];
            if (Math.abs(square.squareX - squareX) + Math.abs(square.squareZ - squareZ) <= 1) {
                square.waterLOD = LODLevel.NONE;
                if (square.locationLODs !== undefined) {
                    for (let tile = 0; tile != square.locationLODs.length; ++tile) {
                        square.locationLODs[tile] = LODLevel.NONE;
                    }
                }
            }
        }
    }

    private drawSquare(world: World, entry: MiniMapSquare, centre: CoordFine) {
        let bl: number;

        let aV = true;
        const squareX = entry.squareX;
        const squareZ = entry.squareZ;
        const square = world.getSquare(squareX, squareZ);
        if (square === undefined) {
            return false;
        }
        const terrain = square.getTerrain();
        if (terrain !== null) {
            const a5 = entry.terrainLOD > terrain.getBuiltLOD();
            if (a5) {
                this.renderer.enableDepthMask();
                terrain.member4201(this.viewTransforms, terrain.getNode().getWorldTransform(), undefined);
                this.renderer.disableDepthMask();
                entry.terrainLOD = terrain.getBuiltLOD();
                this.invalidateAdjacentSquares(squareX, squareZ);
            }
            if (!terrain.isLODCurrent()) {
                aV = false;
            }
        } else {
            return false;
        }
        if (entry.terrainLOD < LODLevel.NONE) {
            const waterContainer = square.getWaterContainer();
            if (waterContainer !== null) {
                if (entry.waterLOD > waterContainer.getBuiltLOD()) {
                    this.renderer.disableDepth();
                    waterContainer.member4201(this.viewTransforms, waterContainer.getNode().getWorldTransform());
                    this.renderer.enableDepth();
                    entry.waterLOD = waterContainer.getBuiltLOD();
                    if (entry.locationLODs !== undefined) {
                        for (bl = 0; bl != entry.locationLODs.length; ++bl) {
                            entry.locationLODs[bl] = LODLevel.NONE;
                        }
                    }
                }
                if (entry.waterLOD === LODLevel.NONE || !terrain.isLODCurrent()) {
                    aV = false;
                }
            } else if (square.member4716()) {
                aV = false;
            }
        }
        if (entry.terrainLOD < LODLevel.NONE && entry.terrainLOD <= LODConstants.member4687()) {
            const a0 = world.getLinkMap();
            const aW = square.member4718();
            entry.icons.length = 0;
            if (square.locationContainers !== null) {
                for (bl = 0; bl < square.locationContainers.length; bl++) {
                    for (let bb = 0; bb < square.locationContainers[bl].length; bb++) {
                        if (square.locationContainers[bl][bb] === null) {
                            return false;
                        }
                        if (square.locationContainers[bl][bb].changedLocations.length > 0) {
                            if (
                                !this.collectLocationIcons(square.locationContainers[bl][bb].changedLocations, entry, squareX, squareZ, a0)
                            ) {
                                return false;
                            }
                        }
                    }
                }
            }
            if (aW === null) {
                return false;
            }
            if (!aW.hasLocations()) {
                return false;
            }
            const a6 = aW.getLocations();
            if (a6 === null) {
                return false;
            }
            if (entry.locationLODs === undefined) {
                entry.locationLODs = new Int8Array(MapConstants.TILES_PER_SQUARE * MapConstants.TILES_PER_SQUARE);
                for (bl = 0; bl != entry.locationLODs.length; ++bl) {
                    entry.locationLODs[bl] = LODLevel.NONE;
                }
            }
            let locationNodes = 0;
            for (let bj = 0; bj < a6.length; bj++) {
                const aU = a6[bj];
                const aS = aU.x + squareX * MapConstants.TILES_PER_SQUARE;
                const aQ = aU.z + squareZ * MapConstants.TILES_PER_SQUARE;
                const mapElement = aU.config.getMapElement();
                if (mapElement !== -1) {
                    const be = aU.x + squareX * MapConstants.TILES_PER_SQUARE;
                    const a8 = aU.z + squareZ * MapConstants.TILES_PER_SQUARE;
                    if (
                        be >= this.minTileX &&
                        be <= this.maxTileX &&
                        a8 >= this.minTileZ &&
                        a8 <= this.maxTileZ &&
                        aU.level === centre.level
                    ) {
                        entry.icons.push({
                            mapElementId: mapElement,
                            fineX: be * MapConstants.FINE_PER_TILE,
                            fineZ: a8 * MapConstants.FINE_PER_TILE
                        });
                    }
                }
                if (this.drawLocations) {
                    if (locationNodes < this.maxLocationNodes) {
                        const a9 = aS % MapConstants.TILES_PER_SQUARE;
                        const a7 = aQ % MapConstants.TILES_PER_SQUARE;
                        const locationContainer = square.getLocationContainer(a9, a7);
                        if (locationContainer !== undefined && locationContainer !== null) {
                            bl = a9 + a7 * MapConstants.TILES_PER_SQUARE;
                            if (locationContainer.isLODCurrent()) {
                                if (entry.locationLODs[bl] > locationContainer.getBuiltLOD()) {
                                    this.renderer.disableDepth();
                                    const node = locationContainer.getNode();
                                    const children = node.getChildren();
                                    if (children !== undefined) {
                                        let worldTransform = node.getWorldTransform();
                                        locationNodes += children.length;
                                        entry.locationLODs[bl] = locationContainer.getBuiltLOD();
                                        for (let aG = 0; aG < children.length; aG++) {
                                            worldTransform = node.getWorldTransform();
                                            const entity = children[aG].getEntity();
                                            if (entity instanceof Location || entity instanceof CombinedLocation) {
                                                if (entity instanceof Location && entity.localTileX !== undefined) {
                                                    const aN = mat4.create();
                                                    mat4.set(worldTransform, aN);
                                                    if (entity.getBaseConfig() === null) {
                                                        return false;
                                                    }
                                                    const aJ = entity.getBaseConfig().getLocWidth(entity.angle) * MapConstants.FINE_PER_TILE;
                                                    const aE = entity.getBaseConfig().getLocLength(entity.angle) * MapConstants.FINE_PER_TILE;
                                                    aN[12] += entity.localTileX * MapConstants.FINE_PER_TILE + aJ / 2;
                                                    aN[14] += entity.localTileZ * MapConstants.FINE_PER_TILE + aE / 2;
                                                    entity.member4193(
                                                        0,
                                                        aN,
                                                        this.viewTransforms.viewMatrix,
                                                        this.viewTransforms.projectionMatrix,
                                                        0,
                                                        this.centre.level
                                                    );
                                                    entity.member4201(this.viewTransforms, aN, 0, 0);
                                                } else {
                                                    entity.member4193(
                                                        0,
                                                        worldTransform,
                                                        this.viewTransforms.viewMatrix,
                                                        this.viewTransforms.projectionMatrix,
                                                        0,
                                                        this.centre.level
                                                    );
                                                    entity.member4201(this.viewTransforms, worldTransform, 0, 0);
                                                }
                                            }
                                        }
                                        if (locationNodes >= this.maxLocationNodes) {
                                            aV = false;
                                        }
                                    }
                                    this.renderer.enableDepth();
                                }
                            } else {
                                aV = false;
                                this.renderer.enableDepth();
                            }
                        } else {
                            aV = false;
                        }
                    } else {
                        aV = false;
                    }
                } else {
                    if (aU.level !== centre.level || !a0.isVisibleFrom(centre.level, aU.level, aS, aQ)) {
                        continue;
                    }
                    const msi = aU.config.getMSI();
                    if (msi !== -1) {
                        const configType = this.configProvider.getConfigType(Js5ConfigGroup.MSITYPE.groupId, msi);
                        if (configType === null) {
                            aV = false;
                        }
                        let a4 = 0;
                        if (aU.config.getMSIRotate()) {
                            a4 = (aU.angle + aU.config.getMSIAngle()) & 3;
                        }
                        const aZ = configType.getTexture(this.renderer, a4, aU.config.getMSIMirror());
                        if (aZ === null) {
                            aV = false;
                        } else if (aZ !== undefined) {
                            let aR = configType.tint;
                            if (aR === undefined || aR === 0) {
                                aR = 4294967295;
                            } else {
                                aR = (aR << 8) | 255;
                            }
                            this.renderer.guiManager.member3776(
                                this.drawPosition,
                                aZ.getWidth(),
                                aZ.getHeight(),
                                this.mapProjection,
                                this.viewTransforms.viewMatrix,
                                aR,
                                0,
                                0,
                                1,
                                1,
                                aZ,
                                false
                            );
                        }
                    }
                }
                if (aU.level !== centre.level || !a0.isVisibleFrom(centre.level, aU.level, aS, aQ)) {
                    continue;
                }
                if (aU.config.getMSI() !== -1) {
                    continue;
                }
                this.drawPosition[0] = aS * MapConstants.FINE_PER_TILE;
                this.drawPosition[2] = aQ * MapConstants.FINE_PER_TILE;
                let aY = 4294967295;
                if (aU.config.getActive()) {
                    aY = 4278190335;
                }
                if (aU.shape === LocShape.WALL_STRAIGHT || aU.shape === LocShape.WALL_L) {
                    if (aU.angle === 0) {
                        this.lineEnd[0] = this.drawPosition[0];
                        this.lineEnd[2] = this.drawPosition[2] + MapConstants.FINE_PER_TILE;
                    } else if (aU.angle === 1) {
                        this.lineEnd[0] = this.drawPosition[0] + MapConstants.FINE_PER_TILE;
                        this.lineEnd[2] = this.drawPosition[2] = this.drawPosition[2] + MapConstants.FINE_PER_TILE;
                    } else if (aU.angle === 2) {
                        this.lineEnd[0] = this.drawPosition[0] = this.drawPosition[0] + MapConstants.FINE_PER_TILE;
                        this.lineEnd[2] = this.drawPosition[2] + MapConstants.FINE_PER_TILE;
                    } else if (aU.angle === 3) {
                        this.lineEnd[0] = this.drawPosition[0] + MapConstants.FINE_PER_TILE;
                        this.lineEnd[2] = this.drawPosition[2];
                    }
                    this.renderer.guiManager.member3777(
                        this.drawPosition,
                        this.lineEnd,
                        1,
                        this.mapProjection,
                        this.viewTransforms.viewMatrix,
                        aY,
                        false
                    );
                }
                if (aU.shape === LocShape.WALL_SQUARECORNER) {
                    if (aU.angle === 0) {
                        this.lineEnd[0] = this.drawPosition[0];
                        this.lineEnd[2] = this.drawPosition[2];
                    } else if (aU.angle === 1) {
                        this.lineEnd[0] = this.drawPosition[0] = this.drawPosition[0] + MapConstants.FINE_PER_TILE;
                        this.lineEnd[2] = this.drawPosition[2];
                    } else if (aU.angle === 2) {
                        this.lineEnd[0] = this.drawPosition[0] = this.drawPosition[0] + MapConstants.FINE_PER_TILE;
                        this.lineEnd[2] = this.drawPosition[2] = this.drawPosition[2] + MapConstants.FINE_PER_TILE;
                    } else if (aU.angle === 3) {
                        this.lineEnd[0] = this.drawPosition[0];
                        this.lineEnd[2] = this.drawPosition[2] = this.drawPosition[2] + MapConstants.FINE_PER_TILE;
                    }
                    this.renderer.guiManager.member3777(
                        this.drawPosition,
                        this.lineEnd,
                        1,
                        this.mapProjection,
                        this.viewTransforms.viewMatrix,
                        aY,
                        false
                    );
                }
                if (aU.shape === LocShape.WALL_DIAGONAL) {
                    if (aU.angle === 0 || aU.angle === 2) {
                        this.lineEnd[0] = this.drawPosition[0] + MapConstants.FINE_PER_TILE;
                        this.lineEnd[2] = this.drawPosition[2] + MapConstants.FINE_PER_TILE;
                    } else {
                        this.lineEnd[0] = this.drawPosition[0] + MapConstants.FINE_PER_TILE;
                        this.lineEnd[2] = this.drawPosition[2];
                        this.drawPosition[2] += MapConstants.FINE_PER_TILE;
                    }
                    this.renderer.guiManager.member3777(
                        this.drawPosition,
                        this.lineEnd,
                        1,
                        this.mapProjection,
                        this.viewTransforms.viewMatrix,
                        aY,
                        false
                    );
                }
            }
        }
        return aV;
    }

    private collectLocationIcons(locations: Location[], square: MiniMapSquare, tileX: number, tileZ: number, linkMap: LinkMap) {
        for (let aK = 0; aK < locations.length; aK++) {
            const aL = locations[aK];
            if (aL.config === null) {
                return false;
            }
            if (aL.config === undefined) {
                continue;
            }
            const mapElement = aL.config.getMapElement();
            if (mapElement !== -1) {
                const aI = aL.coord.x;
                const aH = aL.coord.z;
                if (aI >= this.minTileX && aI <= this.maxTileX && aH >= this.minTileZ && aH <= this.maxTileZ) {
                    square.icons.push({
                        mapElementId: mapElement,
                        fineX: aI * MapConstants.FINE_PER_TILE,
                        fineZ: aH * MapConstants.FINE_PER_TILE
                    });
                }
            }
        }
        return true;
    }

    private drawOverlay(world: World, centre: CoordFine, rotation: number, scale: number, overlay?: DrawOverlay) {
        this.renderer.bindOnscreenFramebuffer(this.outputBuffer);
        this.renderer.setViewport(0, 0, this.width, this.height);
        this.renderer.setClipping(0, 0, this.width, this.height);
        this.renderer.gl.clearColor(0, 0, 0, 0);
        this.renderer.gl.clear(this.renderer.gl.COLOR_BUFFER_BIT | this.renderer.gl.DEPTH_BUFFER_BIT);
        this.renderer.guiManager.member3778(this.renderer.guiManager.member3783, this.width, this.height);
        const mapOffsetX = ((centre.position[0] - this.mapCentre.position[0]) / MapConstants.FINE_PER_TILE) * this.pixelsPerTile;
        const mapOffsetY = ((this.mapCentre.position[2] - centre.position[2]) / MapConstants.FINE_PER_TILE) * this.pixelsPerTile;
        const left = (this.width / 2 - this.textureSize / 2 - mapOffsetX) * scale;
        const top = (this.height / 2 - this.textureSize / 2 - mapOffsetY) * scale;
        const right = (this.width / 2 + this.textureSize / 2 - mapOffsetX) * scale;
        const bottom = (this.height / 2 + this.textureSize / 2 - mapOffsetY) * scale;
        this.renderer.guiManager.member3775(
            left,
            top,
            right,
            bottom,
            4294967295,
            0,
            0,
            1,
            1,
            this.mapBuffer.getColorTexture(),
            true,
            -rotation,
            this.width / 2,
            this.height / 2
        );
        const aU = ((this.width / this.pixelsPerTile) * MapConstants.FINE_PER_TILE) / 2;
        const aT = ((this.height / this.pixelsPerTile) * MapConstants.FINE_PER_TILE) / 2;
        mat4.ortho(-aU, aU, aT, -aT, MapConstants.FINE_PER_TILE, MapConstants.FINE_PER_SQUARE, this.viewTransforms.projectionMatrix);
        quat4.fromAngleAxis(this.xAxis, -Math.PI / 2, this.cameraRotation);
        this.camera.setOrientation(this.cameraRotation);
        quat4.fromAngleAxis(this.zAxis, rotation, this.cameraRotation);
        this.camera.rotate(this.cameraRotation);
        centre.position[1] += MapConstants.FINE_PER_SQUARE / 2;
        this.camera.setPosition(centre.position);
        this.camera.getViewMatrix(this.viewTransforms.viewMatrix);
        this.camera.getViewDirection(this.viewTransforms.member3435);
        const aG = this.width * (MapConstants.FINE_PER_TILE * this.pixelsPerTile);
        const aX = this.height * (MapConstants.FINE_PER_TILE * this.pixelsPerTile);
        const aS = centre.position[0] - aG;
        const aD = centre.position[0] + aG;
        const aW = centre.position[2] - aX;
        const aH = centre.position[2] + aX;
        mat4.multiply(this.viewTransforms.projectionMatrix, this.viewTransforms.viewMatrix, this.viewProjection);
        for (let aL = 0; aL < this.visibleIcons.length; aL++) {
            const aF = this.visibleIcons[aL];
            if (aF.fineX >= aS && aF.fineX < aD) {
                if (aF.fineZ >= aW && aF.fineZ < aH) {
                    this.drawMapElement(
                        aF.mapElementId,
                        aF.fineX + MapConstants.FINE_PER_TILE / 2,
                        aF.fineZ + MapConstants.FINE_PER_TILE / 2
                    );
                }
            }
        }
        if (overlay !== undefined) {
            overlay(this, centre);
        }
        this.renderer.guiManager.member1630();
        this.renderer.bindOnscreenFramebuffer(null);
    }

    private drawPolygon(polygon: MapPolygon, fineX: number, fineZ: number) {
        this.polygonPoints.length = polygon.vertices.length;
        for (let aD = 0; aD < this.polygonPoints.length; aD += 2) {
            this.project(polygon.vertices[aD] + fineX, polygon.vertices[aD + 1] + fineZ, this.viewProjection);
            this.polygonPoints[aD] = this.screenPosition.x;
            this.polygonPoints[aD + 1] = this.screenPosition.y;
        }
        this.renderer.guiManager.member3768(this.polygonPoints, polygon.triangleIndices, polygon.fillColour, false);
        for (let aD = 0; aD < this.polygonPoints.length - 2; aD += 2) {
            this.renderer.guiManager.member3773(
                this.polygonPoints[aD],
                this.polygonPoints[aD + 1],
                this.polygonPoints[aD + 2],
                this.polygonPoints[aD + 3],
                1,
                polygon.edgeColours[polygon.edgeColourIndices[aD / 2]],
                false
            );
        }
        this.renderer.guiManager.member3773(
            this.polygonPoints[this.polygonPoints.length - 2],
            this.polygonPoints[this.polygonPoints.length - 1],
            this.polygonPoints[0],
            this.polygonPoints[1],
            1,
            polygon.edgeColours[polygon.edgeColourIndices[this.polygonPoints.length / 2 - 1]],
            false
        );
    }

    private project(fineX: number, fineZ: number, matrix: Float32Array) {
        this.clipPosition[0] = matrix[0] * fineX + matrix[8] * fineZ + matrix[12];
        this.clipPosition[1] = matrix[1] * fineX + matrix[9] * fineZ + matrix[13];
        this.clipPosition[3] = matrix[3] * fineX + matrix[11] * fineZ + matrix[15];
        this.screenPosition.x = ((this.clipPosition[0] / this.clipPosition[3] + 1) * this.width) / 2;
        this.screenPosition.y = ((this.clipPosition[1] / this.clipPosition[3] + 1) * this.height) / 2;
    }
}
