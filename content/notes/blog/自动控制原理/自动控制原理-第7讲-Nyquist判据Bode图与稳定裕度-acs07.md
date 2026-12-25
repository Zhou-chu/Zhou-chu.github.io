---
blog: true
title: "自动控制原理：第 7 讲 Nyquist 判据、Bode 图与稳定裕度"
slug: "自动控制原理-第7讲-nyquist判据bode图与稳定裕度-acs07"
summary: "完整掌握 Nyquist 判据的实战用法（求负实轴交点、原点极点半圆凹口补全、含右半平面开环极点判稳）；系统推导各典型环节与复合系统的 Bode 图画法与谐振峰公式；辨析最小相位与非最小相位系统；打通 Nyquist 图与 Bode 图的增益裕度 GM 与相位裕度 PM。"
date: 2026-11-18
category: "自动控制原理"
featured: false
tags:
  - "自动控制原理"
  - "Nyquist 判据"
  - "Bode 图"
  - "最小相位"
  - "稳定裕度"
---

# 第 7 讲：Nyquist 判据、Bode 图与稳定裕度

> **本讲对应课件**：PPT for the class on Nov. 5th（Chapter 4 续，共 71 页）。
>
> **学完本讲你将掌握**：
> 1. 独立画出各类开环系统的完整 Nyquist 图：确定端点与趋势、求解与负实轴的交点、对 I/II/III 型系统在原点极点处补全无穷大圆弧，并处理含右半平面开环极点（$P>0$）的情形。
> 2. 用“数圈法”和“负实轴穿越法”准确计算 $Z=N+P$ 判断闭环稳定性。
> 3. 绘制比例、积分/微分、惯性/一阶微分、二阶振荡环节的 Bode 图，理解谐振峰 $M_r$ 与阻尼比 $\zeta$ 的定量关系，并用渐近线叠加法快速素描高阶系统的 Bode 图。
> 4. 准确区分最小相位与非最小相位系统，理解最小相位系统“幅相唯一对应”的工程价值与判稳边界。
> 5. 在 Nyquist 图与 Bode 图上互译并计算增益裕度（GM）与相位裕度（PM）。

第 6 讲给出了 Nyquist 判据的核心公式 $Z=N+P$，但只用在了最简单的无积分、无右半平面极点的例子上。本讲先把 Nyquist 判据的**全套实战工具**补齐（曲线穿负实轴怎么算？原点有极点曲线断开了怎么补？开环本身就不稳定怎么判？）；接着引入工程中最常用的频域工具——**Bode 图**，把开环传函的乘除变成加减，用直线段快速勾勒频响；随后厘清**最小相位系统**的边界；最后回答控制工程师最核心的问题：系统不仅要稳，还要知道**“离不稳定还有多远”**（稳定裕度）。

---

## 一、Nyquist 判据进阶

### 1.1 统一数圈约定

Nyquist 曲线的绕行方向取决于 $s$ 沿 Nyquist 闭合路径（围住整个右半 $s$ 平面）的行进方向。本讲与课件统一采用以下约定：

- 沿 $\omega$ 从 $-\infty$ 到 $+\infty$（即沿虚轴向上，再沿右半平面无穷大圆弧顺时针闭合）描出 $G_0(j\omega)$ 的完整曲线。
- 曲线**顺时针**包围临界点 $(-1,j0)$ 一圈记 $N=+1$；**逆时针**包围一圈记 $N=-1$。
- 闭环特征方程 $1+G_0(s)=0$ 在右半 $s$ 平面内的根数（即闭环不稳定极点数）为：

$$
Z = N + P
$$

其中 $P$ 为开环传递函数 $G_0(s)$ 在右半 $s$ 平面内的极点数。当完整 Nyquist 曲线不经过 $(-1,j0)$ 时，**闭环稳定 $\Longleftrightarrow Z=0 \Longleftrightarrow N=-P$**。若曲线恰好穿过 $(-1,j0)$，说明闭环极点落在虚轴上，系统处于临界稳定状态。

> **为什么一定是 $Z=N+P$？（幅角原理的几何直觉）**
>
> 课件第 70–71 页用向量法给出了极直观的解释：设 $f(s)=\dfrac{K(s+z_1)}{(s+p_1)(s+p_2)}$，在 $s$ 平面上分别画从零点 $-z_1$ 和极点 $-p_1,-p_2$ 指向动点 $s$ 的向量。当 $s$ 沿闭合路径 $\Gamma_s$ 顺时针走一圈时，只有**落在 $\Gamma_s$ 内部**的零极点对应的向量才会转过整整 $-2\pi$，而外部零极点的向量净转角为 $0$。因此 $\angle f(s)=\angle(s+z_1)-\angle(s+p_1)-\angle(s+p_2)$ 的净变化量为 $-2\pi(Z-P)$，即 $f(s)$ 顺时针绕原点的圈数 $N=Z-P$（对 $f(s)=1+G_0(s)$ 而言，绕原点等价于 $G_0(s)$ 绕 $(-1,j0)$）。

![](/obsidian-assets/74542e6c2e63abcd.png)

---

### 1.2 穿过负实轴的三阶系统：例 4.2（课件第 4–7 页）

考虑三阶无积分开环系统：

$$
G_0(j\omega) = \frac{100}{(j\omega+1)(0.5j\omega+1)(0.2j\omega+1)}
$$

**第一步：端点与单调趋势。**
- $\omega=0$：$G_0(j0) = 100\angle 0^\circ$（正实轴上 $100$ 处）；
- $\omega\to\infty$：三个惯性环节各贡献 $-90^\circ$，故 $G_0(j\infty) = 0\angle -270^\circ$；
- 当 $\omega$ 从 $0$ 增至 $\infty$，幅值从 $100$ 单调减至 $0$，相角从 $0^\circ$ 单调减至 $-270^\circ$，因此曲线必然穿过一次负实轴（$-180^\circ$ 射线）。

**第二步：求与负实轴的交点。**
把分母展开成“实部 $+$ 虚部”：先算 $(1+0.5j\omega)(1+0.2j\omega)=(1-0.1\omega^2)+j0.7\omega$，再乘 $(1+j\omega)$ 得：

$$
D(j\omega) = (1-0.8\omega^2) + j(1.7\omega - 0.1\omega^3)
$$

