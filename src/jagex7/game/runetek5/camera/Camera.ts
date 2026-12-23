// 858 bootstrap.bmo (module 579)
import { CameraBase } from '../../../graphics/view/CameraBase';
import { CameraState } from './CameraState';
import { quat4 } from '../../../glMatrix/quat4';
import { CoordFine } from '../../shared/movement/CoordFine';
import { mat4 } from '../../../glMatrix/mat4';
import { CameraMovement } from './CameraMovement';
import { PositionMode } from './PositionMode';
import { CameraHelpers } from './CameraHelpers';
import { CameraControlMode } from './CameraControlMode';
import { LookatMode } from './LookatMode';
import { LookatPoint } from './lookat/LookatPoint';
import { LookatEntity } from './lookat/LookatEntity';
import { LookatSpline } from './lookat/LookatSpline';
import { SplineMovement } from './SplineMovement';
import { LookatOrientation } from './lookat/LookatOrientation';
import { LookatSplineMatchPosition } from './lookat/LookatSplineMatchPosition';
import { PositionPoint } from './position/PositionPoint';
import { PositionEntity } from './position/PositionEntity';
import { PositionSpline } from './position/PositionSpline';
import { MapConstants } from '../../../constants/MapConstants';
import { vec3 } from '../../../glMatrix/vec3';
import { LODConstants } from '../lod/LODConstants';
import { LegacyCameraMovement } from './LegacyCameraMovement';
import { DeceleratingMovement } from './DeceleratingMovement';
import { CameraUpdateFlags } from './CameraUpdateFlags';
import { CameraEffectType } from './effects/CameraEffectType';
import { Shake } from './effects/Shake';
import { ZTilt } from './effects/ZTilt';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import type { Entity } from '../scene/Entity';
import type { HeightMap } from '../scene/HeightMap';
import type { LinkMap } from '../scene/LinkMap';
import type { BSplineCubic } from './spline/BSplineCubic';

export type Vector = Float32Array | Float64Array | number[];
type Spline = BSplineCubic;
type TerrainHeights = HeightMap | undefined;
type TileLinks = LinkMap | undefined;

interface CameraEffect {
    getEffectType(): number;
    getEffectId(): number;
    update(delta: number): void;
    apply(matrix: Float32Array): void;
    decode?(packet: Packet): void;
    setAngle?(angle: number): void;
}

interface Controller {
    ready(): boolean;
    decode(packet: Packet, client: typeof Client): void;
    bindLocalPlayer?(client: typeof Client): void;
    addPath?(path: Spline, offset: number): void;
    setSpeeds?(start: number, end: number): void;
    update?(delta: number, maxSpeed: Vector, acceleration: Vector): void;
}

export interface LookatTarget {
    entity: Entity;
    offset: Vector;
    rotateWithEntity: boolean;
}

export interface PositionTarget extends LookatTarget {
    rotation: Vector;
    distance: number;
}

interface LookatController extends Controller {
    getLookatAnchor(out: Vector): void;
    getLookatMotion?(): { lookatPosition: Vector; lookatTarget: Vector; velocity: Vector } | undefined;
    getLookatPosition(out: Vector): void;
    getLookatTarget?(out: Vector): void;
    getLookatCoord?(out: CoordFine): void;
    getRoll(): number;
    getLookatOffset?(out: Vector): void;
    getLookatEntity?(): Entity;
    setLookatEntity?(target: LookatTarget): void;
    setLookatPoint?(point: CoordFine): void;
    getOrientation?(): Vector;
    setStrafeDelta?(x: number): void;
    setForwardDelta?(z: number): void;
    setLookatAnchor?(position: Vector): void;
    setYawDelta?(yaw: number): void;
    setPitchDelta?(pitch: number): void;
    setDirection?(x: number, y: number, z: number): void;
    setMovementBounds?(origin: Vector, left: number, right: number, back: number, front: number, bottom: number, top: number): void;
    service?(): boolean;
}

interface PositionController extends Controller {
    getPosition(out: Vector): void;
    getPositionCoord?(out: CoordFine): void;
    isPitchConstrained?(): boolean;
    enablePitchConstraint?(): void;
    disablePitchConstraint?(): void;
    getOffset?(out: Vector): void;
    setOffset?(offset: Vector): void;
    getRotationQuat?(out: Vector, angles?: Vector): void;
    setRotationQuat?(rotation: ArrayLike<number>, pitch?: number, yaw?: number): void;
    getPositionAnchor(out: Vector): void;
    setPositionAnchor?(position: Vector): void;
    setPositionEntity?(target: PositionTarget): void;
    getPositionEntity?(): Entity;
    getPositionMotion?(interpolation?: number): { position: Vector; positionTarget: Vector; velocity: Vector } | undefined;
    getPositionTarget?(out: Vector): void;
    rotateBy?(rotation: Vector): void;
    adjustForTerrain?(heightMap: TerrainHeights, linkMap: TileLinks, collideTerrain: boolean, collideObjects: boolean): void;
    getOrbitYaw?(angles?: Vector): number;
    setTerrainCollision?(enabled: boolean): void;
    isSplineFinished?(): boolean;
    setDestination?(coord: CoordFine): void;
}

export class Camera extends CameraBase {
    private state: number;

    private readonly rotationScratch: Float32Array<ArrayBuffer>;
    private readonly pitchRotation: Float32Array<ArrayBuffer>;
    private readonly scratch: Float64Array<ArrayBuffer>;
    private readonly position: Float64Array<ArrayBuffer>;
    private readonly targetVector: Float64Array<ArrayBuffer>;
    private readonly eyeVector: Float64Array<ArrayBuffer>;
    private readonly coordFine: CoordFine;
    private readonly translationMatrix: Float32Array<ArrayBuffer>;
    private readonly flipZ: Float32Array<ArrayBuffer>;
    private readonly axisX: number[] = [1, 0, 0];
    private readonly axisY: number[] = [0, 1, 0];
    private readonly axisZ: number[] = [0, 0, 1];
    private readonly identityRotation: number[] = [0, 0, 0, 1];

    private clientControlled: boolean;
    private controlMode: number;
    private lookatMode: number | undefined;
    private lookat: LookatController | undefined;
    private positionMode: number | undefined;
    private eye: PositionController | undefined;
    private savedEye: PositionController | undefined;
    private savedLookat: LookatController | undefined;
    private transitionPosition: Float32Array | Float64Array | undefined;
    private transitionLookat: Float32Array | Float64Array | undefined;
    private splineFinished: boolean;

    private readonly effects: CameraEffect[];

    private effectId: number;
    private collideObjects: boolean;
    private collideTerrain: boolean;
    private movementMode: number;
    private positionInterpolation: number;
    private trailDistance: number;
    private trailScale: number;

    private readonly DEFAULT_FAR_SNAP: number;

    private farSnap: number;

    private readonly DEFAULT_NEAR_SNAP: number;

    private nearSnap: number;

    private readonly DEFAULT_SPRING_SNAP: number;

    private springSnap: number;

    private readonly lookatMaxSpeed: Float32Array<ArrayBuffer>;
    private readonly positionMaxSpeed: Float32Array<ArrayBuffer>;
    private readonly lookatAcceleration: Float32Array<ArrayBuffer>;
    private readonly positionAcceleration: Float32Array<ArrayBuffer>;
    private readonly lookatStiffness: Float32Array<ArrayBuffer>;
    private readonly positionStiffness: Float32Array<ArrayBuffer>;

