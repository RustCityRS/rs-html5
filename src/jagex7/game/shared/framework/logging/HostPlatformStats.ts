// 858 bootstrap.bph (module 225)
import type { Client } from '../../../../../Client';
import { Packet } from '../../../../bytepacking/Packet';

export class HostPlatformStats {
    private readonly version: number = 7;
    private readonly gpu_dx_name: string = '';

    private gpu_gl_name: string = '';

    private readonly gpu_dx_version: string = '';

    private gpu_gl_version: string = '';

    private readonly cpu_manufacturer: string = '';
    private readonly cpu_brand: string = '';

    private user_agent: string;

    private readonly cpu_features: number[];

    constructor() {
        this.user_agent = navigator.userAgent;
        this.cpu_features = new Array<number>(3);
    }

    serialize() {
        const packet = new Packet(this.computeSize());
        packet.p1(this.version);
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
        packet.pjstr(this.gpu_dx_name, true);
        packet.pjstr(this.gpu_gl_name, true);
        packet.pjstr(this.gpu_dx_version, true);
        packet.pjstr(this.gpu_gl_version, true);
        packet.p1(0);
        packet.p2(0);
        packet.pjstr(this.cpu_manufacturer, true);
        packet.pjstr(this.cpu_brand, true);
        packet.p1(0);
        packet.p1(0);
        for (let i = 0; i < this.cpu_features.length; i++) {
            packet.p4(0);
        }
        packet.p4(0);
        packet.pjstr(this.user_agent, true);
        return packet;
    }

    init(client: typeof Client) {
        if (client.rt7Core !== undefined && client.rt7Core.gl !== undefined) {
            const gl = client.rt7Core.gl;
            this.gpu_gl_name = gl.getParameter(gl.RENDERER);
            this.gpu_gl_version = gl.getParameter(gl.VERSION);
        }
        if (this.user_agent.length > 120) {
            this.user_agent = this.user_agent.substr(0, 120);
        }
    }

    computeSize() {
        let s = 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 2 + 1 + 3 + 2 + 1 + 2 + 1 + 1 + 4 + 4 + 4 + 4;
        s += Packet.sizejstr(this.gpu_dx_name, true);
        s += Packet.sizejstr(this.gpu_gl_name, true);
        s += Packet.sizejstr(this.gpu_dx_version, true);
        s += Packet.sizejstr(this.gpu_gl_version, true);
        s += Packet.sizejstr(this.cpu_manufacturer, true);
        s += Packet.sizejstr(this.cpu_brand, true);
        s += Packet.sizejstr(this.user_agent, true);
        return s;
    }
}