$G_0(j\omega)$ 落在实轴上 $\Longleftrightarrow$ 分母虚部为零（与课件“分子分母同乘共轭再令虚部为零”完全等价）：

$$
1.7\omega - 0.1\omega^3 = 0 \quad (\omega>0) \ \Longrightarrow\ \omega_p = \sqrt{17} \approx 4.12\ \text{rad/s}
$$

将 $\omega_p^2=17$ 代入分母实部 $1-0.8\times 17=-12.6$，得负实轴交点：

$$
G_0(j\omega_p) = \frac{100}{-12.6} \approx -7.94
$$

**第三步：补镜像并数圈判稳。**
正频率曲线从 $100$ 出发，顺时针经第四、第三象限，在 $-7.94$ 处穿过负实轴，再经第二象限回到原点；负频率曲线是它关于实轴的镜像。可以看到临界点 $(-1,j0)$ 位于 $-7.94$ 与 $0$ 之间，被完整曲线**顺时针包围了两圈**，故 $N=2$。又开环极点为 $-1,-2,-5$，均在左半平面，即 $P=0$，因此：

$$
Z = N + P = 2 + 0 = 2
$$

闭环系统有 $2$ 个右半平面极点，**不稳定**。

![](/obsidian-assets/2d78e10b427c2ce9.png)

> **课件思考题：如果减小开环增益会怎样？**
> 将分子 $100$ 替换为可调增益 $K>0$，负实轴交点按比例缩放为 $-K/12.6$。当 $K < 12.6$ 时，交点退到 $(-1,j0)$ 右侧，曲线不再包围 $-1$，此时 $N=0, Z=0$，闭环稳定。（用劳斯判据核验：特征方程 $0.1s^3+0.8s^2+1.7s+(1+K)=0$，稳定条件 $0.8\times 1.7 > 0.1(1+K) \Rightarrow K < 12.6$，完全一致！）

---

### 1.3 虚轴/原点极点处的半圆凹口补全法（I 型、II 型、III 型）

当开环传递函数含有 $\nu$ 个原点极点（即 $\nu$ 型系统，$G_0(s)=\dfrac{K}{s^\nu}\cdot\tilde{G}(s)$，其中 $\tilde{G}(0)=1$）时，Nyquist 路径不能直接穿过位于 $s=0$ 的极点。

**标准处理办法**：在 $s$ 平面原点右侧，用半径 $\varepsilon \to 0^+$ 的无穷小半圆凹口绕开原点极点：

$$
s = \varepsilon e^{j\theta}, \qquad \theta \text{ 从 } -90^\circ\ (\omega=0^-) \text{ 逆时针增至 } +90^\circ\ (\omega=0^+)
$$

由于向右绕开，原点极点**不被包含**在 Nyquist 路径内，因此**不计入 $P$**。在这段小半圆上，其他非原点因子的值趋于常数 $1$，于是：

$$
G_0(\varepsilon e^{j\theta}) \approx \frac{K}{\varepsilon^\nu e^{j\nu\theta}} = \frac{K}{\varepsilon^\nu} e^{-j\nu\theta}
$$

当 $\varepsilon \to 0^+$ 时，幅值 $K/\varepsilon^\nu \to \infty$；而 $\theta$ 从 $-90^\circ$ 增至 $+90^\circ$（转过 $+180^\circ$）时，相角 $-\nu\theta$ 从 $+\nu\cdot 90^\circ$ 经 $0^\circ$ 减至 $-\nu\cdot 90^\circ$——也就是在 $G_0$ 平面的无穷远处，沿**顺时针**方向补上一条半径无穷大、圆心角为 **$\nu \times 180^\circ$** 的圆弧！

下面通过课件的三个经典例题，把 I 型、II 型、III 型一次看透：

#### （1）I 型系统（$\nu=1$）：例 4.4（课件第 8–11 页）

$$
G_0(s) = \frac{K}{s(s+1)} \qquad (K>0)
$$

- **正频率段**：$\omega\to 0^+$ 时为 $\infty\angle -90^\circ$（实部趋于 $-K$，虚部趋于 $-\infty$，渐近线为 $\mathrm{Re}=-K$）；$\omega\to\infty$ 时为 $0\angle -180^\circ$。相角 $-90^\circ-\arctan\omega \in (-180^\circ,-90^\circ)$，整段曲线位于第三象限。
- **补全无穷大圆弧**：$\nu=1$，从 $\omega=0^-$（上方无穷远 $+90^\circ$）到 $\omega=0^+$（下方无穷远 $-90^\circ$），沿右侧无穷大半圆**顺时针转 $180^\circ$**。
- **数圈判稳**：补全后的闭合曲线位于右侧和下方，完全不包围 $(-1,j0)$，故 $N=0$。原点极点已被绕开，故 $P=0$，$Z=N+P=0$。**对任意 $K>0$ 闭环恒稳定**。

#### （2）II 型系统（$\nu=2$）：例 4.5（课件第 12–14 页）

$$
G_0(s) = \frac{K}{s^2(Ts+1)} \qquad (K>0,\ T>0)
$$

- **正频率段**：$\omega\to 0^+$ 时为 $\infty\angle -180^\circ$；$\omega\to\infty$ 时为 $0\angle -270^\circ$。相角 $-180^\circ-\arctan(\omega T) \in (-270^\circ,-180^\circ)$，曲线在第二象限（实轴上方）。
- **补全无穷大圆弧**：$\nu=2$，相角 $-2\theta$ 从 $+180^\circ$ 经 $0^\circ$ 变到 $-180^\circ$，在无穷远处**顺时针转整整 $360^\circ$（一圈）**。
- **数圈判稳**：这条无穷大圆与二、三象限的曲线合起来，将 $(-1,j0)$ **顺时针包围了两圈**（$N=2$），且 $P=0$，故 $Z=2$。**对任意 $K>0$ 闭环均不稳定**（也可由特征方程 $Ts^3+s^2+K=0$ 缺一次项直接印证）。

![](/obsidian-assets/c1297bbd43b16dd3.png)

#### （3）III 型系统（$\nu=3$）：例 4.7（课件第 15–17 页）

已知某 III 型系统开环在右半平面无极点（$P=0$），其正频率 Nyquist 图先从上方无穷远进入左半平面，绕过 $(-1,j0)$ 两侧后回到原点（下图红色实线为 $\omega:0^+\to+\infty$ 及补全的下半圆弧，蓝色虚线为负频率镜像及上半圆弧）：

