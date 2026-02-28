import { expect } from "chai";
import { Node } from "../bst.js";

describe("Node", () => {
  let root;

  beforeEach(() => {
    root = new Node(10);
  });

  it("should insert values correctly", () => {
    root.insert(5);
    root.insert(15);
    expect(root.data).to.equal(10);
    expect(root.left.data).to.equal(5);
    expect(root.right.data).to.equal(15);
  });

  it("should insert multiple values to left and right", () => {
    root.insert(5);
    root.insert(15);
    root.insert(3);
    root.insert(7);
    root.insert(12);
    root.insert(18);
    expect(root.left.left.data).to.equal(3);
    expect(root.left.right.data).to.equal(7);
    expect(root.right.left.data).to.equal(12);
    expect(root.right.right.data).to.equal(18);
  });

  it("should return the node when value exists", () => {
    root.insert(5);
    root.insert(15);
    root.insert(12);
    const found = root.contains(12);
    expect(found).to.not.equal(null);
    expect(found.data).to.equal(12);
  });

  it("should return null when value does not exist", () => {
    root.insert(5);
    root.insert(15);
    const found = root.contains(99);
    expect(found).to.equal(null);
  });
});
