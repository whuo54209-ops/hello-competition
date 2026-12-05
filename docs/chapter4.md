# 第 4 章 搜索与图论初步：地图探险与接龙

本章两道题都围绕"状态"展开：一道是按规则在网格上模拟移动，一道是按轮次递推可达状态——后者正是图上搜索与动态规划的雏形。

## 4.1 地图探险（洛谷 P11228）

### 学习目标

- 会用**方向数组**表示四个方向，把"右转"写成算术运算；
- 掌握模拟题的方法：定义状态、忠实执行规则、用标记数组去重；
- 注意多组数据时状态数组必须清空重建。

### 知识点讲解

本题是典型的**模拟题**：规则已经完全给定，程序只需忠实执行 k 步，再数去重后的到访格数。

核心是方向数组 `dx[4] = {0, 1, 0, -1}`、`dy[4] = {1, 0, -1, 0}`，与 d=0 东、1 南、2 西、3 北一一对应；"右转"恰好是 d=(d+1)%4，无需写四个分支。每步先算前方一格，同时检查"在界内"与"是空地"，都满足才前进，否则原地右转。

去重计数用 `visited` 数组：起点先标记，之后每走到新格子答案才加 1。最容易错的是多组数据的清空——`visited` 必须每组重新分配，否则上一组的记录会带到下一组。另一个细节是坐标：输入是 1-indexed（从 1 开始），程序内部转成 0-indexed 再计算。

### 例题

**题意**：小 A 派机器人探查 n 行 m 列的丛林地图，只含 `.`（空地）与 `x`（障碍）。机器人状态由位置 (x, y) 与朝向 d 组成，d=0 东、1 南、2 西、3 北；初始位置 (x<sub>0</sub>, y<sub>0</sub>)（从 1 开始编号）保证为空地。执行 k 步：每步先看前方一格，在界内且为空地则前进一格、朝向不变，否则原地右转。求 k 步后经过的不同格子数（含起点）。本题有多组数据。

**输入**：第一行是数据组数 T；每组给出地图规模、起点、初始朝向与步数 k，随后是地图各行。

**输出**：每组一行一个整数，即去重后的到访格子数。

**样例**：样例共两组数据——第一组为 1× 5 地图、k=4，输出 `3`；第二组为 5× 5 地图、k=20，输出 `13`。

### 动画演示

点击动画中的「开始 / 重新演示」按钮，再用「下一步」跟着步骤看算法如何一步步执行；也可以先改一改参数再重新演示。

<div class="anim-slot"><iframe src="../animations/map.html" class="anim-frame" style="height:2030px" loading="lazy"></iframe></div>

### 代码实现

