import { Node } from "./node.js";

export class LinkedList {
  constructor() {
    this.headNode = null;
  }

  append(value) {
    const newNode = new Node(value);

    if (this.headNode === null) {
      this.headNode = newNode;
      return;
    }

    let current = this.headNode;
    while (current.nextNode !== null) {
      current = current.nextNode;
    }

    current.nextNode = newNode;
  }

  prepend(value) {
    this.headNode = new Node(value, this.headNode);
  }

  size() {
    let count = 0;
    let current = this.headNode;

    while (current !== null) {
      count += 1;
      current = current.nextNode;
    }

    return count;
  }

  head() {
    if (this.headNode === null) {
      return undefined;
    }

    return this.headNode.value;
  }

  tail() {
    if (this.headNode === null) {
      return undefined;
    }

    let current = this.headNode;
    while (current.nextNode !== null) {
      current = current.nextNode;
    }

    return current.value;
  }

  at(index) {
    if (index < 0 || this.headNode === null) {
      return undefined;
    }

    let current = this.headNode;
    let currentIndex = 0;

    while (current !== null) {
      if (currentIndex === index) {
        return current.value;
      }

      current = current.nextNode;
      currentIndex += 1;
    }

    return undefined;
  }

  pop() {
    if (this.headNode === null) {
      return undefined;
    }

    const removedValue = this.headNode.value;
    this.headNode = this.headNode.nextNode;
    return removedValue;
  }

  contains(value) {
    let current = this.headNode;

    while (current !== null) {
      if (current.value === value) {
        return true;
      }

      current = current.nextNode;
    }

    return false;
  }

  findIndex(value) {
    let current = this.headNode;
    let index = 0;

    while (current !== null) {
      if (current.value === value) {
        return index;
      }

      current = current.nextNode;
      index += 1;
    }

    return -1;
  }

  toString() {
    if (this.headNode === null) {
      return "";
    }

    let current = this.headNode;
    let result = "";

    while (current !== null) {
      result += `( ${current.value} ) -> `;
      current = current.nextNode;
    }

    result += "null";
    return result;
  }

  insertAt(index, ...values) {
    const currentSize = this.size();

    if (index < 0 || index > currentSize) {
      throw new RangeError("Index out of bounds");
    }

    if (values.length === 0) {
      return;
    }

    const chainHead = new Node(values[0]);
    let chainTail = chainHead;

    for (let i = 1; i < values.length; i += 1) {
      chainTail.nextNode = new Node(values[i]);
      chainTail = chainTail.nextNode;
    }

    if (index === 0) {
      chainTail.nextNode = this.headNode;
      this.headNode = chainHead;
      return;
    }

    let prev = this.headNode;
    for (let i = 0; i < index - 1; i += 1) {
      prev = prev.nextNode;
    }

    chainTail.nextNode = prev.nextNode;
    prev.nextNode = chainHead;
  }

  removeAt(index) {
    const currentSize = this.size();

    if (index < 0 || index >= currentSize) {
      throw new RangeError("Index out of bounds");
    }

    if (index === 0) {
      this.headNode = this.headNode.nextNode;
      return;
    }

    let prev = this.headNode;
    for (let i = 0; i < index - 1; i += 1) {
      prev = prev.nextNode;
    }

    prev.nextNode = prev.nextNode.nextNode;
  }
}