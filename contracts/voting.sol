// SPDX-License-Identifier: MIT
pragma solidity ^0.8;

/**
 * @title 投票合约
 * @dev 实现多轮投票系统，支持投票、查询和重置功能
 * @notice 使用轮次机制实现高效的投票重置，同时保留历史投票记录
 */
contract Voting {
    /**
     * @dev 投票数据结构
     * @notice 使用mapping按轮次存储每个候选人的得票数
     */
    struct VotingData {
        mapping(uint16 => uint256) voteCount; // 轮次 -> 得票数
    }
    
    /**
     * @dev 当前投票轮次
     * @notice 每次调用resetVotes()时递增，用于区分不同轮次的投票
     */
    uint16 public round = 0;

    /**
     * @dev 候选人投票数据映射
     * @notice 候选人地址 -> 投票数据结构
     */
    mapping(address => VotingData) private votes;

    /**
     * @dev 投票函数
     * @param candidate 候选人地址
     * @notice 为指定候选人在当前轮次增加一票
     */
    function vote(address candidate) public {
        votes[candidate].voteCount[round]++;
    }

    /**
     * @dev 获取当前轮次投票数
     * @param candidate 候选人地址
     * @return 当前轮次该候选人的得票数
     * @notice 重载函数1：查询当前轮次的投票结果
     */
    function getVotes(address candidate) public view returns (uint256) {
        return votes[candidate].voteCount[round];
    }

    /**
     * @dev 获取指定轮次投票数
     * @param candidate 候选人地址
     * @param roundNumber 指定轮次
     * @return 指定轮次该候选人的得票数
     * @notice 重载函数2：查询历史轮次的投票结果
     */
    function getVotes(address candidate, uint16 roundNumber) public view returns (uint256) {
        return votes[candidate].voteCount[roundNumber];
    }

    /**
     * @dev 重置投票
     * @notice 通过递增轮次实现所有候选人投票重置，保留历史数据
     * @notice 重置后所有候选人得票数归零，但历史轮次数据仍然可查询
     */
    function resetVotes() public {
        round++;
    }

    /**
     * @dev 获取当前轮次
     * @return 当前投票轮次
     * @notice 用于查询当前处于第几轮投票
     */
    function getCurrentRound() public view returns (uint16) {
        return round;
    }
}
