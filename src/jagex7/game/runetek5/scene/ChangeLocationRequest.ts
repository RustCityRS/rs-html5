// 858 bootstrap.wa (module 419)
import type { LocationContainer } from './entities/LocationContainer';
import type { LocTypeCustomisation } from '../config/loctype/LocTypeCustomisation';

interface ChangeLocationOptions {
    level: number;
    tileX$0: number;
    tileZ$0: number;
    layer$0: number;
    angle: number;
    shape: number;
    type?: number;
    seq?: number;
    delay?: number;
    customisation?: LocTypeCustomisation;
}

export class ChangeLocationRequest {
    private readonly level: number;
    private readonly tileX: number;
    private readonly tileZ: number;
    private readonly angle: number;
    private readonly shape: number;
    private readonly layer: number;

    private type: number | undefined;

    private readonly customisation: LocTypeCustomisation | undefined;
    private readonly seq: number | undefined;
    private readonly delay: number;

    constructor(options: ChangeLocationOptions) {
        this.level = options.level;
        this.tileX = options.tileX$0;
        this.tileZ = options.tileZ$0;
        this.angle = options.angle;
        this.shape = options.shape;
        this.layer = options.layer$0;

        if (options.type !== undefined) {
            this.type = options.type;
            this.customisation = options.customisation;
            this.delay = 0;
        } else if (options.seq !== undefined) {
            this.seq = options.seq;
            this.delay = options.delay ?? 0;
        } else {
            throw new Error('1573 ');
        }
    }

    getLevel() {
        return this.level;
    }

    getTileX() {
        return this.tileX;
    }

    getTileZ() {
        return this.tileZ;
    }

    getAngle() {
        return this.angle;
    }

    getShape() {
        return this.shape;
    }

    getType() {
        return this.type;
    }

    setType(_type: number) {
        this.type = _type;
    }

    getCustomisation() {
        return this.customisation;
    }

    getSeq() {
        return this.seq;
    }

    getDelay() {
        return this.delay;
    }

    applyToLocationContainer(container: LocationContainer) {
        if (this.type !== undefined) {
            if (this.type !== -1) {
                container.applyAddLocation(this);
            } else {
                container.applyRemoveLocation(this);
            }
        } else if (this.seq !== undefined) {
            container.applyAnimateLocation(this);
        }
    }
}
