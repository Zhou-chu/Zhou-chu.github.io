---
blog: true
title: "电力系统分析：第14讲 派克方程与同步发电机模型简化"
slug: "电力系统分析-第14讲-派克方程与同步发电机模型简化-pwrtr02"
summary: "站到转子上看定子：派克变换把 abc 三相量旋转成 dq0 分量，速度电势 ωψ 从变换矩阵的导数中出现，定子电感矩阵被对角化成常数 Ld、Lq、L0。再用标幺制让互感可逆，由磁链守恒推出暂态电抗和 E'q 方程，逐级化简出五阶、三阶、二阶和经典模型，最后画出单机无穷大系统的相量图与功角特性。"
date: 2026-11-23
category: "电力系统分析"
featured: false
tags:
  - "电力系统分析"
  - "暂态分析"
  - "同步发电机"
  - "派克变换"
  - "dq0 坐标"
  - "功角特性"
  - "课程笔记"
outgoing:
  - "电力系统分析-第13讲-暂态分析概述与同步发电机模型-pwrtr01"
  - "电力系统分析-第2章-第5讲-标幺制与等值电路-pwr2l05"
---

# 第 14 讲：派克方程与同步发电机模型简化

[[电力系统分析-第13讲-暂态分析概述与同步发电机模型-pwrtr01|第 13 讲]]建立了六绕组 abc 模型：

$$
\boldsymbol\psi=L(\theta_a)S\boldsymbol i,\qquad \boldsymbol u=\frac{\mathrm d\boldsymbol\psi}{\mathrm dt}+RS\boldsymbol i .
$$

模型是准确的，但定子相关的电感都随转子位置 $\theta_a$ 周期变化，微分方程的系数随时间变。这一讲换一个观察位置：站到转子上，用一组随转子一起转的等效绕组代替定子三相。电感随之变成常数，模型可以降阶，稳态时还能回到熟悉的相量图。

> 依据课程文件《暂态02-EN 同步发电机的派克方程模型及模型简化》，48 页。P2–13 为派克变换，P14–21 为派克方程，P22–26 为标幺方程与发电机参数，P27–34 为四种简化模型，P35–45 为相量图与功角特性，P46–47 为其他元件模型。

**沿用第 13 讲的约定。** $\theta_a$ 是从 a 轴到 d 轴、沿正转方向量出的电角度，$\theta_b=\theta_a-\frac{2\pi}3$，$\theta_c=\theta_a+\frac{2\pi}3$；q 轴超前 d 轴 $90^\circ$。定子电流 $i_a,i_b,i_c$ 以流出发电机为正，转子电流以流入为正，$S=\operatorname{diag}(-1,-1,-1,1,1,1)$。电角速度 $\omega=\mathrm d\theta_a/\mathrm dt$，$p=\mathrm d/\mathrm dt$。电感参数 $L_s,L_t,M_s,M_f,M_D,M_Q,M_R$ 的含义见第 13 讲第 5 节。

## 1. 派克变换：把三相量旋转到转子上（P2–13）

### 1.1 电感为什么会变，换到哪里看就不变（P2–4）

电感随 $\theta_a$ 变化，原因只有一个：定子与转子在相对转动。a 相绕组看到的转子磁路和转子绕组，每转一圈重复一次。

设想一个观察者坐在转子上。在他看来，转子的励磁、阻尼绕组和凸极磁路都静止不动。如果定子也能用一组“随转子转动的绕组”来描述，那么这组绕组与转子之间没有相对运动，它们之间的电感就应当是常数。P10 的示意图画的正是这三组等效绕组：沿 d 轴的 d 绕组、沿 q 轴的 q 绕组，以及与磁场无关的 0 绕组。派克变换就是把 abc 三相量换算成这三个等效绕组的电流、电压和磁链。

### 1.2 变换矩阵与“空间矢量再旋转”（P6、P11）

课程采用经典派克变换：

$$
\boxed{\;
\begin{bmatrix}f_d\\f_q\\f_0\end{bmatrix}
=\underbrace{\frac23\begin{bmatrix}\cos\theta_a&\cos\theta_b&\cos\theta_c\\-\sin\theta_a&-\sin\theta_b&-\sin\theta_c\\\tfrac12&\tfrac12&\tfrac12\end{bmatrix}}_{C}
\begin{bmatrix}f_a\\f_b\\f_c\end{bmatrix}\;}
$$

$f$ 可以是电压、电流或磁链。三行各有直观含义：

- **第一行是向 d 轴投影。** 三相绕组的磁轴方向不同，$f_k\cos\theta_k$ 是 k 相的量在 d 轴上的分量（$\theta_k$ 是 k 轴到 d 轴的夹角）。
- **第二行是向 q 轴投影。** q 轴比 d 轴超前 $90^\circ$，k 轴到 q 轴的夹角为 $\theta_k+90^\circ$，$\cos(\theta_k+90^\circ)=-\sin\theta_k$。
- **第三行是三相平均值**，即零序分量。它与气隙中的旋转磁场无关，单独保留是为了让变换可逆。

把前两行合成一个复数，更容易看出它在做什么：

$$
f_d+jf_q=\frac23\sum_kf_k(\cos\theta_k-j\sin\theta_k)=\frac23\sum_kf_ke^{-j\theta_k}
=e^{-j\theta_a}\cdot\underbrace{\frac23\big(f_a+f_be^{j2\pi/3}+f_ce^{-j2\pi/3}\big)}_{\text{以 a 轴为实轴的空间矢量}} .
$$

最后一步用到 $\theta_b=\theta_a-\frac{2\pi}3$、$\theta_c=\theta_a+\frac{2\pi}3$。括号里把三相量按各自磁轴方向相加，得到定子侧的合成空间矢量；乘 $e^{-j\theta_a}$ 则把坐标系转过 $\theta_a$，让 d 轴成为新的实轴。**派克变换 = 先合成空间矢量，再旋转到转子坐标。**

**系数为什么取 2/3（P6 第 1 问）。** 三相对称正序量 $f_k=F\cos(\theta_k+\delta)$ 合成的空间矢量长度是单相幅值的 $\frac32$ 倍（下面例 1 会算出来）。乘上 $\frac23$，dq 平面上的矢量长度就等于相量幅值 $F$，即“保持长度”。

**它是线性变换吗（P6 第 3 问）。** 是。每个时刻 $C$ 都是一个确定的矩阵，$C(\alpha f+\beta g)=\alpha Cf+\beta Cg$ 成立。它只是**时变**的线性变换，求导时 $C$ 本身也要求导，这正是第 2 节速度电势的来源。