    private lookatDamping: number | undefined;
    private positionDamping: number | undefined;
    private lookatSpeed: number;
    private positionSpeed: number;
    private lookatRate: number;
    private positionRate: number;

    private readonly DEFAULT_DURATION: number;

    private lookatDuration: number;
    private positionDuration: number;
    private lookatStartCycle: number;
    private positionStartCycle: number;
    private transitioning: boolean;
    private lowFov: number;
    private highFov: number;
    private verticalFov: number;
    private horizontalFov: number;
    private minVerticalFov: number | undefined;
    private maxVerticalFov: number | undefined;
    private minHorizontalFov: number | undefined;
    private maxHorizontalFov: number | undefined;

    private readonly viewport: { width: number; height: number };

    private verticalAngle: number;
    private horizontalAngle: number;
    private nearPlane: number;
    private distanceForLOD: number;
    private lodDirty: boolean;
    private lastCycle: number;
    private followHeight: number;
    private followDistance: number;
    private followLookatOffset: number[];
    private followPositionOffset: number[];

    private readonly defaultRotation: Float32Array<ArrayBuffer>;

    private lowZoom: number;
    private highZoom: number;

    private readonly zoomOffset: Float32Array<ArrayBuffer>;
    private readonly ROTATION_SCALE: number;
    private readonly PITCH_STEP: number;
    private readonly YAW_STEP: number;

    private pitchSpeed: number;
    private yawSpeed: number;
    private pitchInput: boolean;
    private yawInput: boolean;
    private orientationChanged: boolean;

    constructor(options?: { followMode?: boolean }) {
        super();
        this.state = CameraState.SCRIPTED;
        this.rotationScratch = quat4.create();
        this.pitchRotation = quat4.create();
        this.scratch = new Float64Array(3);
        this.position = new Float64Array(3);
        this.targetVector = new Float64Array(3);
        this.eyeVector = new Float64Array(3);
        this.coordFine = new CoordFine();
        this.translationMatrix = mat4.identity();
        this.flipZ = new Float32Array([1, 1, -1]);
        const initialAcceleration = [CameraMovement.INSTANT, 0, 0];
        this.clientControlled = true;
        this.controlMode = CameraControlMode.member8860;
        this.splineFinished = false;
        this.effects = [];
        this.effectId = 0;
        this.collideObjects = true;
        this.collideTerrain = true;
        this.movementMode = CameraMovement.LOCAL_ACCELERATION;
        this.positionInterpolation = 0.05;
        this.trailDistance = 0;
        this.trailScale = 1;
        this.DEFAULT_FAR_SNAP = 10 * MapConstants.FINE_PER_TILE;
        this.farSnap = this.DEFAULT_FAR_SNAP;
        this.DEFAULT_NEAR_SNAP = 10;
        this.nearSnap = this.DEFAULT_NEAR_SNAP;
        this.DEFAULT_SPRING_SNAP = 1;
        this.springSnap = this.DEFAULT_SPRING_SNAP;
        this.lookatMaxSpeed = vec3.create();
        this.positionMaxSpeed = vec3.create();
        this.lookatAcceleration = vec3.create();
        vec3.set(initialAcceleration, this.lookatAcceleration);
        this.positionAcceleration = vec3.create();
        vec3.set(initialAcceleration, this.positionAcceleration);
        this.lookatStiffness = vec3.create();
        this.positionStiffness = vec3.create();
        this.lookatSpeed = 0;
        this.positionSpeed = 0;
        this.lookatRate = 0;
        this.positionRate = 0;
        this.DEFAULT_DURATION = 100;
        this.lookatDuration = this.DEFAULT_DURATION;
        this.positionDuration = this.DEFAULT_DURATION;
        this.lookatStartCycle = 0;
        this.positionStartCycle = 0;
        this.transitioning = false;
        this.lowFov = CameraHelpers.DEFAULT_VERTICAL_FOV;
        this.highFov = CameraHelpers.DEFAULT_VERTICAL_FOV;
        this.verticalFov = CameraHelpers.DEFAULT_VERTICAL_FOV;
        this.horizontalFov = CameraHelpers.DEFAULT_HORIZONTAL_FOV;
        this.viewport = {
            width: 0,
            height: 0
        };
        this.verticalAngle = (2 * CameraHelpers.DEFAULT_VERTICAL_FOV * Math.PI) / 180;
        this.horizontalAngle = (2 * CameraHelpers.DEFAULT_HORIZONTAL_FOV * Math.PI) / 180;
        this.nearPlane = CameraHelpers.DEFAULT_NEAR;
        this.lodDirty = true;
        this.lastCycle = -1;
        this.followHeight = 400;
        this.followDistance = -4500;
        this.followLookatOffset = [0, this.followHeight, 0];
        this.followPositionOffset = [0, this.followHeight, this.followDistance];
        this.defaultRotation = quat4.create();
        quat4.fromAngleAxis(this.axisX, Math.PI / 4, this.defaultRotation);
        this.lowZoom = 256;
        this.highZoom = 320;
        this.zoomOffset = vec3.create();
        this.ROTATION_SCALE = 600;
        this.PITCH_STEP = 12;
        this.YAW_STEP = 24;
        this.pitchSpeed = 0;
        this.yawSpeed = 0;
        this.pitchInput = false;
        this.yawInput = false;
        this.orientationChanged = true;
        if (options !== undefined && options.followMode !== undefined) {
            this.state = CameraState.FOLLOW;
        }
    }

    getCameraState() {
        return this.state;
    }

    isPitchConstrained() {
        return this.positionMode === PositionMode.ENTITY && this.eye.isPitchConstrained();
    }

    enablePitchConstraint() {
        if (this.positionMode !== PositionMode.ENTITY) {
            return;
        }
        this.eye.enablePitchConstraint();
        CameraHelpers.buildRotation(256, 0, 0, this.rotationScratch);
        this.eye.setRotationQuat(this.rotationScratch);
    }

    disablePitchConstraint() {
        if (this.positionMode !== PositionMode.ENTITY) {
            return;
        }
        this.eye.disablePitchConstraint();
    }

    isClientControlled() {
        return this.clientControlled;
    }

    setClientControlled(enabled: boolean) {
        this.clientControlled = enabled;
    }

    getControlMode() {
        return this.controlMode;
    }

    setControlMode(mode: number) {
        if (mode !== CameraControlMode.member8860) {
            throw new Error('1224 ');
        }
        this.controlMode = mode;
    }

    getLookatController() {
        return this.lookat;
    }

    getPositionController() {
        return this.eye;
    }

    getLookatMode() {
        return this.lookatMode;
    }

    getPositionMode() {
        return this.positionMode;
    }

    consumeSplineFinished() {
        const finished = this.splineFinished;
        this.splineFinished = false;
        return finished;
    }

    getEffect(id: number): CameraEffect | undefined {
        return this.effects[id];
    }

    nextEffectId() {
        this.effectId++;
        if (this.effectId === 126) {
            this.effectId = 0;
        }
        return this.effectId;
    }

    setCollision(objects: boolean, terrain: boolean) {
        this.collideObjects = objects;
        this.collideTerrain = terrain;
    }

