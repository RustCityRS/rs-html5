// 858 f.ddn (module 200)
import type { WaterPatch } from '../../../../../graphics/runetek7/water/WaterPatch';
import type { WorkerResources } from '../../AssetWorkerMessage';
import type { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import type { BuiltWater } from './BuildWaterMain';
import { WaterPatchRenderer } from '../../../../../graphics/runetek7/water/WaterPatchRenderer';
import { MapConstants } from '../../../../../constants/MapConstants';

export interface WaterRequest {
    requestedLod: number;
    waterPatches: WaterPatch[];
    tilesPerSquare: number;
    tileHeights: Float32Array[];
}

interface PendingWater {
    patch: WaterPatch;
    materialIds: number[];
    requested: boolean;
    textureAtlasesInfo: TextureAtlasesInfo | null;
}

export class BuildWaterWorker {
    readonly name = '';

    private readonly pending: PendingWater[];
    private readonly tileHeights: Float32Array[];
    private readonly sampleSpacing: number;

    constructor({ request }: { request: WaterRequest }) {
        const { requestedLod, waterPatches, tilesPerSquare, tileHeights } = request;
        if (requestedLod === undefined || waterPatches === undefined || tilesPerSquare === undefined || tileHeights === undefined) {
            throw new Error('2154 ');
        }
        this.tileHeights = tileHeights;
        this.sampleSpacing = Math.floor(MapConstants.TILES_PER_SQUARE / tilesPerSquare) * MapConstants.FINE_PER_TILE;
        this.pending = waterPatches.map<PendingWater>((patch) => {
            const { material } = patch;
            return {
                patch,
                materialIds: [
                    material.diffuseMaterialId,
                    material.normalMaterialId,
                    material.secondaryDiffuseMaterialId,
                    material.secondaryNormalMaterialId,
                    material.foamMaterialId,
                    material.blendMaskMaterialId
                ],
                requested: false,
                textureAtlasesInfo: null
            };
        });
    }

    receiveTextureAtlases(atlases: TextureAtlasesInfo, index: number): void {
        this.pending[index].textureAtlasesInfo = atlases;
        this.pending[index].requested = false;
    }

    service(resources: WorkerResources, workerId: number) {
        let ready = true;
        for (const [index, job] of this.pending.entries()) {
            if (job.textureAtlasesInfo === null) {
                if (!job.requested) {
                    resources.requestMaterials(job.materialIds, workerId, index);
                    job.requested = true;
                }
                ready = false;
            }
        }
        if (!ready) {
            return null;
        }

        const results: BuiltWater[] = [];
        const buffers: ArrayBuffer[] = [];
        for (const { patch, textureAtlasesInfo } of this.pending) {
            const renderer = new WaterPatchRenderer({
                textureAtlasesInfo,
                patch,
                sampleHeight: (x, z) => this.sampleHeight(x + patch.origin[0], z + patch.origin[2])
            });
            const patchData = renderer.serialize();
            results.push({ patchData });
            buffers.push(patchData.arrayBufferData, patchData.indexBufferData);
        }
        return { result: results, resultTransfers: buffers };
    }

    // The height map has a one-sample border around the square.
    private sampleHeight(x: number, z: number): number {
        const heights = this.tileHeights;
        const spacing = this.sampleSpacing;
        const x0 = Math.min(Math.max(0, Math.floor(x / spacing) + 1), heights.length - 1);
        const x1 = Math.min(x0 + 1, heights.length - 1);
        const z0 = Math.min(Math.max(0, Math.floor(z / spacing) + 1), heights[x0].length - 1);
        const z1 = Math.min(z0 + 1, heights[x0].length - 1);
        const dx = x & (spacing - 1);
        const dz = z & (spacing - 1);
        const near = (heights[x0][z0] * (spacing - dx) + heights[x1][z0] * dx) / spacing;
        const far = (heights[x0][z1] * (spacing - dx) + heights[x1][z1] * dx) / spacing;
        return (near * (spacing - dz) + far * dz) / spacing;
    }
}
