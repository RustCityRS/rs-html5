// 858 bootstrap.bcp (module 397)
import type { CompositeMap, SquareLoaderOptions } from '../entities/MapSquare';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { HeightMap } from '../HeightMap';
import { MapConstants } from '../../../../constants/MapConstants';
import { RegionRotate } from '../regions/RegionRotate';
import { StaticPointLight } from '../StaticPointLight';
import { Js5Archive } from '../../config/Js5Archive';
import { MapFileType } from '../../map/MapFileType';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';

export class StaticPointLightLoader {
    private readonly squareX: number;
    private readonly squareZ: number;
    private readonly composite: CompositeMap | undefined;

    private lights: StaticPointLight[] | null = null;
    private squareLights: (StaticPointLight[] | null | undefined)[] | null = null;

    constructor(options: SquareLoaderOptions) {
        this.squareX = options.squareX;
        this.squareZ = options.squareZ;
        this.composite = options.member1644;
    }

    member4636() {
        return this.lights;
    }

    member3224() {
        return this.lights !== null;
    }

    load(G: typeof Js5ResourceProvider, _configs: typeof ConfigProvider, A: HeightMap) {
        let s;

        let F = 1;
        if (this.composite !== undefined) {
            F = this.composite.squareList.length;
        }
        if (this.squareLights === null) {
            this.squareLights = new Array(F);
        }
        let E = true;
        if (this.composite === undefined) {
            this.squareLights[0] = this.loadSquare(G, this.squareX, this.squareZ);
            if (this.squareLights[0] === null) {
                E = false;
            }
        } else {
            for (let L = 0; L < this.composite.squareList.length; L++) {
                if (this.squareLights[L] !== null && this.squareLights[L] !== undefined) {
                    continue;
                }
                this.squareLights[L] = this.loadSquare(G, this.composite.squareList[L].squareX, this.composite.squareList[L].squareZ);
                if (this.squareLights[L] === null) {
                    E = false;
                }
            }
        }
        if (!E) {
            return false;
        }
        if (this.composite === undefined) {
            this.lights = this.squareLights[0];
        } else {
            this.lights = new Array(0);
            for (let m = 0; m < MapConstants.LEVELS; m++) {
                for (let x = 0; x < MapConstants.ZONES_PER_SQUARE; x++) {
                    for (let u = 0; u < MapConstants.ZONES_PER_SQUARE; u++) {
                        const y = this.composite.clientCompositeZones[m][x][u];
                        if (y !== undefined) {
                            const J = (y.zoneX % MapConstants.ZONES_PER_SQUARE) * MapConstants.FINE_PER_ZONE;
                            const q = J + MapConstants.FINE_PER_ZONE - 1;
                            const H = (y.zoneZ % MapConstants.ZONES_PER_SQUARE) * MapConstants.FINE_PER_ZONE;
                            const n = H + MapConstants.FINE_PER_ZONE - 1;
                            const D = this.squareLights[y.squareIndex];
                            for (let v = 0; v < D.length; v++) {
                                s = D[v];
                                const position = s.getPosition();
                                if (
                                    s.getLevel() === y.level &&
                                    position[0] >= J &&
                                    position[0] <= q &&
                                    position[2] >= H &&
                                    position[2] <= n
                                ) {
                                    const B = position[0] % MapConstants.FINE_PER_ZONE;
                                    const z = position[2] % MapConstants.FINE_PER_ZONE;
                                    const r = RegionRotate.regionRotateFineX(B, z, y.zoneAngle);
                                    const o = RegionRotate.regionRotateFineZ(B, z, y.zoneAngle);
                                    this.lights.push(
                                        new StaticPointLight({
                                            member4629: s,
                                            member4630: new Float32Array([
                                                x * MapConstants.FINE_PER_ZONE + r,
                                                position[1],
                                                u * MapConstants.FINE_PER_ZONE + o
                                            ]),
                                            member4631: m,
                                            zoneAngle: y.zoneAngle
                                        })
                                    );
                                }
                            }
                        }
                    }
                }
            }
        }
        for (let v = 0; v < this.lights.length; v++) {
            s = this.lights[v];
            const K = this.squareX * MapConstants.FINE_PER_SQUARE + s.getPosition()[0];
            const I = this.squareZ * MapConstants.FINE_PER_SQUARE + s.getPosition()[2];
            s.member4632(A.member4086(s.getLevel(), K, I, true));
        }
        this.squareLights = null;
        return true;
    }

    destroy() {
        this.lights = null;
        this.squareLights = null;
    }

    private loadSquare(resourceProvider: typeof Js5ResourceProvider, squareX: number, squareZ: number): StaticPointLight[] | null {
        const squareId = squareX | (squareZ << 7);
        const ready = resourceProvider.fileReady(Js5Archive.JS5_MAPS, squareId, MapFileType.POINTLIGHTS);
        if (ready === undefined) {
            return [];
        }
        if (ready === false) {
            return null;
        }
        const packet = resourceProvider.getFile(Js5Archive.JS5_MAPS, squareId, MapFileType.POINTLIGHTS, Js5FetchPriority.COPY);
        const lights = new Array<StaticPointLight>(packet.g1());
        for (let i = 0; i < lights.length; i++) {
            lights[i] = new StaticPointLight({ packet });
        }
        return lights;
    }
}