```cpp
// 02_explore.cpp
// [CSP-J 2024] 地图探险（洛谷 P11228）
// 题意：多组数据。每组给定 n 行 m 列地图（'.' 为空地，'x' 为障碍）、
//       机器人起点 (x0, y0)（1-indexed）与初始方向 d0（0 东，1 南，2 西，3 北），
//       机器人执行 k 步：每步若前方一格在界内且为 '.' 则前进一格，
//       否则原地右转（方向变为 (d+1)%4），位置不变。
//       输出机器人去重后经过的格子数（含起点）。
// 思路：按题面逐次模拟 k 步，用 visited 数组记录到访格子。
//       每组数据都要重新分配 visited（清空），否则会把上一组的结果带进来。
//       小优化：若已走遍全部空地，答案已达上限，可提前结束（不影响正确性）。
// 复杂度：时间 O(k + n*m)（k 步模拟 + 读图/清零），空间 O(n*m)。
//       n, m 为 1000 量级、k 为 1e6 量级时可接受；
//       若 k 极大（如 1e9），本程序仍按题面逐次执行，耗时与 k 成正比，
//       未做“状态循环节跳步”优化（题面要求逐次执行，此处如实说明）。
// 编译：g++ -O2 -std=c++17 -o 02_explore 02_explore.cpp

#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // 四个方向按 0 东、1 南、2 西、3 北排列，右转恰为下标 +1（模 4）。
    const int dx[4] = {0, 1, 0, -1};  // 行增量：东 0，南 +1，西 0，北 -1
    const int dy[4] = {1, 0, -1, 0};  // 列增量：东 +1，南 0，西 -1，北 0

    int T;
    if (!(cin >> T)) return 0;
    while (T--) {
        int n, m;
        long long k;  // 步数用 long long，避免 k 较大时溢出
        cin >> n >> m >> k;
        int x0, y0, d0;
        cin >> x0 >> y0 >> d0;
        --x0;  // 转为 0-indexed
        --y0;
        vector<string> grid(n);
        for (int i = 0; i < n; ++i) cin >> grid[i];

        // 每组数据重新分配 visited（即清空），并统计空地总数以便提前结束。
        vector<char> visited((size_t)n * m, 0);
        int totalEmpty = 0;
        for (int i = 0; i < n; ++i)
            for (int j = 0; j < m; ++j)
                if (grid[i][j] == '.') ++totalEmpty;

        int x = x0, y = y0, d = d0;
        visited[(size_t)x * m + y] = 1;
        int answer = 1;  // 起点计入

        for (long long step = 0; step < k; ++step) {
            int nx = x + dx[d];
            int ny = y + dy[d];
            // 前方在界内且为空地才前进；否则原地右转。
            if (nx >= 0 && nx < n && ny >= 0 && ny < m && grid[nx][ny] == '.') {
                x = nx;
                y = ny;
                size_t id = (size_t)x * m + y;
                if (!visited[id]) {
                    visited[id] = 1;
                    ++answer;
                    if (answer == totalEmpty) break;  // 已走遍全部空地
                }
            } else {
                d = (d + 1) % 4;
            }
        }
        cout << answer << '\n';
    }
    return 0;
}
```

### 复杂度分析

- 时间复杂度 O(k + ncdot m)：k 步模拟加读图与清零；
- 空间复杂度 O(ncdot m)：地图与 `visited` 数组。

### 课后练习

1. 把规则中的"右转"改成"左转"，方向下标应该怎样变化？先预测再改代码验证。
2. 思考题：如果忘记每组清空 `visited`，第二组的答案会偏大还是偏小？为什么？
3. 在线练习：洛谷 P11228「地图探险」，独立完成并提交评测。

## 4.2 接龙（洛谷 P11230）

### 学习目标

- 理解**状态设计**：一轮能否继续，只取决于上一轮的末值与上一轮出牌人；
- 掌握按轮次递推的动态规划（"恰好 t 轮可达"）；
- 学会用滑动窗口把转移优化到线性，并理解时间戳校验防残留的写法。

### 知识点讲解

**状态设计。** 一轮接龙能否继续，只取决于上一轮的末值与上一轮出牌人，与更早的历史无关。因此把状态定义为（当前末值，上一轮出牌人），按轮次做动态规划：逐轮求出第 t 轮所有可达状态，任务 (r, c) 可达当且仅当第 r 轮存在末值为 c 的状态。因为 r 的上限只有 100，按轮次展开本身就精确枚举了"恰好 t 轮"的所有可能，不需要再做奇偶性延长分析。

**高效转移。** 对每个值 a，统计上一轮能以 a 结尾的不同出牌人数 cnt[a]（封顶为 2）及 cnt[a]=1 时的唯一人 sole[a]：某人 i 本轮能否以 a 开头，取决于 cnt[a]≥ 2，或 cnt[a]=1 且 sole[a]≠ i。对词库 S<sub>i</sub> 用滑动窗口枚举末位置、维护窗口内可用开头的个数，于是每人每轮只需 O(l<sub>i</sub>)。

**最容易错的一处。** cnt/sole 只对上一轮出现过的值有效，未出现的值会残留更早轮次的计数，必须用 cntTag[a] 校验——只有标记等于上一轮轮次号时才可信。第一版程序正是在此出错（样例第 4 问误输出 1），加上校验后 7 问全部通过。

### 例题

**题意**：n 个人玩接龙，第 i 个人有一个整数序列 S<sub>i</sub> 作为词库。每轮由某人 p 出一个长度在 [2, k] 内的 S<sub>i</sub> 连续子序列 A：第一轮 A 须以元素 1 开头，之后 A 须以上一轮的末元素开头；相邻两轮不能是同一人。给定 q 个任务 (r<sub>j</sub>, c<sub>j</sub>)，问能否恰好进行 r<sub>j</sub> 轮且末轮末元素恰好为 c<sub>j</sub>，能输出 1，否则输出 0。

