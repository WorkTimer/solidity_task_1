const { loadFixture } = require("@nomicfoundation/hardhat-toolbox/network-helpers");
const { expect } = require("chai");

describe("ReverseString", function () {
  // 定义测试夹具，用于部署合约
  async function deployReverseStringFixture() {
    const [owner, user1, user2] = await ethers.getSigners();

    const ReverseString = await ethers.getContractFactory("ReverseString");
    const reverseString = await ReverseString.deploy();

    return { 
      reverseString, 
      owner, 
      user1, 
      user2 
    };
  }

  describe("部署", function () {
    it("应该正确部署合约", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      expect(reverseString.target).to.be.properAddress;
    });
  });

  describe("基本反转功能", function () {
    it("应该正确反转简单字符串", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const result = await reverseString.reverse("abcde");
      expect(result).to.equal("edcba");
    });

    it("应该正确反转单个字符", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const result = await reverseString.reverse("a");
      expect(result).to.equal("a");
    });

    it("应该正确反转空字符串", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const result = await reverseString.reverse("");
      expect(result).to.equal("");
    });

    it("应该正确反转两个字符", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const result = await reverseString.reverse("ab");
      expect(result).to.equal("ba");
    });

    it("应该正确反转三个字符", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const result = await reverseString.reverse("abc");
      expect(result).to.equal("cba");
    });
  });

  describe("复杂字符串测试", function () {
    it("应该正确反转包含数字的字符串", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const result = await reverseString.reverse("12345");
      expect(result).to.equal("54321");
    });

    it("应该正确反转包含特殊字符的字符串", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const result = await reverseString.reverse("!@#$%");
      expect(result).to.equal("%$#@!");
    });

    it("应该正确反转包含空格的字符串", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const result = await reverseString.reverse("hello world");
      expect(result).to.equal("dlrow olleh");
    });

    // 注意：中文字符在UTF-8编码中占用多个字节，反转会破坏字符编码
    // 因此跳过中文字符测试，因为Solidity的字符串反转是基于字节级别的

    it("应该正确反转混合字符的字符串", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const result = await reverseString.reverse("a1b2c3");
      expect(result).to.equal("3c2b1a");
    });
  });

  describe("边界情况测试", function () {
    it("应该正确处理回文字符串", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const result = await reverseString.reverse("racecar");
      expect(result).to.equal("racecar");
    });

    it("应该正确处理重复字符", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const result = await reverseString.reverse("aaaaa");
      expect(result).to.equal("aaaaa");
    });

    it("应该正确处理交替字符", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const result = await reverseString.reverse("ababab");
      expect(result).to.equal("bababa");
    });
  });

  describe("长字符串测试", function () {
    it("应该正确处理较长的字符串", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const longString = "abcdefghijklmnopqrstuvwxyz";
      const expected = "zyxwvutsrqponmlkjihgfedcba";
      
      const result = await reverseString.reverse(longString);
      expect(result).to.equal(expected);
    });

    it("应该正确处理包含重复模式的字符串", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const result = await reverseString.reverse("abcabcabc");
      expect(result).to.equal("cbacbacba");
    });
  });

  describe("函数特性测试", function () {
    it("应该是 pure 函数，不修改状态", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      // 多次调用应该返回相同结果
      const result1 = await reverseString.reverse("test");
      const result2 = await reverseString.reverse("test");
      
      expect(result1).to.equal(result2);
      expect(result1).to.equal("tset");
    });

    it("应该支持不同用户调用", async function () {
      const { reverseString, user1, user2 } = await loadFixture(deployReverseStringFixture);
      
      const result1 = await reverseString.connect(user1).reverse("hello");
      const result2 = await reverseString.connect(user2).reverse("hello");
      
      expect(result1).to.equal("olleh");
      expect(result2).to.equal("olleh");
      expect(result1).to.equal(result2);
    });
  });

  describe("性能测试", function () {
    it("应该能够处理最大长度的字符串", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      // 创建一个较长的字符串进行测试
      const longString = "a".repeat(100);
      const expected = "a".repeat(100);
      
      const result = await reverseString.reverse(longString);
      expect(result).to.equal(expected);
    });
  });

  describe("验证反转逻辑", function () {
    it("应该验证反转两次得到原字符串", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const original = "abcdefg";
      const reversed = await reverseString.reverse(original);
      const doubleReversed = await reverseString.reverse(reversed);
      
      expect(doubleReversed).to.equal(original);
    });

    it("应该验证对称性", async function () {
      const { reverseString } = await loadFixture(deployReverseStringFixture);
      
      const testCases = ["abc", "hello", "12345", "!@#$%"];
      
      for (const testCase of testCases) {
        const reversed = await reverseString.reverse(testCase);
        const doubleReversed = await reverseString.reverse(reversed);
        
        expect(doubleReversed).to.equal(testCase);
      }
    });
  });
});
