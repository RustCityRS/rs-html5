// 858 bootstrap.cbc (module 565)
import type { Client } from '../../../../../Client';
import type { Vector } from '../Camera';
import type { Packet } from '../../../../bytepacking/Packet';
import { BSplineCubic } from '../spline/BSplineCubic';

interface PositionProgress {
    getParameterFromWorldDistance(): number;
}

export class LookatSplineMatchPosition {
    private path: BSplineCubic;
    private positionSpline: PositionProgress;

    setPositionSpline(e: BSplineCubic, g: PositionProgress) {
        this.path = e;
        this.positionSpline = g;
    }

    ready() {
        return this.path !== undefined;
    }

    update() {}

    getLookatPosition(e: Vector) {
        this.path.getPositionAtParameter(this.positionSpline.getParameterFromWorldDistance(), e);
    }

    getLookatAnchor(e: Vector) {
        this.path.getPositionAtParameter(this.positionSpline.getParameterFromWorldDistance(), e);
    }

    getRoll() {
        return this.path.getAngleAtParameter(this.positionSpline.getParameterFromWorldDistance());
    }

    decode(packet: Packet, e: typeof Client) {
        this.path = new BSplineCubic({
            packet: packet
        });
    }
}