**输入**：第一行是数据组数 T；每组给出 n、k、q 与每个人的词库，随后是 q 个任务。数据范围：T≤ 5，n≤ 10<sup>5</sup>，2≤ k≤ 2× 10<sup>5</sup>，q≤ 10<sup>5</sup>，1≤ r<sub>j</sub>≤ 100，单组词库总长度 ∑ l≤ 2× 10<sup>5</sup>。

**输出**：每个任务一行，输出 1 或 0。

**样例**：样例 1 中 n=3、k=3、q=7，7 个任务的输出依次为：

```text
1
0
1
0
1
0
0
```

### 动画演示

点击动画中的「开始 / 重新演示」按钮，再用「下一步」跟着步骤看算法如何一步步执行；也可以先改一改参数再重新演示。

<div class="anim-slot"><iframe src="../animations/chain.html" class="anim-frame" style="height:2560px" loading="lazy"></iframe></div>

### 代码实现

```cpp
// 04_chain.cpp
// [CSP-J 2024] 接龙（洛谷 P11230）
// 题面核对（洛谷原页面，2026-12-02 查询）：
//   T<=5，n<=1e5，2<=k<=2e5，q<=1e5，li<=2e5，Si,j<=2e5，
//   1<=rj<=100，1<=cj<=2e5，单组 sum l <= 2e5。
//   每轮由一人出其词库 Si 的一个长度在 [2,k] 的连续子序列 A；
//   第一轮 A 须以 1 开头，之后 A 须以上一轮 A 的末元素开头；
//   相邻两轮不能是同一人。任务 (r,c)：能否恰好 r 轮且末轮末元素为 c。
//
// 方案选择理由（写在注释中备查）：
//   因为 rj 上限只有 100，很小，所以直接采用“按轮次 DP”：
//   逐轮求出第 t 轮所有可达状态（末值，上一轮出牌人），
//   任务 (r,c) 可达当且仅当第 r 轮存在末值为 c 的状态。
//   这样做是精确的——不需要另做“最少轮数 BFS + 轮数能否延长（奇偶性/
//   往返浪费轮次）”的分析：按轮次展开本身就枚举了恰好 t 轮的所有可能，
//   也不需要证明是否存在长度为 2 的往返来调节奇偶性。
//   若 r 上限很大（如 1e9），按轮次 DP 不可行，才需要 BFS 求最少轮数
//   再分析可延长性；本题 r<=100，按轮次 DP 是更直接、更稳妥的选择。
//
// 状态转移的高效实现：
//   设上一轮可达状态为 (a, j)（末值 a，上一轮出牌人 j）。
//   对每个值 a 统计：cnt[a] = 能以 a 结尾的不同出牌人数（封顶为 2），
//   sole[a] = cnt[a]==1 时那个唯一的人，否则为 -1。
//   注意：cnt/sole 只对上一轮出现过的值有效，未出现的值在数组里会残留
//   旧轮次的计数，因此必须用 cntTag[a] 校验——只有 cntTag[a] 等于
//   上一轮的轮次号时，cnt[a]/sole[a] 才可信（见 usableStart 中的检查）。
//   这是本程序最容易出错的一处，勿删此校验。
//   那么某人 i 在本轮能否以 a 为开头，取决于：
//     cnt[a]>=2（必有 j!=i），或 cnt[a]==1 且 sole[a]!=i。
//   对某人 i 的词库 Si：从位置 pos 出发（Si[pos]=a 可用），
//   可到达的末值是 Si[pos+1 .. pos+k-1] 中的所有值。
//   逐个位置枚举区间会是 O(l*k)，改用滑动窗口：
//   枚举末位置 e，维护窗口 [e-k+1, e-1] 内“可用开头”的个数，
//   若 >0，则 Si[e] 在本轮可达。于是每人每轮只需 O(l_i)。
//   同一人在同一轮内多次到达同一末值只记一次（时间戳去重）。
//
// 复杂度：设 Rmax 为本组任务的最大 r（<=100）。
//   时间 O(Rmax * sum l)，最坏约 100 * 2e5 = 2e7 / 组；
//   空间 O(sum l + 值域)，值域 2e5，用数组 + 时间戳，不用哈希表。
// 编译：g++ -O2 -std=c++17 -o 04_chain 04_chain.cpp

#include <bits/stdc++.h>
using namespace std;

const int MAXV = 200000;  // Si,j 与 cj 的值域上限

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int T;
    if (!(cin >> T)) return 0;

    // 值域数组（每组数据复用；cnt/sole 只对出现过的值有意义）。
    vector<int> cnt(MAXV + 1, 0);       // cnt[v]：上一轮能以 v 结尾的人数（封顶 2）
    vector<int> sole(MAXV + 1, -1);     // sole[v]：cnt[v]==1 时那个唯一的人，否则 -1
    vector<int> cntTag(MAXV + 1, 0);    // cnt/sole 本轮是否已初始化的标记
    vector<int> seenTag(MAXV + 1, 0);   // 某人在本轮是否已到达值 v 的标记
    vector<int> reachedTag(MAXV + 1, 0);// 值 v 在第 t 轮是否可达的标记

    while (T--) {
        int n, k, q;
        cin >> n >> k >> q;
        vector<vector<int>> seq(n);
        for (int i = 0; i < n; ++i) {
            int len;
            cin >> len;
            seq[i].resize(len);
            for (int j = 0; j < len; ++j) cin >> seq[i][j];
        }
        struct Query { int r, c; };
        vector<Query> queries(q);
        int maxR = 0;
        for (int j = 0; j < q; ++j) {
            cin >> queries[j].r >> queries[j].c;
            maxR = max(maxR, queries[j].r);
        }
        // 按轮数分桶：回答第 t 轮时直接查该桶。
        vector<vector<int>> byRound(maxR + 1);
        for (int j = 0; j < q; ++j) byRound[queries[j].r].push_back(j);
        vector<int> answer(q, 0);

        // cur：本轮可达状态列表，每项为 (末值, 出牌人)。
        vector<pair<int, int>> cur, nxt;
        cur.reserve(1024);

        // 上一轮的 cnt/sole 初始为空；第一轮单独处理（开头只能是 1）。
        fill(cnt.begin(), cnt.end(), 0);
        fill(sole.begin(), sole.end(), -1);
        int roundTag = 0;  // 用于 cntTag / reachedTag 的轮次标记
        int seenMark = 0;  // 用于 seenTag 的“每人每轮”标记

        for (int t = 1; t <= maxR; ++t) {
            ++roundTag;
            cur.clear();

            // 判断位置 pos（值为 a）能否作为本轮某人 i 的接龙开头。
            auto usableStart = [&](int a, int person) -> bool {
                if (t == 1) return a == 1;  // 第一轮必须以 1 开头
                // cnt/sole 是上一轮（第 t-1 轮）算出的；cntTag 不符说明值 a
                // 上一轮根本没出现，数组里是更早轮次的残留，必须判为不可用。
                if (cntTag[a] != t - 1) return false;
                if (cnt[a] == 0) return false;
                if (cnt[a] >= 2) return true;              // 必有上一轮出牌人 != i
                return sole[a] != person;                  // 唯一人选不是 i 才行
            };

            for (int i = 0; i < n; ++i) {
                const vector<int> &s = seq[i];
                int len = (int)s.size();
                if (len < 2) continue;  // 长度 <2 出不了任何一轮
                ++seenMark;
                int windowUsable = 0;  // 窗口内可用开头的个数
                // e 为本轮接龙序列的末位置；开头 pos 须满足 1<=e-pos<=k-1，
                // 即 pos 在 [e-k+1, e-1] 内。进入 e 之前先把 pos=e-1 加窗，
                // 把 pos=e-k 移出窗口（恰好超出距离 k-1）。
                for (int e = 0; e < len; ++e) {
                    int addPos = e - 1;
                    if (addPos >= 0 && usableStart(s[addPos], i)) ++windowUsable;
                    int outPos = e - k;
                    if (outPos >= 0 && usableStart(s[outPos], i)) --windowUsable;
                    if (e >= 1 && windowUsable > 0) {
                        int b = s[e];
                        if (seenTag[b] != seenMark) {  // 同一人同值只记一次
                            seenTag[b] = seenMark;
                            cur.emplace_back(b, i);
                        }
                    }
                }
            }

            // 回答本轮的任务：末值 c 在本轮可达即为 1。
            for (auto &pr : cur) reachedTag[pr.first] = roundTag;
            for (int qi : byRound[t]) {
                int c = queries[qi].c;
                answer[qi] = (c <= MAXV && reachedTag[c] == roundTag) ? 1 : 0;
            }
            if (cur.empty()) break;  // 本轮无人可出，后续轮次也不可能

            // 由本轮 cur 生成下一轮要用的 cnt/sole（人数封顶为 2）。
            for (auto &pr : cur) {
                int v = pr.first, person = pr.second;
                if (cntTag[v] != roundTag) {  // 本轮第一次见到值 v
                    cntTag[v] = roundTag;
                    cnt[v] = 1;
                    sole[v] = person;
                } else if (cnt[v] == 1 && sole[v] != person) {
                    cnt[v] = 2;
                    sole[v] = -1;
                }
            }
        }

        for (int j = 0; j < q; ++j) cout << answer[j] << '\n';
    }
    return 0;
}
```

