// 858 bootstrap.mg (module 566)
import type { LinkMap } from '../../scene/LinkMap';
import type { HeightMap } from '../../scene/HeightMap';
import type { Client } from '../../../../../Client';
import type { Entity } from '../../scene/Entity';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { Vector, PositionTarget } from '../Camera';
import type { Packet } from '../../../../bytepacking/Packet';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraHelpers } from '../CameraHelpers';
import { MapConstants } from '../../../../constants/MapConstants';
import { AngleUtils } from '../../../../math/AngleUtils';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';
import { CameraEntityType } from '../CameraEntityType';

export class PositionEntity {
    private readonly rotationScratch: Float32Array<ArrayBuffer>;
    private readonly forward: Float32Array<ArrayBuffer>;
    private readonly horizontalForward: Float32Array<ArrayBuffer>;
    private readonly axisX: number[] = [1, 0, 0];
    private readonly axisY: number[] = [0, 1, 0];
    private readonly axisZ: number[] = [0, 0, 1];

    private constrainPitch: boolean = true;
    private targetEntity: Entity | undefined;
    private initialized: boolean = false;

    private readonly offset: Float32Array<ArrayBuffer>;
    private readonly rotation: Float32Array<ArrayBuffer>;
    private readonly angles: Float32Array<ArrayBuffer>;

    private rotateOffset: boolean;

    private readonly position: Float32Array<ArrayBuffer>;
    private readonly targetPosition: Float32Array<ArrayBuffer>;

    private level: number;

    private readonly velocity: Float32Array<ArrayBuffer>;
    private readonly smoothedRotation: Float32Array<ArrayBuffer>;

    private rotationAngles: { pitch: number; yaw: number } | null;

    constructor() {
        this.rotationScratch = quat4.create();
        this.forward = vec3.create();
        this.horizontalForward = vec3.create();
        this.offset = vec3.create();
        this.rotation = quat4.create();
        this.rotation[3] = 1;
        this.angles = new Float32Array(2);
        this.angles[0] = undefined;
        this.angles[1] = undefined;
        this.rotateOffset = false;
        this.position = vec3.create();
        this.targetPosition = vec3.create();
        this.level = -1;
        this.velocity = vec3.create();
        this.smoothedRotation = quat4.create();
        this.smoothedRotation[3] = 1;
        this.rotationAngles = null;
    }

    isPitchConstrained() {
        return this.constrainPitch;
    }

    enablePitchConstraint() {
        this.constrainPitch = true;
    }

    disablePitchConstraint() {
        this.constrainPitch = false;
    }

    getOffset(D: Vector) {
        vec3.set(this.offset, D);
    }

    setOffset(D: Vector) {
        vec3.set(D, this.offset);
    }

    getRotationQuat(E: Float32Array, D?: Vector) {
        quat4.set(this.rotation, E);
        if (D !== undefined) {
            const F = CameraHelpers.getRotationAngles(E);
            D[0] = F.pitch;
            D[1] = F.yaw;
            if (!isNaN(this.angles[0]) && !isNaN(this.angles[1])) {
                if (Math.abs(D[0] - this.angles[0]) < 3 && Math.abs(D[1] - this.angles[1]) < 3) {
                    D[0] = this.angles[0];
                    D[1] = this.angles[1];
                } else {
                    this.angles[0] = undefined;
                    this.angles[1] = undefined;
                }
            }
        }
    }

    setRotationQuat(E: ArrayLike<number>, F: number, D: number) {
        quat4.set(E, this.rotation);
        if (isNaN(F) || isNaN(D)) {
            this.angles[0] = undefined;
            this.angles[1] = undefined;
        } else {
            this.angles[0] = F;
            this.angles[1] = D;
        }
    }

    getPositionAnchor(D: Vector) {
        vec3.set(this.position, D);
    }

    setPositionAnchor(D: Vector) {
        vec3.set(D, this.position);
    }

    setPositionEntity(D: PositionTarget) {
        this.initialized = true;
        this.targetEntity = D.entity;
        vec3.set(D.offset, this.offset);
        quat4.set(D.rotation, this.rotation);
        this.rotateOffset = D.rotateWithEntity;

        this.level = this.targetEntity.member4081();
    }

    getPositionEntity() {
        return this.targetEntity;
    }

    getPositionMotion(E: number) {
        if (!this.ready()) {
            return undefined;
        }
        if (this.rotateOffset) {
            quat4.multiplyVec3(this.targetEntity.getNode().getRotationQuat(this.rotationScratch), this.axisZ, this.forward);
            const D = Math.atan2(this.forward[0], this.forward[2]);
            quat4.fromAngleAxis(this.axisY, D, this.rotationScratch);
            quat4.multiply(this.rotation, this.rotationScratch, this.rotationScratch);
        } else {
            quat4.set(this.rotation, this.rotationScratch);
        }
        if (E !== undefined) {
            if (E === 1) {
                quat4.set(this.rotationScratch, this.smoothedRotation);
            } else if (E > 0) {
                quat4.member1358(this.smoothedRotation, this.rotationScratch, E);
            }
        } else {
            quat4.set(this.rotationScratch, this.smoothedRotation);
        }
        this.targetEntity.getPosition(this.targetPosition);
        return {
            position: this.position,
            positionTarget: this.targetPosition,
            velocity: this.velocity
        };
    }

