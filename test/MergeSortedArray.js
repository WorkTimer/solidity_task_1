const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MergeSortedArray", function () {
  let mergeSortedArray;

  beforeEach(async function () {
    const MergeSortedArray = await ethers.getContractFactory("MergeSortedArray");
    mergeSortedArray = await MergeSortedArray.deploy();
    await mergeSortedArray.waitForDeployment();
  });

  describe("mergeSortedArrays - 基本功能测试", function () {
    it("应该正确合并两个相同长度的有序数组", async function () {
      const arr1 = [1, 3, 5, 7];
      const arr2 = [2, 4, 6, 8];
      const expected = [1, 2, 3, 4, 5, 6, 7, 8];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });

    it("应该处理一个空数组", async function () {
      const arr1 = [1, 3, 5];
      const arr2 = [];
      const expected = [1, 3, 5];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });

    it("应该处理两个空数组", async function () {
      const arr1 = [];
      const arr2 = [];
      const expected = [];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });

    it("应该处理包含重复元素的数组", async function () {
      const arr1 = [1, 2, 2, 3];
      const arr2 = [2, 3, 4, 5];
      const expected = [1, 2, 2, 2, 3, 3, 4, 5];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });

    it("应该处理单个元素的数组", async function () {
      const arr1 = [5];
      const arr2 = [3];
      const expected = [3, 5];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });
  });

  describe("mergeSortedArrays - 不同长度数组测试", function () {
    it("应该处理arr1比arr2长的情况", async function () {
      const arr1 = [1, 3, 5, 7, 9, 11];
      const arr2 = [2, 4, 6];
      const expected = [1, 2, 3, 4, 5, 6, 7, 9, 11];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });

    it("应该处理arr2比arr1长的情况", async function () {
      const arr1 = [1, 3];
      const arr2 = [2, 4, 6, 8, 10, 12];
      const expected = [1, 2, 3, 4, 6, 8, 10, 12];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });

    it("应该处理arr1为空，arr2有元素的情况", async function () {
      const arr1 = [];
      const arr2 = [1, 3, 5, 7];
      const expected = [1, 3, 5, 7];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });

    it("应该处理arr2为空，arr1有元素的情况", async function () {
      const arr1 = [2, 4, 6, 8];
      const arr2 = [];
      const expected = [2, 4, 6, 8];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });

    it("应该处理arr1只有一个元素，arr2有多个元素", async function () {
      const arr1 = [5];
      const arr2 = [1, 3, 7, 9];
      const expected = [1, 3, 5, 7, 9];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });

    it("应该处理arr2只有一个元素，arr1有多个元素", async function () {
      const arr1 = [1, 3, 7, 9];
      const arr2 = [5];
      const expected = [1, 3, 5, 7, 9];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });
  });

  describe("mergeSortedArrays - 边界情况测试", function () {
    it("应该处理所有元素相同的数组", async function () {
      const arr1 = [5, 5, 5];
      const arr2 = [5, 5];
      const expected = [5, 5, 5, 5, 5];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });

    it("应该处理大数值", async function () {
      const arr1 = [1000000, 2000000, 3000000];
      const arr2 = [1500000, 2500000];
      const expected = [1000000, 1500000, 2000000, 2500000, 3000000];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });

    it("应该处理包含0的数组", async function () {
      const arr1 = [0, 2, 4];
      const arr2 = [1, 3, 5];
      const expected = [0, 1, 2, 3, 4, 5];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });

    it("应该处理负数（如果支持的话）", async function () {
      // 注意：Solidity的uint256不支持负数，这里只是概念性测试
      const arr1 = [1, 3, 5];
      const arr2 = [2, 4, 6];
      const expected = [1, 2, 3, 4, 5, 6];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });
  });

  describe("mergeSortedArrays - 额外功能测试", function () {
    it("应该处理复杂的重复元素情况", async function () {
      const arr1 = [1, 1, 2, 2, 3];
      const arr2 = [1, 2, 2, 4, 5];
      const expected = [1, 1, 1, 2, 2, 2, 2, 3, 4, 5];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });

    it("应该处理交替模式的有序数组", async function () {
      const arr1 = [1, 5, 9, 13];
      const arr2 = [3, 7, 11, 15];
      const expected = [1, 3, 5, 7, 9, 11, 13, 15];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });

    it("应该处理完全重叠的数组", async function () {
      const arr1 = [1, 2, 3, 4, 5];
      const arr2 = [1, 2, 3, 4, 5];
      const expected = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      expect(result).to.deep.equal(expected);
    });
  });

  describe("性能测试", function () {
    it("应该能够处理中等大小的数组", async function () {
      const arr1 = [];
      const arr2 = [];
      
      // 创建两个各包含50个元素的有序数组
      for (let i = 0; i < 50; i++) {
        arr1.push(i * 2);
        arr2.push(i * 2 + 1);
      }
      
      const startTime = Date.now();
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      const endTime = Date.now();
      
      // 验证结果
      expect(result.length).to.equal(100);
      
      // 验证结果数组是有序的
      for (let i = 0; i < result.length - 1; i++) {
        expect(result[i]).to.be.at.most(result[i + 1]);
      }
      
      console.log(`合并100个元素耗时: ${endTime - startTime}ms`);
    });

    it("应该能够处理较大的数组", async function () {
      const arr1 = [];
      const arr2 = [];
      
      // 创建两个各包含100个元素的有序数组
      for (let i = 0; i < 100; i++) {
        arr1.push(i * 3);
        arr2.push(i * 3 + 1);
      }
      
      const startTime = Date.now();
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      const endTime = Date.now();
      
      // 验证结果
      expect(result.length).to.equal(200);
      
      // 验证结果数组是有序的
      for (let i = 0; i < result.length - 1; i++) {
        expect(result[i]).to.be.at.most(result[i + 1]);
      }
      
      console.log(`合并200个元素耗时: ${endTime - startTime}ms`);
    });
  });

  describe("算法正确性验证", function () {
    it("应该确保合并结果的长度正确", async function () {
      const testCases = [
        { arr1: [1, 2], arr2: [3, 4], expectedLength: 4 },
        { arr1: [1, 2, 3], arr2: [4, 5], expectedLength: 5 },
        { arr1: [1], arr2: [2, 3, 4, 5], expectedLength: 5 },
        { arr1: [], arr2: [1, 2, 3], expectedLength: 3 },
        { arr1: [1, 2, 3], arr2: [], expectedLength: 3 }
      ];

      for (const testCase of testCases) {
        const result = await mergeSortedArray.mergeSortedArrays(testCase.arr1, testCase.arr2);
        expect(result.length).to.equal(testCase.expectedLength);
      }
    });

    it("应该确保合并结果保持有序", async function () {
      const testCases = [
        { arr1: [1, 3, 5], arr2: [2, 4, 6] },
        { arr1: [1, 2, 2, 3], arr2: [2, 3, 4] },
        { arr1: [1, 5, 9], arr2: [2, 3, 4, 6, 7, 8] },
        { arr1: [10, 20, 30], arr2: [5, 15, 25] }
      ];

      for (const testCase of testCases) {
        const result = await mergeSortedArray.mergeSortedArrays(testCase.arr1, testCase.arr2);
        
        // 验证结果数组是有序的
        for (let i = 0; i < result.length - 1; i++) {
          expect(result[i]).to.be.at.most(result[i + 1], 
            `数组在位置 ${i} 和 ${i + 1} 处不是有序的: ${result[i]} > ${result[i + 1]}`);
        }
      }
    });

    it("应该确保所有原始元素都被包含在结果中", async function () {
      const arr1 = [1, 3, 5, 7];
      const arr2 = [2, 4, 6, 8];
      
      const result = await mergeSortedArray.mergeSortedArrays(arr1, arr2);
      
      // 创建原始数组的副本并排序
      const allElements = [...arr1, ...arr2].sort((a, b) => a - b);
      
      // 验证结果包含所有原始元素
      expect(result).to.deep.equal(allElements);
    });
  });

  describe("错误处理测试", function () {
    it("应该能够处理空数组输入", async function () {
      const result1 = await mergeSortedArray.mergeSortedArrays([], []);
      expect(result1).to.deep.equal([]);
      
      const result2 = await mergeSortedArray.mergeSortedArrays([1, 2, 3], []);
      expect(result2).to.deep.equal([1, 2, 3]);
      
      const result3 = await mergeSortedArray.mergeSortedArrays([], [1, 2, 3]);
      expect(result3).to.deep.equal([1, 2, 3]);
    });
  });
});
