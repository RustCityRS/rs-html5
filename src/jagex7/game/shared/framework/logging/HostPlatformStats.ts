// 858 bootstrap.bph (module 225)
import { Packet } from '../../../../bytepacking/Packet';
export function HostPlatformStats(o) {
    const HostPlatformStats = {} as { serialize: typeof encode; computeSize: typeof computeSize; init: typeof init };
    const version = 7;
    const gpu_dx_name = '';
    let gpu_gl_name = '';
    const gpu_dx_version = '';
    let gpu_gl_version = '';
    const cpu_manufacturer = '';
    const cpu_brand = '';
    let user_agent = navigator.userAgent;
    let client;
    const cpu_features = new Array(3);
    const encode = function () {
        const packet = new Packet(computeSize());
        packet.p1(version);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p2(0);
        packet.p1(1);
        packet.p3(0);
        packet.p2(0);
        packet.pjstr(gpu_dx_name, true);
        packet.pjstr(gpu_gl_name, true);
        packet.pjstr(gpu_dx_version, true);
        packet.pjstr(gpu_gl_version, true);
        packet.p1(0);
        packet.p2(0);
        packet.pjstr(cpu_manufacturer, true);
        packet.pjstr(cpu_brand, true);
        packet.p1(0);
        packet.p1(0);
        for (let i = 0; i < cpu_features.length; i++) {
            packet.p4(0);
        }
        packet.p4(0);
        packet.pjstr(user_agent, true);
        return packet;
    };
    HostPlatformStats.serialize = encode;
    var computeSize = function () {
        let s = 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 2 + 1 + 3 + 2 + 1 + 2 + 1 + 1 + 4 + 4 + 4 + 4;
        s += Packet.sizejstr(gpu_dx_name, true);
        s += Packet.sizejstr(gpu_gl_name, true);
        s += Packet.sizejstr(gpu_dx_version, true);
        s += Packet.sizejstr(gpu_gl_version, true);
        s += Packet.sizejstr(cpu_manufacturer, true);
        s += Packet.sizejstr(cpu_brand, true);
        s += Packet.sizejstr(user_agent, true);
        return s;
    };
    HostPlatformStats.computeSize = computeSize;
    const init = function (_client) {
        client = _client;
        if (client.rt7Core !== undefined && client.rt7Core.gl !== undefined) {
            const gl = client.rt7Core.gl;
            gpu_gl_name = gl.getParameter(gl.RENDERER);
            gpu_gl_version = gl.getParameter(gl.VERSION);
        }
        if (user_agent.length > 120) {
            user_agent = user_agent.substr(0, 120);
        }
    };
    HostPlatformStats.init = init;
    o = undefined;
    return HostPlatformStats;
}