### 1.3 三个算例，外加一个负序（P7）

**例 1：$f_k=\cos(\theta_k+\delta)$，$k=a,b,c$。** 这组量与转子同步旋转（正序）。d 分量：

$$
f_d=\frac23\sum_k\cos\theta_k\cos(\theta_k+\delta)=\frac23\sum_k\frac{\cos\delta+\cos(2\theta_k+\delta)}2 .
$$

三个 $2\theta_k$ 依次相差 $\frac{4\pi}3$，三个余弦相加为零，于是 $f_d=\frac23\cdot\frac32\cos\delta=\cos\delta$。同理 $f_q=-\frac23\sum_k\sin\theta_k\cos(\theta_k+\delta)=\sin\delta$，$f_0=0$。即

$$
f_d+jf_q=e^{j\delta}.
$$

旋转的三相正弦量在转子坐标里变成**常数**，矢量长度为 1，与 d 轴夹角为 $\delta$。

**例 2：$f_a=f_b=f_c=1$。** $\sum_k\cos\theta_k=\sum_k\sin\theta_k=0$，所以 $f_d=f_q=0$，$f_0=1$。三相同相的量只进入零轴。

**例 3：$f_a=\cos(-\omega t)$，$f_b=\cos(-\omega t+120^\circ)$，$f_c=\cos(-\omega t-120^\circ)$，转子 $\theta_a=\omega t+\theta_0$。** 余弦是偶函数，$f_a=\cos\omega t$、$f_b=\cos(\omega t-120^\circ)$、$f_c=\cos(\omega t+120^\circ)$，这仍是**正序**，只是写法换了。代入例 1 的形式（$\delta=-\theta_0$），得 $f_d=\cos\theta_0$、$f_q=-\sin\theta_0$，仍为常数。

**补充：真正的负序。** 若 $f_a=\cos\omega t$、$f_b=\cos(\omega t+120^\circ)$、$f_c=\cos(\omega t-120^\circ)$，这组量反向旋转，算得

$$
f_d=\cos(2\omega t+\theta_0),\qquad f_q=-\sin(2\omega t+\theta_0).
$$

站在转子上看，反转的磁场以 $2\omega$ 的相对速度掠过。转子坐标只让正序量变成常数，负序量在 dq 中是二倍频，零序量只在 0 轴。

### 1.4 逆变换、正交性与功率（P8、P12–13）

逆变换为

$$
C^{-1}=\begin{bmatrix}\cos\theta_a&-\sin\theta_a&1\\\cos\theta_b&-\sin\theta_b&1\\\cos\theta_c&-\sin\theta_c&1\end{bmatrix},\qquad CC^{-1}=I .
$$

$C^{-1}$ 的各列就是把 dq0 分量“投回”三相：$f_k=f_d\cos\theta_k-f_q\sin\theta_k+f_0$。

$C$ 不是正交矩阵：$C^{-1}$ 与 $C^\mathsf T$ 差一个系数，而且第三行的系数也不一致。直接后果是功率不守恒。把 $u_{abc}=C^{-1}u_{dq0}$、$i_{abc}=C^{-1}i_{dq0}$ 代入三相瞬时功率：

$$
p=u_ai_a+u_bi_b+u_ci_c=\frac32(u_di_d+u_qi_q)+3u_0i_0 .
$$

若把系数改为 $\sqrt{2/3}$、零序行改为 $1/\sqrt2$（P12 的 $C_m$），则 $C_mC_m^\mathsf T=I$，功率写成 $u_di_d+u_qi_q+u_0i_0$，称为正交（功率不变）派克变换。**本课程采用经典（保持幅值）变换**，所以 dq0 下的功率要乘 $\frac32$，第 3 节的互感也会因此出现 $\frac32$。

取 $\theta_a\equiv0$，坐标不再随转子转动，得到 $\alpha\beta0$ 变换（Clarke 变换，P13）。它适合在定子静止坐标里分析。

### 1.5 dq 分量与相量的区别（P9）

dq 平面和相量图都是直角坐标，$f_d+jf_q$ 与相量 $x+jy$ 在数学形式上相同，稳态时两者也一一对应（例 1）。但含义不同：相量只适用于单一频率的正弦稳态；dq 分量对任意瞬时波形都有定义，暂态中照样可用。第 5 节画相量图时，就是在稳态下把 dq 分量当作相量使用。

## 2. 定子电压方程：速度电势从哪里来（P14–17）

### 2.1 推导

第 13 讲的定子电压方程为 $u_{abc}=p\psi_{abc}-ri_{abc}$。代入 $u_{abc}=C^{-1}u_{dq0}$ 等三式：

$$
C^{-1}u_{dq0}=\frac{\mathrm d}{\mathrm dt}\big(C^{-1}\psi_{dq0}\big)-rC^{-1}i_{dq0}.
$$

两边左乘 $C$。关键是乘积求导时 $C^{-1}$ 本身也随 $\theta_a$ 变化：

$$
u_{dq0}=C\frac{\mathrm dC^{-1}}{\mathrm dt}\psi_{dq0}+p\psi_{dq0}-ri_{dq0}.
$$

$C^{-1}$ 的第 k 行是 $[\cos\theta_k\;\;-\sin\theta_k\;\;1]$，对时间求导得 $\omega[-\sin\theta_k\;\;-\cos\theta_k\;\;0]$。再左乘 $C$，逐项计算：

- (1,1) 元：$\frac23\sum_k\cos\theta_k(-\sin\theta_k)\omega=-\frac\omega3\sum_k\sin2\theta_k=0$；
- (1,2) 元：$\frac23\sum_k\cos\theta_k(-\cos\theta_k)\omega=-\frac23\cdot\frac32\omega=-\omega$；
- (2,1) 元：$\frac23\sum_k(-\sin\theta_k)(-\sin\theta_k)\omega=\omega$；
- (2,2) 元为 0，第三行、第三列全为 0。

所以 $C\,\mathrm dC^{-1}/\mathrm dt=\begin{bmatrix}0&-\omega&0\\\omega&0&0\\0&0&0\end{bmatrix}$，定子电压方程为

$$
\boxed{\;
\begin{aligned}
u_d&=p\psi_d-\omega\psi_q-ri_d,\\
u_q&=p\psi_q+\omega\psi_d-ri_q,\\
u_0&=p\psi_0-ri_0.
\end{aligned}\;}
$$

