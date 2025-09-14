const { loadFixture } = require("@nomicfoundation/hardhat-toolbox/network-helpers");
const { expect } = require("chai");

describe("RomanIntConverter", function () {
  // 定义测试夹具，用于部署合约
  async function deployRomanIntConverterFixture() {
    const [owner, user1, user2] = await ethers.getSigners();

    const RomanIntConverter = await ethers.getContractFactory("RomanIntConverter");
    const romanIntConverter = await RomanIntConverter.deploy();

    return { 
      romanIntConverter, 
      owner, 
      user1, 
      user2 
    };
  }

  describe("部署", function () {
    it("应该正确部署合约", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      expect(romanIntConverter.target).to.be.properAddress;
    });
  });

  describe("intToRoman 基本功能测试", function () {
    it("应该正确转换基本罗马数字", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      // 测试基本罗马数字
      expect(await romanIntConverter.intToRoman(1)).to.equal("I");
      expect(await romanIntConverter.intToRoman(5)).to.equal("V");
      expect(await romanIntConverter.intToRoman(10)).to.equal("X");
      expect(await romanIntConverter.intToRoman(50)).to.equal("L");
      expect(await romanIntConverter.intToRoman(100)).to.equal("C");
      expect(await romanIntConverter.intToRoman(500)).to.equal("D");
      expect(await romanIntConverter.intToRoman(1000)).to.equal("M");
    });

    it("应该正确转换减法形式的罗马数字", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      // 测试减法形式
      expect(await romanIntConverter.intToRoman(4)).to.equal("IV");
      expect(await romanIntConverter.intToRoman(9)).to.equal("IX");
      expect(await romanIntConverter.intToRoman(40)).to.equal("XL");
      expect(await romanIntConverter.intToRoman(90)).to.equal("XC");
      expect(await romanIntConverter.intToRoman(400)).to.equal("CD");
      expect(await romanIntConverter.intToRoman(900)).to.equal("CM");
    });

    it("应该正确转换复合罗马数字", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      // 测试复合数字
      expect(await romanIntConverter.intToRoman(2)).to.equal("II");
      expect(await romanIntConverter.intToRoman(3)).to.equal("III");
      expect(await romanIntConverter.intToRoman(6)).to.equal("VI");
      expect(await romanIntConverter.intToRoman(7)).to.equal("VII");
      expect(await romanIntConverter.intToRoman(8)).to.equal("VIII");
      expect(await romanIntConverter.intToRoman(11)).to.equal("XI");
      expect(await romanIntConverter.intToRoman(12)).to.equal("XII");
      expect(await romanIntConverter.intToRoman(15)).to.equal("XV");
      expect(await romanIntConverter.intToRoman(20)).to.equal("XX");
      expect(await romanIntConverter.intToRoman(30)).to.equal("XXX");
    });

    it("应该正确转换较大的数字", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      // 测试较大的数字
      expect(await romanIntConverter.intToRoman(27)).to.equal("XXVII");
      expect(await romanIntConverter.intToRoman(58)).to.equal("LVIII");
      expect(await romanIntConverter.intToRoman(1994)).to.equal("MCMXCIV");
      expect(await romanIntConverter.intToRoman(3999)).to.equal("MMMCMXCIX");
    });
  });

  describe("intToRoman 边界情况测试", function () {
    it("应该正确处理最小值 1", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      expect(await romanIntConverter.intToRoman(1)).to.equal("I");
    });

    it("应该正确处理最大值 3999", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      expect(await romanIntConverter.intToRoman(3999)).to.equal("MMMCMXCIX");
    });

    it("应该拒绝超出范围的数字", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      await expect(romanIntConverter.intToRoman(0))
        .to.be.revertedWith("Number must be between 1 and 3999");
      
      await expect(romanIntConverter.intToRoman(4000))
        .to.be.revertedWith("Number must be between 1 and 3999");
    });
  });

  describe("romanToInt 基本功能测试", function () {
    it("应该正确转换基本罗马数字", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      // 测试基本罗马数字
      expect(await romanIntConverter.romanToInt("I")).to.equal(1);
      expect(await romanIntConverter.romanToInt("V")).to.equal(5);
      expect(await romanIntConverter.romanToInt("X")).to.equal(10);
      expect(await romanIntConverter.romanToInt("L")).to.equal(50);
      expect(await romanIntConverter.romanToInt("C")).to.equal(100);
      expect(await romanIntConverter.romanToInt("D")).to.equal(500);
      expect(await romanIntConverter.romanToInt("M")).to.equal(1000);
    });

    it("应该正确转换减法形式的罗马数字", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      // 测试减法形式
      expect(await romanIntConverter.romanToInt("IV")).to.equal(4);
      expect(await romanIntConverter.romanToInt("IX")).to.equal(9);
      expect(await romanIntConverter.romanToInt("XL")).to.equal(40);
      expect(await romanIntConverter.romanToInt("XC")).to.equal(90);
      expect(await romanIntConverter.romanToInt("CD")).to.equal(400);
      expect(await romanIntConverter.romanToInt("CM")).to.equal(900);
    });

    it("应该正确转换复合罗马数字", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      // 测试复合数字
      expect(await romanIntConverter.romanToInt("II")).to.equal(2);
      expect(await romanIntConverter.romanToInt("III")).to.equal(3);
      expect(await romanIntConverter.romanToInt("VI")).to.equal(6);
      expect(await romanIntConverter.romanToInt("VII")).to.equal(7);
      expect(await romanIntConverter.romanToInt("VIII")).to.equal(8);
      expect(await romanIntConverter.romanToInt("XI")).to.equal(11);
      expect(await romanIntConverter.romanToInt("XII")).to.equal(12);
      expect(await romanIntConverter.romanToInt("XV")).to.equal(15);
      expect(await romanIntConverter.romanToInt("XX")).to.equal(20);
      expect(await romanIntConverter.romanToInt("XXX")).to.equal(30);
    });

    it("应该正确转换较大的罗马数字", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      // 测试较大的数字
      expect(await romanIntConverter.romanToInt("XXVII")).to.equal(27);
      expect(await romanIntConverter.romanToInt("LVIII")).to.equal(58);
      expect(await romanIntConverter.romanToInt("MCMXCIV")).to.equal(1994);
      expect(await romanIntConverter.romanToInt("MMMCMXCIX")).to.equal(3999);
    });
  });

  describe("romanToInt 边界情况测试", function () {
    it("应该拒绝空字符串", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      await expect(romanIntConverter.romanToInt(""))
        .to.be.revertedWith("Invalid Roman numeral");
    });

    it("应该拒绝无效的罗马字符", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      await expect(romanIntConverter.romanToInt("A"))
        .to.be.revertedWith("Invalid Roman character");
      
      await expect(romanIntConverter.romanToInt("Z"))
        .to.be.revertedWith("Invalid Roman character");
      
      await expect(romanIntConverter.romanToInt("1"))
        .to.be.revertedWith("Invalid Roman character");
    });
  });

  describe("双向转换一致性测试", function () {
    it("应该验证 intToRoman 和 romanToInt 的双向一致性", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      const testNumbers = [1, 4, 5, 9, 10, 27, 40, 50, 90, 100, 400, 500, 900, 1000, 1994, 3999];
      
      for (const num of testNumbers) {
        const roman = await romanIntConverter.intToRoman(num);
        const convertedBack = await romanIntConverter.romanToInt(roman);
        expect(convertedBack).to.equal(num);
      }
    });

    it("应该验证 romanToInt 和 intToRoman 的双向一致性", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      const testRomans = ["I", "IV", "V", "IX", "X", "XXVII", "XL", "L", "XC", "C", "CD", "D", "CM", "M", "MCMXCIV", "MMMCMXCIX"];
      
      for (const roman of testRomans) {
        const num = await romanIntConverter.romanToInt(roman);
        const convertedBack = await romanIntConverter.intToRoman(num);
        expect(convertedBack).to.equal(roman);
      }
    });
  });

  describe("特殊罗马数字组合测试", function () {
    it("应该正确处理重复字符", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      expect(await romanIntConverter.romanToInt("II")).to.equal(2);
      expect(await romanIntConverter.romanToInt("III")).to.equal(3);
      expect(await romanIntConverter.romanToInt("XX")).to.equal(20);
      expect(await romanIntConverter.romanToInt("XXX")).to.equal(30);
      expect(await romanIntConverter.romanToInt("CC")).to.equal(200);
      expect(await romanIntConverter.romanToInt("CCC")).to.equal(300);
      expect(await romanIntConverter.romanToInt("MM")).to.equal(2000);
      expect(await romanIntConverter.romanToInt("MMM")).to.equal(3000);
    });

    it("应该正确处理复杂的减法组合", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      expect(await romanIntConverter.romanToInt("XIV")).to.equal(14);
      expect(await romanIntConverter.romanToInt("XIX")).to.equal(19);
      expect(await romanIntConverter.romanToInt("XLI")).to.equal(41);
      expect(await romanIntConverter.romanToInt("XLIX")).to.equal(49);
      expect(await romanIntConverter.romanToInt("XCIX")).to.equal(99);
      expect(await romanIntConverter.romanToInt("CDXLIV")).to.equal(444);
      expect(await romanIntConverter.romanToInt("CMXCIX")).to.equal(999);
    });
  });

  describe("函数特性测试", function () {
    it("intToRoman 应该是 view 函数，不修改状态", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      // 多次调用应该返回相同结果
      const result1 = await romanIntConverter.intToRoman(1994);
      const result2 = await romanIntConverter.intToRoman(1994);
      
      expect(result1).to.equal(result2);
      expect(result1).to.equal("MCMXCIV");
    });

    it("romanToInt 应该是 pure 函数，不修改状态", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      // 多次调用应该返回相同结果
      const result1 = await romanIntConverter.romanToInt("MCMXCIV");
      const result2 = await romanIntConverter.romanToInt("MCMXCIV");
      
      expect(result1).to.equal(result2);
      expect(result1).to.equal(1994);
    });

    it("应该支持不同用户调用", async function () {
      const { romanIntConverter, user1, user2 } = await loadFixture(deployRomanIntConverterFixture);
      
      const result1 = await romanIntConverter.connect(user1).intToRoman(1994);
      const result2 = await romanIntConverter.connect(user2).intToRoman(1994);
      
      expect(result1).to.equal("MCMXCIV");
      expect(result2).to.equal("MCMXCIV");
      expect(result1).to.equal(result2);
    });
  });

  describe("性能测试", function () {
    it("应该能够处理最大有效数字", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      const result = await romanIntConverter.intToRoman(3999);
      expect(result).to.equal("MMMCMXCIX");
      
      const convertedBack = await romanIntConverter.romanToInt(result);
      expect(convertedBack).to.equal(3999);
    });

    it("应该能够处理复杂的罗马数字", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      const complexRoman = "MMMCMXCIX";
      const result = await romanIntConverter.romanToInt(complexRoman);
      expect(result).to.equal(3999);
    });
  });

  describe("边界值测试", function () {
    it("应该测试所有边界值", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      // 测试关键边界值
      const boundaryTests = [
        { input: 1, expected: "I" },
        { input: 4, expected: "IV" },
        { input: 5, expected: "V" },
        { input: 9, expected: "IX" },
        { input: 10, expected: "X" },
        { input: 40, expected: "XL" },
        { input: 50, expected: "L" },
        { input: 90, expected: "XC" },
        { input: 100, expected: "C" },
        { input: 400, expected: "CD" },
        { input: 500, expected: "D" },
        { input: 900, expected: "CM" },
        { input: 1000, expected: "M" },
        { input: 3999, expected: "MMMCMXCIX" }
      ];
      
      for (const test of boundaryTests) {
        const result = await romanIntConverter.intToRoman(test.input);
        expect(result).to.equal(test.expected);
        
        const convertedBack = await romanIntConverter.romanToInt(result);
        expect(convertedBack).to.equal(test.input);
      }
    });
  });

  describe("错误处理测试", function () {
    it("应该正确处理无效的输入范围", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      // 测试负数（虽然 uint16 不会接受负数，但测试边界）
      await expect(romanIntConverter.intToRoman(0))
        .to.be.revertedWith("Number must be between 1 and 3999");
      
      // 测试超出范围的正数
      await expect(romanIntConverter.intToRoman(4000))
        .to.be.revertedWith("Number must be between 1 and 3999");
    });

    it("应该正确处理无效的罗马数字字符", async function () {
      const { romanIntConverter } = await loadFixture(deployRomanIntConverterFixture);
      
      const invalidRomans = ["A", "B", "Z", "1", "2", "!", "@", "#"];
      
      for (const invalidRoman of invalidRomans) {
        await expect(romanIntConverter.romanToInt(invalidRoman))
          .to.be.revertedWith("Invalid Roman character");
      }
    });
  });
});
