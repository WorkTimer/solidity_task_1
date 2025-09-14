const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("BinarySearch", function () {
    let binarySearch;
    let owner;

    beforeEach(async function () {
        [owner] = await ethers.getSigners();
        
        const BinarySearch = await ethers.getContractFactory("BinarySearch");
        binarySearch = await BinarySearch.deploy();
        await binarySearch.waitForDeployment();
    });

    describe("基本二分查找功能", function () {
        it("应该在有序数组中找到目标值", async function () {
            const arr = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
            const target = 7;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(3); // 7在索引3的位置
        });

        it("应该返回-1当目标值不存在时", async function () {
            const arr = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
            const target = 6;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(-1);
        });

        it("应该处理空数组", async function () {
            const arr = [];
            const target = 5;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(-1);
        });

        it("应该处理单元素数组", async function () {
            const arr = [5];
            const target = 5;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(0);
        });

        it("应该处理单元素数组中不存在的目标值", async function () {
            const arr = [5];
            const target = 3;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(-1);
        });

        it("应该处理两元素数组", async function () {
            const arr = [1, 3];
            const target = 1;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(0);
        });

        it("应该处理两元素数组中的第二个元素", async function () {
            const arr = [1, 3];
            const target = 3;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(1);
        });

        it("应该处理大数组", async function () {
            const arr = [];
            for (let i = 0; i < 100; i++) {
                arr.push(i * 2); // 偶数数组
            }
            const target = 50;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(25); // 50在索引25的位置
        });
    });

    describe("边界情况测试", function () {
        it("应该处理目标值在数组开头", async function () {
            const arr = [1, 3, 5, 7, 9];
            const target = 1;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(0);
        });

        it("应该处理目标值在数组末尾", async function () {
            const arr = [1, 3, 5, 7, 9];
            const target = 9;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(4);
        });

        it("应该处理目标值小于数组最小值", async function () {
            const arr = [1, 3, 5, 7, 9];
            const target = 0;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(-1);
        });

        it("应该处理目标值大于数组最大值", async function () {
            const arr = [1, 3, 5, 7, 9];
            const target = 10;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(-1);
        });

        it("应该处理目标值在数组中间但不存在", async function () {
            const arr = [1, 3, 5, 7, 9];
            const target = 4;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(-1);
        });
    });

    describe("重复元素测试", function () {
        it("应该找到重复元素中的任意一个", async function () {
            const arr = [1, 2, 2, 2, 3, 4, 5];
            const target = 2;
            
            const result = await binarySearch.binarySearch(arr, target);
            // 应该返回其中一个2的索引（1, 2, 或 3）
            expect(Number(result)).to.be.oneOf([1, 2, 3]);
        });

        it("应该处理所有元素都相同的情况", async function () {
            const arr = [5, 5, 5, 5, 5];
            const target = 5;
            
            const result = await binarySearch.binarySearch(arr, target);
            // 应该返回其中一个5的索引
            expect(Number(result)).to.be.oneOf([0, 1, 2, 3, 4]);
        });

        it("应该处理所有元素都相同但目标值不同的情况", async function () {
            const arr = [5, 5, 5, 5, 5];
            const target = 3;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(-1);
        });
    });

    describe("性能测试", function () {
        it("应该处理大数组的性能", async function () {
            const arr = [];
            for (let i = 0; i < 1000; i++) {
                arr.push(i);
            }
            const target = 500;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(500);
        });

        it("应该处理极大数组", async function () {
            const arr = [];
            for (let i = 0; i < 10000; i++) {
                arr.push(i * 2);
            }
            const target = 1000;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(500);
        });
    });

    describe("特殊数值测试", function () {
        it("应该处理零值", async function () {
            const arr = [0, 1, 2, 3, 4];
            const target = 0;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(0);
        });

        it("应该处理包含零的数组", async function () {
            const arr = [1, 2, 0, 3, 4]; // 注意：这不是有序数组
            const target = 0;
            
            // 由于数组不是有序的，结果可能不确定
            const result = await binarySearch.binarySearch(arr, target);
            // 在无序数组中，二分查找可能找不到元素或返回错误结果
            // 这是预期的行为，因为二分查找要求输入数组必须有序
        });

        it("应该处理大数值", async function () {
            const arr = [1000000, 2000000, 3000000, 4000000, 5000000];
            const target = 3000000;
            
            const result = await binarySearch.binarySearch(arr, target);
            expect(Number(result)).to.equal(2);
        });
    });

    describe("综合测试", function () {
        it("应该通过完整的二分查找测试套件", async function () {
            // 测试各种场景
            const testCases = [
                { arr: [1, 2, 3, 4, 5], target: 3, expected: 2 },
                { arr: [1, 2, 3, 4, 5], target: 1, expected: 0 },
                { arr: [1, 2, 3, 4, 5], target: 5, expected: 4 },
                { arr: [1, 2, 3, 4, 5], target: 6, expected: -1 },
                { arr: [1, 2, 3, 4, 5], target: 0, expected: -1 },
                // { arr: [1, 2, 3, 4, 5], target: 2.5, expected: -1 }, // 非整数 - Solidity不支持浮点数
                { arr: [1, 1, 2, 2, 3], target: 1, expected: [0, 1] }, // 重复元素 - 可能返回0或1
                { arr: [1, 1, 2, 2, 3], target: 2, expected: [2, 3] }, // 重复元素 - 可能返回2或3
                { arr: [1, 1, 2, 2, 3], target: 3, expected: 4 }, // 重复元素
            ];

            for (const testCase of testCases) {
                const result = await binarySearch.binarySearch(testCase.arr, testCase.target);
                if (Array.isArray(testCase.expected)) {
                    expect(Number(result)).to.be.oneOf(testCase.expected, 
                        `数组 [${testCase.arr.join(', ')}] 中查找 ${testCase.target} 应该返回 ${testCase.expected} 中的一个，但返回了 ${result}`);
                } else {
                    expect(Number(result)).to.equal(testCase.expected, 
                        `数组 [${testCase.arr.join(', ')}] 中查找 ${testCase.target} 应该返回 ${testCase.expected}，但返回了 ${result}`);
                }
            }
        });

        it("应该处理各种长度的数组", async function () {
            // 测试不同长度的数组
            const lengths = [0, 1, 2, 3, 5, 10, 50, 100];
            
            for (const length of lengths) {
                const arr = [];
                for (let i = 0; i < length; i++) {
                    arr.push(i * 2);
                }
                
                // 测试存在的元素
                if (length > 0) {
                    const target = 0;
                    const result = await binarySearch.binarySearch(arr, target);
                    expect(Number(result)).to.equal(0);
                }
                
                // 测试不存在的元素（使用一个肯定不存在的正数）
                const target = length > 0 ? (length * 2 + 1) : 1;
                const result = await binarySearch.binarySearch(arr, target);
                expect(Number(result)).to.equal(-1);
            }
        });
    });
});