### 2.2 两类电势各是什么（P16）

$p\psi_d$、$p\psi_q$ 叫**变压器电势**：等效绕组交链的磁链本身在变。$-\omega\psi_q$、$\omega\psi_d$ 叫**速度电势**（切割电势）：即使 $\psi_d,\psi_q$ 不变，等效绕组相对定子导体在转，导体切割磁场仍然感应电压。在 abc 中这两类效应混在 $\mathrm d\psi_a/\mathrm dt$ 里，变到 dq 后分开了。

**记法（P16 的图）。** 把 $\psi_d$ 画在 d 轴上，旋转 $90^\circ$ 后落在 q 轴，所以 $\omega\psi_d$ 出现在 $u_q$ 里；把 $\psi_q$ 转 $90^\circ$ 落在 $-d$ 方向，所以 $u_d$ 里是 $-\omega\psi_q$。这与复数写法一致：$u_d+ju_q$ 中的速度电势为 $j\omega(\psi_d+j\psi_q)$。

稳态时 $p\psi=0$、$\omega=1$（标幺），定子方程变成纯代数式 $u_d=-\psi_q-ri_d$、$u_q=\psi_d-ri_q$。第 4、5 节的简化模型和相量图都从这里出发。

转子绕组本来就随转子转动，电压方程 $u_f=p\psi_f+r_fi_f$、$0=p\psi_D+r_Di_D$、$0=p\psi_Q+r_Qi_Q$ 不需要变换。

## 3. 磁链方程：派克变换对角化了定子电感（P18–23）

### 3.1 为什么变换后电感是常数

把电感矩阵按定子、转子分块：

$$
\begin{bmatrix}\psi_{abc}\\\psi_{fDQ}\end{bmatrix}=
\begin{bmatrix}L_{11}&L_{12}\\L_{12}^\mathsf T&L_{22}\end{bmatrix}
\begin{bmatrix}-i_{abc}\\i_{fDQ}\end{bmatrix}.
$$

定子部分代入 $\psi_{abc}=C^{-1}\psi_{dq0}$、$i_{abc}=C^{-1}i_{dq0}$ 后左乘 $C$，得到

$$
\begin{bmatrix}\psi_{dq0}\\\psi_{fDQ}\end{bmatrix}=
\begin{bmatrix}CL_{11}C^{-1}&CL_{12}\\L_{12}^\mathsf TC^{-1}&L_{22}\end{bmatrix}
\begin{bmatrix}-i_{dq0}\\i_{fDQ}\end{bmatrix}.
$$

**定子块。** 用第 13 讲的 $L_{aa}=L_s+L_t\cos2\theta_a$、$L_{ab}=-M_s-L_t\cos2(\theta_a+\frac\pi6)$ 等式，可以逐项验证下面三个事实：

$$
L_{11}\begin{bmatrix}\cos\theta_a\\\cos\theta_b\\\cos\theta_c\end{bmatrix}=L_d\begin{bmatrix}\cos\theta_a\\\cos\theta_b\\\cos\theta_c\end{bmatrix},\quad
L_{11}\begin{bmatrix}-\sin\theta_a\\-\sin\theta_b\\-\sin\theta_c\end{bmatrix}=L_q\begin{bmatrix}-\sin\theta_a\\-\sin\theta_b\\-\sin\theta_c\end{bmatrix},\quad
L_{11}\begin{bmatrix}1\\1\\1\end{bmatrix}=L_0\begin{bmatrix}1\\1\\1\end{bmatrix},
$$

其中

$$
L_d=L_s+M_s+\tfrac32L_t,\qquad L_q=L_s+M_s-\tfrac32L_t,\qquad L_0=L_s-2M_s .
$$

这三个向量正是 $C^{-1}$ 的三列，所以 $CL_{11}C^{-1}=\operatorname{diag}(L_d,L_q,L_0)$。物理含义是：三相电流按 $\cos\theta_k$ 分配时，合成磁动势恰好沿 d 轴，走的永远是直轴磁路，于是“单位 $i_d$ 产生的 d 轴磁链”与转子位置无关。$L_d>L_q$ 来自凸极机直轴气隙较小；隐极机 $L_t=0$，$L_d=L_q$。零轴电流三相相同，合成基波磁场为零，只剩漏磁，$L_0$ 很小。

**定转子互感块。** 以 $M_f$ 为例，$L_{12}$ 第一列是 $M_f(\cos\theta_a,\cos\theta_b,\cos\theta_c)^\mathsf T$。

- $CL_{12}$ 的 (1,1) 元：$\frac23\sum_k\cos\theta_k\cdot M_f\cos\theta_k=\frac23\cdot\frac32M_f=M_f$。
- $L_{12}^\mathsf TC^{-1}$ 的 (1,1) 元：$\sum_kM_f\cos\theta_k\cos\theta_k=\frac32M_f$。

D、Q 绕组同理，正弦、余弦交叉的项求和为零。最后得到（P20–21）

$$
\begin{bmatrix}\psi_d\\\psi_q\\\psi_0\\\psi_f\\\psi_D\\\psi_Q\end{bmatrix}=
\begin{bmatrix}
L_d&0&0&M_f&M_D&0\\
0&L_q&0&0&0&M_Q\\
0&0&L_0&0&0&0\\
\tfrac32M_f&0&0&L_f&M_R&0\\
\tfrac32M_D&0&0&M_R&L_D&0\\
0&\tfrac32M_Q&0&0&0&L_Q
\end{bmatrix}
\begin{bmatrix}-i_d\\-i_q\\-i_0\\i_f\\i_D\\i_Q\end{bmatrix}.
$$

所有系数都是常数，d、q、0 三轴之间也解耦了。但互感**不可逆**：$\psi_d$ 中 $i_f$ 的系数是 $M_f$，$\psi_f$ 中 $i_d$ 的系数却是 $\frac32M_f$。

**$\frac32$ 从哪里来。** 等效 d 绕组电流 $i_d$ 代表三相电流 $i_d\cos\theta_k$ 共同作用，三相磁动势合成后是单相的 $\frac32$ 倍，所以励磁绕组感受到 $\frac32M_f i_d$。反方向，$\psi_d$ 被定义为三相磁链投影和的 $\frac23$，两个系数相乘回到 $M_f$。不对称是经典变换“保持幅值而不保持功率”的代价。换成正交变换 $C_m$ 时，两个方向都是 $\sqrt{3/2}M_f$，矩阵对称。

### 3.2 名义值派克方程（P21）

合并电压方程与磁链方程：

