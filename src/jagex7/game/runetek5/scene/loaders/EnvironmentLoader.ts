// 858 bootstrap.bwl (module 258)
import type { CompositeMap, SquareLoaderOptions } from '../entities/MapSquare';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import { MapEnvironmentSettings } from '../../map/MapEnvironmentSettings';
import { MapConstants } from '../../../../constants/MapConstants';
import { Js5Archive } from '../../config/Js5Archive';
import { MapFileType } from '../../map/MapFileType';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';

const a = new MapEnvironmentSettings({
    useDefaults: true
});

export class EnvironmentLoader {
    private readonly squareX: number;
    private readonly squareZ: number;
    private readonly composite: CompositeMap | undefined;

    private environments: MapEnvironmentSettings | MapEnvironmentSettings[][] | null = null;

    constructor(options: SquareLoaderOptions) {
        this.squareX = options.squareX;
        this.squareZ = options.squareZ;
        this.composite = options.member1644;
    }

    member3223(q: number, o: number) {
        if (!this.hasEnvironments()) {
            return null;
        }
        if (!Array.isArray(this.environments)) {
            return this.environments;
        } else {
            return this.environments[q][o];
        }
    }

    hasEnvironments() {
        return this.environments !== null;
    }

    load(y: typeof Js5ResourceProvider, _configs: typeof ConfigProvider) {
        if (this.composite === undefined) {
            this.environments = this.loadSquare(y, this.squareX, this.squareZ);
        } else {
            let u = true;
            const squareEnvironments = new Array<MapEnvironmentSettings>(this.composite.squareList.length);
            for (let s = 0; s < this.composite.squareList.length; s++) {
                const t = this.loadSquare(y, this.composite.squareList[s].squareX, this.composite.squareList[s].squareZ);
                if (t === null) {
                    u = false;
                } else {
                    squareEnvironments[s] = t;
                }
            }
            if (!u) {
                return false;
            }
            this.environments = new Array(MapConstants.ZONES_PER_SQUARE);
            for (let r = 0; r < MapConstants.ZONES_PER_SQUARE; r++) {
                this.environments[r] = new Array(MapConstants.ZONES_PER_SQUARE);
                for (let q = 0; q < MapConstants.ZONES_PER_SQUARE; q++) {
                    const o = this.composite.clientCompositeZones[0][r][q];
                    if (o === undefined) {
                        this.environments[r][q] = a;
                    } else {
                        this.environments[r][q] = squareEnvironments[o.squareIndex];
                    }
                }
            }
        }
        return this.environments !== null;
    }

    destroy() {
        this.environments = null;
    }

    private loadSquare(resourceProvider: typeof Js5ResourceProvider, t: number, r: number): MapEnvironmentSettings | null {
        const o = t | (r << 7);
        const q = resourceProvider.fileReady(Js5Archive.JS5_MAPS, o, MapFileType.ENVIRONMENT);
        if (q === undefined) {
            return a;
        } else if (q === false) {
            return null;
        } else {
            return new MapEnvironmentSettings({
                data: resourceProvider.getFile(Js5Archive.JS5_MAPS, o, MapFileType.ENVIRONMENT, Js5FetchPriority.COPY)
            });
        }
    }
}