    getMovementMode() {
        return this.movementMode;
    }

    setTrail(distance: number, scale: number) {
        this.trailDistance = distance;
        this.trailScale = scale;
    }

    setSnapDistances(far: number, near: number, spring: number) {
        this.farSnap = far;
        this.nearSnap = near;
        this.springSnap = spring;
    }

    resetSnapDistances() {
        this.farSnap = this.DEFAULT_FAR_SNAP;
        this.nearSnap = this.DEFAULT_NEAR_SNAP;
        this.springSnap = this.DEFAULT_SPRING_SNAP;
    }

    setFovRange(low: number, high: number) {
        this.lowFov = low;
        this.highFov = high;
    }

    getLowFov() {
        return this.lowFov;
    }

    getHighFov() {
        return this.highFov;
    }

    setFovLimits(minY: number, maxY: number, minX: number, maxX: number) {
        if (minY === 0) {
            this.minVerticalFov = undefined;
            this.maxVerticalFov = undefined;
            this.minHorizontalFov = undefined;
            this.maxHorizontalFov = undefined;
        } else {
            this.minVerticalFov = minY;
            this.maxVerticalFov = maxY;
            this.minHorizontalFov = minX;
            this.maxHorizontalFov = maxX;
        }
    }

    getViewport() {
        return this.viewport;
    }

    setViewAngles(vertical: number, horizontal: number) {
        this.verticalAngle = vertical;
        this.horizontalAngle = horizontal;
    }

    getFieldOfView() {
        if (this.state === CameraState.SCRIPTED) {
            return (this.verticalAngle * 180) / Math.PI;
        } else {
            return this.verticalFov;
        }
    }

    getAspectRatio() {
        if (this.state === CameraState.SCRIPTED) {
            return Math.tan(this.horizontalAngle / 4) / Math.tan(this.verticalAngle / 4);
        } else {
            return this.horizontalFov / this.verticalFov;
        }
    }

    getNear() {
        return this.nearPlane;
    }

    setNear(distance: number) {
        this.nearPlane = distance;
        if (this.nearPlane < 1) {
            this.nearPlane = CameraHelpers.DEFAULT_NEAR;
        }
        this.lodDirty = true;
    }

    getDistanceForLOD() {
        if (this.lodDirty) {
            this.distanceForLOD = LODConstants.getDistanceForLOD();
            this.distanceForLOD = Math.min(this.distanceForLOD, this.nearPlane * CameraHelpers.LOD_SCALE + MapConstants.FINE_PER_TILE / 2);
            this.lodDirty = false;
        }
        return this.distanceForLOD;
    }

    invalidateLod() {
        this.lodDirty = true;
    }

    resetCycle() {
        this.lastCycle = -1;
    }

