// 858 f.dvj, g.fjf, bootstrap.bjz (module 147)
import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';
import type { Js5ArchiveSettings } from '../../../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';

interface MaterialSource {
    js5ResourceProvider: typeof Js5ResourceProvider;
    materialsJs5: Js5ArchiveSettings;
}

interface SerializedMaterials {
    js5ResourceProvider?: undefined;
    materialCount: number;
    materialArrayLength: number;
    materials: Uint32Array[];
}

function isMaterialSource(params: MaterialSource | SerializedMaterials): params is MaterialSource {
    return params.js5ResourceProvider !== undefined;
}

const NULL_MATERIAL_ID = 65535;
let loader: typeof MaterialRawLoader | null;
let count: number;
let arrayLength: number;
let materials: Material[] | null = null;

export class MaterialManager {
    static init(params: MaterialSource | SerializedMaterials): void {
        if (isMaterialSource(params)) {
            loader = MaterialRawLoader;
            loader.init(params.js5ResourceProvider, params.materialsJs5);
            return;
        }
        count = params.materialCount;
        arrayLength = params.materialArrayLength;
        // Workers own this sparse array after transfer and expand its material slots in place.
        const decoded: (Material | Uint32Array)[] = params.materials;
        for (let id = 0; id < arrayLength; id++) {
            const packed = params.materials[id];
            if (packed !== undefined) {
                decoded[id] = new Material(undefined, packed);
            }
        }
        const fallback = params.materials[arrayLength];
        if (fallback !== undefined) {
            decoded[NULL_MATERIAL_ID] = new Material(undefined, fallback);
        }
        materials = decoded as Material[];
    }

    static serialize(): SerializedMaterials {
        const serialized = new Array<Uint32Array>(arrayLength + 1);
        for (let id = 0; id < arrayLength; id++) {
            if (materials[id] !== undefined) {
                serialized[id] = materials[id].serialize();
            }
        }
        if (materials[NULL_MATERIAL_ID] !== undefined) {
            serialized[arrayLength] = materials[NULL_MATERIAL_ID].serialize();
        }
        return {
            materialCount: count,
            materialArrayLength: arrayLength,
            materials: serialized
        };
    }

    static getMaterialCount(): number {
        return count;
    }

    static getMaterials(): Material[] | null {
        return materials;
    }

    static hasMaterials(): boolean {
        return materials !== null;
    }

    static getMaterial(id: number): Material | undefined {
        if (materials === null) {
            throw new Error('1826 ');
        }
        return materials[id];
    }

    static mainLogic(): void {
        if (materials !== null || !loader.service()) {
            return;
        }
        arrayLength = loader.getMaterialArrayLength();
        count = loader.getMaterialCount();
        const raw = loader.getMaterialRaws();
        materials = new Array<Material>(arrayLength);
        for (let id = 0; id < arrayLength; id++) {
            if (raw[id] !== undefined) {
                materials[id] = new Material(raw[id]);
            } else {
                raw[id] = null;
            }
        }
        materials[NULL_MATERIAL_ID] = new Material(loader.getNullMaterialRaw());
        loader.destroy();
        loader = null;
    }
}
