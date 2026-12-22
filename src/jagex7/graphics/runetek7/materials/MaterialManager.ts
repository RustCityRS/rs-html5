// 858 f.dvj, g.fjf, bootstrap.bjz (module 147)
import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';
export const MaterialManager = {} as {
    init: typeof init;
    serialize: typeof serialize;
    getMaterialCount: typeof getMaterialCount;
    getMaterials: typeof getMaterials;
    hasMaterials: typeof hasMaterials;
    getMaterial: typeof getMaterial;
    mainLogic: typeof mainLogic;
};
let js5ResourceProvider;
let materialsJs5;
const NULL_MATERIAL_ID = 65535;
let materialRawLoader;
let count;
let arrayLength;
let materials = null;
const init = function (params) {
    if (params.js5ResourceProvider !== undefined) {
        js5ResourceProvider = params.js5ResourceProvider;
        materialsJs5 = params.materialsJs5;
        materialRawLoader = MaterialRawLoader;
        materialRawLoader.init(js5ResourceProvider, materialsJs5);
    } else {
        count = params.materialCount;
        arrayLength = params.materialArrayLength;
        materials = params.materials;
        for (let id = 0; id < arrayLength; id++) {
            if (materials[id] !== undefined) {
                materials[id] = new Material(undefined, materials[id]);
            }
        }
        if (materials[arrayLength] !== undefined) {
            materials[NULL_MATERIAL_ID] = new Material(undefined, materials[arrayLength]);
        }
    }
};
MaterialManager.init = init;
const serialize = function () {
    const serializedMaterials = new Array(arrayLength + 1);
    for (let id = 0; id < arrayLength; id++) {
        if (materials[id] !== undefined) {
            serializedMaterials[id] = materials[id].serialize();
        }
    }
    if (materials[NULL_MATERIAL_ID] !== undefined) {
        serializedMaterials[arrayLength] = materials[NULL_MATERIAL_ID].serialize();
    }
    return {
        materialCount: count,
        materialArrayLength: arrayLength,
        materials: serializedMaterials
    };
};
MaterialManager.serialize = serialize;
const getMaterialCount = function () {
    return count;
};
MaterialManager.getMaterialCount = getMaterialCount;
const getMaterials = function () {
    return materials;
};
MaterialManager.getMaterials = getMaterials;
const hasMaterials = function () {
    return materials !== null;
};
MaterialManager.hasMaterials = hasMaterials;
const getMaterial = function (id) {
    if (materials === null) {
        throw new Error('1826 ');
    }
    return materials[id];
};
MaterialManager.getMaterial = getMaterial;
const mainLogic = function () {
    if (materials === null) {
        const loaded = materialRawLoader.service();
        if (loaded) {
            arrayLength = materialRawLoader.getMaterialArrayLength();
            count = materialRawLoader.getMaterialCount();
            const materialRaws = materialRawLoader.getMaterialRaws();
            materials = new Array(arrayLength);
            for (let id = 0; id < arrayLength; id++) {
                if (materialRaws[id] !== undefined) {
                    materials[id] = new Material(materialRaws[id]);
                } else {
                    materialRaws[id] = null;
                }
            }
            materials[NULL_MATERIAL_ID] = new Material(materialRawLoader.getNullMaterialRaw());
            materialRawLoader.destroy();
            materialRawLoader = null;
        }
    }
};
MaterialManager.mainLogic = mainLogic;