    update(cycle: number, heightMap: TerrainHeights, linkMap: TileLinks, height: number, width: number) {
        const delta = this.lastCycle === -1 ? 1 : cycle - this.lastCycle;
        this.lastCycle = cycle;
        let heightFactor = height - CameraHelpers.REFERENCE_HEIGHT;
        if (heightFactor < 0) {
            heightFactor = 0;
        }
        if (heightFactor > 100) {
            heightFactor = 100;
        }
        this.verticalFov = this.lowFov + ((this.highFov - this.lowFov) * heightFactor) / 100;
        this.horizontalFov = (this.verticalFov * width) / height;
        this.viewport.width = width;
        this.viewport.height = height;
        if (this.minVerticalFov !== undefined) {
            if (this.horizontalFov < this.minHorizontalFov) {
                this.horizontalFov = this.minHorizontalFov;
                this.verticalFov = (this.horizontalFov * height) / width;
                if (this.verticalFov > this.maxVerticalFov) {
                    this.verticalFov = this.maxVerticalFov;
                    this.viewport.height = (this.verticalFov * width) / this.horizontalFov;
                }
            }
            if (this.horizontalFov > this.maxHorizontalFov) {
                this.horizontalFov = this.maxHorizontalFov;
                this.verticalFov = (this.horizontalFov * height) / width;
                if (this.verticalFov < this.minVerticalFov) {
                    this.verticalFov = this.minVerticalFov;
                    this.viewport.width = (this.horizontalFov * height) / this.verticalFov;
                }
            }
        }
        if (!this.ready()) {
            quat4.set(this.identityRotation, this.rotationScratch);
        } else {
            this.lookat.getLookatPosition(this.targetVector);
            this.eye.getPosition(this.eyeVector);
            vec3.cross(this.targetVector, this.eyeVector, this.scratch);
            for (let index = 0; index < 3; index++) {
                this.rotationScratch[index] = this.scratch[index];
            }
            this.rotationScratch[3] =
                Math.sqrt(vec3.length(this.targetVector) * vec3.length(this.eyeVector)) + vec3.dot(this.targetVector, this.eyeVector);
            quat4.normalize(this.rotationScratch);
            if (quat4.member1359(this.rotationScratch) === 0) {
                this.rotationScratch[3] = 1;
            }
        }
        if (this.lookat !== undefined) {
            if (this.state === CameraState.SPLINE || this.lookat.setSpeeds !== undefined) {
                this.lookat.update(delta, this.lookatMaxSpeed, this.lookatAcceleration);
            } else {
                const targetMotion = this.lookat.getLookatMotion();
                if (targetMotion !== undefined) {
                    if (this.state === CameraState.LEGACY) {
                        if (this.eye !== undefined) {
                            const eyeMotion = this.eye.getPositionMotion(this.getPositionInterpolation());
                            if (eyeMotion !== undefined) {
                                LegacyCameraMovement.moveLookat(
                                    delta,
                                    eyeMotion.position,
                                    targetMotion.lookatPosition,
                                    targetMotion.lookatTarget,
                                    this.lookatSpeed,
                                    this.lookatRate
                                );
                            }
                            vec3.subtract(targetMotion.lookatPosition, eyeMotion.position, this.scratch);
                            let verticalDistance = -this.scratch[1];
                            const horizontalDistance = Math.sqrt(this.scratch[0] * this.scratch[0] + this.scratch[2] * this.scratch[2]);
                            const pitch = Math.atan(verticalDistance / horizontalDistance);
                            if (pitch < CameraHelpers.MIN_PITCH_RADIANS) {
                                verticalDistance = Math.tan(CameraHelpers.MIN_PITCH_RADIANS) * horizontalDistance;
                                targetMotion.lookatPosition[1] = eyeMotion.position[1] - verticalDistance;
                            } else if (pitch > CameraHelpers.MAX_PITCH_RADIANS) {
                                if (horizontalDistance === 0) {
                                    targetMotion.lookatPosition[2] =
                                        eyeMotion.position[2] + verticalDistance * Math.tan(Math.PI / 2 - CameraHelpers.MAX_PITCH_RADIANS);
                                } else {
                                    verticalDistance = Math.tan(CameraHelpers.MAX_PITCH_RADIANS) * horizontalDistance;
                                    targetMotion.lookatPosition[1] = eyeMotion.position[1] - verticalDistance;
                                }
                            }
                        }
                    } else if (this.state === CameraState.RETURN_TO_FOLLOW || this.transitioning) {
                        this.lookat.getLookatPosition(this.scratch);
                        this.lookat.getLookatTarget(this.position);
                        const complete = DeceleratingMovement.interpolate(
                            cycle - this.lookatStartCycle,
                            this.lookatDuration,
                            this.transitionLookat,
                            this.scratch,
                            this.position
                        );
                        this.lookat.getLookatOffset(this.position);
                        vec3.subtract(this.scratch, this.position, targetMotion.lookatPosition);
                        if (complete) {
                            this.transitionPosition = undefined;
                            this.transitionLookat = undefined;
                            this.transitioning = false;
                            if (this.state === CameraState.RETURN_TO_FOLLOW) {
                                this.state = CameraState.FOLLOW;
                            }
                        }
                    } else {
                        if (this.movementMode === CameraMovement.WORLD_ACCELERATION) {
                            CameraMovement.moveInWorldSpace(
                                delta,
                                targetMotion.lookatPosition,
                                targetMotion.lookatTarget,
                                targetMotion.velocity,
                                this.lookatAcceleration,
                                this.lookatMaxSpeed,
                                this.trailDistance,
                                this.trailScale,
                                this.farSnap,
                                this.nearSnap
                            );
                        }
                        if (this.movementMode === CameraMovement.LOCAL_ACCELERATION) {
                            CameraMovement.moveInCameraSpace(
                                delta,
                                targetMotion.lookatPosition,
                                this.rotationScratch,
                                targetMotion.lookatTarget,
                                targetMotion.velocity,
                                this.lookatAcceleration,
                                this.lookatMaxSpeed,
                                this.trailDistance,
                                this.trailScale,
                                this.farSnap,
                                this.nearSnap
                            );
                        }
                        if (this.movementMode === CameraMovement.SPRING) {
                            CameraMovement.moveWithSpring(
                                delta,
                                targetMotion.lookatPosition,
                                this.rotationScratch,
                                targetMotion.lookatTarget,
                                targetMotion.velocity,
                                this.lookatStiffness,
                                this.lookatDamping,
                                this.farSnap,
                                this.springSnap
                            );
                        }
                    }
                }
            }
        }
        if (this.eye !== undefined) {
            if (this.eye.adjustForTerrain !== undefined) {
                this.eye.adjustForTerrain(heightMap, linkMap, this.collideTerrain, this.collideObjects);
            }
            if (this.state === CameraState.SPLINE || this.eye.setSpeeds !== undefined) {
                this.eye.update(delta, this.positionMaxSpeed, this.positionAcceleration);
                if (this.eye.isSplineFinished()) {
                    this.splineFinished = true;
                }
            } else {
                this.applyRotation();
                const eyeMotion = this.eye.getPositionMotion(this.getPositionInterpolation());
                if (eyeMotion !== undefined) {
                    if (this.state === CameraState.LEGACY) {
                        LegacyCameraMovement.movePosition(
                            delta,
                            eyeMotion.position,
                            eyeMotion.positionTarget,
                            this.positionSpeed,
                            this.positionRate
                        );
                    } else if (this.state === CameraState.RETURN_TO_FOLLOW || this.transitioning) {
                        this.eye.getPosition(this.scratch);
                        this.eye.getPositionTarget(this.position);
                        const complete = DeceleratingMovement.interpolate(
                            cycle - this.positionStartCycle,
                            this.positionDuration,
                            this.transitionPosition,
                            this.scratch,
                            this.position
                        );
                        this.eye.getOffset(this.position);
                        this.eye.getRotationQuat(this.rotationScratch);
                        quat4.multiplyVec3(this.rotationScratch, this.position);
                        vec3.subtract(this.scratch, this.position, eyeMotion.position);
                        if (complete) {
                            this.transitionPosition = undefined;
                            this.transitionLookat = undefined;
                            this.transitioning = false;
                            if (this.state === CameraState.RETURN_TO_FOLLOW) {
                                this.state = CameraState.FOLLOW;
                            }
                        }
                    } else {
                        if (this.movementMode === CameraMovement.WORLD_ACCELERATION) {
                            CameraMovement.moveInWorldSpace(
                                delta,
                                eyeMotion.position,
                                eyeMotion.positionTarget,
                                eyeMotion.velocity,
                                this.positionAcceleration,
                                this.positionMaxSpeed,
                                this.trailDistance,
                                this.trailScale,
                                this.farSnap,
                                this.nearSnap
                            );
                        }
                        if (this.movementMode === CameraMovement.LOCAL_ACCELERATION) {
                            CameraMovement.moveInCameraSpace(
                                delta,
                                eyeMotion.position,
                                this.rotationScratch,
                                eyeMotion.positionTarget,
                                eyeMotion.velocity,
                                this.positionAcceleration,
                                this.positionMaxSpeed,
                                this.trailDistance,
                                this.trailScale,
                                this.farSnap,
                                this.nearSnap
                            );
                        }
                        if (this.movementMode === CameraMovement.SPRING) {
                            CameraMovement.moveWithSpring(
                                delta,
                                eyeMotion.position,
                                this.rotationScratch,
                                eyeMotion.positionTarget,
                                eyeMotion.velocity,
                                this.positionStiffness,
                                this.positionDamping,
                                this.farSnap,
                                this.springSnap
                            );
                        }
                    }
                }
                if (
                    this.state === CameraState.FOLLOW ||
                    this.state === CameraState.TRANSITION ||
                    this.state === CameraState.RETURN_TO_FOLLOW
                ) {
                    const zoom = this.lowZoom + ((this.highZoom - this.lowZoom) * heightFactor) / 100;
                    const scaledDistance = (this.followDistance * zoom) / 256;
                    vec3.set(this.followPositionOffset, this.zoomOffset);
                    this.zoomOffset[2] = scaledDistance;
                    this.eye.setOffset(this.zoomOffset);
                }
            }
        }
        for (let index = 0; index < this.effects.length; index++) {
            if (this.effects[index] !== undefined) {
                this.effects[index].update(delta);
            }
        }
    }

    getCameraPosition(out: Vector) {
        if (!this.eye.ready()) {
            throw new Error('1230 ');
        }
        this.eye.getPosition(out);
    }

    getPositionAnchor(out: Vector) {
        if (!this.eye.ready()) {
            throw new Error('1231 ');
        }
        this.eye.getPositionAnchor(out);
    }

    setPositionAnchor(anchor: Vector) {
        if (!this.eye.ready()) {
            throw new Error('1232 ');
        }
        this.eye.setPositionAnchor(anchor);
    }

    getPositionOffset(out: Vector) {
        if (!this.eye.ready()) {
            throw new Error('1233 ');
        }
        this.eye.getOffset(out);
    }

    getLookatPosition(out: Vector) {
        if (!this.lookat.ready()) {
            throw new Error('1234 ');
        }
        this.lookat.getLookatPosition(out);
    }

    getLookatAnchor(out: Vector) {
        if (!this.lookat.ready()) {
            throw new Error('1235 ');
        }
        this.lookat.getLookatAnchor(out);
    }

    getLookatOffset(out: Vector) {
        if (!this.lookat.ready()) {
            throw new Error('1236 ');
        }
        this.lookat.getLookatOffset(out);
    }