$$
\boldsymbol u_{dq0fDQ}=p\boldsymbol\psi_{dq0fDQ}+R\,(S\boldsymbol i)_{dq0fDQ}+W\boldsymbol\psi_{dq0fDQ},\qquad
\boldsymbol\psi_{dq0fDQ}=L\,(S\boldsymbol i)_{dq0fDQ},
$$

$W$ 只有两个非零元：(1,2) 位置为 $-\omega$，(2,1) 位置为 $\omega$。与 abc 模型相比，电感全为常数，变系数只剩速度电势里的 $\omega$；在转速接近同步时它几乎是常数。

### 3.3 标幺值：选基准让互感变可逆（P22–23）

P22 给出选基准的三条原则：标幺方程与名义方程同形；互感在标幺下可逆；电感标幺值直接等于常用的电抗参数。

**可逆条件。** 定子取基准 $\psi_{sB}$、$i_{sB}$，励磁绕组取 $\psi_{fB}$、$i_{fB}$。名义方程两边分别除以本绕组的磁链基准：

$$
\psi_d^*\text{ 中 }i_f^*\text{ 的系数}=\frac{M_fi_{fB}}{\psi_{sB}},\qquad
\psi_f^*\text{ 中 }i_d^*\text{ 的系数}=\frac{\tfrac32M_fi_{sB}}{\psi_{fB}} .
$$

两者相等要求 $\psi_{fB}i_{fB}=\frac32\psi_{sB}i_{sB}$。乘以同一个角频率基准 $\omega_B$，左边是励磁绕组的伏安基准 $u_{fB}i_{fB}$，右边 $\frac32u_{sB}i_{sB}$ 正是用峰值表示的三相功率基准 $S_B$。所以**只要转子各绕组与定子取同一个功率基准（以及同一个时间基准 $1/\omega_B$），互感就可逆**。$\frac32$ 被吸收进了基准里。D、Q 绕组同理。

**电感标幺值等于电抗标幺值。** 时间基准取 $t_B=1/\omega_B$ 后，$X^*=\omega_BL/Z_B=L/L_B=L^*$，所以标幺方程里可以直接写 $X_d,X_q,X_{ad},\dots$。再把转子电流基准选为“产生与定子单位 d 轴电流相同的气隙磁链”（$M_fi_{fB}=L_{ad}i_{sB}$，$L_{ad}$ 为 $L_d$ 中扣除定子漏感的电枢反应部分），d 轴所有互感都等于 $X_{ad}$，q 轴互感都等于 $X_{aq}$。这一步需要假设 f、D 之间的互磁通也就是气隙公共磁通，课件只给结果（P23），此处不展开。标幺磁链方程为

$$
\begin{bmatrix}\psi_d\\\psi_q\\\psi_0\\\psi_f\\\psi_D\\\psi_Q\end{bmatrix}=
\begin{bmatrix}
X_d&0&0&X_{ad}&X_{ad}&0\\
0&X_q&0&0&0&X_{aq}\\
0&0&X_0&0&0&0\\
X_{ad}&0&0&X_f&X_{ad}&0\\
X_{ad}&0&0&X_{ad}&X_D&0\\
0&X_{aq}&0&0&0&X_Q
\end{bmatrix}
\begin{bmatrix}-i_d\\-i_q\\-i_0\\i_f\\i_D\\i_Q\end{bmatrix}.
$$

以下各式都是标幺值，省去星号。电压方程形式不变；若时间仍用秒，$p$ 要换成 $\frac1{\omega_B}\frac{\mathrm d}{\mathrm dt}$。

## 4. 从基本参数到标准参数（P24–26）

### 4.1 为什么需要“标准参数”

P25 的基本参数（各绕组电阻、自感、互感）描述了内部结构，却很难直接测量。工程上给出的是从定子端口看到的**等效电抗和时间常数**（P26），称为标准参数：

| 参数 | 水轮机组 | 汽轮机组 |
| --- | --- | --- |
| 同步电抗 $X_d$ / $X_q$ | 0.6–1.5 / 0.4–1.0 | 1.0–2.3 / 1.0–2.3 |
| 暂态电抗 $X'_d$ / $X'_q$ | 0.2–0.5 / — | 0.15–0.4 / 0.3–1.0 |
| 次暂态电抗 $X''_d$ / $X''_q$ | 0.15–0.35 / 0.2–0.45 | 0.12–0.25 / 0.12–0.25 |
| 暂态开路时间常数 $T'_{d0}$ / $T'_{q0}$ | 1.5–9.0 s / — | 3.0–10.0 s / 0.5–2.0 s |
| 次暂态开路时间常数 $T''_{d0}$ / $T''_{q0}$ | 0.01–0.05 s / 0.01–0.09 s | 0.02–0.05 s / 0.02–0.05 s |
| 定子漏抗 $X_l$；定子电阻 $R_a$ | 0.1–0.2；0.002–0.02 | 0.1–0.2；0.0015–0.005 |

电抗以发电机额定值为基准，时间常数单位为秒。三组电抗 $X_d>X'_d>X''_d$ 对应扰动后三个阶段：最初几十毫秒阻尼绕组起作用，随后约 1 秒量级励磁绕组起作用，最后才回到同步电抗。表中 $T'_{d0}$ 是定子开路时的值；定子接入电网（如短路）时，励磁绕组看到的回路电感变小，衰减时间常数约为 $T'_d\approx T'_{d0}X'_d/X_d$，所以实际过程比 $T'_{d0}$ 快。

### 4.2 暂态电抗与 $E'_q$：磁链守恒推出来的（课件布置为课后推导）

暂时不计阻尼绕组。d 轴有两个式子：

$$
\psi_d=-X_di_d+X_{ad}i_f,\qquad \psi_f=-X_{ad}i_d+X_fi_f .
$$

**直觉。** 励磁绕组是闭合的电感回路，它的磁链不能突变。定子电流 $i_d$ 突然增大时，$i_f$ 会自动增大来维持 $\psi_f$，抵消一部分电枢反应。于是在突变的瞬间，定子看到的 d 轴电抗比 $X_d$ 小。

**推导。** 从第二式解出 $i_f=(\psi_f+X_{ad}i_d)/X_f$，代入第一式：

$$
\psi_d=-\Big(X_d-\frac{X_{ad}^2}{X_f}\Big)i_d+\frac{X_{ad}}{X_f}\psi_f
=-X'_di_d+E'_q,
$$

