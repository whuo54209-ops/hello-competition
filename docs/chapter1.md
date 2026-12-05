# 第 1 章 走进信息技术竞赛

## 1.1 CSP 与 CSP-J 是什么

CSP（Certified Software Professional，非专业级软件能力认证）由中国计算机学会（CCF）主办，面向非计算机专业的软件能力水平认证。其中 **CSP-J** 是入门级（Junior），主要面向中小学学生，考查基础的编程能力与算法思想；与之对应的 CSP-S 是提高级。本教材选取的 8 道题，来自 CSP-J 2024 与 CSP-J 2025 第二轮的真题。

参加 CSP-J，你将收获的不只是奖项：把一道题从"读不懂"做到"写得出、证得清、测得过"，训练的是分解问题、抽象建模与严谨验证的通用能力。

## 1.2 竞赛题型与评测方式

- **题型**：第二轮一般为 4 道编程题，难度递进——第 1 题多为模拟/贪心入门，第 2、3 题考查构造、模拟与基础算法，第 4 题往往涉及动态规划等综合思想。
- **作答方式**：在规定时间内编写完整的 C++ 程序，读取标准输入、输出标准输出。
- **评测方式**：程序提交到评测系统（如洛谷，luogu.com.cn）后，会用多组测试数据自动评测。全部通过记为 Accepted（AC，100 分）；答案错误（WA）、超时（TLE）、超内存（MLE）等都会扣分。因此代码不仅要"对样例"，还要经得起边界数据与大数据。
- **部分分**：每道题的测试点按数据范围分层，写出朴素解法也能拿到部分分数——比赛时先保部分分，再冲满分。

## 1.3 如何用本平台学习

建议对每道题走完五步：

1. **读题**：先只读题面，圈出输入、输出与数据范围（见 1.5 节读题方法）；
2. **想思路**：合上代码部分，自己想 5 分钟：这道题的"关键观察"是什么？
3. **学讲解**：对照本章的知识点讲解，检查自己的想法，重点看贪心/DP 的证明部分；
4. **敲代码**：把代码复制到本地编译运行，用例题样例逐组核对输出；
5. **做练习**：完成课后练习，并到洛谷提交对应题目，用在线评测检验自己。

## 1.4 C++ 程序基本结构

竞赛程序的骨架几乎固定，记住它，读任何一题的代码都不慌：

```cpp
#include <bits/stdc++.h>   // 万能头文件，包含常用标准库
using namespace std;

int main() {
    ios::sync_with_stdio(false);  // 关闭同步，加速输入输出
    cin.tie(nullptr);

    // 1. 读入数据
    // 2. 按算法处理
    // 3. 输出答案
    return 0;
}
```

三点说明：

- `#include <bits/stdc++.h>` 是竞赛常用写法，一次性包含 `iostream`、`vector`、`algorithm` 等头文件；
- `ios::sync_with_stdio(false); cin.tie(nullptr);` 让 `cin/cout` 提速，数据量大时必不可少；
- 程序从 `main` 开始顺序执行，所有题目都是"读入 → 处理 → 输出"的结构，区别只在中间的处理逻辑。

## 1.5 读题方法：四圈一表

拿到一道题，按顺序圈出四样东西，最后列一张样例表：

1. **圈任务**：题目到底要求输出什么（一个数？一行方案？）；
2. **圈格式**：输入有几行、每行是什么，输出的顺序与格式（例如座位题先输出列、再输出行）；
3. **圈范围**：数据范围决定算法——n≤ 10<sup>6</sup> 提示 O(n) 或 O(nlog n)，n≤ 5000 且值域 5000 提示可能用背包 DP；
4. **圈保证与陷阱**：题目给的保证（如"至少含一个非零数字"）往往是解题钥匙；重复、边界、0 下标/1 下标是最常见的陷阱；
5. **列样例表**：把每组样例的输入、输出、含义列成表，先用手算验证自己理解对了，再动手写代码。

从下一章开始，我们就用这套方法，一道题一道题地走进 CSP-J。


## 随堂自测

点击选项即可当场判分，选错会同时高亮正确项并给出解析，可以重新选择再判。

<div class="quiz" data-answer="B">
  <p class="quiz-q">1. 按本章介绍，CSP-J 第二轮的作答方式是？</p>
  <button class="quiz-opt">A. 在试卷上写出伪代码</button>
  <button class="quiz-opt">B. 编写完整的 C++ 程序，读取标准输入、输出标准输出</button>
  <button class="quiz-opt">C. 只提交算法思路文档</button>
  <button class="quiz-opt">D. 在线选择题作答</button>
  <p class="quiz-exp" hidden>解析：1.2 节：第二轮在规定时间内编写完整的 C++ 程序，读标准输入、写标准输出，再由评测系统用多组数据自动评测。</p>
</div>

<div class="quiz" data-answer="C">
  <p class="quiz-q">2. 程序提交评测后，全部测试数据都通过的记法是？</p>
  <button class="quiz-opt">A. WA（答案错误）</button>
  <button class="quiz-opt">B. TLE（超时）</button>
  <button class="quiz-opt">C. AC，Accepted，100 分</button>
  <button class="quiz-opt">D. MLE（超内存）</button>
  <p class="quiz-exp" hidden>解析：1.2 节：全部通过记为 Accepted（AC，100 分）；WA、TLE、MLE 分别是答案错误、超时、超内存，都会扣分。</p>
</div>

<div class="quiz" data-answer="B">
  <p class="quiz-q">3. 本章给出的 C++ 程序骨架中，让 cin/cout 提速的两行是？</p>
  <button class="quiz-opt">A. #include <bits/stdc++.h> 与 using namespace std;</button>
  <button class="quiz-opt">B. ios::sync_with_stdio(false); 与 cin.tie(nullptr);</button>
  <button class="quiz-opt">C. int main() 与 return 0;</button>
  <button class="quiz-opt">D. 读入数据与输出答案</button>
  <p class="quiz-exp" hidden>解析：1.4 节：关闭同步并解除 cin 与 cout 的绑定可让输入输出提速，数据量大时必不可少；万能头文件是另一件事。</p>
</div>
