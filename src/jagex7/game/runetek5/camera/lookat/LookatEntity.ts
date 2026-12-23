// 858 bootstrap.xo (module 553)
import type { Client } from '../../../../../Client';
import type { Entity } from '../../scene/Entity';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { Vector, LookatTarget } from '../Camera';
import type { Packet } from '../../../../bytepacking/Packet';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraEntityType } from '../CameraEntityType';

export class LookatEntity {
    private readonly entityRotation: Float32Array<ArrayBuffer>;

    private targetEntity: Entity | undefined;
    private initialized: boolean = false;

    private readonly offset: Float32Array<ArrayBuffer>;

    private rotateOffset: boolean = false;

    private readonly position: Float32Array<ArrayBuffer>;
    private readonly targetPosition: Float32Array<ArrayBuffer>;

    private level: number = -1;

    private readonly velocity: Float32Array<ArrayBuffer>;

    constructor() {
        this.entityRotation = quat4.create();
        this.offset = vec3.create();
        this.position = vec3.create();
        this.targetPosition = vec3.create();
        this.velocity = vec3.create();
    }

    getLookatOffset(o: Vector) {
        vec3.set(this.offset, o);
    }

    getLookatAnchor(o: Vector) {
        vec3.set(this.position, o);
    }

    getLookatEntity() {
        return this.targetEntity;
    }

    setLookatEntity(o: LookatTarget) {
        this.initialized = true;
        this.targetEntity = o.entity;
        vec3.set(o.offset, this.offset);
        this.rotateOffset = o.rotateWithEntity;
        this.level = this.targetEntity.member4081();
    }

    getLookatMotion() {
        if (!this.ready()) {
            return undefined;
        }
        this.targetEntity.getPosition(this.targetPosition);
        return {
            lookatPosition: this.position,
            lookatTarget: this.targetPosition,
            velocity: this.velocity
        };
    }

    getLookatPosition(o: Vector) {
        vec3.set(this.offset, o);
        if (this.rotateOffset) {
            this.targetEntity.getNode().getRotationQuat(this.entityRotation);
            quat4.multiplyVec3(this.entityRotation, o);
        }
        vec3.add(o, this.position);
    }

    getLookatTarget(o: Vector) {
        vec3.set(this.offset, o);
        if (this.rotateOffset) {
            this.targetEntity.getNode().getRotationQuat(this.entityRotation);
            quat4.multiplyVec3(this.entityRotation, o);
        }
        vec3.add(o, this.targetPosition);
    }

    getLookatCoord(o: CoordFine) {
        o.level = this.level;
        this.getLookatAnchor(o.position);
    }

    getRoll() {
        return 0;
    }

    ready() {
        return this.initialized && this.targetEntity !== undefined;
    }

    decode(packet: Packet, o: typeof Client) {
        const q = packet.g1();
        const s = packet.g2();
        if (q === CameraEntityType.PLAYER) {
            this.targetEntity = o.playerList.getPlayer(s);
        } else {
            this.targetEntity = o.npcList.getNPC(s);
        }
        packet.gFloatArray(this.offset);
        this.rotateOffset = packet.g1() === 1;
        this.initialized = true;
    }

    bindLocalPlayer(client: typeof Client) {
        this.targetEntity = client.playerList.getPlayer(client.getUserDetails().getSlotID());
    }
}
