// 858 bootstrap.cbz (module 498)
import type { CoordGrid } from '../../../shared/movement/CoordGrid';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5Archive } from '../../config/Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { WorldMapAreaMetadata } from './WorldMapAreaMetadata';

export class WorldMapAreas {
    static init(provider: typeof Js5ResourceProvider) {
        archives = provider;
    }

    static getAreas() {
        if (areas === null && !loadAreas()) {
            return null;
        }
        return areas;
    }

    static getAreasByCoord(coord: CoordGrid): WorldMapAreaMetadata[] | null {
        if (areas === null && !loadAreas()) {
            return null;
        }
        const matches: WorldMapAreaMetadata[] = [];
        for (const area of areas) {
            if (area.containsCoord(coord)) {
                matches.push(area);
            }
        }
        return matches;
    }

    static getAreaByCoord(coord: CoordGrid) {
        if (areas === null && !loadAreas()) {
            return null;
        }
        for (let i = 0; i < areas.length; i++) {
            if (areas[i].member6079() && areas[i].containsCoord(coord)) {
                return areas[i];
            }
        }
        return undefined;
    }

    static getAreaByDebugName(m: string) {
        if (areas === null && !loadAreas()) {
            return null;
        }
        for (let i = 0; i < areas.length; i++) {
            if (areas[i].getDebugName() === m) {
                return areas[i];
            }
        }
        return undefined;
    }

    static getAreaByID(id: number) {
        if (areas === null && !loadAreas()) {
            return null;
        }
        for (let i = 0; i < areas.length; i++) {
            if (areas[i].getConfigID() === id) {
                return areas[i];
            }
        }
        return undefined;
    }
}
let archives: typeof Js5ResourceProvider;
let areas: WorldMapAreaMetadata[] | null = null;

function loadAreas(): boolean {
    let v: boolean | undefined;

    if (archives.indexReady(Js5Archive.JS5_WORLDMAPDATA)) {
        const r = archives.getIndex(Js5Archive.JS5_WORLDMAPDATA);
        if (r === null) {
            return false;
        }
        let x = true;
        const u = 0;
        const n = r.getFileIds(u);
        for (let q = 0; q < n.length; q++) {
            v = archives.fileReady(Js5Archive.JS5_WORLDMAPDATA, u, n[q]);
            if (v === false) {
                x = false;
            }
        }
        if (!x) {
            return false;
        }
        const t = 1;
        const o = r.getFileIds(t);
        for (let q = 0; q < o.length; q++) {
            v = archives.fileReady(Js5Archive.JS5_WORLDMAPDATA, t, o[q]);
            if (v === false) {
                x = false;
            }
        }
        if (!x) {
            return false;
        }
        areas = new Array(n.length);
        for (let q = 0; q < n.length; q++) {
            const m = archives.getFile(Js5Archive.JS5_WORLDMAPDATA, u, n[q], Js5FetchPriority.SHARED);
            const s = archives.getFile(Js5Archive.JS5_WORLDMAPDATA, t, o[q], Js5FetchPriority.SHARED);
            if (m !== undefined && s !== undefined) {
                areas[q] = new WorldMapAreaMetadata({
                    member6051: m,
                    member6037: s,
                    myID: n[q],
                    js5ResourceProvider: archives
                });
            }
        }
        return true;
    } else {
        return false;
    }
}