![](/obsidian-assets/fdac00866c0a9ee6.png)

- **补全无穷大圆弧**：$\nu=3$，相角 $-3\theta$ 从 $+270^\circ$ 经 $0^\circ$ 顺时针转到 $-270^\circ$，共转 **$540^\circ$（一圈半）**。
- **数圈判稳**：顺着完整闭合曲线追踪箭头，顺时针绕 $(-1,j0)$ 的净圈数 $N=0$，又 $P=0$，故 $Z=0$，**系统闭环稳定**。

| 系统型别（原点极点数 $\nu$） | 完整路径（$\omega: 0^-\to 0^+$）补弧角度 | 仅画正频率（$\omega=0\to 0^+$）补弧角度 | 补弧方向 |
|---|---|---|---|
| 0 型（$\nu=0$） | 无需补弧（有限点闭合） | 无需补弧 | — |
| I 型（$\nu=1$） | $180^\circ$（半圈） | 从正实轴无穷远补 $90^\circ$ | 顺时针 |
| II 型（$\nu=2$） | $360^\circ$（一圈） | 从正实轴无穷远补 $180^\circ$ | 顺时针 |
| III 型（$\nu=3$） | $540^\circ$（一圈半） | 从正实轴无穷远补 $270^\circ$ | 顺时针 |

---

### 1.4 快速数圈利器：负实轴穿越法

面对像例 4.7 那样绕来绕去的曲线，直接盯箭头数整圈容易眼花。利用正负频率曲线关于实轴对称的性质，只需看**正频率曲线（含正频率补弧）对射线 $(-\infty,-1)$ 的穿越次数**：

- $\omega$ 增大时，曲线从**上半平面穿到下半平面**（相当于逆时针绕 $-1$）：记为**正穿越**，次数 $N_+$；
- 曲线从**下半平面穿到上半平面**（相当于顺时针绕 $-1$）：记为**负穿越**，次数 $N_-$；
- 若曲线的起点（如 II 型系统补弧后到达负实轴）或终点恰好落在 $(-\infty,-1)$ 上，算**半次**穿越。

因为负频率镜像贡献了完全相同次数的穿越，总顺时针包围圈数 $N = -2(N_+ - N_-)$，因此判据直接写为：

$$
Z = P - 2(N_+ - N_-)
$$

- **验算例 4.2**：正频率曲线在 $-7.94$ 处从下往上穿过 $(-\infty,-1)$ 一次，$N_+=0, N_-=1 \Rightarrow Z = 0 - 2(0-1) = 2$，吻合。
- **验算例 4.5**：正频率补弧（$180^\circ$）从正实轴无穷远顺时针绕到负实轴无穷远（下半平面到达），再进入第二象限（上半平面），构成一次负穿越，$N_-=1 \Rightarrow Z = 2$，吻合。
- **验算例 4.7**：观察图中红色实线与 $(-\infty,-1)$ 的交点：正频率段从上往下穿一次（$N_+=1$），无穷大补弧从下往上穿一次（$N_-=1$），净穿越 $N_+-N_-=0 \Rightarrow Z=0$，吻合！

---

### 1.5 含右半平面开环极点（$P>0$）的例子

很多同学容易形成错觉：“只要不包围 $(-1,j0)$ 就稳定”。但当开环本身不稳定（$P>0$）时，恰恰**必须逆时针包围 $(-1,j0)$ 恰好 $P$ 圈**（$N=-P$），才能把开环不稳定极点拉回左半平面！

看最典型的一阶开环不稳定对象（$P=1$）：

$$
G_0(s) = \frac{K}{s-1} \qquad (K>0)
$$

- **频率特性**：$G_0(j\omega)=\dfrac{K}{-1+j\omega} = \dfrac{-K}{1+\omega^2} - j\dfrac{K\omega}{1+\omega^2}$。
  - $\omega=0$：$G_0(j0) = -K$；
  - $\omega\to +\infty$：$G_0(j\infty) = 0\angle -90^\circ$；
  - 正频率段是位于**第三象限**的半圆（直径从 $-K$ 到 $0$），负频率段是第二象限的镜像半圆。合起来是一个以 $[-K,0]$ 为直径、沿**逆时针**方向行进的整圆！
- **分情况判稳**：
  1. 当 $K=0.5 < 1$ 时：圆落在 $[-0.5,0]$ 内，**未包围** $(-1,j0)$，故 $N=0$，$Z=N+P=0+1=1$，**闭环不稳定**。
  2. 当 $K=2 > 1$ 时：圆覆盖 $[-2,0]$，**逆时针包围** $(-1,j0)$ 一圈，故 $N=-1$，$Z=N+P=-1+1=0$，**闭环稳定**！（用闭环特征方程 $s-1+K=0 \Rightarrow s=1-K<0 \Leftrightarrow K>1$ 立即验证。）

![](/obsidian-assets/64c8b020c5cba168.png)

> **Matlab 快速绘图与“左手规则”提醒（课件第 18–20 页）**
>
> 在 Matlab 中可直接用 `s = tf('s'); nyquist(10/(s^2*(s+1)));` 绘制 Nyquist 图。课件第 19–20 页还提到一个直观口诀：“开环稳定（$P=0$）时，沿 $\omega$ 增大方向走，$(-1,j0)$ 在曲线左侧稳定、右侧不稳定”。但课件特别标注了 **Not rigorous（不严格）**——一旦曲线多次穿过负实轴或 $P>0$，该口诀极易出错，正式分析务必以 $Z=N+P$ 或穿越法为准。

---

## 二、Bode 图（对数频率特性图）

### 2.1 为什么要引入对数坐标？（课件第 21–24 页）

Nyquist 图虽然能严格判稳，但在手算高阶系统时，每乘一个新环节都要把幅值相乘、相角相加，画起来非常繁琐；而且高低频幅值可能相差几个数量级，画在同一张线性极坐标图上根本看不清细节。

**Bode 图**把 $G(j\omega)$ 拆成两张横轴均为 $\lg\omega$（对数刻度）的直角坐标图：

- **对数幅频图**：$L(\omega) = 20\lg\lvert G(j\omega)\rvert$，单位为分贝（dB）；
- **对数相频图**：$\varphi(\omega) = \angle G(j\omega)$，单位为度（$^\circ$）。

横轴频率每增大 10 倍称为一个**十倍频程（decade, dec）**，斜率单位为 dB/dec。

