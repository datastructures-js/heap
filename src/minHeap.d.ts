import { Heap } from "./heap";
import { IGetCompareValue } from "./maxHeap";

// The instance API is inherited, while static factories take a value extractor.
export interface MinHeap<T> extends Heap<T> {}

export class MinHeap<T> {
  constructor(getCompareValue?: IGetCompareValue<T>, values?: T[]);
  insert(value: T): MinHeap<T>;
  push(value: T): MinHeap<T>;
  fix(): MinHeap<T>;
  clone(): MinHeap<T>;
  static heapify<T>(
    values: T[],
    getCompareValue?: IGetCompareValue<T>
  ): MinHeap<T>;
  static isHeapified<T>(
    values: T[],
    getCompareValue?: IGetCompareValue<T>
  ): boolean;
}
