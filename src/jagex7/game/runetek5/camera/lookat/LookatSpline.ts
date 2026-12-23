// 858 bootstrap.dg (module 564)
import type { Client } from '../../../../../Client';
import type { Vector } from '../Camera';
import type { Packet } from '../../../../bytepacking/Packet';
import { SplineMovement } from '../SplineMovement';
import { GameShell } from '../../../../framework/baseapp/GameShell';
import { BSplineCubic } from '../spline/BSplineCubic';

export class LookatSpline {
    private initialized: boolean = false;

    private readonly paths: BSplineCubic[] = [];
    private readonly delays: number[] = [];

    private distance: number = 0;
    private parameter: number = 0;
    private speed: number = 0;

    private readonly movementMode: number;

    private readonly startSpeeds: number[] = [];
    private readonly endSpeeds: number[] = [];
    private readonly durations: number[] = [];

    constructor(options: { movementMode: number }) {
        this.movementMode = SplineMovement.TIMED;
        this.movementMode = options.movementMode;
    }

    addPath(s: BSplineCubic, t?: number) {
        this.initialized = true;
        this.paths.push(s);
        if (t !== undefined) {
            this.delays.push(t);
        } else {
            this.delays.push(0);
        }
    }

    setSpeeds(t: number, s: number) {
        if (this.movementMode !== SplineMovement.PARAMETRIC) {
            throw new Error('1745 ');
        }
        this.startSpeeds.push(t);
        this.endSpeeds.push(s);
    }

    ready() {
        return this.initialized && this.paths[0] !== undefined;
    }

    getParameter() {
        return this.parameter;
    }

    update(u: number, y: Vector, v: Vector) {
        let z = this.paths[0];
        if (this.delays[0] > 0) {
            if (this.delays[0] >= u) {
                this.delays[0] -= u;
                return;
            } else {
                u -= this.delays[0];
                this.delays[0] = 0;
            }
        }
        let worldDistance = z.getWorldDistance();
        if (this.distance >= worldDistance) {
            if (this.paths.length === 1) {
                return;
            }
            if (this.delays[1] >= u) {
                this.delays[1] -= u;
                return;
            } else {
                u -= this.delays[1];
                this.delays[1] = 0;
                this.paths.shift();
                this.delays.shift();
                this.startSpeeds.shift();
                this.endSpeeds.shift();
                this.durations.shift();
                this.distance = 0;
                this.parameter = 0;
                this.speed = 0;
                z = this.paths[0];
                worldDistance = z.getWorldDistance();
            }
        }
        if (this.movementMode === SplineMovement.PARAMETRIC) {
            const t = z.getSegmentCount();
            while (u > 0) {
                this.speed = SplineMovement.interpolateSpeed(this.parameter, t, this.startSpeeds[0], this.endSpeeds[0]);
                this.parameter += this.speed;
                u--;
            }
            this.distance = z.getDistanceAtParameter(this.parameter);
            return;
        }
        if (this.movementMode === SplineMovement.TIMED) {
            this.speed =
                SplineMovement.interpolateSpeed(this.distance, worldDistance, this.startSpeeds[0], this.endSpeeds[0], this.durations[0]) *
                u;
        } else {
            const x = u / GameShell.member3542;
            this.speed = SplineMovement.accelerate(this.distance, worldDistance, x, this.speed, y, v);
        }
        this.distance += this.speed;
        if (this.distance > worldDistance) {
            this.distance = worldDistance;
        }
    }

    getLookatPosition(s: Vector) {
        this.paths[0].getWorldPosition(this.distance, s);
    }

    getLookatAnchor(s: Vector) {
        this.paths[0].getWorldPosition(this.distance, s);
    }

    getRoll() {
        return this.paths[0].getAngleAtDistance(this.distance);
    }

    decode(packet: Packet, t: typeof Client) {
        this.reset();
        const u = packet.g1();
        for (let s = 0; s < u; s++) {
            this.paths.push(
                new BSplineCubic({
                    packet: packet
                })
            );
            this.delays.push(packet.gFloat());
        }
        if (this.movementMode === SplineMovement.TIMED) {
            for (let s = 0; s < u; s++) {
                this.startSpeeds.push(packet.gFloat());
                this.endSpeeds.push(packet.gFloat());
                this.durations.push(packet.gFloat());
            }
        }
        if (this.movementMode === SplineMovement.PARAMETRIC) {
            for (let s = 0; s < u; s++) {
                this.startSpeeds.push(packet.gFloat());
                this.endSpeeds.push(packet.gFloat());
            }
        }
        this.initialized = true;
    }

    private reset() {
        this.paths.length = 0;
        this.delays.length = 0;
        this.startSpeeds.length = 0;
        this.endSpeeds.length = 0;
        this.durations.length = 0;
        this.distance = 0;
        this.parameter = 0;
        this.speed = 0;
    }
}
