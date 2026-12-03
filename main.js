import { LinkedList } from "./linkedList.js";

const list = new LinkedList();

console.assert(list.size() === 0, "size on empty");
console.assert(list.head() === undefined, "head on empty");
console.assert(list.tail() === undefined, "tail on empty");
console.assert(list.at(0) === undefined, "at(0) on empty");
console.assert(list.pop() === undefined, "pop on empty");
console.assert(list.contains("dog") === false, "contains on empty");
console.assert(list.findIndex("dog") === -1, "findIndex on empty");
console.assert(list.toString() === "", "toString on empty");

list.append("cat");
list.append("parrot");
list.append("cat");
list.prepend("dog");

console.log(list.toString());
// ( dog ) -> ( cat ) -> ( parrot ) -> ( cat ) -> null
console.assert(list.size() === 4, "size should be 4");
console.assert(list.head() === "dog", "head should be dog");
console.assert(list.tail() === "cat", "tail should be cat");
console.assert(list.at(2) === "parrot", "at(2) should be parrot");
console.assert(list.at(10) === undefined, "at(10) should be undefined");
console.assert(list.contains("parrot") === true, "contains parrot");
console.assert(list.contains("hamster") === false, "contains hamster");
console.assert(list.findIndex("cat") === 1, "first cat is at index 1");
console.assert(list.findIndex("hamster") === -1, "hamster not found");
console.assert(list.pop() === "dog", "pop returns dog");
console.assert(list.head() === "cat", "new head is cat");
console.assert(list.size() === 3, "size is now 3");

// Extra credit: insertAt
list.insertAt(1, "rabbit", "ferret");
console.log(list.toString());
// ( cat ) -> ( rabbit ) -> ( ferret ) -> ( parrot ) -> ( cat ) -> null
console.assert(list.size() === 5, "size should be 5 after insertAt");
console.assert(list.at(1) === "rabbit", "index 1 should be rabbit");
console.assert(list.at(2) === "ferret", "index 2 should be ferret");

list.insertAt(0, "start");
console.assert(list.head() === "start", "head should be start after insertAt(0)");

list.insertAt(list.size(), "end");
console.assert(list.tail() === "end", "tail should be end after insertAt(size)");

// Extra credit: removeAt
list.removeAt(0);
console.assert(list.head() === "cat", "head should return to cat after removeAt(0)");

list.removeAt(2);
console.assert(list.at(2) === "parrot", "parrot should shift into index 2");

list.removeAt(list.size() - 1);
console.assert(list.tail() === "cat", "tail should be cat after removing last node");

console.log(list.toString());

// Extra credit: RangeError checks
function expectRangeError(fn, label) {
  let threw = false;
  try {
    fn();
  } catch (err) {
    threw = err instanceof RangeError;
  }
  console.assert(threw, label);
}

expectRangeError(() => list.insertAt(-1, "x"), "insertAt(-1) throws RangeError");
expectRangeError(() => list.insertAt(list.size() + 1, "x"), "insertAt(size + 1) throws RangeError");
expectRangeError(() => list.removeAt(-1), "removeAt(-1) throws RangeError");
expectRangeError(() => list.removeAt(list.size()), "removeAt(size) throws RangeError");

console.log("All assertions passed!");