    getPosition(D: Vector) {
        quat4.multiplyVec3(this.smoothedRotation, this.offset, D);
        vec3.add(D, this.position);
    }

    getPositionTarget(D: Float32Array) {
        quat4.multiplyVec3(this.rotation, this.offset, D);
        vec3.add(D, this.targetPosition);
    }

    getPositionCoord(D: CoordFine) {
        D.level = this.level;
        this.getPosition(D.position);
    }

    rotateBy(D: Vector) {
        quat4.multiply(D, this.rotation, this.rotationScratch);
        this.rotationAngles = CameraHelpers.getRotationAngles(this.rotationScratch);
        if (
            !this.constrainPitch ||
            (this.rotationAngles.pitch >= CameraHelpers.MIN_PITCH && this.rotationAngles.pitch <= CameraHelpers.MAX_PITCH)
        ) {
            quat4.set(this.rotationScratch, this.rotation);
            quat4.normalize(this.rotation);
        }
    }

    adjustForTerrain(E: HeightMap | undefined, N: LinkMap | undefined, J: boolean, K: boolean) {
        if (!this.ready()) {
            return;
        }
        if (E === undefined) {
            return;
        }
        if (!J) {
            return;
        }
        this.level = this.targetEntity.member4081();
        const L = this.level === this.targetEntity.getLevel() && this.level < MapConstants.LEVELS - 1;
        let M = this.getTerrainClearance(E, N, K, L);
        if (M === undefined) {
            return;
        }
        if (M > 0) {
            let D = Math.PI / 2;
            quat4.multiplyVec3(this.rotation, this.axisZ, this.forward);
            this.horizontalForward[0] = this.forward[0];
            this.horizontalForward[1] = 0;
            this.horizontalForward[2] = this.forward[2];
            vec3.normalize(this.horizontalForward);
            let H = vec3.dot(this.forward, this.horizontalForward);
            for (let I = 0; I < 10; I++) {
                const G = (D + H) / 2 - H;
                let F = G;
                if (M < 0) {
                    F *= -1;
                }
                if (vec3.dot(this.offset, this.axisZ) > 0) {
                    F *= -1;
                }
                quat4.multiplyVec3(this.rotation, this.axisX, this.forward);
                quat4.fromAngleAxis(this.forward, F, this.rotationScratch);
                quat4.multiply(this.rotationScratch, this.rotation, this.rotation);
                M = this.getTerrainClearance(E, N, K, L);
                if (M === undefined) {
                    return;
                }
                if (M > 0) {
                    H += G;
                } else {
                    D -= G;
                }
            }
        }
    }

    getOrbitYaw(D?: Vector) {
        if (D !== undefined) {
            D[0] = this.angles[0];
            D[1] = this.angles[1];
        }
        quat4.multiplyVec3(this.smoothedRotation, this.offset, this.forward);
        return -AngleUtils.member4432(this.forward[0], this.forward[2]);
    }

    getOrbitPitch() {
        this.rotationAngles = CameraHelpers.getRotationAngles(this.smoothedRotation);
        return AngleConversion.member4656(this.rotationAngles.pitch);
    }

    ready() {
        return this.initialized && this.targetEntity !== undefined;
    }

    decode(packet: Packet, D: typeof Client) {
        const E = packet.g1();
        const G = packet.g2();
        if (E === CameraEntityType.PLAYER) {
            this.targetEntity = D.playerList.getPlayer(G);
        } else {
            this.targetEntity = D.npcList.getNPC(G);
        }
        packet.gFloatArray(this.offset);
        packet.gFloatArray(this.rotation);
        this.rotateOffset = packet.g1() === 1;
        packet.g2();
        this.initialized = true;
    }

    bindLocalPlayer(client: typeof Client) {
        this.targetEntity = client.playerList.getPlayer(client.getUserDetails().getSlotID());
    }

    private getTerrainClearance(E: HeightMap, D: LinkMap, J: boolean, G: boolean) {
        this.targetEntity.getPosition(this.targetPosition);
        this.getPositionTarget(this.forward);
        let I = this.level;
        if (G && D.isLinkBelow(this.forward[0] >> MapConstants.TILE_BITS, this.forward[2] >> MapConstants.TILE_BITS)) {
            I = this.level + 1;
        }
        let H = E.member4086(I, this.forward[0], this.forward[2], true, J);
        if (H === -1) {
            return undefined;
        }
        H += 2 * MapConstants.FINE_PER_TILE;
        const F = H - this.forward[1];
        return F;
    }
}
