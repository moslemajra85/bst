export class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }

  insert(data) {
    if (this.data > data && this.left) {
      this.left.insert(data);
    } else if (this.data > data) {
      this.left = new Node(data);
    } else if (this.data < data && this.right) {
      this.right.insert(data);
    } else if (this.data < data) {
      this.right = new Node(data);
    }
  }

  contains(data) {
    if (this.data === data) return this;

    if (this.data > data && this.left) {
      return this.left.contains(data);
    }

    if (this.data < data && this.right) {
      return this.right.contains(data);
    }

    return null;
  }
}

export function preorder(node) {
  if (node) {
    console.log(node.data);
    preorder(node.left);
    preorder(node.right);
  }
}

export function inorder(node) {
  if (node) {
    inorder(node.left);
    console.log(node.data);
    inorder(node.right);
  }
}

export function postorder(node) {
  if (node) {
    postorder(node.left);
    postorder(node.right);
    console.log(node.data);
  }
}
