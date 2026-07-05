import { Tree } from "./bst.js";

describe('Binary Search Tree test suite w/ shared set up', () => {
    let bst;

    beforeEach(() => {
        bst = new Tree([4, 9, 13, 21, 28, 33, 47, 58, 64]);
    })

    it('check if value is exist within the tree', () => {
        expect(bst.includes(21)).toBeTruthy();
        expect(bst.includes(27)).toBeFalsy();
    })

    it('insert a new element to the tree and do nothing if its already exist', () => {
        bst.insert(bst.root, 27);
        expect(bst.includes(27)).toBeTruthy();
        expect(bst.root.left.right.right.right.data).toBe(27);
    })

    it('delete an element from the tree & do nothing if its nonexistent', () => {
        bst.deleteItem(bst.root, 21);
        expect(bst.includes(21)).toBeFalsy();

        bst.deleteItem(bst.root, 9);
        expect(bst.includes(9)).toBeFalsy();

        bst.deleteItem(bst.root, 27);
        expect(bst.includes(27)).toBeFalsy();
    })

    it('traverses the tree in level order (breadth-first)', () => {
    const result = [];
    bst.levelOrderForEach((value) => result.push(value));
    expect(result).toEqual([28, 9, 47, 4, 13, 33, 58, 21, 64]);
    });

    it('throws an error if no callback is provided to levelOrderForEach', () => {
    expect(() => bst.levelOrderForEach()).toThrow('Callback is required');
    });

    it('traverses the tree in order (left, root, right)', () => {
    const result = [];
    bst.inOrderForEach((value) => result.push(value));
    expect(result).toEqual([4, 9, 13, 21, 28, 33, 47, 58, 64]);
    });

    it('throws an error if no callback is provided to inOrderForEach', () => {
    expect(() => bst.inOrderForEach()).toThrow('Callback is required');
    });

    it('traverses the tree in pre order (root, left, right)', () => {
    const result = [];
    bst.preOrderForEach((value) => result.push(value));
    console.log(result)
    expect(result).toEqual([28, 9, 4, 13, 21, 47, 33, 58, 64]);
    });

    it('throws an error if no callback is provided to preOrderForEach', () => {
    expect(() => bst.preOrderForEach()).toThrow('Callback is required');
    });

    it('traverses the tree in post order (left, right, root)', () => {
    const result = [];
    bst.postOrderForEach((value) => result.push(value));
    expect(result).toEqual([4, 21, 13, 9, 33, 64, 58, 47, 28]);
    });

    it('throws an error if no callback is provided to postOrderForEach', () => {
    expect(() => bst.postOrderForEach()).toThrow('Callback is required');
    });

    it(`return the number of edges from node to a leaf node within longest path`, () => {
    expect(bst.height(47)).toBe(2);
    expect(bst.height(28)).toBe(3);   
    expect(bst.height(99)).toBeUndefined();   
    })

    it(`return the number of edges from node to a root node`, () => {
    expect(bst.depth(9)).toBe(1);    
    expect(bst.depth(58)).toBe(2); 
    expect(bst.depth(99)).toBeUndefined(); 
    })

    it(`return true if tree is balance, otherwise false`, () => {
    expect(bst.isBalance()).toBeTruthy();
    })

    it(`rebalance unbalance tree`, () => {
    bst = new Tree([1]);
    for (let i = 2; i <= 10; i++) {
        bst.insert(bst.root, i);
    }
    expect(bst.isBalance()).toBeFalsy();

    bst.rebalance();
    expect(bst.isBalance()).toBeTruthy();
    })

})


