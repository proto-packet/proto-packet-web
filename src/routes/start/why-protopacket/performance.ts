// The machines, formats & jobs of the performance section, & how their values are written.

export type Machine = 'mac' | 'arm' | 'intel' | 'amd' | 'intel-v3' | 'amd-v3';
export type Dataset = 'records' | 'documents' | 'numbers' | 'sparse' | 'high';
export type Size = 'small' | 'medium' | 'large';
export type Format = 'message' | 'struct' | 'fb' | 'capnp' | 'prost';
export type Job = 'encode' | 'decode' | 'read';

export type Times = Record<
  Machine,
  Record<Dataset, Record<Size, Partial<Record<Format, Partial<Record<Job, number>>>>>>
>;
// A size is of the encoded bytes, & of them compressed with LZ4.
export type Sizes = Record<Dataset, Record<Size, Partial<Record<Format, { none: number; lz4: number }>>>>;

// The machines of the switch, with the processor & the compiler of each.
export const machines: { id: Machine; name: string; detail: string }[] = [
  { id: 'intel', name: 'x86 Intel', detail: 'Intel Xeon Platinum 8168 (2017), Linux, Rust 1.100.1' },
  { id: 'amd', name: 'x86 AMD', detail: 'AMD EPYC 9555P (2024), Linux, Rust 1.100.1' },
  { id: 'arm', name: 'ARM Linux', detail: 'Arm Neoverse N2, a GitHub runner, Linux, Rust 1.100.1' },
  { id: 'mac', name: 'Mac', detail: 'Apple M2 Max (2023), macOS, Rust 1.97.1' },
];

// The rows of a table, in order. ProtoPacket's rows are highlighted.
export const formats: { id: Format; name: string; highlight: boolean }[] = [
  { id: 'message', name: 'ProtoPacket Message', highlight: true },
  { id: 'struct', name: 'ProtoPacket Struct', highlight: true },
  { id: 'fb', name: 'FlatBuffers', highlight: false },
  { id: 'capnp', name: "Cap'n Proto", highlight: false },
  { id: 'prost', name: 'Protocol Buffers', highlight: false },
];

// The choices of the size switch of a table.
export const sizeNames: { id: Size; name: string }[] = [
  { id: 'small', name: 'Small' },
  { id: 'medium', name: 'Medium' },
  { id: 'large', name: 'Large' },
];

// The columns of a table of times.
export const jobs: { id: Job; name: string }[] = [
  { id: 'encode', name: 'Encode' },
  { id: 'decode', name: 'Decode' },
  { id: 'read', name: 'Read in Place' },
];

// Writes a time of nanoseconds with its unit. (ex: `13 ns` or `1.4 ms`)
export function formatTime(ns: number): string {
  if (ns < 1e3) return withUnit(ns, 'ns');
  if (ns < 1e6) return withUnit(ns / 1e3, 'µs');
  return withUnit(ns / 1e6, 'ms');
}

// Writes a size of bytes with its unit. (ex: `103 B` or `1.5 MB`)
export function formatSize(bytes: number): string {
  if (bytes < 1e3) return `${bytes} B`;
  if (bytes < 1e6) return withUnit(bytes / 1e3, 'KB');
  return withUnit(bytes / 1e6, 'MB');
}

// Writes a value with one decimal below 10, & none above.
function withUnit(value: number, unit: string): string {
  return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${unit}`;
}