    getViewMatrix(viewMatrix: Float32Array) {
        if (!this.lookat.ready() || !this.eye.ready()) {
            throw new Error('1237 ');
        }
        if (this.lookatMode === LookatMode.ORIENTATION) {
            this.buildViewMatrix(viewMatrix);
        } else {
            const roll = this.lookat.getRoll();
            this.getViewDirection(this.scratch);
            quat4.fromAngleAxis(this.scratch, roll, this.rotationScratch);
            quat4.multiplyVec3(this.rotationScratch, this.axisY, this.position);
            const verticalAlignment = Math.abs(vec3.dot(this.scratch, this.position));
            if (verticalAlignment === 1) {
                vec3.set(this.axisZ, this.position);
            }
            this.eye.getPosition(this.eyeVector);
            this.lookat.getLookatPosition(this.targetVector);
            mat4.lookAt(this.eyeVector, this.targetVector, this.position, viewMatrix);
        }
        mat4.scale(viewMatrix, this.flipZ);
        for (let index = 0; index < this.effects.length; index++) {
            if (this.effects[index] !== undefined) {
                this.effects[index].apply(viewMatrix);
            }
        }
        mat4.inverse(viewMatrix);
    }

    buildViewMatrix(matrix: Float32Array) {
        this.eye.getPosition(this.eyeVector);
        this.lookat.setLookatAnchor(this.eyeVector);
        if (this.lookat.service() && this.positionMode === PositionMode.POINT) {
            this.eye.getPositionCoord(this.coordFine);
            this.lookat.getLookatTarget(this.coordFine.position);
            this.eye.setDestination(this.coordFine);
        }
        quat4.toMat4(this.lookat.getOrientation(), matrix);
        mat4.identity(this.translationMatrix);
        vec3.identity(this.scratch);
        this.eye.getPosition(this.scratch);
        mat4.translate(this.translationMatrix, this.scratch);
        mat4.multiply(this.translationMatrix, matrix, matrix);
    }

    getRotationQuat(rotation: Vector, angles?: Vector) {
        if (this.eye.getRotationQuat === undefined) {
            quat4.set(this.identityRotation, rotation);
            return;
        }
        this.eye.getRotationQuat(rotation, angles);
    }

    getPositionCoord(coord?: CoordFine) {
        if (!this.eye.ready()) {
            throw new Error('1238 ');
        }
        if (coord === undefined) {
            coord = new CoordFine();
        }
        this.eye.getPositionCoord(coord);
        return coord;
    }

    getLookatCoord(coord?: CoordFine) {
        if (!this.lookat.ready()) {
            throw new Error('1239 ');
        }
        if (coord === undefined) {
            coord = new CoordFine();
        }
        this.lookat.getLookatCoord(coord);
        return coord;
    }

    getOrbitYaw(angles?: Vector) {
        if (!this.ready()) {
            return 0;
        }
        if (this.eye.getOrbitYaw === undefined) {
            if (angles !== undefined) {
                angles[0] = 0;
                angles[1] = 0;
            }
            return 0;
        }
        return this.eye.getOrbitYaw(angles);
    }

    setLookatInterpolation(amount: number) {
        if (!this.clientControlled) {
            throw new Error('1240 ');
        }
        if (this.state !== CameraState.SCRIPTED) {
            throw new Error('1241 ');
        }
    }

    setPositionInterpolation(amount: number) {
        if (!this.clientControlled) {
            throw new Error('1242 ');
        }
        if (this.state !== CameraState.SCRIPTED) {
            throw new Error('1243 ');
        }
        this.positionInterpolation = amount;
    }

    setMovementMode(mode: number) {
        if (!this.clientControlled) {
            throw new Error('1244 ');
        }
        if (this.state !== CameraState.SCRIPTED) {
            throw new Error('1245 ');
        }
        this.movementMode = mode;
    }

    setLookatAcceleration(value: ArrayLike<number>) {
        if (!this.clientControlled || !CameraMovement.usesAcceleration(this.movementMode)) {
            throw new Error('1246 ');
        }
        if (this.state !== CameraState.SCRIPTED) {
            throw new Error('1247 ');
        }
        vec3.set(value, this.lookatAcceleration);
    }

    setPositionAcceleration(value: ArrayLike<number>) {
        if (!this.clientControlled || !CameraMovement.usesAcceleration(this.movementMode)) {
            throw new Error('1248 ');
        }
        if (this.state !== CameraState.SCRIPTED) {
            throw new Error('1249 ');
        }
        vec3.set(value, this.positionAcceleration);
    }

    setLookatMaxSpeed(value: ArrayLike<number>) {
        if (!this.clientControlled || !CameraMovement.usesAcceleration(this.movementMode)) {
            throw new Error('1250 ');
        }
        if (this.state !== CameraState.SCRIPTED) {
            throw new Error('1251 ');
        }
        vec3.set(value, this.lookatMaxSpeed);
    }

    setPositionMaxSpeed(value: ArrayLike<number>) {
        if (!this.clientControlled || !CameraMovement.usesAcceleration(this.movementMode)) {
            throw new Error('1252 ');
        }
        if (this.state !== CameraState.SCRIPTED) {
            throw new Error('1253 ');
        }
        vec3.set(value, this.positionMaxSpeed);
    }

    setSpring(stiffness: ArrayLike<number>, damping: number) {
        if (!this.clientControlled || CameraMovement.usesAcceleration(this.movementMode)) {
            throw new Error('1254 ');
        }
        if (this.state !== CameraState.SCRIPTED) {
            throw new Error('1255 ');
        }
        vec3.set(stiffness, this.lookatStiffness);
        vec3.set(stiffness, this.positionStiffness);
        this.lookatDamping = damping;
        this.positionDamping = damping;
    }

    setLookatSpring(stiffness: ArrayLike<number>, damping: number) {
        if (!this.clientControlled || CameraMovement.usesAcceleration(this.movementMode)) {
            throw new Error('1256 ');
        }
        if (this.state !== CameraState.SCRIPTED) {
            throw new Error('1257 ');
        }
        vec3.set(stiffness, this.lookatStiffness);
        this.lookatDamping = damping;
    }

    setPositionSpring(stiffness: ArrayLike<number>, damping: number) {
        if (!this.clientControlled || CameraMovement.usesAcceleration(this.movementMode)) {
            throw new Error('1258 ');
        }
        if (this.state !== CameraState.SCRIPTED) {
            throw new Error('1259 ');
        }
        vec3.set(stiffness, this.positionStiffness);
        this.positionDamping = damping;
    }

    setLookatPoint(coord: CoordFine) {
        if (!this.clientControlled) {
            throw new Error('1260 ');
        }
        if (this.state !== CameraState.SCRIPTED) {
            throw new Error('1261 ');
        }
        if (this.lookat === undefined) {
            throw new Error('1262 ');
        }
        this.lookat.setLookatPoint(coord);
    }

    setPositionPoint(coord: CoordFine) {
        if (!this.clientControlled) {
            throw new Error('1263 ');
        }
        if (this.state !== CameraState.SCRIPTED) {
            throw new Error('1264 ');
        }
        if (this.eye === undefined) {
            throw new Error('1265 ');
        }
        this.eye.setDestination(coord);
    }