对任意一般形式的传递函数（写成尾 1 标准型）：

$$
G(s) = \frac{K(1+T_1 s)(1+T_2 s)}{s(1+T_a s)\left(1 + \frac{2\zeta}{\omega_n}s + \frac{s^2}{\omega_n^2}\right)} e^{-T_d s}
$$

取对数后，**乘除彻底变成加减**：

$$
L(\omega) = 20\lg K + 20\lg\lvert 1+j\omega T_1\rvert + 20\lg\lvert 1+j\omega T_2\rvert - 20\lg\lvert j\omega\rvert - 20\lg\lvert 1+j\omega T_a\rvert - 20\lg\left\lvert 1 + j\frac{2\zeta\omega}{\omega_n} - \frac{\omega^2}{\omega_n^2}\right\rvert
$$

相角同样直接代数相加（纯延迟环节 $e^{-j\omega T_d}$ 幅值恒为 $1$ 即 $0$ dB，相角为 $-\omega T_d$ 弧度）：

$$
\varphi(\omega) = \angle K + \angle(1+j\omega T_1) + \angle(1+j\omega T_2) - 90^\circ - \angle(1+j\omega T_a) - \angle\left(1 + j\frac{2\zeta\omega}{\omega_n} - \frac{\omega^2}{\omega_n^2}\right) - \omega T_d
$$

因此，任何复杂传递函数都只需拆解为 **5 种基本因子**：① 常数增益 $K$；② 原点极/零点 $(j\omega)^{\mp p}$；③ 实极/零点 $(1+j\omega T)^{\mp q}$；④ 复极/零点 $(1+j2\zeta\omega/\omega_n-\omega^2/\omega_n^2)^{\mp r}$；⑤ 纯延迟 $e^{-j\omega T_d}$。

---

### 2.2 典型环节的渐近线与精确曲线（课件第 25–33 页）

#### 1. 比例环节 $G(s)=K$
- $L(\omega)=20\lg\lvert K\rvert$（一条水平直线）；
- $K>0$ 时 $\varphi(\omega)=0^\circ$，$K<0$ 时 $\varphi(\omega)=-180^\circ$。

#### 2. 积分环节 $\frac{1}{s}$ 与微分环节 $s$
- 积分环节 $\frac{1}{s}$：$L(\omega)=-20\lg\omega$，是斜率为 **$-20$ dB/dec**、在 $\omega=1$ 处过 $0$ dB 的直线；相角恒为 **$-90^\circ$**。
- 微分环节 $s$：正好上下翻转，斜率 **$+20$ dB/dec**，过 $(1, 0\ \text{dB})$，相角恒为 **$+90^\circ$**。

#### 3. 惯性环节 $\frac{1}{Ts+1}$ 与一阶微分环节 $Ts+1$

对惯性环节 $G(j\omega)=\dfrac{1}{1+j\omega T}$：

$$
L(\omega) = -20\lg\sqrt{1+(\omega T)^2}, \qquad \varphi(\omega) = -\arctan(\omega T)
$$

定义**转折频率（corner frequency）** $\omega_c = 1/T$：

| 频段 | 幅值近似 | 对数幅值 $L(\omega)$ | 相角 $\varphi(\omega)$ |
|---|---|---|---|
| 低频 $\omega \ll 1/T$ | $\lvert G\rvert \approx 1$ | $0\ \text{dB}$（水平线） | $\approx 0^\circ$（$\omega=0.1/T$ 时为 $-5.7^\circ$） |
| 转折点 $\omega = 1/T$ | $\lvert G\rvert = 1/\sqrt{2}$ | $-3.01\ \text{dB}$（相对渐近线最大误差 $-3\ \text{dB}$） | $-45^\circ$ |
| 高频 $\omega \gg 1/T$ | $\lvert G\rvert \approx \frac{1}{\omega T}$ | $-20\lg(\omega T)$，斜率 $-20\ \text{dB/dec}$ | $\to -90^\circ$（$\omega=10/T$ 时为 $-84.3^\circ$） |

一阶微分环节 $Ts+1$ 与惯性环节关于横轴完全对称：转折频率 $1/T$ 之后斜率变为 $+20$ dB/dec，转折处精确值比渐近线高 $+3$ dB，相角从 $0^\circ$ 经 $+45^\circ$ 升至 $+90^\circ$。

![](/obsidian-assets/cdc915da676ad972.png)

#### 4. 二阶振荡环节 $\dfrac{\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}=\dfrac{1}{T^2s^2+2\zeta Ts+1}$（$T=1/\omega_n$，$0<\zeta<1$）

$$
L(\omega) = -20\lg\sqrt{(1-\omega^2T^2)^2 + (2\zeta\omega T)^2}, \qquad \varphi(\omega) = -\arctan\frac{2\zeta\omega T}{1-\omega^2T^2}
$$

| 频段 | 对数幅值 $L(\omega)$ | 相角 $\varphi(\omega)$ |
|---|---|---|
| 低频 $\omega \ll \omega_n$ | $0\ \text{dB}$ | $0^\circ$ |
| 转折点 $\omega = \omega_n$ | $-20\lg(2\zeta)$ | $-90^\circ$ |
| 高频 $\omega \gg \omega_n$ | $-40\lg(\omega/\omega_n)$，斜率 $-40\ \text{dB/dec}$ | $\to -180^\circ$ |

![](/obsidian-assets/623e93a35f4f4af2.png)

**谐振频率 $\omega_r$ 与谐振峰 $M_r$（课件第 33 页）**：
令 $u=\omega/\omega_n$，对分母平方 $f(u)=(1-u^2)^2+(2\zeta u)^2$ 求导并令其为零：

$$
\frac{df}{du} = 4u\big(u^2 - (1 - 2\zeta^2)\big) = 0 \ \Longrightarrow\ u_r = \sqrt{1-2\zeta^2}
$$

于是当 $0 < \zeta < \frac{\sqrt{2}}{2} \approx 0.707$ 时，幅频曲线在略低于 $\omega_n$ 处出现峰值：

$$
\omega_r = \omega_n\sqrt{1-2\zeta^2}, \qquad M_r = \lvert G(j\omega_r)\rvert = \frac{1}{2\zeta\sqrt{1-\zeta^2}}
$$

