import { Heap, MinHeap, MaxHeap, ICompare, IGetCompareValue } from '../../index';
import { MinHeap as DirectMinHeap } from '../../src/minHeap';
import { MaxHeap as DirectMaxHeap } from '../../src/maxHeap';

type Item = { priority: number; name: string };
const values: Item[] = [{ priority: 3, name: 'third' }, { priority: 1, name: 'first' }];
const comparator: ICompare<Item> = (a, b) => a.priority - b.priority;
const getValue: IGetCompareValue<Item> = value => value.priority;

const base = Heap.heapify(values.slice(), comparator);
const min = MinHeap.heapify(values.slice(), getValue);
const max = MaxHeap.heapify(values.slice(), getValue);
const constructedMin = new MinHeap(getValue, values.slice());
const constructedMax = new MaxHeap(getValue, values.slice());
const directMin = new DirectMinHeap(getValue);
const directMax = new DirectMaxHeap(getValue);
const numericMin: MinHeap<number> = MinHeap.heapify([3, 1, 2]);
const numericMax: MaxHeap<number> = MaxHeap.heapify([3, 1, 2]);
const stringMin: MinHeap<string> = MinHeap.heapify(['c', 'a', 'b']);
const stringMax: MaxHeap<string> = MaxHeap.heapify(['c', 'a', 'b']);

// Specializations keep the complete Heap instance API and assignability.
const heaps: Heap<Item>[] = [base, min, max, constructedMin, constructedMax, directMin, directMax];
for (const heap of heaps) {
  const iterable: Iterable<Item> = heap;
  const array: Item[] = heap.toArray();
  const root: Item | null = heap.root();
  const top: Item | null = heap.top();
  const leaf: Item | null = heap.leaf();
  const popped: Item | null = heap.pop();
  const extracted: Item | null = heap.extractRoot();
  const size: number = heap.size();
  const empty: boolean = heap.isEmpty();
  const valid: boolean = heap.isValid();
  const clone: Heap<Item> = heap.clone();
  const fixed: Heap<Item> = heap.fix();
  const inserted: Heap<Item> = heap.insert(values[0]);
  const pushed: Heap<Item> = heap.push(values[1]);
  const sorted: Item[] = heap.sort();
  heap.clear();
  for (const value of iterable) {
    const priority: number = value.priority;
    // @ts-expect-error iteration preserves the item type
    const wrong: string = value.priority;
  }
}

const minChain: MinHeap<Item> = min.insert(values[0]).push(values[1]).fix().clone();
const maxChain: MaxHeap<Item> = max.insert(values[0]).push(values[1]).fix().clone();
const baseValid: boolean = Heap.isHeapified(values, comparator);
const minValid: boolean = MinHeap.isHeapified(values, getValue);
const maxValid: boolean = MaxHeap.isHeapified(values, getValue);
const numberMinValid: boolean = MinHeap.isHeapified([1, 2]);
const numberMaxValid: boolean = MaxHeap.isHeapified([2, 1]);

class CustomMinHeap extends MinHeap<Item> {
  constructor() { super(getValue); }
  first(): Item | null { return super.root(); }
}
class CustomMaxHeap extends MaxHeap<Item> {
  constructor() { super(getValue); }
  first(): Item | null { return super.root(); }
}
const subMin: Heap<Item> = new CustomMinHeap();
const subMax: Heap<Item> = new CustomMaxHeap();
const subMinFactory: MinHeap<Item> = CustomMinHeap.heapify(values.slice(), getValue);
const subMaxFactory: MaxHeap<Item> = CustomMaxHeap.heapify(values.slice(), getValue);

if (false) {
  // @ts-expect-error a specialized factory takes a unary extractor, not a binary comparator
  MinHeap.heapify(values, comparator);
  // @ts-expect-error a specialized factory takes a unary extractor, not a binary comparator
  MaxHeap.heapify(values, comparator);
  // @ts-expect-error specialized validation also takes a unary extractor
  MinHeap.isHeapified(values, comparator);
  // @ts-expect-error specialized validation also takes a unary extractor
  MaxHeap.isHeapified(values, comparator);
  // @ts-expect-error the base factory still requires a comparator
  Heap.heapify(values);
  // @ts-expect-error the base validator still requires a comparator
  Heap.isHeapified(values);
  // @ts-expect-error extraction may return null
  const value: Item = min.extractRoot();
  // @ts-expect-error the item type is not widened
  max.insert('wrong');
  // @ts-expect-error extractors return numeric or string comparison values
  new MinHeap<Item>(() => false);
  // @ts-expect-error constructor extractor retains its arity
  new MaxHeap<Item>(comparator);
}
