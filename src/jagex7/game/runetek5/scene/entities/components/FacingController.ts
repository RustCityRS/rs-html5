// 858 bootstrap.bol (module 472)
import type { NPCEntity } from '../../../../../client/scene/entities/NPCEntity';
import type { PlayerEntity } from '../../../../../client/scene/entities/PlayerEntity';
import type { Client } from '../../../../../../Client';
import { AngleConversion } from '../../../../../math/conversion/AngleConversion';
import { FacingMode } from './FacingMode';
import { vec3 } from '../../../../../glMatrix/vec3';
import { FacingRotation } from './FacingRotation';

export class FacingController {
    private readonly client: typeof Client;

    private turnSpeed = 0;
    private mode: number | undefined;
    private targetSlot: number | undefined;
    private targetNPC = false;
    private rotation: FacingRotation | null = null;
    private pendingSlot: number | undefined;
    private pendingNPC = false;

    private readonly targetPosition = vec3.create();

    private pendingPosition: number[] | undefined;
    private pendingAngle: number | undefined;
    private forcedAngle: number | undefined;

    constructor(client: typeof Client) {
        this.client = client;
    }

    setTurnSpeed(x: number) {
        this.turnSpeed = AngleConversion.normaliseAngle(x);
    }

    member7616() {
        return this.mode === FacingMode.member7539;
    }

    facePlayer(x: number) {
        this.pendingSlot = x;
        this.pendingNPC = false;
    }

    faceNpc(x: number) {
        this.pendingSlot = x;
        this.pendingNPC = true;
    }

    faceCoordinate(y: number, x: number) {
        this.pendingPosition = [y, 0, x];
    }

    setPendingAngle(x: number) {
        this.pendingAngle = x;
    }

    setForcedAngle(x: number) {
        this.forcedAngle = x;
    }

    member7622(z: Float32Array, y: Float32Array, x: Float32Array, A: boolean) {
        this.updateTarget(z, y, x, A);
        return this.updateRotation(y, x);
    }

    member7574(x: Float32Array) {
        if (this.rotation !== null) {
            this.rotation.member7574(x);
        }
        return x;
    }

    member7575() {
        if (this.rotation !== null) {
            return this.rotation.member7575();
        } else {
            return 0;
        }
    }

    member1999() {
        if (this.rotation === null) {
            return true;
        }
        return this.rotation.member1999();
    }

    member7577() {
        if (this.rotation === null) {
            return false;
        }
        return this.rotation.getTurningLeft();
    }

    private updateTarget(B: Float32Array, z: Float32Array, y: Float32Array, C: boolean) {
        const A = this.pendingAngle;
        this.pendingAngle = undefined;
        if (this.pendingSlot !== undefined) {
            let x: NPCEntity | PlayerEntity | undefined;
            if (this.pendingNPC) {
                x = this.client.npcList.getNPC(this.pendingSlot);
            } else {
                x = this.client.playerList.getPlayer(this.pendingSlot);
            }
            if (x === undefined) {
                this.pendingSlot = undefined;
            } else {
                if (this.mode !== FacingMode.member7539 || this.targetSlot !== this.pendingSlot || this.targetNPC !== this.pendingNPC) {
                    x.getPosition(this.targetPosition);
                    this.turnToPosition(z, y, this.targetPosition);
                    this.mode = FacingMode.member7539;
                    this.targetSlot = this.pendingSlot;
                    this.targetNPC = this.pendingNPC;
                }
                return;
            }
        }
        if (this.pendingPosition !== undefined && !C) {
            this.turnToPosition(B, y, this.pendingPosition);
            this.mode = FacingMode.member7540;
            this.pendingPosition = undefined;
            return;
        }
        if (this.forcedAngle !== undefined && !C) {
            this.turnToAngle(y, this.forcedAngle);
            this.mode = FacingMode.member7542;
            this.forcedAngle = undefined;
            return;
        }
        if (A !== undefined) {
            this.turnToAngle(y, A);
            this.mode = FacingMode.member7541;
            return;
        }
    }

    private turnToPosition(A: Float32Array, z: Float32Array, x: ArrayLike<number>) {
        const y = {
            member7582: A,
            member7580: z,
            member7581: this.turnSpeed,
            member7583: x
        };
        if (this.rotation === null) {
            this.rotation = new FacingRotation(y);
        } else {
            this.rotation.member7579(y);
        }
    }

    private turnToAngle(y: Float32Array, z: number) {
        const x = {
            member7580: y,
            member7581: this.turnSpeed,
            member7584: z
        };
        if (this.rotation === null) {
            this.rotation = new FacingRotation(x);
        } else {
            this.rotation.member7579(x);
        }
    }

    private updateRotation(z: Float32Array, y: Float32Array) {
        if (this.rotation === null) {
            return y;
        }
        if (this.mode === FacingMode.member7539) {
            let x = undefined;
            if (this.pendingNPC) {
                x = this.client.npcList.getNPC(this.pendingSlot);
            } else {
                x = this.client.playerList.getPlayer(this.pendingSlot);
            }
            if (x !== undefined) {
                x.getPosition(this.targetPosition);
                return this.rotation.member7578(this.targetPosition, z, y);
            }
            return this.rotation.member7578(undefined, z, y);
        }
        return this.rotation.rotate();
    }
}