    decode(packet: Packet, size: number, client: typeof Client) {
        let createEffect: typeof Shake | typeof ZTilt;

        if (this.state !== CameraState.SCRIPTED) {
            throw new Error('1266 ');
        }
        const pos = packet.getPos();
        const header = packet.g1();
        this.clientControlled = (header & 1) === 1;
        if (!this.clientControlled) {
            this.pitchSpeed = 0;
            this.pitchInput = false;
            this.yawSpeed = 0;
            this.yawInput = false;
        }
        if ((header & (1 << 3)) !== 0) {
            const nextLookatMode = packet.g1();
            if (nextLookatMode !== this.lookatMode) {
                this.setLookatMode(nextLookatMode, true);
            }
        }
        if ((header & (1 << 4)) !== 0) {
            const nextPositionMode = packet.g1();
            if (nextPositionMode !== this.positionMode) {
                this.setPositionMode(nextPositionMode, true);
            }
        }
        if (((header >> 7) & 1) === 1) {
            const flags = packet.g2();
            if (((flags >> CameraUpdateFlags.member8827) & 1) === 1) {
                packet.gFloatArray(this.lookatMaxSpeed);
            }
            if (((flags >> CameraUpdateFlags.member8828) & 1) === 1) {
                packet.gFloatArray(this.positionMaxSpeed);
            }
            if (((flags >> CameraUpdateFlags.member8829) & 1) === 1) {
                packet.gFloatArray(this.lookatAcceleration);
            }
            if (((flags >> CameraUpdateFlags.member8830) & 1) === 1) {
                packet.gFloatArray(this.positionAcceleration);
            }
            if (((flags >> CameraUpdateFlags.member8831) & 1) === 1) {
                packet.gFloat();
                packet.gFloat();
            }
            if (((flags >> CameraUpdateFlags.member8832) & 1) === 1) {
                this.horizontalAngle = packet.gFloat() * 2;
                this.verticalAngle = packet.gFloat() * 2;
            }
            if (((flags >> CameraUpdateFlags.member8833) & 1) === 1) {
                this.controlMode = packet.g1();
            }
            if (((flags >> CameraUpdateFlags.member8834) & 1) === 1) {
                packet.g3();
                packet.g1();
            }
            if (((flags >> CameraUpdateFlags.member8835) & 1) === 1) {
                const collisionFlags = packet.g1();
                this.collideObjects = (collisionFlags & 1) === 1;
                this.collideTerrain = (collisionFlags & 2) === 2;
            }
            if (((flags >> CameraUpdateFlags.member8836) & 1) === 1) {
                const effectCount = packet.g1();
                for (let index = 0; index < effectCount; index++) {
                    const action = packet.g1();
                    const id = packet.g1();
                    if (action === 0) {
                        this.removeEffect(id);
                    } else {
                        const type = packet.g1();
                        let isNewEffect = true;
                        for (let slot = 0; slot < this.effects.length; slot++) {
                            if (this.effects[slot] !== undefined) {
                                if (this.effects[slot].getEffectId() === id) {
                                    this.effects[slot].decode(packet);
                                    isNewEffect = false;
                                    break;
                                }
                            }
                        }
                        if (isNewEffect) {
                            if (type === CameraEffectType.SHAKE) {
                                createEffect = Shake;
                            }
                            if (type === CameraEffectType.Z_TILT) {
                                createEffect = ZTilt;
                            }
                            const effect = new createEffect({
                                id: id,
                                packet: packet
                            });
                            this.addEffect(effect);
                        }
                    }
                }
            }
            if (((flags >> CameraUpdateFlags.member8837) & 1) === 1) {
                this.trailDistance = packet.g2();
                this.trailScale = packet.gFloat();
            }
            if (((flags >> CameraUpdateFlags.member8838) & 1) === 1) {
                this.movementMode = packet.g1();
            }
            if (((flags >> CameraUpdateFlags.member8839) & 1) === 1) {
                packet.gFloatArray(this.lookatStiffness);
                packet.gFloatArray(this.positionStiffness);
                this.lookatDamping = packet.gFloat();
                this.positionDamping = packet.gFloat();
            }
            if (((flags >> CameraUpdateFlags.member8840) & 1) === 1) {
                packet.gFloat();
            }
            if (((flags >> CameraUpdateFlags.member8841) & 1) === 1) {
                this.positionInterpolation = packet.gFloat();
            }
        }
        if (this.lookat !== undefined && ((header >> 5) & 1) === 1) {
            this.lookat.decode(packet, client);
        }
        if (this.eye !== undefined && ((header >> 6) & 1) === 1) {
            this.eye.decode(packet, client);
        }
        if (packet.getPos() - pos !== size) {
            throw new Error('1267 ');
        }
    }

    getFollowHeight() {
        return this.followHeight;
    }

    setFollowHeight(height: number) {
        this.followHeight = height;
        this.followPositionOffset = [0, this.followHeight, this.followDistance];
        this.followLookatOffset = [0, this.followHeight, 0];
    }

    getFollowDistance() {
        return this.followDistance;
    }

    setFollowDistance(distance: number) {
        this.followDistance = distance;
        this.followPositionOffset = [0, this.followHeight, this.followDistance];
    }

    setZoomRange(low: number, high: number) {
        this.lowZoom = low;
        this.highZoom = high;
    }

    getLowZoom() {
        return this.lowZoom;
    }

    getHighZoom() {
        return this.highZoom;
    }

    increasePitch() {
        this.adjustRotation(true, true);
    }

    decreasePitch() {
        this.adjustRotation(true, false);
    }

    increaseYaw() {
        this.adjustRotation(false, true);
    }

    decreaseYaw() {
        this.adjustRotation(false, false);
    }

    hasOrientationChanged() {
        return this.orientationChanged;
    }

    setOrientationChanged(changed: boolean) {
        this.orientationChanged = changed;
    }

    rotate(rotation: ArrayLike<number>) {
        if (!this.clientControlled || !this.ready()) {
            return;
        }
        this.eye.getRotationQuat(this.rotationScratch);
        quat4.multiply(rotation, this.rotationScratch, this.rotationScratch);
        this.eye.setRotationQuat(this.rotationScratch);
    }

    setRotationQuat(rotation: ArrayLike<number>, pitch?: number, yaw?: number) {
        if (!this.clientControlled || (this.state !== CameraState.FOLLOW && this.state !== CameraState.TRANSITION) || !this.ready()) {
            return;
        }
        this.eye.setRotationQuat(rotation, pitch, yaw);
        this.orientationChanged = true;
    }

    transitionToEntity(entity: Entity, cycle: number) {
        if (this.state === CameraState.SCRIPTED) {
            throw new Error('1269 ');
        }
        if (!this.ready()) {
            throw new Error('1270 ');
        }
        if (this.transitionPosition === undefined) {
            this.transitionPosition = new Float64Array(3);
        }
        if (this.transitionLookat === undefined) {
            this.transitionLookat = new Float64Array(3);
        }
        this.eye.getPosition(this.transitionPosition);
        this.lookat.getLookatPosition(this.transitionLookat);
        this.followEntity(entity, false);
        this.lookatStartCycle = cycle;
        this.positionStartCycle = cycle;
        this.lookatDuration = this.DEFAULT_DURATION;
        this.positionDuration = this.DEFAULT_DURATION;
        this.clearEffects();
        this.state = CameraState.TRANSITION;
        this.transitioning = true;
    }