### 复杂度分析

- 时间复杂度 O(R<sub>max</sub>cdot ∑ l)，最坏约 100× 2× 10<sup>5</sup> = 2× 10<sup>7</sup> 每组；
- 空间复杂度 O(∑ l +  值域 )，值域 2× 10<sup>5</sup>，用数组加时间戳，不用哈希表。

### 课后练习

1. 只有一个人的词库 `(1, 2)` 时，任务 (1, 2) 与 (2, 2) 的答案分别是什么？为什么？
2. 思考题：为什么 cnt[a] 只需要封顶统计到 2，而不需要统计确切人数？
3. 在线练习：洛谷 P11230「接龙」，独立完成并提交评测。


## 随堂自测

点击选项即可当场判分，选错会同时高亮正确项并给出解析，可以重新选择再判。

<div class="quiz" data-answer="C">
  <p class="quiz-q">1. 地图探险中方向按 0 东、1 南、2 西、3 北编号时，「原地右转」写成算术运算是？</p>
  <button class="quiz-opt">A. d = (d + 3) % 4</button>
  <button class="quiz-opt">B. d = (d - 1) % 4</button>
  <button class="quiz-opt">C. d = (d + 1) % 4</button>
  <button class="quiz-opt">D. d = 3 - d</button>
  <p class="quiz-exp" hidden>解析：方向数组按东、南、西、北顺序排列，右转恰好是下标 +1 再对 4 取余，无需写四个分支。</p>
