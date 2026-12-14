# AE³-Plus · 视觉引导的机械臂智能体

[**打开项目主页**](https://biscuitsnoob.github.io/ae3-plus/) · [双视角回放](https://biscuitsnoob.github.io/ae3-plus/#demo) · [English](https://biscuitsnoob.github.io/ae3-plus/?lang=en)

[![AE³-Plus 项目概览，点击打开交互演示](assets/preview.jpg)](https://biscuitsnoob.github.io/ae3-plus/)

**AE³-Plus** 是一个面向桌面抓放的具身智能项目。它结合视觉语言模型、双视角 RGB 感知和几何控制，让机械臂在 LIBERO 仿真中完成从理解指令到放置物品的全过程。

## 如何让机械臂给第二个罐子留出空间？

如果第一罐正好放在篮子中央，第二罐可能就放不进去了。为此，我让视觉语言模型规划抓取顺序，再由本地控制器根据实时画面检查两罐所需的空间。在这次[双物入篮演示](https://biscuitsnoob.github.io/ae3-plus/?task=duo#demo)中，模型只调用了 **1 次**，控制器用 **304 步**完成两次抓放。

| 控制步 | 观察与决策 |
| --- | --- |
| [000](https://biscuitsnoob.github.io/ae3-plus/?task=duo#demo) | 通过外部相机和腕部相机定位两罐和篮子，规划抓放顺序。 |
| [066](https://biscuitsnoob.github.io/ae3-plus/?task=duo&step=66#demo) | 轻提番茄酱罐，通过夹爪间距与抓取前后的画面确认持物。 |
| [140](https://biscuitsnoob.github.io/ae3-plus/?task=duo&step=140#demo) | 第一罐已入篮。更新场景，重新定位字母汤罐。 |
| [223](https://biscuitsnoob.github.io/ae3-plus/?task=duo&step=223#demo) | 确认抓稳第二罐，放置时避开篮壁和第一罐。 |
| [304](https://biscuitsnoob.github.io/ae3-plus/?task=duo&step=304#demo) | 两件物品都在篮中，任务完成。 |

第一次观察篮口时，控制器为第一罐找到了 402 种可行姿态，却无法确认其中任何一种能给第二罐留出空间。它重新观察篮口，增加候选朝向，再用 2.5D 高度图检查物体和手指所需的空间，才选定落点。

## 系统实现

- **双视角感知**　输入两路 128 × 128 RGB 图像和机械臂状态，无深度传感器。将六组量化网络部署到 NumPy 推理引擎，估计物体类别、深度、抓取姿态与持物状态。
- **几何抓放**　通过腕摄多帧观测建立局部高度图，对碗沿与罐身采用不同的夹持姿态，放置时考虑篮壁和已占用区域。
- **任务编排**　用 Python 抽象语法树解释受限的技能程序。模型负责选择物体和任务顺序，控制器逐步输出七维动作。本地感知和控制运行在 4 核 CPU、2 GiB 内存的环境中，视觉语言模型通过外部接口调用。

## 仿真结果与原始回放

三个场景在本地 LIBERO 环境中各运行一次，随机种子固定，相机参数已知。三项任务均已完成，**588 个控制步全部有效**。这些数据只描述本次仿真。

| 任务 | 种子 | 完成情况 | 控制步 | 模型调用 | 双视角原片 |
| --- | ---: | :---: | ---: | ---: | --- |
| [黑碗放盘](https://biscuitsnoob.github.io/ae3-plus/?task=bowl#demo) | 42 | 完成 | 134 | 1 | [MP4 · 135 帧](https://biscuitsnoob.github.io/ae3-plus/assets/bowl.mp4) |
| [字母汤罐入篮](https://biscuitsnoob.github.io/ae3-plus/?task=soup#demo) | 43 | 完成 | 150 | 1 | [MP4 · 151 帧](https://biscuitsnoob.github.io/ae3-plus/assets/soup.mp4) |
| [双物入篮](https://biscuitsnoob.github.io/ae3-plus/?task=duo#demo) | 44 | 完成 | 304 | 1 | [MP4 · 305 帧](https://biscuitsnoob.github.io/ae3-plus/assets/duo.mp4) |

回放左侧为外部相机，右侧为腕部相机。每秒 20 帧，第 0 帧是初始观测，第 n 帧对应第 n 步动作后的画面。曲线显示各场景世界坐标系下的末端 Z 坐标。回放时长与模型和仿真的实际计算耗时不同。

## 查看交互回放

点击表格中的任务名打开对应场景。拖动高度曲线可以定位到指定动作，选中进度条后按左右方向键可以逐步查看。页面支持中英文切换。

本仓库包含项目主页、视频和绘制曲线所需的轨迹数据。下载后用浏览器打开 `index.html` 即可离线查看，无需安装依赖。

- 仿真环境采用 LIBERO、robosuite 和 MuJoCo。三段视频均来自本项目的本地录制。
- 首页机械臂为 AI 生成的概念示意图。任务回放保留原始画面。