$$
\boxed{X'_d=X_d-\frac{X_{ad}^2}{X_f},\qquad E'_q=\frac{X_{ad}}{X_f}\psi_f .}
$$

$E'_q$ 正比于 $\psi_f$，所以它也不能突变，这就是“暂态电势”的含义。原来的 $E_q=X_{ad}i_f$（空载电势）正比于励磁电流，扰动时可以突变。两者之差由同一个 $\psi_d$ 的两种写法得到：$-X_di_d+E_q=-X'_di_d+E'_q$，即

$$
E_q=E'_q+(X_d-X'_d)i_d .
$$

**$E'_q$ 的动态方程。** 励磁绕组电压方程（时间用秒）$u_f=\frac1{\omega_B}\frac{\mathrm d\psi_f}{\mathrm dt}+r_fi_f$，两边乘 $X_{ad}/r_f$：

$$
\underbrace{\frac{X_{ad}}{r_f}u_f}_{E_{fd}}
=\underbrace{\frac{X_f}{\omega_Br_f}}_{T'_{d0}}\frac{\mathrm d}{\mathrm dt}\Big(\frac{X_{ad}}{X_f}\psi_f\Big)+\underbrace{X_{ad}i_f}_{E_q},
\qquad
\boxed{T'_{d0}\frac{\mathrm dE'_q}{\mathrm dt}=E_{fd}-E_q .}
$$

$E_{fd}$ 是励磁电压折算到定子侧的电势：稳态时 $\mathrm dE'_q/\mathrm dt=0$，$E_q=E_{fd}$。$T'_{d0}=X_f/(\omega_Br_f)$ 是定子开路时励磁绕组自身的 L/R 时间常数。P29 列出的 $E_{fd}=X_{ad}U_f/R_f$、$E'_q=X_{ad}\Psi_f/X_{ff}$ 与这里一致（$X_{ff}$ 即 $X_f$）。

计入 D、Q 阻尼绕组后，用相同的思路（把 $\psi_D$、$\psi_Q$ 也视为不能突变）得到次暂态电抗 $X''_d,X''_q$ 和次暂态电势 $E''_q,E''_d$。P29 给出了它们与 $\Psi_D$、$\Psi_Q$、$E'_q$ 的关系式，此处不再推导。

## 5. 稳定分析用的简化模型（P27–34）

### 5.1 化简的依据（P27–28）

不计零轴，派克方程有 7 个状态：$\psi_d,\psi_q,\psi_f,\psi_D,\psi_Q$ 和 $\delta,\omega$。机电暂态（秒级）研究里，可以作三项近似：

1. **忽略零轴**：对称运行时零序分量为零。
2. **忽略定子电磁暂态，$p\psi_d\approx p\psi_q\approx0$**：定子非周期分量的时间常数约为几十到上百毫秒，远小于机电过程；保留它就得用很小的步长。
3. **速度电势中取 $\omega\approx1$**，即 $\omega\psi_d\approx\psi_d$、$\omega\psi_q\approx\psi_q$：转速偏差通常只有百分之几。

于是定子方程变成代数式：

$$
u_d=-\psi_q-ri_d,\qquad u_q=\psi_d-ri_q .
$$

完整的派克方程模型一般用于电磁暂态分析；稳定计算使用下面的实用模型。

### 5.2 三阶模型：从一条代数链推出来（P30）

不计阻尼绕组。q 轴只剩 $\psi_q=-X_qi_q$，d 轴用 4.2 节的 $\psi_d=-X'_di_d+E'_q$。代入上面的代数定子方程（用大写表示稳定计算中的变量）：

$$
\begin{aligned}
U_d&=-RI_d+X_qI_q,\\
U_q&=-RI_q-X'_dI_d+E'_q,\\
T'_{d0}\frac{\mathrm dE'_q}{\mathrm dt}&=E_{fd}-E_q,\qquad E_q=E'_q+(X_d-X'_d)I_d,\\
\frac{\mathrm d\delta}{\mathrm dt}&=(\omega-1)\omega_0,\qquad
T_J\frac{\mathrm d\omega}{\mathrm dt}=P_m-P_e-D(\omega-1).
\end{aligned}
$$

状态是 $E'_q,\delta,\omega$，故称三阶。后两式就是第 13 讲的摇摆方程：$T_J$ 为惯性时间常数（$T_J=2H$），$\omega_0$ 为额定电角速度，$\omega$ 为转速标幺值，$D$ 为阻尼系数。

**电磁功率的写法。** 气隙电磁功率是 $P_e=\psi_di_q-\psi_qi_d$（$\omega\approx1$）。代入两个磁链式：

$$
P_e=(E'_q-X'_dI_d)I_q+X_qI_qI_d=\big[E'_q+(X_q-X'_d)I_d\big]I_q .
$$

P30 在此式后还减去 $R(I_d^2+I_q^2)$，那样得到的是端口输出功率（气隙功率扣除定子铜耗）。转子运动方程里应使用气隙功率，两者相差 $RI^2$，$R$ 很小时可以不计。阻尼项应作用在转速偏差上，写作 $D(\omega-1)$；P30 写成 $D\omega$，这时应把 $\omega$ 理解为转速偏差。

### 5.3 四种模型怎样逐级得到（P28–34）

| 模型 | 状态变量 | 在三项通用近似之外再作的假设 | 适用场合 |
| --- | --- | --- | --- |
| 五阶 | $E'_q,E''_q,E''_d,\delta,\omega$ | 计入 D、Q 阻尼绕组 | 较精细的机电暂态，需要阻尼效应时 |
| 三阶 | $E'_q,\delta,\omega$ | 忽略阻尼绕组 | 常用的暂态稳定计算，可接励磁系统 |
| 二阶 | $\delta,\omega$ | $E'_q$ 恒定：认为励磁调节器维持暂态电势不变 | 计入凸极效应的简化分析 |
| 二阶经典 | $\delta,\omega$ | $E'$ 恒定，且忽略凸极，令 $X'_d=X_q$ | 手算、首摆稳定的快速判断 |

**五阶模型的方程（P29，教材式 (2-1-98)）。** 在三阶模型上再计入 D、Q 阻尼绕组，定子方程改用次暂态量，并增加两个次暂态电势的微分方程：