</div>

<div class="quiz" data-answer="B">
  <p class="quiz-q">2. 地图探险有多组数据，若忘记每组重新清空 visited 数组，第二组的答案会怎样？</p>
  <button class="quiz-opt">A. 偏大：上一组到访过的格子会被重复计数</button>
  <button class="quiz-opt">B. 偏小：上一组标记过的格子本组走到时不再计数，漏掉新到访格</button>
  <button class="quiz-opt">C. 不受影响</button>
  <button class="quiz-opt">D. 程序会直接崩溃</button>
  <p class="quiz-exp" hidden>解析：visited 残留会让本组真正新走到的格子被误判为「已到访」而不计数，所以答案偏小；正文因此强调每组必须重新分配 visited。</p>
</div>

<div class="quiz" data-answer="B">
  <p class="quiz-q">3. 接龙转移中，统计「上一轮能以 a 结尾的不同出牌人数」时为什么只需封顶到 2？</p>
  <button class="quiz-opt">A. 因为每人最多出 2 张牌</button>
  <button class="quiz-opt">B. 因为只需区分「没人」「只有 i 本人」「至少有两人（必有人不同于 i）」三种情况</button>
  <button class="quiz-opt">C. 因为 n 不超过 2</button>
  <button class="quiz-opt">D. 因为序列长度至少为 2</button>
  <p class="quiz-exp" hidden>解析：判断某人 i 本轮能否以 a 开头，只需要知道 cnt[a]≥2（必有上一轮出牌人 ≠ i），或 cnt[a]=1 且那唯一的人不是 i；统计到 2 已足够。</p>
</div>
