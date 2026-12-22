// 858 f.dui, g.fcm, bootstrap.bof (module 91)
import { EncodeType } from '../constants/EncodeType';
export function Js5ArchiveSettings(paramId, paramPriority?: any, paramLocalised?: any, paramEncodeType?: any, paramHttp?: any, t?: any) {
    const j = {} as {
        getID: () => any;
        getArchivePriority: () => any;
        isLocalised: () => any;
        getEncodeType: () => any;
        member783: () => any;
        member784: () => any;
        member785: () => any;
        member786: (v?: any) => void;
        member775: () => any;
        member774: (v?: any) => void;
        getMinDiskSize: () => any;
        setMinDiskSize: (v?: any) => void;
        member789: (v?: any) => void;
        member790: () => boolean;
        member791: () => any;
    };
    if (paramId === undefined) {
        throw new Error('1406 ');
    }
    const id = paramId;
    const priority = paramPriority;
    const localised = paramLocalised !== undefined ? paramLocalised : false;
    const encodeType = paramEncodeType !== undefined ? paramEncodeType : EncodeType.NONE;
    const http = paramHttp !== undefined ? paramHttp : false;
    const r = t !== undefined ? t : undefined;
    let b;
    let u;
    let minDiskSize;
    let n = false;
    j.getID = function () {
        return id;
    };
    j.getArchivePriority = function () {
        return priority;
    };
    j.isLocalised = function () {
        return localised;
    };
    j.getEncodeType = function () {
        return encodeType;
    };
    j.member783 = function () {
        return http;
    };
    j.member784 = function () {
        return r;
    };
    j.member785 = function () {
        return b;
    };
    j.member786 = function (v) {
        b = v;
    };
    j.member775 = function () {
        return u;
    };
    j.member774 = function (v) {
        u = v;
    };
    j.getMinDiskSize = function () {
        return minDiskSize;
    };
    j.setMinDiskSize = function (v) {
        minDiskSize = v;
    };
    j.member789 = function (v) {
        n = v;
    };
    j.member790 = function () {
        return n;
    };
    j.member791 = function () {
        if (minDiskSize === undefined) {
            return 0;
        }
        if (u === undefined) {
            return minDiskSize;
        }
        if (u < minDiskSize) {
            return 0;
        }
        return u;
    };
    return j;
}