- 当 $\zeta \ge 0.707$ 时，幅频曲线单调下降，**没有谐振峰**；
- 当 $\zeta$ 越小时，谐振峰 $M_r$ 越高、相频在 $\omega_n$ 附近跳变越陡峭——这正是**时域超调量在频域里的镜像**（第 8 讲将定量连接二者）。

---

### 2.3 复合系统的 Bode 图叠加画法：例 4.8（课件第 34–39 页）

绘制以下系统的 Bode 图：

$$
G(s) = \frac{5(0.1s+1)}{s(0.5s+1)\left(\frac{s^2}{2500}+\frac{0.6s}{50}+1\right)}
$$

> 注：原课件第 34 页印刷为 $\frac{6}{50}s$，但第 36 页精确幅频曲线在 $\omega=50$ 处有明显的向上谐振凸起，说明原意为 $\frac{0.6}{50}s$（对应阻尼比 $\zeta=0.3$ 的欠阻尼振荡环节）。

**第一步：化为尾 1 标准型，拆解因子并按转折频率从小到大排序。**

| 因子 | 类型 | 转折频率（rad/s） | 对渐近线斜率的影响（dB/dec） |
|---|---|---|---|
| $K=5$ | 比例环节 | — | 整体抬高 $20\lg 5 \approx +14.0\ \text{dB}$ |
| $1/s$ | 积分环节 | — | 初始低频斜率 $-20$ |
| $1/(0.5s+1)$ | 惯性环节 | $\omega_1 = 1/0.5 = 2$ | $\omega>2$ 后斜率再 $-20$ |
| $0.1s+1$ | 一阶微分 | $\omega_2 = 1/0.1 = 10$ | $\omega>10$ 后斜率 $+20$ |
| $\frac{1}{s^2/2500 + 0.6s/50 + 1}$ | 振荡环节（$\omega_n=50,\ \zeta=0.3$） | $\omega_3 = 50$ | $\omega>50$ 后斜率再 $-40$ |

**第二步：确定低频段基准线。**
在 $\omega < 2$ 时，$G(j\omega) \approx \dfrac{5}{j\omega}$，斜率为 $-20$ dB/dec，且在 $\omega=1$ 处高度为 $20\lg 5 \approx 14.0$ dB（或在 $\omega=0.1$ 处为 $34.0$ dB）。

**第三步：遇转折频率逐段叠加斜率。**

| 频段（rad/s） | 合成斜率（dB/dec） | 段末转折点处的渐近线幅值 $L(\omega)$ |
|---|---|---|
| $\omega < 2$ | $-20$ | $L(2) = 14.0 - 20\lg 2 \approx 8.0\ \text{dB}$ |
| $2 < \omega < 10$ | $-40$ | $L(10) = 8.0 - 40\lg(10/2) \approx -20.0\ \text{dB}$ |
| $10 < \omega < 50$ | $-20$ | $L(50) = -20.0 - 20\lg(50/10) \approx -34.0\ \text{dB}$ |
| $\omega > 50$ | $-60$ | 持续以 $-60\ \text{dB/dec}$ 下降 |

幅频渐近线在第二段（$2<\omega<10$）穿过 $0$ dB：由 $8.0 - 40\lg(\omega_c/2)=0$ 解得 $\omega_c \approx 3.16$ rad/s。

**第四步：叠加相频曲线。**

$$
\varphi(\omega) = -90^\circ - \arctan(0.5\omega) + \arctan(0.1\omega) - \arctan\frac{0.012\omega}{1-\omega^2/2500}
$$

低频从 $-90^\circ$ 起步，高频趋于 $-90^\circ - 90^\circ + 90^\circ - 180^\circ = -270^\circ$。

**第五步：在转折频率处修正误差。**
惯性环节在 $\omega_1=2$ 处向下修正 $-3$ dB，一阶微分在 $\omega_2=10$ 处向上修正 $+3$ dB，二阶振荡环节（$\zeta=0.3$）在 $\omega_3=50$ 处向上修正 $-20\lg(2\times 0.3) = +4.44$ dB（谐振峰约 $+4.85$ dB）。

![](/obsidian-assets/04dafd5b436da008.png)

> **手绘 Bode 图四步口诀（课件第 39 页）**：拆因子（化尾 1 标准型）→ 找转折排大小 → 定低频逐段改斜率 → 转折点附近做修正。

---

### 2.4 课堂快练：从渐近线求增益交界频率 $\omega_c$（课件第 53–55 页）

1. **例 1**：$G_0(s)=\dfrac{100}{s(0.2s+1)}$。
   - 低频斜率 $-20$ dB/dec，$\omega=1$ 处 $L(1)=20\lg 100 = 40$ dB；转折频率 $\omega_1=5$ 处 $L(5)=40-20\lg 5 \approx 26.0$ dB，随后斜率变为 $-40$ dB/dec。
   - 令 $26.0 - 40\lg(\omega_c/5)=0 \Rightarrow \omega_c = 5\times 10^{26/40} \approx 22.4$ rad/s（直接用高频渐近式 $\frac{100}{\omega\cdot 0.2\omega}=1$ 亦可一步得 $\omega_c=\sqrt{500}\approx 22.4$ rad/s）。

2. **例 2**：$G_0(s)=\dfrac{10}{s(0.1s+1)(0.25s+1)}$。
   - 低频 $\omega=1$ 处 $L(1)=20\lg 10=20$ dB；转折频率 $\omega_1=4$（斜率变 $-40$）与 $\omega_2=10$（斜率变 $-60$）。
   - $L(4)=20-20\lg 4 \approx 8.0$ dB；按 $-40$ dB/dec 下降到 $0$ dB：$40(\lg\omega_c-\lg 4)=8.0 \Rightarrow \omega_c \approx 6.32$ rad/s（落在 $[4,10]$ 内，假设成立）。

---

## 三、最小相位系统与非最小相位系统（课件第 42–44 页）

### 3.1 定义

- **最小相位（Minimum-Phase）系统**：传递函数在右半 $s$ 平面内**既无极点、也无零点**（也不含纯时间延迟）。工程中绝大多数物理被控对象属于最小相位系统。
- **非最小相位（Nonminimum-Phase）系统**：传递函数在右半 $s$ 平面内至少有一个极点或一个零点（或含有纯延迟 $e^{-T_d s}$）。

### 3.2 直观对比：例 4.11（同一条幅频，三条截然不同的相频）

比较以下三个传递函数（设 $T_1 > T_2 > 0$）：

