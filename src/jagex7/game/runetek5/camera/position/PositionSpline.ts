// 858 bootstrap.bvq (module 577)
import type { Client } from '../../../../../Client';
import type { Vector } from '../Camera';
import type { Packet } from '../../../../bytepacking/Packet';
import { SplineMovement } from '../SplineMovement';
import { GameShell } from '../../../../framework/baseapp/GameShell';
import { BSplineCubic } from '../spline/BSplineCubic';

export class PositionSpline {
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

    addPath(r: BSplineCubic, s?: number) {
        this.initialized = true;
        this.paths.push(r);
        if (s !== undefined) {
            this.delays.push(s);
        } else {
            this.delays.push(0);
        }
    }

    setSpeeds(s: number, r: number) {
        if (this.movementMode !== SplineMovement.PARAMETRIC) {
            throw new Error('882 ');
        }
        this.startSpeeds.push(s);
        this.endSpeeds.push(r);
    }

    update(t: number, x: Vector, u: Vector) {
        let y = this.paths[0];
        if (this.delays[0] > 0) {
            if (this.delays[0] >= t) {
                this.delays[0] -= t;
                return;
            } else {
                t -= this.delays[0];
                this.delays[0] = 0;
            }
        }
        let worldDistance = y.getWorldDistance();
        if (this.distance >= worldDistance) {
            if (this.paths.length === 1) {
                return;
            }
            if (this.delays[1] >= t) {
                this.delays[1] -= t;
                return;
            } else {
                t -= this.delays[1];
                this.delays[1] = 0;
                this.paths.shift();
                this.delays.shift();
                this.startSpeeds.shift();
                this.endSpeeds.shift();
                this.durations.shift();
                this.distance = 0;
                this.parameter = 0;
                this.speed = 0;
                y = this.paths[0];
                worldDistance = y.getWorldDistance();
            }
        }
        if (this.movementMode === SplineMovement.PARAMETRIC) {
            const s = y.getSegmentCount();
            while (t > 0) {
                this.speed = SplineMovement.interpolateSpeed(this.parameter, s, this.startSpeeds[0], this.endSpeeds[0]);
                this.parameter += this.speed;
                t--;
            }
            this.distance = y.getDistanceAtParameter(this.parameter);
            return;
        }
        if (this.movementMode === SplineMovement.TIMED) {
            this.speed =
                SplineMovement.interpolateSpeed(this.distance, worldDistance, this.startSpeeds[0], this.endSpeeds[0], this.durations[0]) *
                t;
        } else {
            const v = t / GameShell.member3542;
            this.speed = SplineMovement.accelerate(this.distance, worldDistance, v, this.speed, x, u);
        }
        this.distance += this.speed;
        if (this.distance > worldDistance) {
            this.distance = worldDistance;
        }
    }

    ready() {
        return this.initialized && this.paths[0] !== undefined;
    }

    getParameter() {
        return this.parameter;
    }

    isSplineFinished() {
        return this.distance >= this.paths[0].getWorldDistance();
    }

    getPosition(r: Vector) {
        this.paths[0].getWorldPosition(this.distance, r);
    }

    getPositionAnchor(r: Vector) {
        this.paths[0].getWorldPosition(this.distance, r);
    }

    decode(packet: Packet, s: typeof Client) {
        this.reset();
        const t = packet.g1();
        for (let r = 0; r < t; r++) {
            this.paths.push(
                new BSplineCubic({
                    packet: packet
                })
            );
            this.delays.push(packet.gFloat());
        }
        if (this.movementMode === SplineMovement.TIMED) {
            for (let r = 0; r < t; r++) {
                this.startSpeeds.push(packet.gFloat());
                this.endSpeeds.push(packet.gFloat());
                this.durations.push(packet.gFloat());
            }
        }
        if (this.movementMode === SplineMovement.PARAMETRIC) {
            for (let r = 0; r < t; r++) {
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
