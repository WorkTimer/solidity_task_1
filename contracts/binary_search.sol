// SPDX-License-Identifier: MIT
pragma solidity ^0.8;

/**
 * @title BinarySearch
 * @dev 实现二分查找算法的智能合约
 * @author Solidity Learner
 */
contract BinarySearch {
    
    /**
     * @dev 在有序数组中查找目标值
     * @param arr 有序数组（升序）
     * @param target 目标值
     * @return index 目标值的索引，如果不存在返回-1
     */
    function binarySearch(uint256[] calldata arr, uint256 target) 
        public 
        pure 
        returns (int256 index) 
    {
        uint256 left = 0;
        uint256 right = arr.length;
        
        // 处理空数组的情况
        if (right == 0) {
            return -1;
        }
        
        // 二分查找主循环
        while (left < right) {
            uint256 mid = left + (right - left) / 2;
            
            if (arr[mid] == target) {
                return int256(mid);
            } else if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        
        // 目标值不存在
        return -1;
    }
    
}
