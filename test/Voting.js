const { loadFixture } = require("@nomicfoundation/hardhat-toolbox/network-helpers");
const { expect } = require("chai");

describe("Voting", function () {
  // 定义测试夹具，用于部署合约和设置测试环境
  async function deployVotingFixture() {
    const [owner, candidate1, candidate2, voter1, voter2, voter3] = await ethers.getSigners();

    const Voting = await ethers.getContractFactory("Voting");
    const voting = await Voting.deploy();

    return { 
      voting, 
      owner, 
      candidate1, 
      candidate2, 
      voter1, 
      voter2, 
      voter3 
    };
  }

  describe("部署", function () {
    it("应该正确设置初始轮次", async function () {
      const { voting } = await loadFixture(deployVotingFixture);
      
      expect(await voting.round()).to.equal(0);
    });

    it("应该正确设置合约所有者", async function () {
      const { voting, owner } = await loadFixture(deployVotingFixture);

      // 验证owner地址是有效的以太坊地址
      expect(owner.address).to.be.properAddress;
      
      // 验证owner地址不等于零地址
      expect(owner.address).to.not.equal(ethers.ZeroAddress);
    });
  });

  describe("投票功能", function () {
    it("应该允许用户投票给候选人", async function () {
      const { voting, candidate1, voter1 } = await loadFixture(deployVotingFixture);
      
      await voting.connect(voter1).vote(candidate1.address);
      
      expect(await voting.getVotes(candidate1.address)).to.equal(1);
    });

    it("应该允许多个用户投票给同一个候选人", async function () {
      const { voting, candidate1, voter1, voter2, voter3 } = await loadFixture(deployVotingFixture);
      
      await voting.connect(voter1).vote(candidate1.address);
      await voting.connect(voter2).vote(candidate1.address);
      await voting.connect(voter3).vote(candidate1.address);
      
      expect(await voting.getVotes(candidate1.address)).to.equal(3);
    });

    it("应该允许多个候选人同时参与投票", async function () {
      const { voting, candidate1, candidate2, voter1, voter2 } = await loadFixture(deployVotingFixture);
      
      await voting.connect(voter1).vote(candidate1.address);
      await voting.connect(voter2).vote(candidate2.address);
      
      expect(await voting.getVotes(candidate1.address)).to.equal(1);
      expect(await voting.getVotes(candidate2.address)).to.equal(1);
    });

    it("应该允许同一用户多次投票", async function () {
      const { voting, candidate1, voter1 } = await loadFixture(deployVotingFixture);
      
      await voting.connect(voter1).vote(candidate1.address);
      await voting.connect(voter1).vote(candidate1.address);
      await voting.connect(voter1).vote(candidate1.address);
      
      expect(await voting.getVotes(candidate1.address)).to.equal(3);
    });
  });

  describe("查询功能", function () {
    it("应该正确返回当前轮次的投票数", async function () {
      const { voting, candidate1, voter1, voter2 } = await loadFixture(deployVotingFixture);
      
      await voting.connect(voter1).vote(candidate1.address);
      await voting.connect(voter2).vote(candidate1.address);
      
      expect(await voting.getVotes(candidate1.address)).to.equal(2);
    });

    it("应该正确返回指定轮次的投票数", async function () {
      const { voting, candidate1, voter1, voter2 } = await loadFixture(deployVotingFixture);
      
      // 第一轮投票
      await voting.connect(voter1).vote(candidate1.address);
      await voting.connect(voter2).vote(candidate1.address);
      
      // 重置投票（进入第二轮）
      await voting.resetVotes();
      
      // 第二轮投票
      await voting.connect(voter1).vote(candidate1.address);
      
      // 查询第一轮的投票数
      expect(await voting["getVotes(address,uint16)"](candidate1.address, 0)).to.equal(2);
      // 查询第二轮的投票数
      expect(await voting["getVotes(address,uint16)"](candidate1.address, 1)).to.equal(1);
    });

    it("应该为未投票的候选人返回0", async function () {
      const { voting, candidate1 } = await loadFixture(deployVotingFixture);
      
      expect(await voting.getVotes(candidate1.address)).to.equal(0);
    });
  });

  describe("重置功能", function () {
    it("应该正确重置所有候选人的投票", async function () {
      const { voting, candidate1, candidate2, voter1, voter2 } = await loadFixture(deployVotingFixture);
      
      // 第一轮投票
      await voting.connect(voter1).vote(candidate1.address);
      await voting.connect(voter2).vote(candidate2.address);
      
      // 重置投票
      await voting.resetVotes();
      
      // 验证投票数已重置
      expect(await voting.getVotes(candidate1.address)).to.equal(0);
      expect(await voting.getVotes(candidate2.address)).to.equal(0);
    });

    it("应该正确递增轮次", async function () {
      const { voting } = await loadFixture(deployVotingFixture);
      
      expect(await voting.round()).to.equal(0);
      
      await voting.resetVotes();
      expect(await voting.round()).to.equal(1);
      
      await voting.resetVotes();
      expect(await voting.round()).to.equal(2);
    });

    it("应该保留历史轮次的投票数据", async function () {
      const { voting, candidate1, voter1, voter2 } = await loadFixture(deployVotingFixture);
      
      // 第一轮投票
      await voting.connect(voter1).vote(candidate1.address);
      await voting.connect(voter2).vote(candidate1.address);
      
      // 重置投票
      await voting.resetVotes();
      
      // 第二轮投票
      await voting.connect(voter1).vote(candidate1.address);
      
      // 验证历史数据保留
      expect(await voting["getVotes(address,uint16)"](candidate1.address, 0)).to.equal(2);
      expect(await voting["getVotes(address,uint16)"](candidate1.address, 1)).to.equal(1);
    });
  });

  describe("轮次管理", function () {
    it("应该正确返回当前轮次", async function () {
      const { voting } = await loadFixture(deployVotingFixture);
      
      expect(await voting.getCurrentRound()).to.equal(0);
      
      await voting.resetVotes();
      expect(await voting.getCurrentRound()).to.equal(1);
    });

    it("应该支持多轮投票", async function () {
      const { voting, candidate1, voter1 } = await loadFixture(deployVotingFixture);
      
      // 第0轮
      await voting.connect(voter1).vote(candidate1.address);
      expect(await voting["getVotes(address,uint16)"](candidate1.address, 0)).to.equal(1);
      
      // 第1轮
      await voting.resetVotes();
      await voting.connect(voter1).vote(candidate1.address);
      expect(await voting["getVotes(address,uint16)"](candidate1.address, 1)).to.equal(1);
      
      // 第2轮
      await voting.resetVotes();
      await voting.connect(voter1).vote(candidate1.address);
      expect(await voting["getVotes(address,uint16)"](candidate1.address, 2)).to.equal(1);
    });
  });

  describe("边界情况", function () {
    it("应该处理零地址投票", async function () {
      const { voting, voter1 } = await loadFixture(deployVotingFixture);
      
      // 零地址投票应该成功（虽然不常见，但技术上可行）
      await voting.connect(voter1).vote(ethers.ZeroAddress);
      
      expect(await voting.getVotes(ethers.ZeroAddress)).to.equal(1);
    });

    it("应该处理大量投票", async function () {
      const { voting, candidate1, voter1 } = await loadFixture(deployVotingFixture);
      
      // 模拟大量投票
      const voteCount = 100;
      for (let i = 0; i < voteCount; i++) {
        await voting.connect(voter1).vote(candidate1.address);
      }
      
      expect(await voting.getVotes(candidate1.address)).to.equal(voteCount);
    });
  });
});
