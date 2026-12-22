// 858 bootstrap.bmo (module 579)
import { CameraBase } from '../../../graphics/view/CameraBase';
import { CameraState } from './CameraState';
import { quat4 } from '../../../glMatrix/quat4';
import { CoordFine } from '../../shared/movement/CoordFine';
import { mat4 } from '../../../glMatrix/mat4';
import { CameraMovement } from './CameraMovement';
import { PositionMode } from './PositionMode';
import { CameraHelpers } from './CameraHelpers';
import { CameraControlMode } from './CameraControlMode';
import { LookatMode } from './LookatMode';
import { LookatPoint } from './lookat/LookatPoint';
import { LookatEntity } from './lookat/LookatEntity';
import { LookatSpline } from './lookat/LookatSpline';
import { SplineMovement } from './SplineMovement';
import { LookatOrientation } from './lookat/LookatOrientation';
import { LookatSplineMatchPosition } from './lookat/LookatSplineMatchPosition';
import { PositionPoint } from './position/PositionPoint';
import { PositionEntity } from './position/PositionEntity';
import { PositionSpline } from './position/PositionSpline';
import { MapConstants } from '../../../constants/MapConstants';
import { vec3 } from '../../../glMatrix/vec3';
import { LODConstants } from '../lod/LODConstants';
import { LegacyCameraMovement } from './LegacyCameraMovement';
import { DeceleratingMovement } from './DeceleratingMovement';
import { CameraUpdateFlags } from './CameraUpdateFlags';
import { CameraEffectType } from './effects/CameraEffectType';
import { Shake } from './effects/Shake';
import { ZTilt } from './effects/ZTilt';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
export function Camera(aj?: any) {
    const bb = CameraBase() as ReturnType<typeof CameraBase> & {
        member8874(): any;
        member8875(be?: any): any;
        member8804(): any;
        member8805(): any;
        member8806(): any;
        member8876(): any;
        member8877(be?: any): any;
        member8878(): any;
        member3778(be?: any): any;
        member8879(): any;
        member8880(): any;
        member8881(): any;
        member8882(be?: any, bh?: any): any;
        member8883(): any;
        member8884(be?: any, bh?: any): any;
        member8885(): any;
        member8886(be?: any): any;
        member8887(be?: any): any;
        getEffect(be?: any): any;
        member8888(): any;
        member8889(): any;
        member8890(bh?: any, be?: any): any;
        member8891(): any;
        member8892(be?: any): any;
        member8893(bh?: any, be?: any): any;
        member8894(be?: any, bj?: any, bh?: any): any;
        member8895(): any;
        member8896(bh?: any, be?: any): any;
        member8897(): any;
        member8898(): any;
        member8899(bh?: any, be?: any, bl?: any, bj?: any): any;
        member8900(): any;
        member8901(be?: any, bh?: any): any;
        getFieldOfView(): any;
        getAspectRatio(): any;
        getNear(): any;
        member3627(be?: any): any;
        getDistanceForLOD(): any;
        member8902(): any;
        member8903(): any;
        update(bA?: any, be?: any, bC?: any, bm?: any, bj?: any): any;
        ready(): any;
        member3620(be?: any): any;
        member3621(be?: any): any;
        member8904(be?: any): any;
        member8905(be?: any): any;
        member8906(be?: any): any;
        member8907(be?: any): any;
        member8908(be?: any): any;
        member8909(be?: any): any;
        getViewMatrix(viewMatrix?: any): any;
        member8910(be?: any): any;
        member8809(bh?: any, be?: any): any;
        member7721(be?: any): any;
        member6100(be?: any): any;
        member8822(be?: any): any;
        member8911(be?: any): any;
        member8912(be?: any): any;
        member8892(be?: any): any;
        member8913(be?: any): any;
        member8914(be?: any): any;
        member8915(be?: any): any;
        member8916(be?: any): any;
        member8917(bh?: any, be?: any): any;
        member8918(bh?: any, be?: any): any;
        member8919(bh?: any, be?: any): any;
        member8920(be?: any): any;
        member8921(be?: any): any;
        member6102(bA?: any, bq?: any, bD?: any): any;
        member8922(): any;
        member8923(be?: any): any;
        member8924(): any;
        member8925(be?: any): any;
        member8926(bh?: any, be?: any): any;
        member8927(): any;
        member8928(): any;
        member8929(): any;
        member8930(): any;
        member8931(): any;
        member8932(): any;
        member8933(): any;
        member8934(be?: any): any;
        rotate(be?: any): any;
        member8810(be?: any, bj?: any, bh?: any): any;
        member8935(bh?: any, be?: any): any;
        member8936(bh?: any, be?: any): any;
        member8937(be?: any): any;
        member8813(bl?: any, be?: any, br?: any, bj?: any, bh?: any, bq?: any, bo?: any, bm?: any): any;
        member8741(bj?: any, be?: any, bm?: any, bh?: any, bl?: any): any;
        moveTo(bq?: any, bh?: any, be?: any, bm?: any, bl?: any, bo?: any, bj?: any): any;
        lookAt(bq?: any, bh?: any, be?: any, bm?: any, bl?: any, bo?: any, bj?: any): any;
        member8938(bm?: any, bh?: any, bj?: any): any;
        member8939(bj?: any, bh?: any, be?: any, bl?: any): any;
        member8940(bj?: any, bl?: any, bm?: any, bo?: any, be?: any, bh?: any): any;
    };
    let a2 = CameraState.member8868;
    bb.member8874 = function () {
        return a2;
    };
    bb.member8875 = function (be) {
        if (a2 === CameraState.member8868) {
            if (be !== CameraState.member8868) {
                throw new Error('1222 ' + be);
            }
        } else {
            if (be === CameraState.member8868) {
                throw new Error('1223 ');
            }
            a2 = be;
        }
    };
    const u = bb.member8875;
    const m = quat4.create();
    const z = quat4.create();
    const aQ = new Float64Array(3);
    const position = new Float64Array(3);
    const aB = new Float64Array(3);
    const aU = new Float64Array(3);
    const I = new Float64Array(3);
    const coordFine = new CoordFine();
    const aW = mat4.identity();
    const a5 = new Float32Array([1, 1, -1]);
    const au = [1, 0, 0];
    const ad = [0, 1, 0];
    const H = [0, 0, 1];
    const P = [0, 0, 0, 1];
    const aE = [CameraMovement.member4747, 0, 0];
    bb.member8804 = function () {
        return K === PositionMode.member7539 && a3.member8804();
    };
    bb.member8805 = function () {
        if (K !== PositionMode.member7539) {
            return;
        }
        a3.member8805();
        CameraHelpers.member4672(256, 0, 0, m);
        a3.member8810(m);
    };
    bb.member8806 = function () {
        if (K !== PositionMode.member7539) {
            return;
        }
        a3.member8806();
    };
    let ac = true;
    bb.member8876 = function () {
        return ac;
    };
    bb.member8877 = function (be) {
        ac = be;
    };
    let G = CameraControlMode.member8860;
    bb.member8878 = function () {
        return G;
    };
    bb.member3778 = function (be) {
        if (be !== CameraControlMode.member8860) {
            throw new Error('1224 ');
        }
        G = be;
    };
    bb.member8879 = function () {
        return B;
    };
    bb.member8880 = function () {
        return a3;
    };
    let aY;
    var B;
    bb.member8881 = function () {
        return aY;
    };
    bb.member8882 = function (be, bh) {
        if (!bh && !ac) {
            throw new Error('1225 ');
        }
        switch (be) {
            case LookatMode.member8854:
                B = LookatPoint();
                break;
            case LookatMode.member7539:
                B = LookatEntity();
                break;
            case LookatMode.member8855:
                B = LookatSpline({
                    member8802: SplineMovement.member8795
                });
                break;
            case LookatMode.member8856:
                B = LookatOrientation();
                break;
            case LookatMode.member8857:
                B = LookatSpline({
                    member8802: SplineMovement.member8794
                });
                break;
            case LookatMode.member8858:
                B = LookatSplineMatchPosition();
                break;
            case LookatMode.member8859:
                B = LookatSpline({
                    member8802: SplineMovement.member8796
                });
                break;
            default:
                throw new Error('1226 ' + be);
        }
        aY = be;
    };
    const q = bb.member8882;
    var K;
    var a3;
    bb.member8883 = function () {
        return K;
    };
    bb.member8884 = function (be, bh) {
        if (!bh && !ac) {
            throw new Error('1227 ');
        }
        switch (be) {
            case PositionMode.member8854:
                a3 = PositionPoint();
                break;
            case PositionMode.member7539:
                a3 = PositionEntity();
                break;
            case PositionMode.member8855:
                a3 = PositionSpline({
                    member8802: SplineMovement.member8795
                });
                break;
            case PositionMode.member8857:
                a3 = PositionSpline({
                    member8802: SplineMovement.member8794
                });
                break;
            case PositionMode.member8859:
                a3 = PositionSpline({
                    member8802: SplineMovement.member8796
                });
                break;
            default:
                throw new Error('1228 ' + be);
        }
        K = be;
    };
    const o = bb.member8884;
    let ag = undefined;
    let a9 = undefined;
    let y = undefined;
    let aD = undefined;
    let ay = false;
    bb.member8885 = function () {
        const be = ay;
        ay = false;
        return be;
    };
    const aA = [];
    bb.member8886 = function (be) {
        aA[be.member8851()] = be;
    };
    const j = bb.member8886;
    bb.member8887 = function (be) {
        delete aA[be];
    };
    const i = bb.member8887;
    bb.getEffect = function (be) {
        return aA[be];
    };
    bb.member8888 = function () {
        aA.length = 0;
    };
    const d = bb.member8888;
    let aF = 0;
    bb.member8889 = function () {
        aF++;
        if (aF === 126) {
            aF = 0;
        }
        return aF;
    };
    let h = true;
    let an = true;
    bb.member8890 = function (bh, be) {
        h = bh;
        an = be;
    };
    let v = CameraMovement.member4743;
    bb.member8891 = function () {
        return v;
    };
    bb.member8892 = function (be) {
        v = be;
    };
    let E = 0.05;
    const c = function () {
        if (a2 === CameraState.member8868) {
            return E;
        } else {
            return 1;
        }
    };
    let az = 0.05;
    const Y = function () {
        if (a2 === CameraState.member8868) {
            return az;
        } else {
            return 1;
        }
    };
    let n = 0;
    let r = 1;
    bb.member8893 = function (bh, be) {
        n = bh;
        r = be;
    };
    const ak = 10 * MapConstants.FINE_PER_TILE;
    let J = ak;
    const S = 10;
    let aG = S;
    const W = 1;
    let C = W;
    bb.member8894 = function (be, bj, bh) {
        J = be;
        aG = bj;
        C = bh;
    };
    bb.member8895 = function () {
        J = ak;
        aG = S;
        C = W;
    };
    const U = vec3.create();
    const a4 = vec3.create();
    const R = vec3.create();
    vec3.set(aE, R);
    const L = vec3.create();
    vec3.set(aE, L);
    const ap = vec3.create();
    const aS = vec3.create();
    let aX;
    let e;
    let a1 = 0;
    let av = 0;
    let aL = 0;
    let aI = 0;
    const aq = 100;
    let t = aq;
    let x = aq;
    let a0 = 0;
    let ax = 0;
    let F = false;
    let aN = CameraHelpers.member4666;
    let aM = CameraHelpers.member4666;
    bb.member8896 = function (bh, be) {
        aN = bh;
        aM = be;
    };
    bb.member8897 = function () {
        return aN;
    };
    bb.member8898 = function () {
        return aM;
    };
    let aR = CameraHelpers.member4666;
    let aT = CameraHelpers.member4667;
    let af;
    let ai;
    let X;
    let al;
    bb.member8899 = function (bh, be, bl, bj) {
        if (bh === 0) {
            af = undefined;
            ai = undefined;
            X = undefined;
            al = undefined;
        } else {
            af = bh;
            ai = be;
            X = bl;
            al = bj;
        }
    };
    const aZ = {
        width: 0,
        height: 0
    };
    bb.member8900 = function () {
        return aZ;
    };
    let T = (2 * CameraHelpers.member4666 * Math.PI) / 180;
    let at = (2 * CameraHelpers.member4667 * Math.PI) / 180;
    bb.member8901 = function (be, bh) {
        T = be;
        at = bh;
    };
    bb.getFieldOfView = function () {
        if (a2 === CameraState.member8868) {
            return (T * 180) / Math.PI;
        } else {
            return aR;
        }
    };
    bb.getAspectRatio = function () {
        if (a2 === CameraState.member8868) {
            return Math.tan(at / 4) / Math.tan(T / 4);
        } else {
            return aT / aR;
        }
    };
    let V = CameraHelpers.member4670;
    bb.getNear = function () {
        return V;
    };
    bb.member3627 = function (be) {
        V = be;
        if (V < 1) {
            V = CameraHelpers.member4670;
        }
        ar = true;
    };
    let distanceForLOD;
    let ar = true;
    bb.getDistanceForLOD = function () {
        if (ar) {
            distanceForLOD = LODConstants.getDistanceForLOD();
            distanceForLOD = Math.min(distanceForLOD, V * CameraHelpers.member4671 + MapConstants.FINE_PER_TILE / 2);
            ar = false;
        }
        return distanceForLOD;
    };
    bb.member8902 = function () {
        ar = true;
    };
    let aV = -1;
    bb.member8903 = function () {
        aV = -1;
    };
    bb.update = function (bA, be, bC, height, width) {
        let bB;
        if (aV === -1) {
            bB = 1;
        } else {
            bB = bA - aV;
        }
        aV = bA;
        var bD = height - CameraHelpers.member4664;
        if (bD < 0) {
            bD = 0;
        }
        if (bD > 100) {
            bD = 100;
        }
        aR = aN + ((aM - aN) * bD) / 100;
        aT = (aR * width) / height;
        aZ.width = width;
        aZ.height = height;
        if (af !== undefined) {
            if (aT < X) {
                aT = X;
                aR = (aT * height) / width;
                if (aR > ai) {
                    aR = ai;
                    aZ.height = (aR * width) / aT;
                }
            }
            if (aT > al) {
                aT = al;
                aR = (aT * height) / width;
                if (aR < af) {
                    aR = af;
                    aZ.width = (aT * height) / aR;
                }
            }
        }
        if (!M()) {
            quat4.set(P, m);
        } else {
            B.member6098(aU);
            a3.getPosition(I);
            vec3.cross(aU, I, aQ);
            for (var bo = 0; bo < 3; bo++) {
                m[bo] = aQ[bo];
            }
            m[3] = Math.sqrt(vec3.length(aU) * vec3.length(I)) + vec3.dot(aU, I);
            quat4.normalize(m);
            if (quat4.member1359(m) === 0) {
                m[3] = 1;
            }
        }
        if (B !== undefined) {
            if (a2 === CameraState.member8865 || B.member8800 !== undefined) {
                B.update(bB, U, R);
            } else {
                const bE = B.member6097();
                if (bE !== undefined) {
                    if (a2 === CameraState.member8864) {
                        if (a3 !== undefined) {
                            var bh = a3.member8817(Y());
                            if (bh !== undefined) {
                                LegacyCameraMovement.member8749(bB, bh.member7582, bE.member8744, bE.member8745, a1, aL);
                            }
                            vec3.subtract(bE.member8744, bh.member7582, aQ);
                            let bv = -aQ[1];
                            const bx = Math.sqrt(aQ[0] * aQ[0] + aQ[2] * aQ[2]);
                            const br = Math.atan(bv / bx);
                            if (br < CameraHelpers.member4662) {
                                bv = Math.tan(CameraHelpers.member4662) * bx;
                                bE.member8744[1] = bh.member7582[1] - bv;
                            } else if (br > CameraHelpers.member4663) {
                                if (bx === 0) {
                                    bE.member8744[2] = bh.member7582[2] + bv * Math.tan(Math.PI / 2 - CameraHelpers.member4663);
                                } else {
                                    bv = Math.tan(CameraHelpers.member4663) * bx;
                                    bE.member8744[1] = bh.member7582[1] - bv;
                                }
                            }
                        }
                    } else if (a2 === CameraState.member8867 || F) {
                        B.member6098(aQ);
                        B.member6099(position);
                        var bl = DeceleratingMovement.member6087(bA - a0, t, aD, aQ, position);
                        B.member8739(position);
                        vec3.subtract(aQ, position, bE.member8744);
                        if (bl) {
                            y = undefined;
                            aD = undefined;
                            F = false;
                            if (a2 === CameraState.member8867) {
                                a2 = CameraState.member8863;
                            }
                        }
                    } else {
                        if (v === CameraMovement.member4742) {
                            CameraMovement.member4748(bB, bE.member8744, bE.member8745, bE.member8746, R, U, n, r, J, aG);
                        }
                        if (v === CameraMovement.member4743) {
                            CameraMovement.member4749(bB, bE.member8744, m, bE.member8745, bE.member8746, R, U, n, r, J, aG);
                        }
                        if (v === CameraMovement.member4744) {
                            CameraMovement.member4750(bB, bE.member8744, m, bE.member8745, bE.member8746, ap, aX, J, C);
                        }
                    }
                }
            }
        }
        if (a3 !== undefined) {
            if (a3.member8821 !== undefined) {
                a3.member8821(be, bC, an, h);
            }
            if (a2 === CameraState.member8865 || a3.member8800 !== undefined) {
                a3.update(bB, a4, L);
                if (a3.member8873()) {
                    ay = true;
                }
            } else {
                ah();
                var bh = a3.member8817(Y());
                if (bh !== undefined) {
                    if (a2 === CameraState.member8864) {
                        LegacyCameraMovement.member8748(bB, bh.member7582, bh.member8818, av, aI);
                    } else if (a2 === CameraState.member8867 || F) {
                        a3.getPosition(aQ);
                        a3.member8819(position);
                        var bl = DeceleratingMovement.member6087(bA - ax, x, y, aQ, position);
                        a3.member8807(position);
                        a3.member8809(m);
                        quat4.multiplyVec3(m, position);
                        vec3.subtract(aQ, position, bh.member7582);
                        if (bl) {
                            y = undefined;
                            aD = undefined;
                            F = false;
                            if (a2 === CameraState.member8867) {
                                a2 = CameraState.member8863;
                            }
                        }
                    } else {
                        if (v === CameraMovement.member4742) {
                            CameraMovement.member4748(bB, bh.member7582, bh.member8818, bh.member8746, L, a4, n, r, J, aG);
                        }
                        if (v === CameraMovement.member4743) {
                            CameraMovement.member4749(bB, bh.member7582, m, bh.member8818, bh.member8746, L, a4, n, r, J, aG);
                        }
                        if (v === CameraMovement.member4744) {
                            CameraMovement.member4750(bB, bh.member7582, m, bh.member8818, bh.member8746, aS, e, J, C);
                        }
                    }
                }
                if (a2 === CameraState.member8863 || a2 === CameraState.member8866 || a2 === CameraState.member8867) {
                    var bD = height - CameraHelpers.member4664;
                    if (bD < 0) {
                        bD = 0;
                    }
                    if (bD > 100) {
                        bD = 100;
                    }
                    const bq = aJ + ((Q - aJ) * bD) / 100;
                    const bt = (s * bq) / 256;
                    vec3.set(a8, D);
                    D[2] = bt;
                    a3.member8808(D);
                }
            }
        }
        for (var bo = 0; bo < aA.length; bo++) {
            if (aA[bo] !== undefined) {
                aA[bo].update(bB);
            }
        }
    };
    bb.ready = function () {
        return M();
    };
    const A = bb.ready;
    var M = function () {
        return B !== undefined && B.ready() && a3 !== undefined && a3.ready();
    };
    bb.member3620 = function (be) {
        if (!B.ready() || !a3.ready()) {
            throw new Error('1229 ');
        }
        B.member6098(aQ);
        a3.getPosition(position);
        vec3.normalize(vec3.subtract(aQ, position, be));
    };
    const aK = bb.member3620;
    bb.member3621 = function (be) {
        if (!a3.ready()) {
            throw new Error('1230 ');
        }
        a3.getPosition(be);
    };
    bb.member8904 = function (be) {
        if (!a3.ready()) {
            throw new Error('1231 ');
        }
        a3.member8811(be);
    };
    bb.member8905 = function (be) {
        if (!a3.ready()) {
            throw new Error('1232 ');
        }
        a3.member8812(be);
    };
    bb.member8906 = function (be) {
        if (!a3.ready()) {
            throw new Error('1233 ');
        }
        a3.member8807(be);
    };
    bb.member8907 = function (be) {
        if (!B.ready()) {
            throw new Error('1234 ');
        }
        B.member6098(be);
    };
    bb.member8908 = function (be) {
        if (!B.ready()) {
            throw new Error('1235 ');
        }
        B.member6091(be);
    };
    bb.member8909 = function (be) {
        if (!B.ready()) {
            throw new Error('1236 ');
        }
        B.member8739(be);
    };
    bb.getViewMatrix = function (viewMatrix) {
        if (!B.ready() || !a3.ready()) {
            throw new Error('1237 ');
        }
        if (aY === LookatMode.member8856) {
            bb.member8910(viewMatrix);
        } else {
            const bh = B.member6101();
            aK(aQ);
            quat4.fromAngleAxis(aQ, bh, m);
            quat4.multiplyVec3(m, ad, position);
            const bl = Math.abs(vec3.dot(aQ, position));
            if (bl === 1) {
                vec3.set(H, position);
            }
            a3.getPosition(I);
            B.member6098(aU);
            mat4.lookAt(I, aU, position, viewMatrix);
        }
        mat4.scale(viewMatrix, a5);
        for (let be = 0; be < aA.length; be++) {
            if (aA[be] !== undefined) {
                aA[be].apply(viewMatrix);
            }
        }
        mat4.inverse(viewMatrix);
    };
    bb.member8910 = function (be) {
        a3.getPosition(I);
        B.member6092(I);
        if (B.service() && K === PositionMode.member8854) {
            a3.member7721(coordFine);
            B.member6099(coordFine.position);
            a3.setDestination(coordFine);
        }
        quat4.toMat4(B.member6088(), be);
        mat4.identity(aW);
        vec3.identity(aQ);
        a3.getPosition(aQ);
        mat4.translate(aW, aQ);
        mat4.multiply(aW, be, be);
    };
    bb.member8809 = function (bh, be) {
        if (a3.member8809 === undefined) {
            quat4.set(P, bh);
            return;
        }
        a3.member8809(bh, be);
    };
    bb.member7721 = function (be) {
        if (!a3.ready()) {
            throw new Error('1238 ');
        }
        if (be === undefined) {
            be = new CoordFine();
        }
        a3.member7721(be);
        return be;
    };
    bb.member6100 = function (be) {
        if (!B.ready()) {
            throw new Error('1239 ');
        }
        if (be === undefined) {
            be = new CoordFine();
        }
        B.member6100(be);
        return be;
    };
    bb.member8822 = function (be) {
        if (!A()) {
            return 0;
        }
        if (a3.member8822 === undefined) {
            if (be !== undefined) {
                be[0] = 0;
                be[1] = 0;
            }
            return 0;
        }
        return a3.member8822(be);
    };
    bb.member8911 = function (be) {
        if (!ac) {
            throw new Error('1240 ');
        }
        if (a2 !== CameraState.member8868) {
            throw new Error('1241 ');
        }
        E = be;
    };
    bb.member8912 = function (be) {
        if (!ac) {
            throw new Error('1242 ');
        }
        if (a2 !== CameraState.member8868) {
            throw new Error('1243 ');
        }
        az = be;
    };
    bb.member8892 = function (be) {
        if (!ac) {
            throw new Error('1244 ');
        }
        if (a2 !== CameraState.member8868) {
            throw new Error('1245 ');
        }
        v = be;
    };
    bb.member8913 = function (be) {
        if (!ac || !CameraMovement.member4745(v)) {
            throw new Error('1246 ');
        }
        if (a2 !== CameraState.member8868) {
            throw new Error('1247 ');
        }
        vec3.set(be, R);
    };
    bb.member8914 = function (be) {
        if (!ac || !CameraMovement.member4745(v)) {
            throw new Error('1248 ');
        }
        if (a2 !== CameraState.member8868) {
            throw new Error('1249 ');
        }
        vec3.set(be, L);
    };
    bb.member8915 = function (be) {
        if (!ac || !CameraMovement.member4745(v)) {
            throw new Error('1250 ');
        }
        if (a2 !== CameraState.member8868) {
            throw new Error('1251 ');
        }
        vec3.set(be, U);
    };
    bb.member8916 = function (be) {
        if (!ac || !CameraMovement.member4745(v)) {
            throw new Error('1252 ');
        }
        if (a2 !== CameraState.member8868) {
            throw new Error('1253 ');
        }
        vec3.set(be, a4);
    };
    bb.member8917 = function (bh, be) {
        if (!ac || CameraMovement.member4745(v)) {
            throw new Error('1254 ');
        }
        if (a2 !== CameraState.member8868) {
            throw new Error('1255 ');
        }
        vec3.set(bh, ap);
        vec3.set(bh, aS);
        aX = be;
        e = be;
    };
    bb.member8918 = function (bh, be) {
        if (!ac || CameraMovement.member4745(v)) {
            throw new Error('1256 ');
        }
        if (a2 !== CameraState.member8868) {
            throw new Error('1257 ');
        }
        vec3.set(bh, ap);
        aX = be;
    };
    bb.member8919 = function (bh, be) {
        if (!ac || CameraMovement.member4745(v)) {
            throw new Error('1258 ');
        }
        if (a2 !== CameraState.member8868) {
            throw new Error('1259 ');
        }
        vec3.set(bh, aS);
        e = be;
    };
    bb.member8920 = function (be) {
        if (!ac) {
            throw new Error('1260 ');
        }
        if (a2 !== CameraState.member8868) {
            throw new Error('1261 ');
        }
        if (B === undefined) {
            throw new Error('1262 ');
        }
        B.member8869(be);
    };
    bb.member8921 = function (be) {
        if (!ac) {
            throw new Error('1263 ');
        }
        if (a2 !== CameraState.member8868) {
            throw new Error('1264 ');
        }
        if (a3 === undefined) {
            throw new Error('1265 ');
        }
        a3.setDestination(be);
    };
    bb.member6102 = function (packet, bq, bD) {
        if (a2 !== CameraState.member8868) {
            throw new Error('1266 ');
        }
        const pos = packet.getPos();
        const br = packet.g1();
        ac = (br & 1) === 1;
        if (!ac) {
            k = 0;
            N = false;
            ae = 0;
            ab = false;
        }
        if ((br & (1 << 3)) !== 0) {
            const bh = packet.g1();
            if (bh !== aY) {
                q(bh, true);
            }
        }
        if ((br & (1 << 4)) !== 0) {
            const bF = packet.g1();
            if (bF !== K) {
                o(bF, true);
            }
        }
        if (((br >> 7) & 1) === 1) {
            const bt = packet.g2();
            if (((bt >> CameraUpdateFlags.member8827) & 1) === 1) {
                packet.gFloatArray(U);
            }
            if (((bt >> CameraUpdateFlags.member8828) & 1) === 1) {
                packet.gFloatArray(a4);
            }
            if (((bt >> CameraUpdateFlags.member8829) & 1) === 1) {
                packet.gFloatArray(R);
            }
            if (((bt >> CameraUpdateFlags.member8830) & 1) === 1) {
                packet.gFloatArray(L);
            }
            if (((bt >> CameraUpdateFlags.member8831) & 1) === 1) {
                packet.gFloat();
                packet.gFloat();
            }
            if (((bt >> CameraUpdateFlags.member8832) & 1) === 1) {
                at = packet.gFloat() * 2;
                T = packet.gFloat() * 2;
            }
            if (((bt >> CameraUpdateFlags.member8833) & 1) === 1) {
                G = packet.g1();
            }
            if (((bt >> CameraUpdateFlags.member8834) & 1) === 1) {
                packet.g3();
                packet.g1();
            }
            if (((bt >> CameraUpdateFlags.member8835) & 1) === 1) {
                const bm = packet.g1();
                h = (bm & 1) === 1;
                an = (bm & 2) === 2;
            }
            if (((bt >> CameraUpdateFlags.member8836) & 1) === 1) {
                const bo = packet.g1();
                for (let bG = 0; bG < bo; bG++) {
                    const bv = packet.g1();
                    const bx = packet.g1();
                    if (bv === 0) {
                        i(bx);
                    } else {
                        const bj = packet.g1();
                        let bC = true;
                        for (let bl = 0; bl < aA.length; bl++) {
                            if (aA[bl] !== undefined) {
                                if (aA[bl].member8851() === bx) {
                                    aA[bl].member6102(packet);
                                    bC = false;
                                    break;
                                }
                            }
                        }
                        if (bC) {
                            var bB;
                            if (bj === CameraEffectType.member8825) {
                                bB = Shake;
                            }
                            if (bj === CameraEffectType.member8826) {
                                bB = ZTilt;
                            }
                            const bE = bB({
                                member8852: bx,
                                packet: packet
                            });
                            j(bE);
                        }
                    }
                }
            }
            if (((bt >> CameraUpdateFlags.member8837) & 1) === 1) {
                n = packet.g2();
                r = packet.gFloat();
            }
            if (((bt >> CameraUpdateFlags.member8838) & 1) === 1) {
                v = packet.g1();
            }
            if (((bt >> CameraUpdateFlags.member8839) & 1) === 1) {
                packet.gFloatArray(ap);
                packet.gFloatArray(aS);
                aX = packet.gFloat();
                e = packet.gFloat();
            }
            if (((bt >> CameraUpdateFlags.member8840) & 1) === 1) {
                E = packet.gFloat();
            }
            if (((bt >> CameraUpdateFlags.member8841) & 1) === 1) {
                az = packet.gFloat();
            }
        }
        if (B !== undefined && ((br >> 5) & 1) === 1) {
            B.member6102(packet, bD);
        }
        if (a3 !== undefined && ((br >> 6) & 1) === 1) {
            a3.member6102(packet, bD);
        }
        if (packet.getPos() - pos !== bq) {
            throw new Error('1267 ');
        }
    };
    let Z = 400;
    bb.member8922 = function () {
        return Z;
    };
    bb.member8923 = function (be) {
        Z = be;
        a8 = [0, Z, s];
        aP = [0, Z, 0];
    };
    var s = -4500;
    bb.member8924 = function () {
        return s;
    };
    bb.member8925 = function (be) {
        s = be;
        a8 = [0, Z, s];
    };
    let aP = [0, Z, 0];
    var a8 = [0, Z, s];
    const b = quat4.create();
    quat4.fromAngleAxis(au, Math.PI / 4, b);
    var aJ = 256;
    var Q = 320;
    bb.member8926 = function (bh, be) {
        aJ = bh;
        Q = be;
    };
    bb.member8927 = function () {
        return aJ;
    };
    bb.member8928 = function () {
        return Q;
    };
    var D = vec3.create();
    const g = 600;
    const aH = 12;
    const aw = 24;
    let k = 0;
    let ae = 0;
    let N = false;
    let ab = false;
    bb.member8929 = function () {
        am(true, true);
    };
    bb.member8930 = function () {
        am(true, false);
    };
    bb.member8931 = function () {
        am(false, true);
    };
    bb.member8932 = function () {
        am(false, false);
    };
    let a7 = true;
    bb.member8933 = function () {
        return a7;
    };
    bb.member8934 = function (be) {
        a7 = be;
    };
    var am = function (be, bh) {
        if (!ac || (a2 !== CameraState.member8863 && a2 !== CameraState.member8866)) {
            return;
        }
        if (be && !N) {
            if (bh) {
                k += (aH - k) / 2;
            } else {
                k += (-aH - k) / 2;
            }
            N = true;
            a7 = true;
        }
        if (!be && !ab) {
            if (bh) {
                ae += (aw - ae) / 2;
            } else {
                ae += (-aw - ae) / 2;
            }
            ab = true;
            a7 = true;
        }
    };
    bb.rotate = function (be) {
        if (!ac || !M()) {
            return;
        }
        a3.member8809(m);
        quat4.multiply(be, m, m);
        a3.member8810(m);
    };
    bb.member8810 = function (be, bj, bh) {
        if (!ac || (a2 !== CameraState.member8863 && a2 !== CameraState.member8866) || !M()) {
            return;
        }
        a3.member8810(be, bj, bh);
        a7 = true;
    };
    bb.member8935 = function (bh, be) {
        if (a2 === CameraState.member8868) {
            throw new Error('1268 ');
        }
        if (be !== undefined && be && a9 !== undefined) {
            B = a9;
        } else if (aY !== LookatMode.member7539 || B === undefined || B.member8740() !== bh) {
            if (B === undefined || aY !== LookatMode.member7539) {
                q(LookatMode.member7539);
                vec3.set(aP, aQ);
            } else {
                B.member8739(aQ);
            }
            B.member8741({
                entity: bh,
                member8742: aQ,
                member8743: false
            });
        }
        if (be !== undefined && be && ag !== undefined) {
            a3 = ag;
        } else if (K !== PositionMode.member7539 || a3 === undefined || a3.member8816() !== bh) {
            if (a3 === undefined || K !== PositionMode.member7539) {
                o(PositionMode.member7539);
                vec3.set(a8, aQ);
                quat4.set(b, m);
            } else {
                a3.member8807(aQ);
                a3.member8809(m);
            }
            a3.member8813({
                entity: bh,
                member8742: aQ,
                member8814: m,
                member8743: false,
                member8815: 200
            });
        }
        if (a2 !== CameraState.member8866) {
            vec3.set(bh.node.position, B.member6097().member8744);
            vec3.set(bh.node.position, a3.member8817().member7582);
        }
        ag = undefined;
        a9 = undefined;
        a2 = CameraState.member8863;
    };
    const aa = bb.member8935;
    bb.member8936 = function (bh, be) {
        if (a2 === CameraState.member8868) {
            throw new Error('1269 ');
        }
        if (!M()) {
            throw new Error('1270 ');
        }
        if (y === undefined) {
            y = new Float64Array(3);
        }
        if (aD === undefined) {
            aD = new Float64Array(3);
        }
        a3.getPosition(y);
        B.member6098(aD);
        aa(bh, false);
        a0 = be;
        ax = be;
        t = aq;
        x = aq;
        d();
        a2 = CameraState.member8866;
        F = true;
    };
    bb.member8937 = function (be) {
        if (a2 !== CameraState.member8868 || aY !== LookatMode.member7539 || K !== PositionMode.member7539) {
            return;
        }
        if (B.member8747 !== undefined) {
            B.member8747(be);
        }
        if (a3.member8747 !== undefined) {
            a3.member8747(be);
        }
    };
    var ah = function () {
        if ((a2 !== CameraState.member8863 && a2 !== CameraState.member8866) || !M()) {
            return;
        }
        if (ae !== 0) {
            quat4.fromAngleAxis(ad, ae / g, m);
            a3.member8820(quat4.normalize(m));
            if (ab) {
                ab = false;
            } else {
                ae = ae / 2;
                if (Math.abs(ae) < 1) {
                    ae = 0;
                }
            }
        } else if (ab) {
            ab = false;
        }
        if (k !== 0) {
            a3.member8809(m);
            quat4.multiplyVec3(m, au, aQ);
            quat4.fromAngleAxis(aQ, k / g, m);
            a3.member8820(quat4.normalize(m));
            if (N) {
                N = false;
            } else {
                k = k / 2;
                if (Math.abs(k) < 1) {
                    k = 0;
                }
            }
        } else if (N) {
            N = false;
        }
    };
    const ao = {} as { entity: any; member8742: any; member8814: any; member8743: any; member8815: any };
    bb.member8813 = function (bl, be, br, bj, bh, bq, bo, bm) {
        aQ[0] = be;
        aQ[1] = br;
        aQ[2] = bj;
        quat4.fromAngleAxis(ad, AngleConversion.member4655(bq), m);
        quat4.multiplyVec3(m, au, position);
        vec3.negate(position);
        quat4.fromAngleAxis(position, AngleConversion.member4655(bh), z);
        quat4.multiply(z, m, m);
        if (K !== PositionMode.member7539) {
            K = PositionMode.member7539;
            a3 = PositionEntity();
        }
        ao.entity = bl;
        ao.member8742 = aQ;
        ao.member8814 = m;
        ao.member8743 = bo;
        ao.member8815 = bm;
        a3.member8813(ao);
    };
    const aO = {} as { entity: any; member8742: any; member8743: any };
    bb.member8741 = function (bj, be, bm, bh, bl) {
        aQ[0] = be;
        aQ[1] = bm;
        aQ[2] = bh;
        if (aY !== LookatMode.member7539) {
            aY = LookatMode.member7539;
            B = LookatEntity();
        }
        aO.entity = bj;
        aO.member8742 = aQ;
        aO.member8743 = bl;
        B.member8741(aO);
    };
    bb.moveTo = function (bq, bh, be, bm, bl, bo, bj) {
        if (a2 === CameraState.member8868) {
            throw new Error('1271 ');
        }
        if (!M()) {
            throw new Error('1272 ');
        }
        if (a2 === CameraState.member8863) {
            if (ag !== undefined) {
            }
            ag = a3;
        }
        if (K !== PositionMode.member8854) {
            o(PositionMode.member8854, bo);
        }
        position[0] = bq;
        position[1] = be;
        position[2] = bh;
        a3.setDestination(
            new CoordFine({
                position: position,
                level: 0
            })
        );
        if (bo && bl >= CameraHelpers.member4669) {
            vec3.set(position, a3.member8817().member7582);
        } else {
            vec3.set(bj, a3.member8817().member7582);
        }
        av = bm;
        aI = bl;
        a2 = CameraState.member8864;
    };
    bb.lookAt = function (bq, bh, be, bm, bl, bo, bj) {
        if (a2 === CameraState.member8868) {
            throw new Error('1273 ');
        }
        if (!M()) {
            throw new Error('1274 ');
        }
        if (a2 === CameraState.member8863) {
            if (a9 !== undefined) {
            }
            a9 = B;
        }
        if (aY !== LookatMode.member8854) {
            q(LookatMode.member8854, bo);
        }
        position[0] = bq;
        position[1] = be;
        position[2] = bh;
        B.member8869(
            new CoordFine({
                position: position,
                level: 0
            })
        );
        if (bl >= CameraHelpers.member4669) {
            vec3.set(position, B.member6097().member8744);
        } else {
            vec3.set(bj, B.member6097().member8744);
        }
        a1 = bm;
        aL = bl;
        a2 = CameraState.member8864;
    };
    bb.member8938 = function (bm, bh, bj) {
        if (a2 === CameraState.member8868) {
            throw new Error('1275 ');
        }
        if (!M()) {
            throw new Error('1276 ');
        }
        if (y === undefined) {
            y = new Float64Array(3);
        }
        if (aD === undefined) {
            aD = new Float64Array(3);
        }
        a3.getPosition(y);
        B.member6098(aD);
        aa(bm, true);
        const be = a3.member8817();
        const bl = B.member6097();
        vec3.set(y, be.member7582);
        vec3.set(aD, bl.member8744);
        a0 = bh;
        ax = bh;
        if (bj !== undefined) {
            t = bj;
            x = bj;
        } else {
            t = aq;
            x = aq;
        }
        d();
        a2 = CameraState.member8867;
    };
    bb.member8939 = function (bj, bh, be, bl) {
        if (a2 !== CameraState.member8868) {
            throw new Error('1277 ');
        }
        if (y === undefined) {
            y = vec3.create();
        }
        if (aD === undefined) {
            aD = vec3.create();
        }
        vec3.set(bj, y);
        vec3.set(bh, aD);
        a0 = be;
        ax = be;
        F = true;
        if (bl !== undefined) {
            t = bl;
            x = bl;
        } else {
            t = aq;
            x = aq;
        }
        d();
    };
    bb.member8940 = function (bj, bl, bm, bo, be, bh) {
        if (!M()) {
            throw new Error('1278 ');
        }
        u(CameraState.member8865);
        o(PositionMode.member8859, true);
        q(LookatMode.member8859, true);
        a3.member8799(bj, 0);
        a3.member8800(bl, bm);
        B.member8799(bo, 0);
        B.member8800(be, bh);
    };
    if (aj !== undefined && aj.member8941 !== undefined) {
        a2 = CameraState.member8863;
    }
    aj = undefined;
    return bb;
}