    rebindLocalPlayer(client: typeof Client) {
        if (this.state !== CameraState.SCRIPTED || this.lookatMode !== LookatMode.ENTITY || this.positionMode !== PositionMode.ENTITY) {
            return;
        }
        if (this.lookat.bindLocalPlayer !== undefined) {
            this.lookat.bindLocalPlayer(client);
        }
        if (this.eye.bindLocalPlayer !== undefined) {
            this.eye.bindLocalPlayer(client);
        }
    }

    setPositionEntity(
        entity: Entity,
        offsetX: number,
        offsetY: number,
        offsetZ: number,
        pitch: number,
        yaw: number,
        rotateWithEntity: boolean,
        distance: number
    ) {
        this.scratch[0] = offsetX;
        this.scratch[1] = offsetY;
        this.scratch[2] = offsetZ;
        quat4.fromAngleAxis(this.axisY, AngleConversion.normaliseAngle(yaw), this.rotationScratch);
        quat4.multiplyVec3(this.rotationScratch, this.axisX, this.position);
        vec3.negate(this.position);
        quat4.fromAngleAxis(this.position, AngleConversion.normaliseAngle(pitch), this.pitchRotation);
        quat4.multiply(this.pitchRotation, this.rotationScratch, this.rotationScratch);
        if (this.positionMode !== PositionMode.ENTITY) {
            this.positionMode = PositionMode.ENTITY;
            this.eye = new PositionEntity();
        }
        this.eye.setPositionEntity({
            entity: entity,
            offset: this.scratch,
            rotation: this.rotationScratch,
            rotateWithEntity: rotateWithEntity,
            distance: distance
        });
    }

    setLookatEntity(entity: Entity, offsetX: number, offsetY: number, offsetZ: number, rotateWithEntity: boolean) {
        this.scratch[0] = offsetX;
        this.scratch[1] = offsetY;
        this.scratch[2] = offsetZ;
        if (this.lookatMode !== LookatMode.ENTITY) {
            this.lookatMode = LookatMode.ENTITY;
            this.lookat = new LookatEntity();
        }
        this.lookat.setLookatEntity({ entity: entity, offset: this.scratch, rotateWithEntity: rotateWithEntity });
    }

    moveTo(worldX: number, worldZ: number, worldY: number, speed: number, acceleration: number, force: boolean, start: Vector) {
        if (this.state === CameraState.SCRIPTED) {
            throw new Error('1271 ');
        }
        if (!this.ready()) {
            throw new Error('1272 ');
        }
        if (this.state === CameraState.FOLLOW) {
            this.savedEye = this.eye;
        }
        if (this.positionMode !== PositionMode.POINT) {
            this.setPositionMode(PositionMode.POINT, force);
        }
        this.position[0] = worldX;
        this.position[1] = worldY;
        this.position[2] = worldZ;
        this.eye.setDestination(
            new CoordFine({
                position: this.position,
                level: 0
            })
        );
        if (force && acceleration >= CameraHelpers.INSTANT_ACCELERATION) {
            vec3.set(this.position, this.eye.getPositionMotion().position);
        } else {
            vec3.set(start, this.eye.getPositionMotion().position);
        }
        this.positionSpeed = speed;
        this.positionRate = acceleration;
        this.state = CameraState.LEGACY;
    }

    lookAt(worldX: number, worldZ: number, worldY: number, speed: number, acceleration: number, force: boolean, start: Vector) {
        if (this.state === CameraState.SCRIPTED) {
            throw new Error('1273 ');
        }
        if (!this.ready()) {
            throw new Error('1274 ');
        }
        if (this.state === CameraState.FOLLOW) {
            this.savedLookat = this.lookat;
        }
        if (this.lookatMode !== LookatMode.POINT) {
            this.setLookatMode(LookatMode.POINT, force);
        }
        this.position[0] = worldX;
        this.position[1] = worldY;
        this.position[2] = worldZ;
        this.lookat.setLookatPoint(
            new CoordFine({
                position: this.position,
                level: 0
            })
        );
        if (acceleration >= CameraHelpers.INSTANT_ACCELERATION) {
            vec3.set(this.position, this.lookat.getLookatMotion().lookatPosition);
        } else {
            vec3.set(start, this.lookat.getLookatMotion().lookatPosition);
        }
        this.lookatSpeed = speed;
        this.lookatRate = acceleration;
        this.state = CameraState.LEGACY;
    }

    transitionToFollow(entity: Entity, cycle: number, duration?: number) {
        if (this.state === CameraState.SCRIPTED) {
            throw new Error('1275 ');
        }
        if (!this.ready()) {
            throw new Error('1276 ');
        }
        if (this.transitionPosition === undefined) {
            this.transitionPosition = new Float64Array(3);
        }
        if (this.transitionLookat === undefined) {
            this.transitionLookat = new Float64Array(3);
        }
        this.eye.getPosition(this.transitionPosition);
        this.lookat.getLookatPosition(this.transitionLookat);
        this.followEntity(entity, true);
        const eyeMotion = this.eye.getPositionMotion();
        const targetMotion = this.lookat.getLookatMotion();
        vec3.set(this.transitionPosition, eyeMotion.position);
        vec3.set(this.transitionLookat, targetMotion.lookatPosition);
        this.lookatStartCycle = cycle;
        this.positionStartCycle = cycle;
        if (duration !== undefined) {
            this.lookatDuration = duration;
            this.positionDuration = duration;
        } else {
            this.lookatDuration = this.DEFAULT_DURATION;
            this.positionDuration = this.DEFAULT_DURATION;
        }
        this.clearEffects();
        this.state = CameraState.RETURN_TO_FOLLOW;
    }

    startTransition(fromPosition: Vector, fromLookat: Vector, cycle: number, duration?: number) {
        if (this.state !== CameraState.SCRIPTED) {
            throw new Error('1277 ');
        }
        if (this.transitionPosition === undefined) {
            this.transitionPosition = vec3.create();
        }
        if (this.transitionLookat === undefined) {
            this.transitionLookat = vec3.create();
        }
        vec3.set(fromPosition, this.transitionPosition);
        vec3.set(fromLookat, this.transitionLookat);
        this.lookatStartCycle = cycle;
        this.positionStartCycle = cycle;
        this.transitioning = true;
        if (duration !== undefined) {
            this.lookatDuration = duration;
            this.positionDuration = duration;
        } else {
            this.lookatDuration = this.DEFAULT_DURATION;
            this.positionDuration = this.DEFAULT_DURATION;
        }
        this.clearEffects();
    }

    startSpline(
        positionPath: Spline,
        positionStart: number,
        positionEnd: number,
        lookatPath: Spline,
        lookatStart: number,
        lookatEnd: number
    ) {
        if (!this.ready()) {
            throw new Error('1278 ');
        }
        this.setCameraState(CameraState.SPLINE);
        this.setPositionMode(PositionMode.SPLINE_PARAMETRIC, true);
        this.setLookatMode(LookatMode.SPLINE_PARAMETRIC, true);
        this.eye.addPath(positionPath, 0);
        this.eye.setSpeeds(positionStart, positionEnd);
        this.lookat.addPath(lookatPath, 0);
        this.lookat.setSpeeds(lookatStart, lookatEnd);
    }

    setCameraState(nextState: number) {
        if (this.state === CameraState.SCRIPTED) {
            if (nextState !== CameraState.SCRIPTED) {
                throw new Error('1222 ' + nextState);
            }
        } else {
            if (nextState === CameraState.SCRIPTED) {
                throw new Error('1223 ');
            }
            this.state = nextState;
        }
    }

