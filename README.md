# AE³-Plus · 视觉引导的机械臂智能体

[**打开项目主页**](https://biscuitsnoob.github.io/ae3-plus/) · [双视角回放](https://biscuitsnoob.github.io/ae3-plus/#demo) · [English](https://biscuitsnoob.github.io/ae3-plus/?lang=en)

[![AE³-Plus 项目概览，点击打开交互演示](assets/preview.jpg)](https://biscuitsnoob.github.io/ae3-plus/)

**2026「无界杯」UESTC AI 挑战赛 · 慧眼巧手 · 开摆队**

两件物品要放进同一个篮子。如果第一罐放在正中间，第二罐还放得下吗？

我把任务规划和动作控制分开。视觉语言模型看一组带标记的画面，生成带有条件分支的短程序。控制器用新的观测检查抓取和放置条件，在本地处理补看、试提与重抓。双物入篮这次运行只调用了 **1 次模型**，其余 **304 步**由控制器根据反馈完成。

## 沿着一次抓放看系统如何决策

| 控制步 | 观察与决策 |
| --- | --- |
| [000](https://biscuitsnoob.github.io/ae3-plus/?task=duo#demo) | 通过外部相机和腕部相机定位两罐和篮子，规划抓放顺序。 |
| [066](https://biscuitsnoob.github.io/ae3-plus/?task=duo&step=66#demo) | 轻提番茄酱罐，通过夹爪间距与抓取前后的画面确认持物。 |
| [140](https://biscuitsnoob.github.io/ae3-plus/?task=duo&step=140#demo) | 第一罐已入篮。更新场景，重新定位字母汤罐。 |
| [223](https://biscuitsnoob.github.io/ae3-plus/?task=duo&step=223#demo) | 确认抓稳第二罐，放置时避开篮壁和第一罐。 |
| [304](https://biscuitsnoob.github.io/ae3-plus/?task=duo&step=304#demo) | 两件物品都在篮中，任务完成。 |

第一次观察篮口时，控制器为第一罐找到了 402 种可行姿态，却无法确认其中任何一种能给第二罐留出空间。它重新观察篮口，增加候选朝向，再用 2.5D 高度图检查物体和手指所需的空间，才选定落点。

## 我实现了什么

- **双视角感知**　输入两路 128 × 128 RGB 图像和机械臂状态，无深度传感器。将六组量化网络部署到 NumPy 推理引擎，估计物体类别、深度、抓取姿态与持物状态。
- **几何抓放**　通过腕摄多帧观测建立局部高度图，对碗沿与罐身采用不同的夹持姿态，放置时考虑篮壁和已占用区域。
- **任务编排**　用 Python 抽象语法树解释受限的技能程序。模型负责选择物体和任务顺序，控制器逐步输出七维动作。仿真智能体的运行预算为 4 核 CPU、2 GiB 内存，视觉语言模型通过外部接口调用。

## 本地评测与原始回放

版本 `045-itemfix` 在赛事双容器环境中运行。三道 LIBERO 公开仿真任务各测一次，初态固定，相机参数已知。

| 任务 | 种子 | 完成情况 | 控制步 | 模型调用 | 自动分 | 双视角原片 |
| --- | ---: | :---: | ---: | ---: | ---: | --- |
| [黑碗放盘](https://biscuitsnoob.github.io/ae3-plus/?task=bowl#demo) | 42 | 完成 | 134 | 1 | 100.00 | [MP4 · 135 帧](https://biscuitsnoob.github.io/ae3-plus/assets/bowl.mp4) |
| [字母汤罐入篮](https://biscuitsnoob.github.io/ae3-plus/?task=soup#demo) | 43 | 完成 | 150 | 1 | 100.00 | [MP4 · 151 帧](https://biscuitsnoob.github.io/ae3-plus/assets/soup.mp4) |
| [双物入篮](https://biscuitsnoob.github.io/ae3-plus/?task=duo#demo) | 44 | 完成 | 304 | 1 | 99.87 | [MP4 · 305 帧](https://biscuitsnoob.github.io/ae3-plus/assets/duo.mp4) |

三题均分 **99.96 / 100**，588 个控制步全部有效。自动分同时考虑完成度和步数效率。以上数据仅描述这次本地公开题评测，不能推断隐藏题成绩、竞赛排名或真机表现。

回放左侧为外部相机，右侧为腕部相机。每秒 20 帧，第 0 帧是初始观测，第 n 帧对应第 n 步动作后的画面。曲线显示各场景世界坐标系下的末端 Z 坐标。回放时长与模型和仿真的实际计算耗时不同。

## 仓库范围

这是项目展示站，包含静态页面、交互回放和展示所需的高度数据。下载仓库后可直接用浏览器打开 `index.html`。比赛智能体源码、训练数据、权重和提交包未公开。

- 仿真环境采用 LIBERO、robosuite 和 MuJoCo。三段视频均来自本项目的本地录制。
- 首页机械臂为 AI 生成的概念示意图。任务回放保留原始画面。