$$
\begin{aligned}
U_d&=-RI_d+X''_qI_q+E''_d,\qquad U_q=-RI_q-X''_dI_d+E''_q,\\
T'_{d0}\frac{\mathrm dE'_q}{\mathrm dt}&=E_{fd}-E_q,\qquad E_q=E'_q+(X_d-X'_d)I_d,\\
T''_{d0}\frac{\mathrm dE''_q}{\mathrm dt}&=-E''_q+E'_q-(X'_d-X''_d)I_d+T''_{d0}\frac{\mathrm dE'_q}{\mathrm dt},\\
T''_{q0}\frac{\mathrm dE''_d}{\mathrm dt}&=-E''_d+(X'_q-X''_q)I_q ,
\end{aligned}
$$

再加上与三阶模型相同的两条转子运动方程。$E''_q$、$E''_d$ 分别由 d 轴的 $\Psi_D,\Psi_f$ 和 q 轴的 $\Psi_Q$ 决定：

$$
E''_d=-\frac{X_{aq}}{X_{QQ}}\Psi_Q,\qquad
E''_q=\frac{X'_d-X''_d}{X'_d-X_l}\Psi_D+\frac{X''_d-X_l}{X'_d-X_l}E'_q ,
$$

$X_{QQ}$ 即 $X_Q$，$X_l$ 为定子漏抗。读法与 4.2 节相同：$E''_q,E''_d$ 正比于阻尼绕组（和励磁绕组）的磁链，扰动瞬间不能突变，所以定子在最初几十毫秒看到的是更小的 $X''_d,X''_q$。$E''_q$ 方程右端多出的 $T''_{d0}\,\mathrm dE'_q/\mathrm dt$ 项，反映 D 绕组与励磁绕组同在 d 轴、互相耦合。

经典模型的发电机就是 P32、P43 的等值电路：恒定电势 $\dot E'$ 串联 $R+jX'_d$，$\dot U_t=\dot E'-(R+jX'_d)\dot I_t$。

P34 问这些模型和派克方程有什么关系、何时用哪个。可以这样理解：每一级都是在派克方程上“冻结”一部分快过程。保留的状态越多，能描述的时间尺度越短，所需参数和计算量也越多。研究首摆（扰动后约 1 秒内）且励磁变化不大时，二阶模型往往够用；研究数秒以上的摇摆、励磁或阻尼作用时，至少要用三阶模型。

## 6. 相量图与功角特性（P35–45）

### 6.1 已知端电压和电流，怎样找到 dq 轴（P35–37）

二阶模型（$R=0$）的稳态定子方程是

$$
U_{dt}=X_qI_q,\qquad U_{qt}=-X_dI_d+E_q .
$$

问题在于：测到的是端电压 $\dot U_t$ 和电流 $\dot I$，而 $I_d,I_q$ 需要先知道 d 轴的位置才能分解。办法是构造一个**落在 q 轴上的**辅助量。

把 dq 平面当复平面，d 轴为实轴、q 轴为虚轴，$\dot U_t=U_{dt}+jU_{qt}$，$\dot I=I_d+jI_q$，$\dot E_q=jE_q$。把两条方程改写为

$$
jE_q=jU_{qt}+jX_dI_d,\qquad 0=U_{dt}+jX_q(jI_q).
$$

第二式只是 $U_{dt}=X_qI_q$ 的移项（$j\cdot j=-1$）。两式相加：

$$
\dot E_q=\dot U_t+jX_dI_d+jX_q(jI_q)=\dot U_t+jX_q\dot I+j(X_d-X_q)I_d .
$$

最后一步把 $jX_dI_d$ 拆成 $jX_qI_d+j(X_d-X_q)I_d$。最后一项是纯虚数，沿 q 轴，而 $\dot E_q$ 本身也沿 q 轴，所以

$$
\boxed{\dot E_Q\triangleq\dot U_t+jX_q\dot I}
$$

也落在 q 轴上。$\dot E_Q$ 只用到已知的 $\dot U_t$ 和 $\dot I$，算出来以后，**它的方向就是 q 轴**，d 轴滞后它 $90^\circ$。随后把 $\dot I$、$\dot U_t$ 向两轴分解，再求 $E_q=E_Q+(X_d-X_q)I_d$。隐极机 $X_d=X_q$，直接有 $\dot E_q=\dot U_t+jX_d\dot I$。

### 6.2 单机无穷大系统（P38–40）

发电机经变压器（$X_T$）和双回线（$X_L$）接到电压恒定的无穷大母线 $\dot U$。把外部电抗并入发电机：

$$
X_{d\Sigma}=X_d+X_T+X_L,\qquad X_{q\Sigma}=X_q+X_T+X_L,\qquad X'_{d\Sigma}=X'_d+X_T+X_L .
$$

6.1 节的论证照样成立，只是把 $\dot U_t$ 换成 $\dot U$、电抗换成带 $\Sigma$ 的：

$$
\dot E_Q=\dot U+jX_{q\Sigma}\dot I,\qquad \dot E_q=\dot E_Q+j(X_{d\Sigma}-X_{q\Sigma})I_d,\qquad \dot E'=\dot U+jX'_{d\Sigma}\dot I .
$$

**功角 $\delta$** 定义为 q 轴（即 $\dot E_q$）超前 $\dot U$ 的角度，也就是第 13 讲摇摆方程里的转子相对位置。由几何关系

$$
U_d=U\sin\delta,\quad U_q=U\cos\delta,\qquad
I_d=\frac{E_q-U_q}{X_{d\Sigma}}=\frac{E'_q-U_q}{X'_{d\Sigma}},\quad I_q=\frac{U_d}{X_{q\Sigma}} .
$$

$I_d$ 的两种写法分别来自 $U_q=-X_{d\Sigma}I_d+E_q$ 和 $U_q=-X'_{d\Sigma}I_d+E'_q$。

**算例（课件之外的补充）。** 取 $X_d=1.0$，$X_q=0.65$，$X'_d=0.3$，$X_T+X_L=0.3$，故 $X_{d\Sigma}=1.3$、$X_{q\Sigma}=0.95$、$X'_{d\Sigma}=0.6$。无穷大母线 $\dot U=1\angle0^\circ$，送到母线的功率 $P_0+jQ_0=0.8+j0.2$。

1. 电流：$\dot I=\big((P_0+jQ_0)/\dot U\big)^*=0.8-j0.2$。
2. 找 q 轴：$\dot E_Q=1+j0.95(0.8-j0.2)=1.19+j0.76$，$E_Q=1.412$，$\delta=\arctan\frac{0.76}{1.19}=32.56^\circ$。
3. 分解：$U_d=\sin\delta=0.538$，$U_q=\cos\delta=0.843$。在以 $\dot U$ 为实轴的网络坐标中，q 轴位于 $\delta$ 方向，d 轴滞后它 $90^\circ$，位于 $\delta-90^\circ$ 方向。dq 坐标以 d 轴为实轴，把网络坐标中的相量换到 dq 坐标，就是把它转过 $-(\delta-90^\circ)$，即乘 $e^{-j(\delta-90^\circ)}$。于是 $I_d+jI_q=\dot Ie^{-j(\delta-90^\circ)}$，得 $I_d=0.599$、$I_q=0.567$。核对：$I_q=U_d/X_{q\Sigma}=0.538/0.95=0.567$。
4. 各电势：$E_q=E_Q+(X_{d\Sigma}-X_{q\Sigma})I_d=1.412+0.35\times0.599=1.622$；$E'_q=E_q-(X_{d\Sigma}-X'_{d\Sigma})I_d=1.622-0.7\times0.599=1.202$；$\dot E'=1+j0.6(0.8-j0.2)=1.12+j0.48$，$E'=1.219$，$\delta'=23.20^\circ$。

![](/obsidian-assets/04cd41b6783c4fa8.svg)

*图 1．上面算例的相量图（按比例绘制）。从 $\dot U$ 的末端加上 $jX_{q\Sigma}\dot I$ 到达 $\dot E_Q$，它落在竖直的 q 轴上。沿 q 轴再加 $(X_{d\Sigma}-X_{q\Sigma})I_d$ 得 $\dot E_q$；减去 $(X_{d\Sigma}-X'_{d\Sigma})I_d$ 得 $E'_q$。$\delta$ 是 q 轴与 $\dot U$ 的夹角。*

### 6.3 功角特性（P41–45）

忽略电阻，送到无穷大母线的功率 $P=\operatorname{Re}(\dot U\hat I)=U_dI_d+U_qI_q$。（1.4 节说过名义值要乘 $\frac32$；标幺制取 $S_B=\frac32u_{sB}i_{sB}$（3.3 节），这个系数已被基准吸收，所以标幺功率里不再出现 $\frac32$。5.2 节的 $P_e$ 同理。）把 6.2 节的 $U_d,U_q,I_d,I_q$ 代入：

**用 $E_q$ 表示。**

$$
P_{E_q}=U\sin\delta\cdot\frac{E_q-U\cos\delta}{X_{d\Sigma}}+U\cos\delta\cdot\frac{U\sin\delta}{X_{q\Sigma}}
=\frac{E_qU}{X_{d\Sigma}}\sin\delta+\frac{U^2}2\Big(\frac1{X_{q\Sigma}}-\frac1{X_{d\Sigma}}\Big)\sin2\delta .
$$

第二项与励磁无关，叫**磁阻功率**：凸极转子本身就倾向于对齐磁场。凸极机 $X_{d\Sigma}>X_{q\Sigma}$，磁阻项为正，它在 $0^\circ$–$90^\circ$ 之间抬高曲线、在 $90^\circ$ 之后压低曲线，所以 $E_q$ 恒定时最大功率出现在 $\delta<90^\circ$。

**用 $E'_q$ 表示。** 改用 $I_d=(E'_q-U\cos\delta)/X'_{d\Sigma}$，同样整理得

$$
P_{E'_q}=\frac{E'_qU}{X'_{d\Sigma}}\sin\delta-\frac{U^2}2\frac{X_{q\Sigma}-X'_{d\Sigma}}{X_{q\Sigma}X'_{d\Sigma}}\sin2\delta .
$$

通常 $X_{q\Sigma}>X'_{d\Sigma}$，磁阻项变为负，最大功率出现在 $\delta>90^\circ$。

**用 $E'$ 表示（经典模型，P43）。** $P_{E'}=\frac{E'U}{X'_{d\Sigma}}\sin\delta'$，最大值在 $\delta'=90^\circ$。$\delta'$ 是 $\dot E'$ 超前 $\dot U$ 的角度，与 $\delta$ 不同；P43 的“$\delta'\approx\delta$”是经典模型的又一处近似，并且还要把 $\delta'$ 当作转子角代入摇摆方程。

**隐极机（P44–45）。** $X_d=X_q$ 时 $P_{E_q}$ 的磁阻项消失：

$$
P_{E_q}=\frac{E_qU}{X_{d\Sigma}}\sin\delta,\qquad P_{\max}=\frac{E_qU}{X_{d\Sigma}}\ (\delta=90^\circ).
$$

但 $P_{E'_q}$ 的磁阻项仍在，因为 $X_q\ne X'_d$。“隐极”只说明 $X_d=X_q$，并不意味着暂态时直、交轴等效电抗相同。

无功要说明在哪一侧看。P45 给出的是从电势 $\dot E_q$ 处发出的无功；无穷大母线收到的无功则少了电抗 $X_{d\Sigma}$ 上消耗的 $I^2X_{d\Sigma}$：

$$
Q_{E_q}=\frac{E_q^2}{X_{d\Sigma}}-\frac{E_qU}{X_{d\Sigma}}\cos\delta\ (\text{电势侧发出}),\qquad
Q_U=\frac{E_qU}{X_{d\Sigma}}\cos\delta-\frac{U^2}{X_{d\Sigma}}\ (\text{母线侧收到}).
$$

![](/obsidian-assets/d23d0d29c6ebc026.svg)

*图 2．用 6.2 节算例的电势画出三条功角特性。三条曲线都在各自的初始角度处给出 $P_0=0.8$（两条竖虚线分别是 $\delta_0=32.56^\circ$ 和 $\delta'_0=23.20^\circ$）。*

**$E_q$ 恒定还是 $E'_q$ 恒定（P41–42 的两个问号）。** 两个前提对应不同的物理情境。$E_q=X_{ad}i_f$ 恒定意味着励磁电流不变，适用于没有励磁调节、过程又足够慢、励磁绕组电流已回到稳态的场合。$E'_q\propto\psi_f$ 恒定，一是因为扰动后很短时间内励磁磁链来不及变化，二是励磁调节器的作用大致能维持它。算例中同一运行点的最大功率，按 $E_q$ 恒定只有 1.28，按 $E'_q$ 恒定可达 2.09：扰动后短时间内，发电机能输出的电磁功率比按同步电抗估计的大得多。分析暂态稳定时用 $E'_q$（或 $E'$）恒定的曲线，分析无励磁调节的静态稳定时用 $E_q$ 恒定的曲线。

## 7. 其他元件的稳定计算模型（P46–47）

- **变压器**：T 形等值电路中励磁电抗 $X_m$ 很大，忽略后只剩串联电抗 $X_p+X_s$。
- **线路**：$\pi$ 形等值电路忽略并联导纳、电阻后，用串联电抗 $X_1$ 表示。
- **静态负荷**：功率随电压、频率变化，

$$
P_H=P_{H0}(a_pU_H^2+b_pU_H+c_p)(1+d_p\Delta f),\qquad
Q_H=Q_{H0}(a_qU_H^2+b_qU_H+c_q)(1+d_q\Delta f),
$$

$a,b,c$ 分别是恒阻抗、恒电流、恒功率成分的比例，三者之和为 1。只取 $a=1$、$d=0$ 时就是恒阻抗负荷，可以直接并入网络导纳矩阵。

P48 留下的问题是：风电、光伏等经电力电子接口并网的电源，没有这种由转子磁链和机械惯量决定的动态，它们的模型需要另行建立。

## 8. 本讲要点

| 结论 | 易错条件 |
| --- | --- |
| $f_d+jf_q=e^{-j\theta_a}\cdot$（空间矢量），正序量在 dq 中为常数 | 负序在 dq 中是 $2\omega$ 的交变量；$\cos(-\omega t)$ 型写法仍可能是正序 |
| 经典变换保持幅值，$p=\frac32(u_di_d+u_qi_q)+3u_0i_0$ | 不保持功率；正交变换 $C_m$ 才保持功率 |
| $u_d=p\psi_d-\omega\psi_q-ri_d$，$u_q=p\psi_q+\omega\psi_d-ri_q$ | 速度电势来自 $C^{-1}$ 随时间变化，不能漏掉乘积求导 |
| $C^{-1}$ 的三列是 $L_{11}$ 的特征向量，$L_d,L_q,L_0$ 为常数 | 名义值互感 $M_f$ 与 $\frac32M_f$ 不对称；转子取同一功率基准后可逆 |
| $X'_d=X_d-X_{ad}^2/X_f$，$E'_q\propto\psi_f$，$T'_{d0}\dot E'_q=E_{fd}-E_q$ | $E'_q$ 不能突变，$E_q$ 可以突变 |
| $\dot E_Q=\dot U+jX_{q\Sigma}\dot I$ 指出 q 轴方向 | $\dot E_Q$ 只是辅助量，$E_q$ 还要加 $(X_{d\Sigma}-X_{q\Sigma})I_d$ |
| $E_q$ 恒定：凸极机 $P_{\max}$ 在 $\delta<90^\circ$；$E'_q$ 恒定：在 $\delta>90^\circ$ | 隐极机 $P_{E'_q}$ 仍有磁阻项；经典模型的 $\delta'$ 与 $\delta$ 不同 |

## 9. 自测

1. 三相电流 $i_a=\cos(\omega t)$，$i_b=\cos(\omega t+120^\circ)$，$i_c=\cos(\omega t-120^\circ)$，转子 $\theta_a=\omega t$。求 $i_d,i_q$，并说明为什么不是常数。
2. 若改用正交变换 $C_m$，$\psi_d$ 中 $i_f$ 的系数和 $\psi_f$ 中 $i_d$ 的系数各是多少？
3. 某机 $X_d=1.8$、$X_{ad}=1.65$、$X_f=1.78$，求 $X'_d$。若励磁绕组标幺电阻 $r_f=0.0012$、$f_B=50$ Hz，求 $T'_{d0}$。
4. 隐极机 $X_d=X_q=1.2$、$X'_d=0.3$，经外部电抗 $X_e=X_T+X_L=0.3$ 接无穷大母线 $U=1$，输送 $P_0=1.0$、$Q_0=0$。求 $\delta$、$E_q$、$E'_q$。用 $E'_q$ 恒定的功角特性时，最大功率出现在 $90^\circ$ 吗？
5. 有人说：“故障后 0.2 秒内，转子还没怎么动，所以用 $E_q$ 恒定的功角特性判断首摆最合适。”这句话错在哪里？

**答案**

1. 这是负序（b 相超前 a 相 $120^\circ$）。由 1.3 节的补充结果取 $\theta_0=0$：$i_d=\cos2\omega t$，$i_q=-\sin2\omega t$。负序磁场与转子反向旋转，相对速度为 $2\omega$，在转子坐标里看到的是二倍频交变量。
2. 都是 $\sqrt{3/2}M_f$。$C_m$ 的第一行是 $\sqrt{2/3}\cos\theta_k$，$C_mL_{12}$ 的 (1,1) 元为 $\sqrt{2/3}\cdot\frac32M_f$，而 $C_m^{-1}=C_m^\mathsf T$ 使另一方向同为 $\frac32M_f\sqrt{2/3}$。正交变换下互感自然对称。
3. $X'_d=1.8-1.65^2/1.78=1.8-1.5295=0.270$。$T'_{d0}=X_f/(\omega_Br_f)=1.78/(314.16\times0.0012)=4.72$ s。
4. $\dot I=1$，$X_{d\Sigma}=X_{q\Sigma}=1.5$，$X'_{d\Sigma}=0.6$。$\dot E_q=1+j1.5=1.803\angle56.31^\circ$，故 $\delta=56.31^\circ$，$E_q=1.803$。$I_d=\operatorname{Re}\big(\dot I e^{-j(\delta-90^\circ)}\big)=\sin\delta=0.832$，$E'_q=E_q-(1.5-0.6)\times0.832=1.054$。$P_{E'_q}$ 仍含 $-\frac{U^2}2\frac{1.5-0.6}{1.5\times0.6}\sin2\delta=-0.5\sin2\delta$，所以最大值在 $\delta>90^\circ$，不在 $90^\circ$。代 $\delta_0$ 核对：$\frac{1.054}{0.6}\sin56.31^\circ-0.5\sin112.62^\circ=1.462-0.462=1.000$。
5. 首摆期间，励磁绕组磁链近似守恒，保持不变的是 $E'_q$；励磁电流会随定子电流突变，所以 $E_q$ 不是常数。用 $E_q$ 恒定的曲线会把发电机的最大输出功率估得过低（6.2 节算例中 1.28 对 2.09），从而得出过于保守的结论。

## 课件与相关笔记

- 上一讲：[[电力系统分析-第13讲-暂态分析概述与同步发电机模型-pwrtr01|暂态分析概述与同步发电机模型]]
- 标幺制基础：[[电力系统分析-第2章-第5讲-标幺制与等值电路-pwr2l05|标幺制与等值电路]]
