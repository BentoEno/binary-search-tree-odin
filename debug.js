import { Tree } from "./bst.js";

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}
const bst = new Tree([4, 9, 13, 21, 28, 33, 47, 58, 64]);

prettyPrint(bst.root);
console.log(bst.root.left.left.data)