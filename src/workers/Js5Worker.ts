// 858 h.js. Keep side-effect imports in registration order.
import { BrowserRuntime } from '../jagex7/core/platform/BrowserRuntime';
import '../jagex7/core/memory/BufferHeap';
import '../jagex7/core/debug/Profiler';
import '../jagex7/math/BigInt';
import '../jagex7/core/stringtools/CP1252';
import '../jagex7/bytepacking/Packet';
import '../jagex7/js5/compression/Js5GroupCodec';
import '../jagex7/js5/compression/Zlib';
import '../jagex7/js5/compression/Bz2State';
import '../jagex7/js5/compression/Bz2Decoder';
import '../jagex7/js5/network/Js5NetQueueRequest';
import '../jagex7/js5/compression/Inflater';
import '../jagex7/datastructure/ArrayQueue';
import '../jagex7/hal/network/SocketWriteBuffer';
import '../jagex7/hal/network/SocketReadBuffer';
import '../jagex7/hal/network/ClientSocket';
import '../jagex7/js5/network/Js5NetMessageType';
import '../jagex7/datastructure/IndexedList';
import '../jagex7/js5/network/Js5HTTPQueue';
import '../jagex7/image/PNG';
import '../jagex7/constants/EncodeType';
import '../jagex7/js5/Js5Compression';
import '../jagex7/datastructure/PriorityList';
import '../jagex7/js5/network/Js5NetQueue';
import { Js5WorkerMessageType } from '../jagex7/js5/worker/Js5WorkerMessageType';
import '../jagex7/core/utils/CRC32';
import { Js5WorkerThread } from '../jagex7/js5/worker/Js5WorkerThread';

const console = self.console;
self.postMessage = BrowserRuntime.getPrefixedProperty(self, 'postMessage');
self.onmessage = Js5WorkerThread.onmessage;
Js5WorkerThread.setPostMessage(self.postMessage);
console.log = (message: unknown) => {
    self.postMessage({
        messageType: Js5WorkerMessageType.LOG,
        logMessage: message
    });
};