$$
G_1(s) = \frac{T_2 s + 1}{T_1 s + 1}, \qquad G_2(s) = \frac{1 - T_2 s}{T_1 s + 1}, \qquad G_3(s) = \frac{T_2 s + 1}{1 - T_1 s}
$$

因为 $\lvert 1 - j\omega T\rvert = \lvert 1 + j\omega T\rvert = \sqrt{1+\omega^2 T^2}$，三者的**对数幅频曲线完全重合**（$L_1(\omega)=L_2(\omega)=L_3(\omega)$）！但相频曲线天差地别：

$$
\varphi_1(\omega) = \arctan(\omega T_2) - \arctan(\omega T_1)
$$

$$
\varphi_2(\omega) = -\arctan(\omega T_2) - \arctan(\omega T_1)
$$

$$
\varphi_3(\omega) = \arctan(\omega T_2) + \arctan(\omega T_1)
$$

![](/obsidian-assets/50f531a9fd2d3b8a.png)

当 $\omega$ 从 $0$ 变到 $\infty$ 时：
- $G_1$（最小相位）：相角从 $0^\circ$ 先小幅滞后，最终**回到 $0^\circ$**，总相移最小（这正是“最小相位”一词的由来）；
- $G_2$（含右半平面零点）：相角从 $0^\circ$ 一路滞后到 **$-180^\circ$**；
- $G_3$（含右半平面极点）：相角从 $0^\circ$ 变到 **$+180^\circ$**（且开环本身不稳定）。

### 3.3 最小相位系统的两条核心性质与工程意义

1. **幅频与相频一一对应**：对无纯延迟的最小相位系统，只要知道增益符号和完整的幅频特性 $L(\omega)$，就能唯一确定相频特性 $\varphi(\omega)$ 和传递函数 $G(s)$。在系统辨识实验中，这意味着**只需扫频测幅频，就能反推出系统模型**。
2. **总相角变化规律固定**：设最小相位传函有 $m$ 个非原点零点、$n$ 个非原点极点（不含原点处 $\nu$ 个积分环节），当 $\omega$ 从 $0^+$ 变到 $\infty$ 时，总相角变化恒为：

$$
\Delta\varphi = -(n - m)\times 90^\circ
$$

加上原点积分环节贡献的初始相位 $-\nu\times 90^\circ$，高频终态相角必为 $-(n + \nu - m)\times 90^\circ$，正好与高频幅频斜率 $-20(n+\nu-m)$ dB/dec 严格对应。**工程检验技巧**：如果实测 Bode 图的高频斜率与高频相角对不上（例如斜率 $-20$ dB/dec 但相角却掉到了 $-270^\circ$），系统必然是非最小相位或含有纯延迟！

---

## 四、相对稳定性：增益裕度与相位裕度

### 4.1 从“稳不稳”到“离 $(-1,j0)$ 有多远”（课件第 45 页）

在同一个三阶系统中，逐步增大开环增益 $K_1 < K_2 < K_3 < K_4$：
- $K_1$ 较小：Nyquist 曲线离 $(-1,j0)$ 很远 $\longrightarrow$ 阶跃响应平滑、阻尼良好；
- $K_2$ 增大：曲线逼近 $(-1,j0)$ $\longrightarrow$ 虽仍稳定，但超调很大、剧烈振荡；
- $K_3$ 临界：曲线恰好穿过 $(-1,j0)$ $\longrightarrow$ 等幅持续振荡（临界稳定）；
- $K_4$ 过大：曲线包围 $(-1,j0)$ $\longrightarrow$ 发散失稳。

可见，**绝对稳定性**看“包不包住 $(-1,j0)$”，而**相对稳定性**看“曲线离 $(-1,j0)$ 还有多远”。我们从两个正交的维度来度量这个距离：沿负实轴的缩放余量（**增益裕度**）与沿单位圆的旋转余量（**相位裕度**）。

---

### 4.2 增益裕度（Gain Margin, GM）（课件第 46–49 页）

定义**相位交界频率** $\omega_p$（phase crossover frequency）：使开环相角穿过 $-180^\circ$ 的频率，即 $\angle L(j\omega_p) = -180^\circ$（对应 Nyquist 图与负实轴的交点）。

$$
\boxed{\ \mathrm{GM} = 20\lg\frac{1}{\lvert L(j\omega_p)\rvert} = -20\lg\lvert L(j\omega_p)\rvert\ \ \text{(dB)}\ }
$$

| Nyquist 曲线与负实轴交点位置 | 交点幅值 $\lvert L(j\omega_p)\rvert$ | 增益裕度 GM | 物理含义 |
|---|---|---|---|
| 永不与负实轴相交 | $0$ | $+\infty\ \text{dB}$ | 理论上增益可增至无穷大而不失稳 |
| 位于 $0$ 与 $-1$ 之间 | $0 < \lvert L(j\omega_p)\rvert < 1$ | $>0\ \text{dB}$ | 失稳前开环增益还可再提高 GM dB |
| 恰好经过 $(-1,j0)$ | $1$ | $0\ \text{dB}$ | 处于临界稳定边缘，增益不能再加 |
| 位于 $-1$ 左侧（包围 $-1$） | $>1$ | $<0\ \text{dB}$ | 需将增益至少降低 $\lvert\mathrm{GM}\rvert$ dB 才能稳定 |

---

### 4.3 相位裕度（Phase Margin, PM）（课件第 50–52 页）

仅看 GM 是不够的：某条曲线与负实轴的交点可能离 $-1$ 很远（GM 很大），但曲线却在第三象限贴着 $(-1,j0)$ 擦肩而过！因此必须引入第二个维度——相位裕度。

定义**增益交界频率** $\omega_g$（gain crossover frequency，亦常记作截止频率 $\omega_c$）：使开环幅值等于 $1$（即 $0$ dB）的频率，$\lvert L(j\omega_g)\rvert = 1$（对应 Nyquist 图与单位圆的交点）。

$$
\boxed{\ \mathrm{PM} = 180^\circ + \angle L(j\omega_g)\ }
$$

- **几何意义**：将 Nyquist 曲线绕原点顺时针旋转多少度，增益交界点就会落到 $(-1,j0)$ 上。
- **物理意义**：在闭环失稳之前，开环回路还能额外容忍多少度的纯相位滞后（例如由传感器/通信延迟 $e^{-j\omega T_d}$ 引起的滞后 $\omega_g T_d$）。