    setLookatMode(mode: number, force?: boolean) {
        if (!force && !this.clientControlled) {
            throw new Error('1225 ');
        }
        if (mode === LookatMode.POINT) {
            this.lookat = new LookatPoint();
        } else if (mode === LookatMode.ENTITY) {
            this.lookat = new LookatEntity();
        } else if (mode === LookatMode.SPLINE_ACCELERATED) {
            this.lookat = new LookatSpline({
                movementMode: SplineMovement.ACCELERATED
            });
        } else if (mode === LookatMode.ORIENTATION) {
            this.lookat = new LookatOrientation();
        } else if (mode === LookatMode.SPLINE_TIMED) {
            this.lookat = new LookatSpline({
                movementMode: SplineMovement.TIMED
            });
        } else if (mode === LookatMode.SPLINE_MATCH_POSITION) {
            this.lookat = new LookatSplineMatchPosition();
        } else if (mode === LookatMode.SPLINE_PARAMETRIC) {
            this.lookat = new LookatSpline({
                movementMode: SplineMovement.PARAMETRIC
            });
        } else {
            throw new Error('1226 ' + mode);
        }
        this.lookatMode = mode;
    }

    setPositionMode(mode: number, force?: boolean) {
        if (!force && !this.clientControlled) {
            throw new Error('1227 ');
        }
        if (mode === PositionMode.POINT) {
            this.eye = new PositionPoint();
        } else if (mode === PositionMode.ENTITY) {
            this.eye = new PositionEntity();
        } else if (mode === PositionMode.SPLINE_ACCELERATED) {
            this.eye = new PositionSpline({
                movementMode: SplineMovement.ACCELERATED
            });
        } else if (mode === PositionMode.SPLINE_TIMED) {
            this.eye = new PositionSpline({
                movementMode: SplineMovement.TIMED
            });
        } else if (mode === PositionMode.SPLINE_PARAMETRIC) {
            this.eye = new PositionSpline({
                movementMode: SplineMovement.PARAMETRIC
            });
        } else {
            throw new Error('1228 ' + mode);
        }
        this.positionMode = mode;
    }

    addEffect(effect: CameraEffect) {
        this.effects[effect.getEffectId()] = effect;
    }

    removeEffect(id: number) {
        delete this.effects[id];
    }

    clearEffects() {
        this.effects.length = 0;
    }

    private getPositionInterpolation() {
        return this.state === CameraState.SCRIPTED ? this.positionInterpolation : 1;
    }

    ready() {
        return this.lookat !== undefined && this.lookat.ready() && this.eye !== undefined && this.eye.ready();
    }

    getViewDirection(out: Vector) {
        if (!this.lookat.ready() || !this.eye.ready()) {
            throw new Error('1229 ');
        }
        this.lookat.getLookatPosition(this.scratch);
        this.eye.getPosition(this.position);
        vec3.normalize(vec3.subtract(this.scratch, this.position, out));
    }

    private adjustRotation(pitchAxis: boolean, positive: boolean) {
        if (!this.clientControlled || (this.state !== CameraState.FOLLOW && this.state !== CameraState.TRANSITION)) {
            return;
        }
        if (pitchAxis && !this.pitchInput) {
            if (positive) {
                this.pitchSpeed += (this.PITCH_STEP - this.pitchSpeed) / 2;
            } else {
                this.pitchSpeed += (-this.PITCH_STEP - this.pitchSpeed) / 2;
            }
            this.pitchInput = true;
            this.orientationChanged = true;
        }
        if (!pitchAxis && !this.yawInput) {
            if (positive) {
                this.yawSpeed += (this.YAW_STEP - this.yawSpeed) / 2;
            } else {
                this.yawSpeed += (-this.YAW_STEP - this.yawSpeed) / 2;
            }
            this.yawInput = true;
            this.orientationChanged = true;
        }
    }

    followEntity(entity: Entity, restore?: boolean) {
        if (this.state === CameraState.SCRIPTED) {
            throw new Error('1268 ');
        }
        if (restore !== undefined && restore && this.savedLookat !== undefined) {
            this.lookat = this.savedLookat;
        } else if (this.lookatMode !== LookatMode.ENTITY || this.lookat === undefined || this.lookat.getLookatEntity() !== entity) {
            if (this.lookat === undefined || this.lookatMode !== LookatMode.ENTITY) {
                this.setLookatMode(LookatMode.ENTITY);
                vec3.set(this.followLookatOffset, this.scratch);
            } else {
                this.lookat.getLookatOffset(this.scratch);
            }
            this.lookat.setLookatEntity({
                entity: entity,
                offset: this.scratch,
                rotateWithEntity: false
            });
        }
        if (restore !== undefined && restore && this.savedEye !== undefined) {
            this.eye = this.savedEye;
        } else if (this.positionMode !== PositionMode.ENTITY || this.eye === undefined || this.eye.getPositionEntity() !== entity) {
            if (this.eye === undefined || this.positionMode !== PositionMode.ENTITY) {
                this.setPositionMode(PositionMode.ENTITY);
                vec3.set(this.followPositionOffset, this.scratch);
                quat4.set(this.defaultRotation, this.rotationScratch);
            } else {
                this.eye.getOffset(this.scratch);
                this.eye.getRotationQuat(this.rotationScratch);
            }
            this.eye.setPositionEntity({
                entity: entity,
                offset: this.scratch,
                rotation: this.rotationScratch,
                rotateWithEntity: false,
                distance: 200
            });
        }
        if (this.state !== CameraState.TRANSITION) {
            vec3.set(entity.node.position, this.lookat.getLookatMotion().lookatPosition);
            vec3.set(entity.node.position, this.eye.getPositionMotion().position);
        }
        this.savedEye = undefined;
        this.savedLookat = undefined;
        this.state = CameraState.FOLLOW;
    }

    private applyRotation() {
        if ((this.state !== CameraState.FOLLOW && this.state !== CameraState.TRANSITION) || !this.ready()) {
            return;
        }
        if (this.yawSpeed !== 0) {
            quat4.fromAngleAxis(this.axisY, this.yawSpeed / this.ROTATION_SCALE, this.rotationScratch);
            this.eye.rotateBy(quat4.normalize(this.rotationScratch));
            if (this.yawInput) {
                this.yawInput = false;
            } else {
                this.yawSpeed = this.yawSpeed / 2;
                if (Math.abs(this.yawSpeed) < 1) {
                    this.yawSpeed = 0;
                }
            }
        } else if (this.yawInput) {
            this.yawInput = false;
        }
        if (this.pitchSpeed !== 0) {
            this.eye.getRotationQuat(this.rotationScratch);
            quat4.multiplyVec3(this.rotationScratch, this.axisX, this.scratch);
            quat4.fromAngleAxis(this.scratch, this.pitchSpeed / this.ROTATION_SCALE, this.rotationScratch);
            this.eye.rotateBy(quat4.normalize(this.rotationScratch));
            if (this.pitchInput) {
                this.pitchInput = false;
            } else {
                this.pitchSpeed = this.pitchSpeed / 2;
                if (Math.abs(this.pitchSpeed) < 1) {
                    this.pitchSpeed = 0;
                }
            }
        } else if (this.pitchInput) {
            this.pitchInput = false;
        }
    }
}
