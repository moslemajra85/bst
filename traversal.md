# Binary Tree Traversals — Simple Explanation (JavaScript)

This guide explains **what tree traversal really means** and implements:

* Preorder
* Inorder
* Postorder
* Level Order (BFS)

No advanced theory — only intuition.

---

# What is Traversal?

Traversal = how we **walk through a tree**.

Example tree:

```
      A
     / \
    B   C
   / \
  D   E
```

At every node there are 3 moments when we can act:

1. When we arrive at the node
2. After finishing the left child
3. After finishing the right child

All traversal types differ ONLY in **when we read the value**.

---

# Tree Node in JavaScript

```js
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}
```

---

# The "visit callback" (important concept)

Sometimes traversal functions receive this parameter:

```js
function preorder(root, visit) {
  if (!root) return;
  visit(root.val);
  preorder(root.left, visit);
  preorder(root.right, visit);
}
```

`visit` means:

> "What should I do when I see a node?"

Examples:

Print values:

```js
preorder(root, console.log);
```

Collect values:

```js
const arr = [];
preorder(root, v => arr.push(v));
```

Count nodes:

```js
let count = 0;
preorder(root, () => count++);
```

### Do we need it?

No. It just makes the function reusable.
For beginners, returning an array is easier — we will use that below.

---

# 1) Preorder (Root → Left → Right)

Read the node **before children**

```js
function preorder(root) {
  const res = [];

  function walk(node) {
    if (!node) return;
    res.push(node.val);
    walk(node.left);
    walk(node.right);
  }

  walk(root);
  return res;
}
```

Result:

```
A B D E C
```

Meaning: parent first (top‑down)

---

# 2) Inorder (Left → Root → Right)

Read the node **between children**

```js
function inorder(root) {
  const res = [];

  function walk(node) {
    if (!node) return;
    walk(node.left);
    res.push(node.val);
    walk(node.right);
  }

  walk(root);
  return res;
}
```

Result:

```
D B E A C
```

Important: If tree is a BST → result becomes sorted order

---

# 3) Postorder (Left → Right → Root)

Read the node **after children**

```js
function postorder(root) {
  const res = [];

  function walk(node) {
    if (!node) return;
    walk(node.left);
    walk(node.right);
    res.push(node.val);
  }

  walk(root);
  return res;
}
```

Result:

```
D E B C A
```

Meaning: bottom‑up (used for calculations / deletion)

---

# 4) Level Order (Breadth First Search)

Read nodes **row by row** using a queue

```js
function levelOrder(root) {
  if (!root) return [];

  const res = [];
  const queue = [root];

  while (queue.length) {
    const node = queue.shift();
    res.push(node.val);

    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }

  return res;
}
```

Result:

```
A B C D E
```

---

# The Entire Idea in One Table

| Traversal   | When we read node     |
| ----------- | --------------------- |
| Preorder    | entering node         |
| Inorder     | after left child      |
| Postorder   | after children        |
| Level Order | by distance from root |

---

# Mental Model

While walking a node you mentally do this:

```
enter node
 go left
 return
 go right
 leave node
```

Where you record the value decides the traversal type.

That is all binary tree traversal really is.