---

### 4.4 Nyquist 图与 Bode 图的裕度互译（课件第 56–60 页）

把 Nyquist 图上的两个交点直接翻译到 Bode 图上，读裕度变得无比轻松：

![](/obsidian-assets/73bf5bee72e823a9.png)

| 物理量 | Nyquist 图上的几何位置 | Bode 图上的读数方法 |
|---|---|---|
| 相位交界频率 $\omega_p$ | 曲线与**负实轴**交点处的频率 | 相频曲线穿过 **$-180^\circ$** 处的频率 |
| 增益交界频率 $\omega_g$（$\omega_c$） | 曲线与**单位圆**交点处的频率 | 幅频曲线穿过 **$0\ \text{dB}$** 处的频率 |
| 增益裕度 GM | $-20\lg\lvert L(j\omega_p)\rvert$ | $\omega_p$ 处幅频曲线在 $0\ \text{dB}$ **下方**的距离（在上方则为负） |
| 相位裕度 PM | 单位圆交点向量与负实轴的夹角 | $\omega_g$ 处相频曲线在 $-180^\circ$ **上方**的距离（在下方则为负） |

**Bode 判稳的物理直觉与适用边界（课件第 58–60 页）**：
- **物理直觉**：在 $\omega_p$ 处，信号绕开环一圈滞后 $180^\circ$，再经过比较点的负号，**负反馈变成了正反馈**。如果此时开环幅值 $\lvert L(j\omega_p)\rvert \ge 1$（即 $L(\omega_p)\ge 0$ dB，$\mathrm{GM}\le 0$），信号绕一圈不衰减反而放大，系统必然发散振荡。
- **单交越最小相位系统的判据**：当开环无右半平面极点（$P=0$）、幅频与相频单调下降且仅存在唯一交越点时：

$$
\text{闭环稳定} \ \Longleftrightarrow\ \omega_g < \omega_p \ \Longleftrightarrow\ \mathrm{GM} > 0\ \text{且}\ \mathrm{PM} > 0
$$

- **重要警告（Bode 图的局限）**：如果开环含右半平面极点（$P>0$）或存在多次交越，单看正的 GM/PM **不能保证闭环稳定**（如 1.5 节中的 $G_0(s)=0.5/(s-1)$，没有负实轴左侧交点却不稳定）。遇到非最小相位或复杂多交越系统，务必回到完整 Nyquist 判据！

---

### 4.5 完整算例：例 4.12（课件第 61–67 页）

求系统 $G_0(s)=\dfrac{K}{s(s+1)(0.1s+1)}$ 在 $K=5$ 与 $K=20$ 时的稳定裕度，并判断闭环稳定性。

**第一步：画幅频渐近线。**
转折频率为 $\omega_1=1$ 与 $\omega_2=10$。低频段斜率 $-20$ dB/dec，在 $\omega=1$ 处高度为 $20\lg K$；$1<\omega<10$ 斜率 $-40$ dB/dec；$\omega>10$ 斜率 $-60$ dB/dec。

**第二步：求增益交界频率 $\omega_g$ 与相位裕度 PM。**
- **渐近线算法（课件做法）**：交界点落在 $-40$ dB/dec 段内，满足 $20\lg K - 40\lg\omega_g = 0 \Rightarrow \omega_g = \sqrt{K}$：
  - $K=5$：$\omega_g = \sqrt{5} \approx 2.24$ rad/s，$\varphi(2.24) = -90^\circ - \arctan(2.24) - \arctan(0.224) = -168.5^\circ \Rightarrow \mathrm{PM} = +11.5^\circ > 0$（**稳定**，但裕度偏小）。
  - $K=20$：$\omega_g = \sqrt{20} \approx 4.47$ rad/s，$\varphi(4.47) = -90^\circ - \arctan(4.47) - \arctan(0.447) = -191.5^\circ \Rightarrow \mathrm{PM} = -11.5^\circ < 0$（**不稳定**）。
- **精确值对照**：解 $\lvert G_0(j\omega_g)\rvert = 1$ 得 $K=5$ 时 $\omega_{g1}\approx 2.10$ rad/s、$\mathrm{PM}=+13.6^\circ$；$K=20$ 时 $\omega_{g2}\approx 4.23$ rad/s、$\mathrm{PM}=-9.7^\circ$。

**第三步：求相位交界频率 $\omega_p$（与 $K$ 无关）。**
令相角等于 $-180^\circ$，即 $\arctan\omega_p + \arctan(0.1\omega_p) = 90^\circ$。利用恒等式 $\arctan a + \arctan b = 90^\circ \Longleftrightarrow ab=1$（$a,b>0$），一步精确求解：

$$
\omega_p \cdot 0.1\omega_p = 1 \ \Longrightarrow\ \omega_p = \sqrt{10} \approx 3.16\ \text{rad/s}
$$

（课件第 66 页用试算法取 $\omega_p \approx 3.2$ rad/s。）

**第四步：求增益裕度 GM。**
- **渐近线算法（课件做法）**：利用 $-40$ dB/dec 斜率，$\mathrm{GM} = 40(\lg\omega_p - \lg\omega_g)$：
  - $K=5$：$\mathrm{GM} \approx 40\lg(3.2/2.24) \approx +6.2$ dB；
  - $K=20$：$\mathrm{GM} \approx 40\lg(3.2/4.47) \approx -5.8$ dB。
- **精确算法**：在 $\omega_p=\sqrt{10}$ 处，分母模值为 $\sqrt{10}\cdot\sqrt{1+10}\cdot\sqrt{1+0.1} = \sqrt{10\times 11\times 1.1} = 11$，故 $\lvert G_0(j\omega_p)\rvert = K/11$，从而：

$$
\mathrm{GM} = 20\lg\frac{11}{K}
$$

代入得 $K=5$ 时 $\mathrm{GM} = +6.85$ dB，$K=20$ 时 $\mathrm{GM} = -5.19$ dB，临界稳定增益为 $K=11$（与劳斯判据 $0.1s^3+1.1s^2+s+K=0 \Rightarrow K<11$ 严丝合缝）。

![](/obsidian-assets/678af961c2681df0.png)

---

## 五、本讲核心公式速查表与自测题

### 5.1 核心公式速查表

