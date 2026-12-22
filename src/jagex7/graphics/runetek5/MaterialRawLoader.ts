// 858 f.ebc, g.fum, bootstrap.zs (module 142)
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';
export class MaterialRawLoader {
    static getMaterialCount() {
        return count;
    }
    static getMaterialArrayLength() {
        return materialArrayLength;
    }
    static init(_js5ResourceProvider, _materialsJs5) {
        js5ResourceProvider = _js5ResourceProvider;
        materialsJs5 = _materialsJs5;
    }
    static destroy() {
        count = 0;
        materialArrayLength = 0;
        materialRaws = null;
        nullMaterialRaw = null;
    }
    static getMaterialRaws() {
        return materialRaws;
    }
    static getNullMaterialRaw() {
        return nullMaterialRaw;
    }
    static service() {
        if (!js5ResourceProvider.indexReady(materialsJs5)) {
            return false;
        }
        if (materialRaws === null) {
            const ready = js5ResourceProvider.groupReady(materialsJs5, 0);
            if (ready) {
                materialArrayLength = js5ResourceProvider.getIndex(materialsJs5).getGroupFileArrayLength(0);
                materialRaws = new Array(materialArrayLength + 1);
                for (let id = 0; id < materialArrayLength; id++) {
                    const packet = js5ResourceProvider.getFile(materialsJs5, 0, id, Js5FetchPriority.member841);
                    if (packet !== undefined) {
                        materialRaws[id] = new MaterialRaw(id, packet);
                        count++;
                    }
                }
                nullMaterialRaw = new MaterialRaw(-1, null);
                return true;
            }
        }
        return false;
    }
}
var js5ResourceProvider;
var materialsJs5;
const NULL_MATERIAL_RAW_ID = 65535;
var count = 0;
var materialArrayLength = 0;
var materialRaws = null;
var nullMaterialRaw = null;
