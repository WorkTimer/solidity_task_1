// SPDX-License-Identifier: MIT
pragma solidity ^0.8;

/**
 * @title 字符串反转合约
 * @dev 实现字符串反转功能
 * @notice 输入字符串，输出反转后的字符串。例如：输入 "abcde"，输出 "edcba"
 */
contract ReverseString {
    /**
     * @dev 反转字符串函数
     * @param input 输入的字符串
     * @return output 反转后的字符串
     * @notice 使用直接复制的方式实现字符串反转，不修改原始输入
     */
    function reverse(string calldata input) public pure returns (string memory output) {
        // 将输入字符串转换为字节数组
        bytes memory inputBytes = bytes(input);
        
        // 创建与输入长度相同的输出字节数组
        bytes memory outputBytes = new bytes(inputBytes.length);
        
        // 遍历输入字节数组，从末尾开始复制到输出数组
        for (uint i = 0; i < inputBytes.length; i++) {
            // 将输入数组的最后一个元素复制到输出数组的第一个位置
            // 将输入数组的倒数第二个元素复制到输出数组的第二个位置
            // 以此类推...
            outputBytes[i] = inputBytes[inputBytes.length - 1 - i];
        }
        
        // 将输出字节数组转换为字符串并返回
        output = string(outputBytes);
    }
}