// 858 bootstrap.fj (module 414)
import type { Client } from '../../../../../Client';
import type { Packet } from '../../../../bytepacking/Packet';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { Vector } from '../Camera';
import { quat4 } from '../../../../glMatrix/quat4';
import { mat3 } from '../../../../glMatrix/mat3';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';
import { MapConstants } from '../../../../constants/MapConstants';

export class LookatOrientation {
    private readonly rotationScratch: Float32Array<ArrayBuffer>;
    private readonly orientation: Float32Array<ArrayBuffer>;

    private initialized: boolean = false;
    private pitchDelta: number = 0;
    private yawDelta: number = 0;
    private strafeDelta: number = 0;
    private forwardDelta: number = 0;
    private minX: number = -1;
    private maxX: number = -1;
    private minY: number = -1;
    private maxY: number = -1;
    private minZ: number = -1;
    private maxZ: number = -1;

    private readonly vectorScratch: Float64Array<ArrayBuffer>;
    private readonly rotationMatrix: Float32Array<ArrayBuffer>;
    private readonly position: Float32Array<ArrayBuffer>;
    private readonly targetPosition: Float32Array<ArrayBuffer>;

    constructor() {
        this.rotationScratch = quat4.create();
        this.orientation = quat4.identity();
        this.vectorScratch = new Float64Array(3);

        this.rotationMatrix = mat3.identity();
        this.position = vec3.create();
        this.targetPosition = vec3.create();
    }

    getOrientation() {
        return this.orientation;
    }

    setStrafeDelta(B: number) {
        this.strafeDelta = B;
    }

    setForwardDelta(B: number) {
        this.forwardDelta = B;
    }

    getLookatAnchor(B: Vector) {
        vec3.set(this.position, B);
    }

    setLookatAnchor(B: Vector) {
        vec3.set(B, this.position);
    }

    setYawDelta(B: number) {
        this.yawDelta = B;
    }

    setPitchDelta(B: number) {
        this.pitchDelta = B;
    }

    setDirection(B: number, D: number, C: number) {
        quat4.identity(this.orientation);
        mat3.member315(B, D, C, 0, 1, 0, this.rotationMatrix);
        mat3.member317(this.rotationScratch, this.rotationMatrix);
        quat4.conjugate(this.rotationScratch);
        quat4.multiply(this.orientation, this.rotationScratch);
        this.initialized = true;
    }

    service() {
        if (this.pitchDelta !== 0 || this.yawDelta !== 0) {
            this.vectorScratch[0] = 1;
            this.vectorScratch[1] = 0;
            this.vectorScratch[2] = 0;
            quat4.fromAngleAxis(this.vectorScratch, AngleConversion.normaliseAngle(this.pitchDelta), this.rotationScratch);
            quat4.multiply(this.orientation, this.rotationScratch);
            this.vectorScratch[0] = 0;
            this.vectorScratch[1] = 1;
            this.vectorScratch[2] = 0;
            quat4.member1357(this.vectorScratch, this.orientation);
            vec3.normalize(this.vectorScratch);
            quat4.fromAngleAxis(this.vectorScratch, -AngleConversion.normaliseAngle(this.yawDelta), this.rotationScratch);
            quat4.multiply(this.orientation, this.rotationScratch);
            this.pitchDelta = 0;
            this.yawDelta = 0;
        }
        if (this.forwardDelta !== 0 || this.strafeDelta !== 0) {
            const B = vec3.create();
            this.vectorScratch[0] = 0;
            this.vectorScratch[1] = 0;
            this.vectorScratch[2] = this.forwardDelta;
            quat4.conjugate(this.orientation);
            quat4.member1357(this.vectorScratch, this.orientation);
            vec3.add(B, this.vectorScratch);
            this.vectorScratch[0] = this.strafeDelta;
            this.vectorScratch[1] = 0;
            this.vectorScratch[2] = 0;
            quat4.member1357(this.vectorScratch, this.orientation);
            quat4.conjugate(this.orientation);
            this.vectorScratch[1] *= -1;
            vec3.add(B, this.vectorScratch);
            vec3.set(this.position, this.targetPosition);
            vec3.add(this.targetPosition, B);
            this.clampPosition(this.targetPosition);
            this.forwardDelta = 0;
            this.strafeDelta = 0;
            return true;
        }
        return false;
    }

    setMovementBounds(C: Vector, H: number, E: number, G: number, D: number, B: number, F: number) {
        this.minX = H == -1 ? -1 : C[0] - H * MapConstants.FINE_PER_TILE;
        this.maxX = E == -1 ? -1 : C[0] + E * MapConstants.FINE_PER_TILE;
        this.minY = B == -1 ? -1 : C[1] - B * MapConstants.FINE_PER_TILE;
        this.maxY = F == -1 ? -1 : C[1] + F * MapConstants.FINE_PER_TILE;
        this.minZ = G == -1 ? -1 : C[2] - G * MapConstants.FINE_PER_TILE;
        this.maxZ = D == -1 ? -1 : C[2] + D * MapConstants.FINE_PER_TILE;
    }

    getLookatMotion(): undefined {
        return undefined;
    }

    getLookatPosition(B: Vector) {
        vec3.set(this.position, B);
    }

    getLookatTarget(B: Vector) {
        vec3.set(this.targetPosition, B);
    }

    getLookatCoord(B: CoordFine) {
        this.getLookatAnchor(B.position);
    }

    getRoll() {
        return 0;
    }

    ready() {
        return this.initialized;
    }

    decode(C: Packet, B: typeof Client) {
        C.gFloatArray(this.orientation);
        this.initialized = true;
    }

    private clampPosition(B: Float32Array) {
        if (this.minX != -1 && B[0] < this.minX) {
            B[0] = this.minX;
        }
        if (this.maxX != -1 && B[0] > this.maxX) {
            B[0] = this.maxX;
        }
        if (this.minY != -1 && B[1] < this.minY) {
            B[1] = this.minY;
        }
        if (this.maxY != -1 && B[1] > this.maxY) {
            B[1] = this.maxY;
        }
        if (this.minZ != -1 && B[2] < this.minZ) {
            B[2] = this.minZ;
        }
        if (this.maxZ != -1 && B[2] > this.maxZ) {
            B[2] = this.maxZ;
        }
    }
}
