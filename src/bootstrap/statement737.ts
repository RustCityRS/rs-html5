import { Client } from '../Client';
import { BufferHeap } from '../jagex7/core/memory/BufferHeap';
import { GameShell } from '../jagex7/framework/baseapp/GameShell';

BufferHeap.method_7(0xa00000);
GameShell.method_7(
    780,
    1,
    Client.method_7,
    Client.method_567,
    Client.mainDraw,
    Client.method_3793,
    Client.method_3789,
    'canvasContainer',
    'client',
    true,
    Client.method_3859
);

// 780 obf: bootstrap.Bootstrap
export const Bootstrap = undefined;
