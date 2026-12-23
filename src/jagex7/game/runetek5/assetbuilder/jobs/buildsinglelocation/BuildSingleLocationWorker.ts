// 858 f.ecs (module 199)
import type { ContourHeights } from '../../../config/loctype/LocType';
import type { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import type { WorkerResources, TerrainMaterial } from '../../AssetWorkerMessage';
import { ModelRT7, type SerializedModel } from '../../../../../graphics/runetek7/model/ModelRT7';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';

export interface SingleLocationRequest {
    member2366: SerializedModel;
    hillchange_mode: number;
    hillchange_value: number;
    angle: number;
    member2242: number;
    member2243: number;
    member2370: number;
    member2371: ContourHeights | null;
}

export class BuildSingleLocationWorker {
    readonly name: string;

    private readonly model: SerializedModel;
    private readonly angle: number;
    private readonly width: number;
    private readonly length: number;
    private readonly centreHeight: number;
    private readonly hillChangeMode: number;
    private readonly hillChangeValue: number;
    private readonly contourHeights: ContourHeights | null;

    constructor(options: { request: SingleLocationRequest }) {
        if (
            options.request.member2366 !== undefined &&
            options.request.hillchange_mode !== undefined &&
            options.request.hillchange_value !== undefined
        ) {
            this.model = options.request.member2366;
            this.hillChangeMode = options.request.hillchange_mode;
            this.hillChangeValue = options.request.hillchange_value;
            this.angle = options.request.angle;
            this.width = options.request.member2242;
            this.length = options.request.member2243;
            this.centreHeight = options.request.member2370;
            this.contourHeights = options.request.member2371;
            this.name = '';
        } else {
            throw new Error('2064 ');
        }
    }

    member2237(p: WorkerResources, q: number, o: TerrainMaterial[]) {}

    receiveTextureAtlases(o: TextureAtlasesInfo, p: number) {}

    service(y: WorkerResources) {
        const modelRT7 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, undefined, this.model);
        let r = undefined;
        if (this.contourHeights !== null && this.hillChangeMode !== HillChange.member1852) {
            const x = (H: number, G: number) => {
                let J: number;

                if (this.angle === 1) {
                    J = H;
                    H = G;
                    G = -J;
                } else if (this.angle === 2) {
                    H = -H;
                    G = -G;
                } else if (this.angle === 3) {
                    J = H;
                    H = -G;
                    G = J;
                }
                H += this.width / 2;
                if (H < 0) {
                    H = 0;
                } else if (H >= this.width) {
                    H = this.width - 1;
                }
                G += this.length / 2;
                if (G < 0) {
                    G = 0;
                } else if (G >= this.length) {
                    G = this.length - 1;
                }
                const K = 512;
                const B = Math.floor(H / K);
                const I = Math.floor(G / K);
                const D = H & (K - 1);
                const C = G & (K - 1);
                const F = (this.contourHeights.floorHeights[B][I] * (K - D) + this.contourHeights.floorHeights[B + 1][I] * D) / K;
                const E = (this.contourHeights.floorHeights[B][I + 1] * (K - D) + this.contourHeights.floorHeights[B + 1][I + 1] * D) / K;
                return (F * (K - C) + E * C) / K - this.centreHeight;
            };
            const s = (H: number, G: number) => {
                let J: number;

                if (this.contourHeights.ceilingHeights === undefined) {
                    return undefined;
                }
                if (this.angle === 1) {
                    J = H;
                    H = G;
                    G = -J;
                } else if (this.angle === 2) {
                    H = -H;
                    G = -G;
                } else if (this.angle === 3) {
                    J = H;
                    H = -G;
                    G = J;
                }
                H += this.width / 2;
                if (H < 0) {
                    H = 0;
                } else if (H >= this.width) {
                    H = this.width - 1;
                }
                G += this.length / 2;
                if (G < 0) {
                    G = 0;
                } else if (G >= this.length) {
                    G = this.length - 1;
                }
                const K = 512;
                const B = Math.floor(H / K);
                const I = Math.floor(G / K);
                const D = H & (K - 1);
                const C = G & (K - 1);
                const F = (this.contourHeights.ceilingHeights[B][I] * (K - D) + this.contourHeights.ceilingHeights[B + 1][I] * D) / K;
                const E =
                    (this.contourHeights.ceilingHeights[B][I + 1] * (K - D) + this.contourHeights.ceilingHeights[B + 1][I + 1] * D) / K;
                return (F * (K - C) + E * C) / K - this.centreHeight;
            };
            if (this.hillChangeMode === HillChange.ROTATE$1) {
                const t = (this.hillChangeValue & 255) * 4;
                const q = ((this.hillChangeValue >> 8) & 255) * 4;
                const z = ((this.hillChangeValue >> 16) & 255) << 2;
                const v = ((this.hillChangeValue >> 24) & 255) << 2;
                r = modelRT7.member2120(t, q, z, v, x);
            } else {
                modelRT7.member1725(this.hillChangeMode, this.hillChangeValue, x, s);
            }
        }
        const o: ArrayBuffer[] = [];
        const u = modelRT7.serialize(false, o);
        const p = {
            member2374: r,
            member2375: u
        };
        if (r !== undefined && r.buffer instanceof ArrayBuffer) {
            o.push(r.buffer);
        }
        return {
            result: p,
            resultTransfers: o
        };
    }
}
