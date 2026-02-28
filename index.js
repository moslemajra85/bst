import { Node, preorder, inorder, postorder } from "./bst.js";

const root = new Node(10);

root.insert(0);
root.insert(12);

// add left and right child to the root node 's left child

root.left.insert(-1);
root.left.insert(4);

root.right.insert(11);
root.right.insert(20);

//preorder(root)
//inorder(root);

postorder(root)
