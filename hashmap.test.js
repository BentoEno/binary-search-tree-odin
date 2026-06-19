import { HashMap } from "./hashmap.js";

describe('HashMap test suite', () => {
    let hMap;

    beforeEach(() => {
        hMap = new HashMap();
        hMap.set('apple', 'red')
        hMap.set('banana', 'yellow')
        hMap.set('carrot', 'orange')
        hMap.set('dog', 'brown')
        hMap.set('elephant', 'gray')
        hMap.set('frog', 'green')
        hMap.set('grape', 'purple')
        hMap.set('hat', 'black')
        hMap.set('ice cream', 'white')
        hMap.set('jacket', 'blue')
        hMap.set('kite', 'pink')
        hMap.set('lion', 'golden')
    });

    it('get function "frog" key should return "green"', () => {
        expect(hMap.get('frog')).toBe('green')
    });

    it('set function should overwrite the existing value with a new one', () => {
        hMap.set('dog', 'gold')
        expect(hMap.get('dog')).toBe('gold')
        expect(hMap.length()).toBe(12)
    });

    it('capacity should be resize after (size/capacity) exceed load factor', () => {
        hMap.set('moon', 'silver')
        expect(hMap.get('moon')).toBe('silver')
        expect(hMap.length()).toBe(13)
        expect(hMap.capacity).toBe(32)
    });

    it('if the hMap has the key then it return true', () => {
        expect(hMap.has('kite')).toBeTruthy()
    });

    it('if the hMap does not has the key then it return false', () => {
        expect(hMap.has('eno')).toBeFalsy()
    });

    it('remove the key from the hMap', () => {
        hMap.remove('grape')
        expect(hMap.has('grape')).toBeFalsy()
    });

    it('length give the number of key inside hMap', () => {
        expect(hMap.length()).toBe(12)
    });

    it('delete all keys in hMap', () => {
        hMap.clear()
        expect(hMap.length()).toBe(0)
    });

    it('keys() returns all keys in the hMap', () => {
        expect(hMap.keys()).toEqual(
            expect.arrayContaining(['apple', 'banana', 'carrot', 'dog', 'elephant', 'frog', 'grape', 'hat', 'ice cream', 'jacket', 'kite', 'lion'])
        )
        expect(hMap.keys()).toHaveLength(12)
    });

    it('values() returns all values in the hMap', () => {
        expect(hMap.values()).toEqual(
            expect.arrayContaining(['red', 'yellow', 'orange', 'brown', 'gray', 'green', 'purple', 'black', 'white', 'blue', 'pink', 'golden'])
        )
        expect(hMap.values()).toHaveLength(12)
    });

    it('entries() returns all [key, value] pairs in the hMap', () => {
        expect(hMap.entries()).toEqual(
            expect.arrayContaining([
                ['apple', 'red'],
                ['banana', 'yellow'],
                ['carrot', 'orange'],
                ['dog', 'brown'],
                ['elephant', 'gray'],
                ['frog', 'green'],
                ['grape', 'purple'],
                ['hat', 'black'],
                ['ice cream', 'white'],
                ['jacket', 'blue'],
                ['kite', 'pink'],
                ['lion', 'golden'],
            ])
        )
        expect(hMap.entries()).toHaveLength(12)
    });
})