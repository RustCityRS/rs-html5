// 858 f.ebc, g.fum, bootstrap.zs (module 142)
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { Js5ArchiveSettings } from '../../js5/Js5ArchiveSettings';

type Archive = Js5ArchiveSettings;
let js5ResourceProvider: typeof Js5ResourceProvider;
let materialsJs5: Archive;
let count = 0;
let materialArrayLength = 0;
let materialRaws: (MaterialRaw | null | undefined)[] | null = null;
let nullMaterialRaw: MaterialRaw | null = null;

export class MaterialRawLoader {
    static getMaterialCount() {
        return count;
    }

    static getMaterialArrayLength() {
        return materialArrayLength;
    }

    static init(provider: typeof Js5ResourceProvider, archive: Archive): void {
        js5ResourceProvider = provider;
        materialsJs5 = archive;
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
                materialRaws = new Array<MaterialRaw | null | undefined>(materialArrayLength + 1);
                for (let id = 0; id < materialArrayLength; id++) {
                    const packet = js5ResourceProvider.getFile(materialsJs5, 0, id, Js5FetchPriority.COPY);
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