| 主题 | 核心公式 / 规律 | 易错点提醒 |
|---|---|---|
| Nyquist 判据 | $Z = N + P$；穿越法 $Z = P - 2(N_+ - N_-)$ | $\omega$ 增大方向顺时针绕 $-1$ 为 $N=+1$；$P>0$ 时需逆时针绕 $P$ 圈 |
| 原点极点补全 | $\nu$ 型系统从 $0^-$ 到 $0^+$ 补顺时针 $\nu\cdot 180^\circ$ 无穷大圆弧 | 绕开的原点极点**不计入 $P$** |
| Bode 坐标定义 | $L(\omega) = 20\lg\lvert G(j\omega)\rvert$，$\varphi(\omega)=\angle G(j\omega)$ | 先化为尾 1 标准型再读增益 $K$ 与转折频率 |
| 惯性环节 | $\omega_c = 1/T$，转折后斜率 $-20\ \text{dB/dec}$ | 转折点精确值比渐近线低 $3\ \text{dB}$，相角 $-45^\circ$ |
| 振荡环节谐振峰 | $\omega_r=\omega_n\sqrt{1-2\zeta^2}$，$M_r=\frac{1}{2\zeta\sqrt{1-\zeta^2}}$ | 仅 $0<\zeta<0.707$ 存在谐振峰；$\omega=\omega_n$ 处 $L=-20\lg(2\zeta)$ |
| 最小相位系统 | 右半平面无零极点、无延迟；幅相唯一对应 | 总相移 $-(n-m)90^\circ$（不含原点积分） |
| 增益裕度 GM | $\mathrm{GM} = -20\lg\lvert L(j\omega_p)\rvert$（$\angle L(j\omega_p)=-180^\circ$） | 非最小相位或 $P>0$ 时不能仅凭 $\mathrm{GM}>0$ 判稳 |
| 相位裕度 PM | $\mathrm{PM} = 180^\circ + \angle L(j\omega_g)$（$\lvert L(j\omega_g)\rvert=1$） | 单交越最小相位系统：$\omega_g<\omega_p \Leftrightarrow$ 稳定 |

---

### 5.2 换数据自测题（含详细解析）

1. **三阶系统负实轴交点与临界增益**：已知开环传函 $G_0(s)=\dfrac{K}{(s+2)^3}$（$K>0$），求 Nyquist 图与负实轴的交点坐标及闭环稳定的临界增益 $K_{\text{crit}}$。
2. **I 型二阶系统的裕度变化**：系统 $G_0(s)=\dfrac{K}{s(0.5s+1)}$ 对任意 $K>0$ 均闭环稳定，问其增益裕度 GM 是多少？若将 $K$ 增大 $4$ 倍，相位裕度 PM 如何变化？
3. **Bode 渐近线求截止频率**：画出 $G_0(s)=\dfrac{40(0.2s+1)}{s(2s+1)}$ 的幅频渐近线，并求其渐近线增益交界频率 $\omega_c$。
4. **精确计算增益裕度与稳定性**：求系统 $G_0(s)=\dfrac{10}{s(0.5s+1)(0.2s+1)}$ 的相位交界频率 $\omega_p$、精确增益裕度 GM，并判断闭环是否稳定。

**参考解析**

1. 令 $\angle G_0(j\omega_p) = -3\arctan(\omega_p/2) = -180^\circ$，得 $\arctan(\omega_p/2)=60^\circ \Rightarrow \omega_p = 2\sqrt{3} \approx 3.46\ \text{rad/s}$。此时 $\lvert G_0(j\omega_p)\rvert = \dfrac{K}{(\sqrt{2^2+12})^3} = \dfrac{K}{64}$，负实轴交点为 $(-K/64, j0)$。不包围 $-1$ 要求 $K/64 < 1$，故临界增益 $K_{\text{crit}} = 64$。
2. 相角 $\varphi(\omega) = -90^\circ - \arctan(0.5\omega)$ 始终在 $(-180^\circ, -90^\circ)$ 之间，永不穿过 $-180^\circ$，无有限非零相位交界频率，因此 $\mathrm{GM} = +\infty\ \text{dB}$。当 $K$ 增大 $4$ 倍时，幅频曲线整体上移 $+12\ \text{dB}$，$\omega_g$ 右移，$\arctan(0.5\omega_g)$ 增大，导致 $\mathrm{PM} = 90^\circ - \arctan(0.5\omega_g)$ 减小（仍保持为正，系统依旧稳定但振荡加剧）。
3. 转折频率为 $\omega_1=1/2=0.5\ \text{rad/s}$（斜率由 $-20$ 变为 $-40\ \text{dB/dec}$）和 $\omega_2=1/0.2=5\ \text{rad/s}$（斜率变回 $-20\ \text{dB/dec}$）。低频段 $\frac{40}{s}$ 在 $\omega=0.5$ 处高度为 $20\lg(40/0.5) = 20\lg 80 \approx 38.1\ \text{dB}$；到 $\omega=5$（恰好一个十倍频程）时下降 $40\ \text{dB}$ 至 $-1.9\ \text{dB}$。因此穿越 $0\ \text{dB}$ 发生在 $-40\ \text{dB/dec}$ 段内：直接用该段渐近式 $\dfrac{40}{\omega\cdot 2\omega}=1$，解得 $\omega_c = \sqrt{20} \approx 4.47\ \text{rad/s}$。
4. 令 $\arctan(0.5\omega_p)+\arctan(0.2\omega_p)=90^\circ \Rightarrow 0.5\omega_p \cdot 0.2\omega_p = 1 \Rightarrow \omega_p = \sqrt{10} \approx 3.16\ \text{rad/s}$。在 $\omega_p=\sqrt{10}$ 处，分母模值为 $\sqrt{10}\cdot\sqrt{1+2.5}\cdot\sqrt{1+0.4}=\sqrt{49}=7$，故 $\lvert G_0(j\omega_p)\rvert = 10/7 \approx 1.43$，精确增益裕度 $\mathrm{GM} = -20\lg(10/7) \approx -3.10\ \text{dB} < 0$。因系统为单交越最小相位系统且 $\mathrm{GM}<0$，**闭环不稳定**（需将增益降至 $7$ 以下才能稳定）。

下一讲（第 8 讲）将正式把频域指标（谐振峰 $M_r$、带宽 $\omega_b$、相位裕度 PM）与时域性能（超调量、调节时间）定量挂钩，并进入频域控制器（超前/滞后校正）的设计。
