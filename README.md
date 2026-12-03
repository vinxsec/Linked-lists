# Linked Lists

A modular JavaScript implementation of a singly linked list using ES modules (`import` / `export`) and executed with Node.js. Built as a hands-on data structures project to practice pointer manipulation, boundary validation, and test verification without relying on built-in arrays.
All the instructions should hopefully be correctly followed? Without a creative vision, it is just tests here. 

## Architecture & Modules

- **`node.js`** — Defines the `Node` class encapsulating `value` and a `nextNode` reference (defaulting to `null`).
- **`linkedList.js`** — Defines the `LinkedList` class managing head traversal, insertion, removal, search, formatting, and index bounds checking.
- **`main.js`** — Executable test suite and demonstration script using `console.assert` and `try/catch` checks to verify list behavior and error handling.
- **`.gitignore`** — Excludes `node_modules/` and `.DS_Store` from version control.

## Features & API Summary

### List Construction & Traversal
- `append(value)` — Appends a new node at the end of the list.
- `prepend(value)` — Inserts a new node at the front of the list and updates the head reference.
- `size()` — Returns the total number of nodes in the list.
- `head()` — Returns the first node's value, or `undefined` when empty.
- `tail()` — Returns the final node's value, or `undefined` when empty.
- `at(index)` — Returns the value at a zero-based index, or `undefined` if out of range or empty.

### Mutation, Search & Formatting
- `pop()` — Removes and returns the head node's value, or `undefined` when empty.
- `contains(value)` — Returns `true` if a matching value exists in the list, otherwise `false`.
- `findIndex(value)` — Returns the first matching zero-based index, or `-1` if not found.
- `toString()` — Renders the list in `( value ) -> ( value ) -> null` format, or `""` when empty.
- `insertAt(index, ...values)` — Inserts one or more new nodes at `index`, re-linking `nextNode` references; throws a `RangeError` if `index < 0` or `index > size()`.
- `removeAt(index)` — Removes the node at `index` and updates surrounding `nextNode` links; throws a `RangeError` if `index < 0` or `index >= size()`.

## Getting Started & Running Tests

### Prerequisites
- A modern Node.js runtime (Node v22+ LTS supports ES module execution cleanly).

### Run the Verification Script
1. Open a terminal in the project directory (`odin-linked-lists`).
2. Run the test script:
   ```bash
   node main.js