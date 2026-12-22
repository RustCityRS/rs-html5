// 858 bootstrap.cbz (module 498)
import { Js5Archive } from '../../config/Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { WorldMapAreaMetadata } from './WorldMapAreaMetadata';
export const WorldMapAreas = {} as {
    init: typeof init;
    getAreas: typeof getAreas;
    getAreasByCoord: typeof getAreasByCoord;
    getAreaByCoord: typeof getAreaByCoord;
    getAreaByDebugName: typeof getAreaByDebugName;
    getAreaByID: typeof getAreaByID;
};
let client;
let areas = null;
const init = function (_client) {
    client = _client;
};
WorldMapAreas.init = init;
const e = function () {
    if (client.indexReady(Js5Archive.JS5_WORLDMAPDATA)) {
        const r = client.getIndex(Js5Archive.JS5_WORLDMAPDATA);
        if (r === null) {
            return false;
        }
        var x = true;
        const u = 0;
        const n = r.getFileIds(u);
        for (var q = 0; q < n.length; q++) {
            var v = client.fileReady(Js5Archive.JS5_WORLDMAPDATA, u, n[q]);
            if (v === false) {
                x = false;
            }
        }
        if (!x) {
            return false;
        }
        const t = 1;
        const o = r.getFileIds(t);
        for (var q = 0; q < o.length; q++) {
            var v = client.fileReady(Js5Archive.JS5_WORLDMAPDATA, t, o[q]);
            if (v === false) {
                x = false;
            }
        }
        if (!x) {
            return false;
        }
        areas = new Array(n.length);
        for (var q = 0; q < n.length; q++) {
            var m = client.getFile(Js5Archive.JS5_WORLDMAPDATA, u, n[q], Js5FetchPriority.member840);
            var s = client.getFile(Js5Archive.JS5_WORLDMAPDATA, t, o[q], Js5FetchPriority.member840);
            if (m !== undefined && s !== undefined) {
                areas[q] = new WorldMapAreaMetadata({
                    member6051: m,
                    member6037: s,
                    myID: n[q],
                    js5ResourceProvider: client
                });
            }
        }
        return true;
    } else {
        return false;
    }
};
const getAreas = function () {
    if (areas === null && !e()) {
        return null;
    }
    return areas;
};
WorldMapAreas.getAreas = getAreas;
const getAreasByCoord = function (o) {
    if (areas === null && !e()) {
        return null;
    }
    const n = new Array(0);
    for (let i = 0; i < areas.length; i++) {
        if (areas[i].containsCoord(o)) {
            n[n.length] = areas[i];
        }
    }
    return n;
};
WorldMapAreas.getAreasByCoord = getAreasByCoord;
const getAreaByCoord = function (coord) {
    if (areas === null && !e()) {
        return null;
    }
    for (let i = 0; i < areas.length; i++) {
        if (areas[i].member6079() && areas[i].containsCoord(coord)) {
            return areas[i];
        }
    }
    return undefined;
};
WorldMapAreas.getAreaByCoord = getAreaByCoord;
const getAreaByDebugName = function (m) {
    if (areas === null && !e()) {
        return null;
    }
    for (let i = 0; i < areas.length; i++) {
        if (areas[i].getDebugName() === m) {
            return areas[i];
        }
    }
    return undefined;
};
WorldMapAreas.getAreaByDebugName = getAreaByDebugName;
const getAreaByID = function (id) {
    if (areas === null && !e()) {
        return null;
    }
    for (let i = 0; i < areas.length; i++) {
        if (areas[i].getConfigID() === id) {
            return areas[i];
        }
    }
    return undefined;
};
WorldMapAreas.getAreaByID = getAreaByID;
