// 858 bootstrap.bwl (module 258)
import { MapEnvironmentSettings } from '../../map/MapEnvironmentSettings';
import { MapConstants } from '../../../../constants/MapConstants';
import { Js5Archive } from '../../config/Js5Archive';
import { MapFileType } from '../../map/MapFileType';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
const a = MapEnvironmentSettings({
    member3222: true
});
export function EnvironmentLoader(m) {
    const e = {} as { member3223: (q?: any, o?: any) => any; member3224: () => boolean; load: typeof k; destroy: typeof n };
    let g, d;
    let j = undefined;
    let c = null;
    e.member3223 = function (q, o) {
        if (!i()) {
            return null;
        }
        if (j === undefined) {
            return c;
        } else {
            return c[q][o];
        }
    };
    if (m.squareX !== undefined && m.squareZ !== undefined) {
        g = m.squareX;
        d = m.squareZ;
        j = m.member1644;
    } else {
        throw new Error('1342 ');
    }
    e.member3224 = function () {
        return c !== null;
    };
    var i = e.member3224;
    const k = function (y, v) {
        if (j === undefined) {
            c = h(y, g, d);
        } else {
            let u = true;
            const x = new Array(j.squareList.length);
            for (let s = 0; s < j.squareList.length; s++) {
                const t = h(y, j.squareList[s].squareX, j.squareList[s].squareZ);
                if (t === null) {
                    u = false;
                } else {
                    x[s] = t;
                }
            }
            if (!u) {
                return false;
            }
            c = new Array(MapConstants.ZONES_PER_SQUARE);
            for (let r = 0; r < MapConstants.ZONES_PER_SQUARE; r++) {
                c[r] = new Array(MapConstants.ZONES_PER_SQUARE);
                for (let q = 0; q < MapConstants.ZONES_PER_SQUARE; q++) {
                    const o = j.clientCompositeZones[0][r][q];
                    if (o === undefined) {
                        c[r][q] = a;
                    } else {
                        c[r][q] = x[o.squareIndex];
                    }
                }
            }
        }
        return c !== null;
    };
    e.load = k;
    const n = function () {
        c = null;
    };
    e.destroy = n;
    var h = function (resourceProvider, t, r) {
        const o = t | (r << 7);
        const q = resourceProvider.fileReady(Js5Archive.JS5_MAPS, o, MapFileType.ENVIRONMENT);
        if (q === undefined) {
            return a;
        } else if (q === false) {
            return null;
        } else {
            return MapEnvironmentSettings({
                data: resourceProvider.getFile(Js5Archive.JS5_MAPS, o, MapFileType.ENVIRONMENT, Js5FetchPriority.member841)
            });
        }
    };
    m = undefined;
    return e;
}
