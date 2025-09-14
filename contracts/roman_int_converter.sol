// SPDX-License-Identifier: MIT
pragma solidity ^0.8;

/**
 * @title RomanIntConverter
 * @dev 实现整数与罗马数字双向转换的智能合约
 */
contract RomanIntConverter {
    
    // 罗马数字符号和对应的值
    struct RomanSymbol {
        string symbol;
        uint16 value;
    }
    
    // 罗马数字符号数组，按值从大到小排序
    RomanSymbol[] private romanSymbols;
    
    constructor() {
        // 初始化罗马数字符号，包括减法形式
        romanSymbols.push(RomanSymbol("M", 1000));
        romanSymbols.push(RomanSymbol("CM", 900));
        romanSymbols.push(RomanSymbol("D", 500));
        romanSymbols.push(RomanSymbol("CD", 400));
        romanSymbols.push(RomanSymbol("C", 100));
        romanSymbols.push(RomanSymbol("XC", 90));
        romanSymbols.push(RomanSymbol("L", 50));
        romanSymbols.push(RomanSymbol("XL", 40));
        romanSymbols.push(RomanSymbol("X", 10));
        romanSymbols.push(RomanSymbol("IX", 9));
        romanSymbols.push(RomanSymbol("V", 5));
        romanSymbols.push(RomanSymbol("IV", 4));
        romanSymbols.push(RomanSymbol("I", 1));
    }
    
    /**
     * @dev 将整数转换为罗马数字
     * @param num 要转换的整数 (1-3999)
     * @return 罗马数字字符串
     */
    function intToRoman(uint16 num) public view returns (string memory) {
        require(num > 0 && num <= 3999, "Number must be between 1 and 3999");
        
        string memory result = "";
        uint8 i = 0;
        // 循环减法，直到剩余值小于当前符号的值
        while (num > 0) {
            if(num >= romanSymbols[i].value) {
                result = string.concat(result, romanSymbols[i].symbol);
                num -= romanSymbols[i].value;
            } else {
                i++;
            }
        }

        return result;
    }
    
    /**
     * @dev 将罗马数字转换为整数
     * @param roman 罗马数字字符串
     * @return 对应的整数值
     */
    function romanToInt(string memory roman) public pure returns (uint16) {
        bytes memory romanBytes = bytes(roman);
        require(romanBytes.length > 0, "Invalid Roman numeral");
        uint16 result = 0;

        unchecked {
            for (uint8 i = 0; i < romanBytes.length; i++) {
                uint16 currentValue = getRomanValue(romanBytes[i]);
                if (i < romanBytes.length - 1) {
                    uint16 nextValue = getRomanValue(romanBytes[i + 1]);
                    if (currentValue < nextValue) {
                        // 减法情况：当前值小于下一个值，需要减去当前值
                        result -= currentValue;
                    } else {
                        result += currentValue;
                    }
                } else {
                    result += currentValue;
                }
            }
        }
        return result;
    }
    
    /**
     * @dev 获取单个罗马字符对应的数值
     * @param romanChar 罗马字符
     * @return 对应的数值
     */
    function getRomanValue(bytes1 romanChar) private pure returns (uint16) {
        if (romanChar == 'I') return 1;
        if (romanChar == 'V') return 5;
        if (romanChar == 'X') return 10;
        if (romanChar == 'L') return 50;
        if (romanChar == 'C') return 100;
        if (romanChar == 'D') return 500;
        if (romanChar == 'M') return 1000;
        revert("Invalid Roman character");
    }
    
}
