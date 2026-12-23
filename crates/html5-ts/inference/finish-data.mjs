import { packetRecords } from './packet-records.mjs';
import { byteBuffers } from './byte-buffers.mjs';
import { defaultPackets } from './default-packets.mjs';
import { packetConsumers } from './packet-consumers.mjs';
import { skillTables } from './skill-tables.mjs';
import { finishContracts } from './finish-contracts.mjs';

await finishContracts([byteBuffers, defaultPackets, packetConsumers, packetRecords, skillTables]);
