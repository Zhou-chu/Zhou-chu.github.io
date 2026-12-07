---
blog: true
title: "电力系统分析：第14讲 派克方程与同步发电机模型简化"
slug: "电力系统分析-第14讲-派克方程与同步发电机模型简化-pwrtr02"
summary: "第 13 讲的 abc 模型电感随转子位置变化。派克变换把定子量投影到随转子旋转的 d、q 轴上：电压方程多出速度电势，电感矩阵变成常数。再用标幺制让互感可逆，由“励磁绕组磁链不突变”推出暂态电抗和 E'q 方程，逐级冻结快过程得到三阶、二阶和经典模型，最后用 dq 方程画出单机无穷大系统的相量图和功角特性。"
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
  - "电力系统分析-第15讲-同步发电机机端三相短路分析-pwrtr03"
  - "电力系统分析-第2章-第5讲-标幺制与等值电路-pwr2l05"
---

# 第 14 讲：派克方程与同步发电机模型简化

[[电力系统分析-第13讲-暂态分析概述与同步发电机模型-pwrtr01|第 13 讲]]把发电机写成

$$
\boldsymbol\psi=L(\theta_a)S\boldsymbol i,\qquad \boldsymbol u=p\boldsymbol\psi+RS\boldsymbol i ,
$$

问题在于 $L(\theta_a)$ 随转子位置变化。第 13 讲 4.3 节已经看到，变化全部来自“定子量在 d、q 方向上的投影”随转子转动而变。那就**直接用 d、q 方向上的分量描述定子**，这就是派克变换。

**本讲路线。** 派克变换的定义（第 1 节）→ 定子电压方程变换后多出速度电势（第 2 节）→ 电感矩阵变成常数（第 3 节）→ 用磁链守恒得到工程上用的暂态参数（第 4 节）→ 冻结快过程得到稳定计算用的简化模型（第 5 节）→ 稳态下回到相量图与功角特性（第 6 节）。符号、参考方向沿用第 13 讲第 7 节的约定。

## 1. 派克变换

### 1.1 想法：坐到转子上看定子

电感变化的根源是定子与转子相对转动。设想坐在转子上：励磁、阻尼绕组和凸极磁路都静止。如果把定子三相也换成三个“随转子一起转的等效绕组”，一个沿 d 轴、一个沿 q 轴、一个与气隙磁场无关的零轴绕组，那么等效绕组与转子之间没有相对运动，电感自然是常数。派克变换就是把 $a,b,c$ 三相的电流、电压、磁链换算成这三个等效绕组的量。

### 1.2 定义

课程采用经典派克变换：

$$
\boxed{\;
\begin{bmatrix}f_d\\f_q\\f_0\end{bmatrix}
=\underbrace{\frac23\begin{bmatrix}\cos\theta_a&\cos\theta_b&\cos\theta_c\\-\sin\theta_a&-\sin\theta_b&-\sin\theta_c\\\tfrac12&\tfrac12&\tfrac12\end{bmatrix}}_{C}
\begin{bmatrix}f_a\\f_b\\f_c\end{bmatrix}\;}
$$

$f$ 可以是电流、电压或磁链。三行的含义：

- **第一行：向 d 轴投影。** $\theta_k$ 是 $k$ 轴到 d 轴的夹角，$f_k\cos\theta_k$ 是 $k$ 相的量在 d 轴上的分量。
- **第二行：向 q 轴投影。** $k$ 轴到 q 轴的夹角是 $\theta_k+90^\circ$，$\cos(\theta_k+90^\circ)=-\sin\theta_k$。
- **第三行：三相平均值**（零序分量）。三相同相的电流产生的合成基波磁场为零，与转子无关；保留它是为了让变换可逆。

把前两行合成一个复数更清楚：

$$
f_d+jf_q=\frac23\sum_kf_k\,e^{-j\theta_k}
=e^{-j\theta_a}\cdot\frac23\Big(f_a+f_be^{j2\pi/3}+f_ce^{-j2\pi/3}\Big).
$$

括号里把三相量按各自磁轴方向相加，是定子的合成**空间矢量**（以 a 轴为实轴）；乘 $e^{-j\theta_a}$ 把坐标转过 $\theta_a$，让 d 轴成为实轴。所以，**派克变换 = 合成空间矢量 + 旋转到转子坐标**。

逆变换就是把 dq0 分量投回各相：

$$
f_k=f_d\cos\theta_k-f_q\sin\theta_k+f_0,\qquad k=a,b,c .
$$

### 1.3 三个例子：正序变常数，零序进零轴，负序变二倍频

**正序。** $f_k=F\cos(\theta_k+\gamma)$，即三相正弦量与转子同步旋转，合成矢量领先 d 轴 $\gamma$。d 分量：

$$
f_d=\frac23\sum_kF\cos\theta_k\cos(\theta_k+\gamma)=\frac23\sum_k\frac F2\big[\cos\gamma+\cos(2\theta_k+\gamma)\big].
$$

三个 $2\theta_k$ 依次相差 $\frac{4\pi}3$，它们的余弦之和为零，所以 $f_d=\frac23\cdot\frac32F\cos\gamma=F\cos\gamma$。同理 $f_q=F\sin\gamma$，$f_0=0$：

$$
f_d+jf_q=Fe^{j\gamma}\quad(\text{常数}).
$$

系数 $\frac23$ 的作用就在这里：三相合成空间矢量的长度是单相幅值的 $\frac32$ 倍，乘 $\frac23$ 后 dq 平面上的长度等于相幅值 $F$。

**零序。** $f_a=f_b=f_c=F_0$：$\sum\cos\theta_k=\sum\sin\theta_k=0$，所以 $f_d=f_q=0$，$f_0=F_0$。

**负序。** 若 b 相超前 a 相 $120^\circ$（反向旋转），例如 $f_a=\cos\omega t$、$f_b=\cos(\omega t+120^\circ)$、$f_c=\cos(\omega t-120^\circ)$，转子 $\theta_a=\omega t+\theta_0$，同样的计算给出

$$
f_d=\cos(2\omega t+\theta_0),\qquad f_q=-\sin(2\omega t+\theta_0).
$$

反转的磁场以 $2\omega$ 的相对速度掠过转子。**派克变换只让正序量变成常数**，第 16 讲讲发电机负序电抗时会用到这一点。（课件 P7 的例子 $f_a=\cos(-\omega t)$、$f_b=\cos(-\omega t+120^\circ)$ 看似反转，但余弦是偶函数，它等于 $\cos\omega t$、$\cos(\omega t-120^\circ)$，仍是正序。）

### 1.4 功率不守恒，dq 与相量的区别

$C$ 不是正交矩阵。把 $u_{abc}=C^{-1}u_{dq0}$、$i_{abc}=C^{-1}i_{dq0}$ 代入三相瞬时功率：

$$
p=u_ai_a+u_bi_b+u_ci_c=\frac32(u_di_d+u_qi_q)+3u_0i_0 .
$$

经典变换保持幅值、不保持功率，所以 dq0 功率要乘 $\frac32$；这个 $\frac32$ 也会出现在第 3 节的互感里。把系数改成 $\sqrt{2/3}$、零序行改成 $1/\sqrt2$，就是功率不变的正交派克变换，本课程不用。取 $\theta_a\equiv0$（坐标不随转子转）得到 $\alpha\beta0$（Clarke）变换。

$f_d+jf_q$ 和相量 $x+jy$ 形式相同，稳态时一一对应（正序例子）。区别是：相量只描述单一频率的正弦稳态，dq 分量对任意瞬时波形都有定义，暂态中照样可用。

## 2. 定子电压方程：速度电势从哪里来

第 13 讲的定子电压方程为 $u_{abc}=p\psi_{abc}-ri_{abc}$。用逆变换替换三个量：

$$
C^{-1}u_{dq0}=p\big(C^{-1}\psi_{dq0}\big)-rC^{-1}i_{dq0}.
$$

关键一步：**$C^{-1}$ 随 $\theta_a$ 变，乘积求导时它也要求导**，$p(C^{-1}\psi_{dq0})=(pC^{-1})\psi_{dq0}+C^{-1}p\psi_{dq0}$。两边左乘 $C$：

$$
u_{dq0}=\underbrace{C\,(pC^{-1})}_{W}\,\psi_{dq0}+p\psi_{dq0}-ri_{dq0}.
$$

$C^{-1}$ 的第 $k$ 行是 $[\cos\theta_k\;\;-\sin\theta_k\;\;1]$，对时间求导得 $\omega[-\sin\theta_k\;\;-\cos\theta_k\;\;0]$。左乘 $C$，逐元素计算（用 $\sum\cos^2\theta_k=\sum\sin^2\theta_k=\frac32$，$\sum\sin\theta_k\cos\theta_k=0$）：

- $W_{12}=\frac23\sum_k\cos\theta_k\cdot(-\omega\cos\theta_k)=-\omega$；
- $W_{21}=\frac23\sum_k(-\sin\theta_k)\cdot(-\omega\sin\theta_k)=\omega$；
- $W_{11}=W_{22}=\mp\frac23\omega\sum_k\sin\theta_k\cos\theta_k=0$，第三行、第三列全为零。

于是

$$
\boxed{\;
u_d=p\psi_d-\omega\psi_q-ri_d,\qquad
u_q=p\psi_q+\omega\psi_d-ri_q,\qquad
u_0=p\psi_0-ri_0\;}
$$

**两类电势。** $p\psi_d$、$p\psi_q$ 是**变压器电势**：等效绕组交链的磁链在变。$-\omega\psi_q$、$\omega\psi_d$ 是**速度电势**：磁链不变，但等效绕组相对于定子导体在转，导体切割磁场照样感应电压。abc 中两者混在 $p\psi_a$ 里，dq 中分开了。方向的记法：$\psi_d$ 沿 d 轴，转过 $90^\circ$ 落到 q 轴，所以 $\omega\psi_d$ 出现在 $u_q$ 中；$\psi_q$ 转过 $90^\circ$ 落到 $-d$ 方向，所以 $u_d$ 中是 $-\omega\psi_q$。

**稳态。** $p\psi=0$，标幺 $\omega=1$：$u_d=-\psi_q-ri_d$，$u_q=\psi_d-ri_q$，变成代数式。第 5、6 节都从这里出发。

转子绕组本来就随转子转，电压方程 $u_f=p\psi_f+r_fi_f$、$0=p\psi_D+r_Di_D$、$0=p\psi_Q+r_Qi_Q$ 不需要变换。

## 3. 磁链方程：电感变成常数

### 3.1 定子块：$C^{-1}$ 的三列是特征向量

第 13 讲 4.3 节得到定子电感的一般式：$L_{kj}=L_{md}\cos\theta_k\cos\theta_j+L_{mq}\sin\theta_k\sin\theta_j$，$k=j$ 时再加漏感 $L_l$（假设相间无漏磁互感）。记列向量 $\boldsymbol c=[\cos\theta_a,\cos\theta_b,\cos\theta_c]^{\mathsf T}$、$\boldsymbol s=[\sin\theta_a,\sin\theta_b,\sin\theta_c]^{\mathsf T}$、$\boldsymbol 1=[1,1,1]^{\mathsf T}$，定子电感矩阵就是

$$
L_{11}=L_lI+L_{md}\,\boldsymbol c\boldsymbol c^{\mathsf T}+L_{mq}\,\boldsymbol s\boldsymbol s^{\mathsf T}.
$$

这三个向量两两正交，且 $\boldsymbol c^{\mathsf T}\boldsymbol c=\boldsymbol s^{\mathsf T}\boldsymbol s=\frac32$，$\boldsymbol 1^{\mathsf T}\boldsymbol c=\boldsymbol 1^{\mathsf T}\boldsymbol s=0$。直接乘：

$$
L_{11}\boldsymbol c=L_l\boldsymbol c+L_{md}\boldsymbol c\,(\boldsymbol c^{\mathsf T}\boldsymbol c)+L_{mq}\boldsymbol s\,(\boldsymbol s^{\mathsf T}\boldsymbol c)=\Big(L_l+\frac32L_{md}\Big)\boldsymbol c,
$$

同理 $L_{11}(-\boldsymbol s)=(L_l+\frac32L_{mq})(-\boldsymbol s)$，$L_{11}\boldsymbol 1=L_l\boldsymbol 1$。$\boldsymbol c$、$-\boldsymbol s$、$\boldsymbol 1$ 正是 $C^{-1}$ 的三列，所以 $CL_{11}C^{-1}$ 是对角阵：

$$
\boxed{\;L_d=L_l+\frac32L_{md},\qquad L_q=L_l+\frac32L_{mq},\qquad L_0=L_l\;}
$$

用课件的参数写，就是 $L_d=L_s+M_s+\frac32L_t$、$L_q=L_s+M_s-\frac32L_t$、$L_0=L_s-2M_s$（代入第 13 讲的 $L_s,M_s,L_t$ 可验证）。

**物理含义。** 三相电流按 $\cos\theta_k$ 分配（即只有 $i_d$）时，合成磁动势恰好沿 d 轴，永远走直轴磁路，所以单位 $i_d$ 产生的磁链与转子位置无关。$\frac32$ 是三相磁动势合成的倍数。零序电流不产生气隙基波磁场，只剩漏磁，所以 $L_0=L_l$ 很小。

### 3.2 定转子块：出现 $\frac32$ 的不对称

定转子互感是第 13 讲的 $M_f\cos\theta_k$ 等。以 $M_f$ 为例：

- $\psi_d$ 中 $i_f$ 的系数：$\frac23\sum_k\cos\theta_k\cdot M_f\cos\theta_k=M_f$；
- $\psi_f$ 中 $i_d$ 的系数：$i_d$ 代表三相电流 $i_d\cos\theta_k$，$\sum_kM_f\cos\theta_k\cdot\cos\theta_k=\frac32M_f$。

D、Q 绕组同理，正弦余弦交叉项求和为零。合起来（电流仍按“产生正磁链”的方向，定子带负号）：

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

所有系数都是常数，d、q、0 三轴互不耦合。唯一的毛病是互感不可逆：$M_f$ 对 $\frac32M_f$。原因是 $i_d$ 代表三相合力（$\frac32$ 倍），而 $\psi_d$ 是三相磁链按 $\frac23$ 平均后的投影。下一节用标幺基准把它消掉。

### 3.3 标幺值：选基准让互感可逆

**定子基准。** 电压、电流基准取相电压、相电流的**峰值** $u_{sB},i_{sB}$，功率基准 $S_B=\frac32u_{sB}i_{sB}$（三相功率），时间基准 $t_B=1/\omega_B$，磁链基准 $\psi_{sB}=u_{sB}/\omega_B$，电感基准 $L_{sB}=\psi_{sB}/i_{sB}$。这样电感标幺值等于电抗标幺值：$X^*=\omega_BL/Z_B=L/L_{sB}=L^*$。

**可逆的条件。** 励磁绕组取基准 $\psi_{fB},i_{fB}$。两个方程各除以本绕组的磁链基准：

$$
\psi_d^*\text{ 中 }i_f^*\text{ 的系数}=\frac{M_fi_{fB}}{\psi_{sB}},\qquad
\psi_f^*\text{ 中 }i_d^*\text{ 的系数}=\frac{\tfrac32M_fi_{sB}}{\psi_{fB}} .
$$

令两者相等，得 $\psi_{fB}i_{fB}=\frac32\psi_{sB}i_{sB}$；两边乘 $\omega_B$，即 $u_{fB}i_{fB}=S_B$。**转子绕组和定子取同一个功率基准（和同一个时间基准），互感就可逆**，$\frac32$ 被吸收进基准。

**电流基准的具体取法。** 再规定 $i_{fB}$ 是“与 1 个单位定子 $i_d$ 产生同样 d 轴气隙磁链”的励磁电流：$M_fi_{fB}=L_{ad}i_{sB}$，其中 $L_{ad}=L_d-L_l=\frac32L_{md}$ 是电枢反应电感。代入上式，$\psi_d^*$ 中 $i_f^*$ 的系数就是 $L_{ad}/L_{sB}=X_{ad}$。D 绕组同样处理；q 轴的 Q 绕组按 $L_{aq}=L_q-L_l=\frac32L_{mq}$ 取基准，互感为 $X_{aq}=L_{aq}/L_{sB}$。各转子绕组自感的标幺值记为 $X_f,X_D,X_Q$。再假设 f、D 之间的互磁通就是气隙公共磁通（$M_R$ 的标幺值也等于 $X_{ad}$），得到标幺磁链方程：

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
\begin{bmatrix}-i_d\\-i_q\\-i_0\\i_f\\i_D\\i_Q\end{bmatrix},
\qquad X_d=X_l+X_{ad},\ X_q=X_l+X_{aq}.
$$

读法：d 轴三个绕组（定子 d、f、D）两两之间的互感都是 $X_{ad}$，各自的自感 = $X_{ad}$ + 本绕组漏抗。第 15 讲画等值电路就靠这个结构。以下各式都是标幺值，省去星号；电压方程形式不变，若时间仍用秒，$p$ 换成 $\frac1{\omega_B}\frac{\mathrm d}{\mathrm dt}$。

## 4. 暂态电抗与暂态电势（本讲难点）

### 4.1 为什么需要“标准参数”

上面的 $X_f$、$X_D$、$r_f$ 等基本参数描述内部结构，很难直接测量。厂家给出的是**从定子端口看进去的等效电抗和时间常数**：

| 参数 | 水轮机组 | 汽轮机组 |
| --- | --- | --- |
| 同步电抗 $X_d$ | 0.6–1.5 | 1.0–2.3 |
| 暂态电抗 $X'_d$ | 0.2–0.5 | 0.15–0.4 |
| 次暂态电抗 $X''_d$ | 0.15–0.35 | 0.12–0.25 |
| 定子开路时励磁绕组时间常数 $T'_{d0}$ | 1.5–9 s | 3–10 s |

$X_d>X'_d>X''_d$ 分别对应扰动后的稳态、约 1 秒量级（励磁绕组起作用）和最初几十毫秒（阻尼绕组也起作用）。下面先推中间那一个。

### 4.2 直觉：闭合绕组的磁链不能突变

励磁绕组是一个闭合的电感回路，外加励磁电压有限，磁链 $\psi_f$ 只能连续变化。设定子 d 轴电流 $i_d$ 突然增大（电枢反应去磁加强）：为了维持 $\psi_f$ 不变，$i_f$ 会自动增大，抵消一部分去磁。结果是：在突变的瞬间，定子“推开”气隙磁通更费劲，看到的 d 轴电抗比 $X_d$ 小。这个变小了的电抗就是暂态电抗。

### 4.3 推导

暂不计阻尼绕组，d 轴有两个式子：

$$
\psi_d=-X_di_d+X_{ad}i_f,\qquad \psi_f=-X_{ad}i_d+X_fi_f .
$$

目标：用“不能突变的 $\psi_f$”代替“会突变的 $i_f$”。由第二式 $i_f=(\psi_f+X_{ad}i_d)/X_f$，代入第一式：

$$
\psi_d=-X_di_d+\frac{X_{ad}}{X_f}\psi_f+\frac{X_{ad}^2}{X_f}i_d
=-\underbrace{\Big(X_d-\frac{X_{ad}^2}{X_f}\Big)}_{X'_d}i_d+\underbrace{\frac{X_{ad}}{X_f}\psi_f}_{E'_q}.
$$

$$
\boxed{\;\psi_d=-X'_di_d+E'_q,\qquad X'_d=X_d-\frac{X_{ad}^2}{X_f},\qquad E'_q=\frac{X_{ad}}{X_f}\psi_f\;}
$$

**$E'_q$ 叫暂态电势**，它正比于 $\psi_f$，扰动瞬间不能突变。对比**空载电势** $E_q=X_{ad}i_f$：它正比于 $i_f$，可以突变。同一个 $\psi_d$ 有两种写法 $-X_di_d+E_q=-X'_di_d+E'_q$，所以

$$
E_q=E'_q+(X_d-X'_d)i_d .
$$

**$E'_q$ 怎样随时间变化。** 励磁绕组电压方程（时间用秒）$u_f=\frac1{\omega_B}\frac{\mathrm d\psi_f}{\mathrm dt}+r_fi_f$，两边乘 $X_{ad}/r_f$：

$$
\underbrace{\frac{X_{ad}}{r_f}u_f}_{E_{fd}}
=\underbrace{\frac{X_f}{\omega_Br_f}}_{T'_{d0}}\frac{\mathrm d}{\mathrm dt}\underbrace{\Big(\frac{X_{ad}}{X_f}\psi_f\Big)}_{E'_q}+\underbrace{X_{ad}i_f}_{E_q},
\qquad
\boxed{\;T'_{d0}\frac{\mathrm dE'_q}{\mathrm dt}=E_{fd}-E_q\;}
$$

$E_{fd}$ 是励磁电压折算到定子侧的电势，稳态时 $E_q=E_{fd}$；$T'_{d0}$ 是定子开路时励磁绕组自身的 $L/R$ 时间常数。

**数值感觉。** 设 $X_d=1.8$、$X_{ad}=1.65$、$X_f=1.78$：$X'_d=1.8-1.65^2/1.78=0.270$，约为 $X_d$ 的七分之一。$X_{ad}$ 与 $X_f$ 只差一个小漏抗，$X_{ad}^2/X_f$ 几乎抵掉了整个 $X_{ad}$，剩下的大致是定子漏抗加上励磁绕组漏抗的贡献（第 15 讲会精确地写成 $X_l+X_{ad}\parallel X_{fl}$）。

计入 D、Q 阻尼绕组后，把 $\psi_D$、$\psi_Q$ 也看成不能突变，用同样的消元得到次暂态电抗 $X''_d,X''_q$ 和次暂态电势 $E''_q,E''_d$。第 15 讲用等值电路推 $X''_d$。

## 5. 稳定计算用的简化模型

### 5.1 三项通用近似

不计零轴，派克方程有 7 个状态：$\psi_d,\psi_q,\psi_f,\psi_D,\psi_Q,\delta,\omega$。研究秒级的机电暂态时可以：

1. **忽略零轴**：对称运行时零序分量为零。
2. **忽略定子电磁暂态**，令 $p\psi_d=p\psi_q=0$：这部分变化的时间常数只有几十到上百毫秒，保留它就得用很小的积分步长。
3. **速度电势中取 $\omega\approx1$**：转速偏差只有百分之几。

于是定子方程变成代数式 $u_d=-\psi_q-ri_d$，$u_q=\psi_d-ri_q$。完整派克方程留给电磁暂态（第 15 讲）。

### 5.2 三阶模型

不计阻尼绕组：q 轴只剩 $\psi_q=-X_qi_q$，d 轴用 $\psi_d=-X'_di_d+E'_q$。代入上面的代数式（稳定计算习惯用大写字母）：

$$
\begin{aligned}
U_d&=-RI_d+X_qI_q, &U_q&=-RI_q-X'_dI_d+E'_q,\\
T'_{d0}\frac{\mathrm dE'_q}{\mathrm dt}&=E_{fd}-E_q, &E_q&=E'_q+(X_d-X'_d)I_d,\\
\frac{\mathrm d\delta}{\mathrm dt}&=\omega_0(\omega-1), &T_J\frac{\mathrm d\omega}{\mathrm dt}&=P_m-P_e-D(\omega-1).
\end{aligned}
$$

状态是 $E'_q,\delta,\omega$，故称三阶。阻尼项写成 $D(\omega-1)$，作用在转速偏差上；课件 P30 写作 $D\omega$，那里的 $\omega$ 应理解为转速偏差。电磁功率取气隙功率 $P_e=\psi_dI_q-\psi_qI_d$，代入两个磁链式：

$$
P_e=(E'_q-X'_dI_d)I_q+X_qI_qI_d=\big[E'_q+(X_q-X'_d)I_d\big]I_q .
$$

（课件 P30 在此式后还减去 $R(I_d^2+I_q^2)$，那是端口输出功率；转子方程应使用气隙功率，$R$ 很小时两者相差不大。）

### 5.3 一族模型：每级多冻结一个快过程

| 模型 | 状态变量 | 在三项近似之外再作的假设 | 适用场合 |
| --- | --- | --- | --- |
| 五阶 | $E'_q,E''_q,E''_d,\delta,\omega$ | 计入 D、Q 阻尼绕组 | 需要阻尼效应的精细机电暂态 |
| 三阶 | $E'_q,\delta,\omega$ | 忽略阻尼绕组 | 常用暂态稳定计算，可接励磁系统 |
| 二阶 | $\delta,\omega$ | $E'_q$ 恒定（励磁调节大致维持它） | 计入凸极效应的简化分析 |
| 经典 | $\delta,\omega$ | $E'$ 恒定，且令 $X_q=X'_d$ | 手算、首摆稳定的快速判断 |

五阶模型把定子方程换成次暂态形式 $U_d=-RI_d+X''_qI_q+E''_d$、$U_q=-RI_q-X''_dI_d+E''_q$，再增加 $E''_q$、$E''_d$ 两个一阶方程（时间常数为 $T''_{d0}$、$T''_{q0}$，几十毫秒）。课件只列出方程（教材式 (2-1-98)），此处不推导。经典模型的发电机就是恒定电势 $\dot E'$ 串联 $jX'_d$（忽略电阻）：$\dot U_t=\dot E'-jX'_d\dot I$。

**怎么选。** 保留的状态越多，能描述的时间尺度越短。研究首摆（扰动后约 1 s）且励磁变化不大时二阶模型往往够用；研究数秒的摇摆、励磁或阻尼作用，至少要三阶。

## 6. 相量图与功角特性

### 6.1 已知端电压和电流，怎样找到 q 轴

二阶模型稳态（$R=0$）的定子方程：

$$
U_d=X_qI_q,\qquad U_q=-X_dI_d+E_q .
$$

困难在于：测得的是 $\dot U_t$ 和 $\dot I$，要分解成 $I_d,I_q$ 得先知道 d 轴在哪。办法是构造一个**只用已知量、却落在 q 轴上**的辅助量。

在 dq 复平面上（d 为实轴，q 为虚轴），$\dot U_t=U_d+jU_q$，$\dot I=I_d+jI_q$，$\dot E_q=jE_q$。两条方程改写为 $jE_q=jU_q+jX_dI_d$ 和 $0=U_d+jX_q(jI_q)$（第二式就是 $U_d=X_qI_q$）。相加：

$$
\dot E_q=\dot U_t+jX_dI_d+jX_q(jI_q)=\underbrace{\dot U_t+jX_q\dot I}_{\dot E_Q}+j(X_d-X_q)I_d .
$$

最后一步把 $jX_dI_d$ 拆成 $jX_qI_d+j(X_d-X_q)I_d$。左边 $\dot E_q$ 沿 q 轴，右边最后一项也沿 q 轴，所以

$$
\boxed{\;\dot E_Q\triangleq\dot U_t+jX_q\dot I\ \text{ 落在 q 轴上}\;}
$$

算出 $\dot E_Q$，它的方向就是 q 轴，d 轴滞后它 $90^\circ$；再把 $\dot I$ 分解得 $I_d$，最后 $E_q=E_Q+(X_d-X_q)I_d$。隐极机 $X_d=X_q$，直接有 $\dot E_q=\dot U_t+jX_d\dot I$。

### 6.2 单机无穷大系统算例

发电机经变压器和线路接无穷大母线 $\dot U$，外部电抗并入发电机：$X_{d\Sigma}=X_d+X_T+X_L$，$X_{q\Sigma}$、$X'_{d\Sigma}$ 同理。功角 $\delta$ 是 q 轴超前 $\dot U$ 的角度（第 13 讲摇摆方程里的那个 $\delta$）。由几何关系

$$
U_d=U\sin\delta,\quad U_q=U\cos\delta,\qquad I_d=\frac{E_q-U_q}{X_{d\Sigma}}=\frac{E'_q-U_q}{X'_{d\Sigma}},\quad I_q=\frac{U_d}{X_{q\Sigma}} .
$$

**算例（课件之外的补充）。** $X_d=1.0$，$X_q=0.65$，$X'_d=0.3$，$X_T+X_L=0.3$，故 $X_{d\Sigma}=1.3$、$X_{q\Sigma}=0.95$、$X'_{d\Sigma}=0.6$。$\dot U=1\angle0^\circ$，送到母线的功率 $0.8+j0.2$。

1. 电流：$\dot I=\big((0.8+j0.2)/1\big)^*=0.8-j0.2$。
2. 找 q 轴：$\dot E_Q=1+j0.95(0.8-j0.2)=1.19+j0.76$，$E_Q=1.412$，$\delta=\arctan\frac{0.76}{1.19}=32.56^\circ$。
3. 分解：d 轴位于 $\delta-90^\circ$ 方向，把网络坐标的相量换到 dq 坐标要乘 $e^{-j(\delta-90^\circ)}$：$I_d+jI_q=\dot Ie^{-j(\delta-90^\circ)}$，得 $I_d=0.599$、$I_q=0.567$。核对：$I_q=U_d/X_{q\Sigma}=\sin32.56^\circ/0.95=0.567$。
4. 各电势：$E_q=1.412+0.35\times0.599=1.622$；$E'_q=1.622-0.7\times0.599=1.202$；经典模型的 $\dot E'=1+j0.6(0.8-j0.2)=1.12+j0.48$，$E'=1.219$，$\delta'=23.20^\circ$。

![](/obsidian-assets/04cd41b6783c4fa8.svg)

*图 1．算例的相量图（按比例）。$\dot U$ 加上 $jX_{q\Sigma}\dot I$ 到达 $\dot E_Q$，它落在竖直的 q 轴上；沿 q 轴加 $(X_{d\Sigma}-X_{q\Sigma})I_d$ 得 $\dot E_q$，减去 $(X_{d\Sigma}-X'_{d\Sigma})I_d$ 得 $E'_q$。*

### 6.3 功角特性

忽略电阻，送到母线的功率 $P=U_dI_d+U_qI_q$（标幺功率基准已含 $\frac32$，见 3.3 节）。代入上面的 $U_d,U_q,I_d,I_q$：

**$E_q$ 恒定。**

$$
P_{E_q}=U\sin\delta\cdot\frac{E_q-U\cos\delta}{X_{d\Sigma}}+U\cos\delta\cdot\frac{U\sin\delta}{X_{q\Sigma}}
=\frac{E_qU}{X_{d\Sigma}}\sin\delta+\frac{U^2}2\Big(\frac1{X_{q\Sigma}}-\frac1{X_{d\Sigma}}\Big)\sin2\delta .
$$

第二项与励磁无关，叫**磁阻功率**：凸极转子自己倾向于把 d 轴对准磁场。$X_{d\Sigma}>X_{q\Sigma}$ 时它为正，最大功率出现在 $\delta<90^\circ$。

**$E'_q$ 恒定。** 改用 $I_d=(E'_q-U\cos\delta)/X'_{d\Sigma}$：

$$
P_{E'_q}=\frac{E'_qU}{X'_{d\Sigma}}\sin\delta-\frac{U^2}2\,\frac{X_{q\Sigma}-X'_{d\Sigma}}{X_{q\Sigma}X'_{d\Sigma}}\sin2\delta .
$$

通常 $X_{q\Sigma}>X'_{d\Sigma}$，磁阻项为负，最大功率出现在 $\delta>90^\circ$。**隐极机**（$X_d=X_q$）的 $P_{E_q}$ 没有磁阻项，但 $P_{E'_q}$ 仍有，因为 $X_q\ne X'_d$。

**$E'$ 恒定（经典模型）。** $P_{E'}=\frac{E'U}{X'_{d\Sigma}}\sin\delta'$，最大值在 $\delta'=90^\circ$。$\delta'$ 是 $\dot E'$ 超前 $\dot U$ 的角度，不是转子角 $\delta$；经典模型把 $\delta'$ 当作转子角代入摇摆方程，这又是一层近似。

![](/obsidian-assets/d23d0d29c6ebc026.svg)

*图 2．用算例的电势画出三条功角特性。三条曲线在各自的初始角处都给出 $P_0=0.8$（竖虚线 $\delta_0=32.56^\circ$、$\delta'_0=23.20^\circ$）。*

**用哪一条。** 算例中，按 $E_q$ 恒定最大功率只有 1.28，按 $E'_q$ 恒定可达 2.09。扰动后的短时间内励磁绕组磁链来不及变（再加上励磁调节的作用），保持不变的是 $E'_q$，所以**暂态稳定用 $E'_q$（或 $E'$）恒定的曲线**；$E_q$ 恒定对应励磁电流不变，适用于无励磁调节的静态稳定分析。

**无功。** 从电势 $\dot E_q$ 处看发出 $Q_{E_q}=\frac{E_q^2}{X_{d\Sigma}}-\frac{E_qU}{X_{d\Sigma}}\cos\delta$（隐极机）；母线收到的少了电抗上消耗的 $I^2X_{d\Sigma}$，为 $\frac{E_qU}{X_{d\Sigma}}\cos\delta-\frac{U^2}{X_{d\Sigma}}$。

### 6.4 其他元件

稳定计算中，变压器忽略励磁支路，只剩串联电抗；线路忽略对地导纳和电阻，只剩串联电抗；负荷常用静态模型 $P=P_0(a_pU^2+b_pU+c_p)(1+d_p\Delta f)$（无功类似），$a,b,c$ 为恒阻抗、恒电流、恒功率成分的比例；恒阻抗负荷可以直接并入网络导纳矩阵。经电力电子接口并网的风电、光伏没有转子磁链和机械惯量决定的动态，需要另行建模。

## 7. 本讲要点

| 结论 | 易错条件 |
| --- | --- |
| 派克变换 = 合成空间矢量 + 旋转到转子坐标；正序在 dq 中为常数 | 负序在 dq 中是 $2\omega$ 交变量；$\cos(-\omega t)$ 型写法可能仍是正序 |
| $p=\frac32(u_di_d+u_qi_q)+3u_0i_0$ | 经典变换保持幅值，不保持功率 |
| $u_d=p\psi_d-\omega\psi_q-ri_d$，$u_q=p\psi_q+\omega\psi_d-ri_q$ | 速度电势来自 $C^{-1}$ 本身随时间变化 |
| $L_d=L_l+\frac32L_{md}$，$L_q=L_l+\frac32L_{mq}$，$L_0=L_l$ | 名义值互感 $M_f$ 与 $\frac32M_f$ 不对称；转子取同一功率基准后可逆 |
| $X'_d=X_d-X_{ad}^2/X_f$，$E'_q\propto\psi_f$，$T'_{d0}\dot E'_q=E_{fd}-E_q$ | $E'_q$ 不能突变，$E_q$ 可以 |
| $\dot E_Q=\dot U+jX_{q\Sigma}\dot I$ 指出 q 轴 | $\dot E_Q$ 只是辅助量，$E_q$ 还要加 $(X_{d\Sigma}-X_{q\Sigma})I_d$ |
| $E_q$ 恒定：凸极机 $P_{\max}$ 在 $\delta<90^\circ$；$E'_q$ 恒定：在 $\delta>90^\circ$ | 隐极机 $P_{E'_q}$ 仍有磁阻项；经典模型的 $\delta'\ne\delta$ |

## 8. 自测

1. 三相电流 $i_a=\cos\omega t$，$i_b=\cos(\omega t+120^\circ)$，$i_c=\cos(\omega t-120^\circ)$，转子 $\theta_a=\omega t$。求 $i_d,i_q$，并说明为什么不是常数。
2. 若改用正交变换 $C_m$（系数 $\sqrt{2/3}$），$\psi_d$ 中 $i_f$ 的系数和 $\psi_f$ 中 $i_d$ 的系数各是多少？
3. 某机 $X_d=1.8$、$X_{ad}=1.65$、$X_f=1.78$，励磁绕组标幺电阻 $r_f=0.0012$，$f_B=50$ Hz。求 $X'_d$ 和 $T'_{d0}$。
4. 隐极机 $X_d=X_q=1.2$、$X'_d=0.3$，经外部电抗 0.3 接无穷大母线 $U=1$，输送 $P_0=1.0$、$Q_0=0$。求 $\delta$、$E_q$、$E'_q$。按 $E'_q$ 恒定，最大功率出现在 $90^\circ$ 吗？
5. 有人说：“故障后 0.2 秒内转子还没怎么动，所以用 $E_q$ 恒定的功角特性判断首摆最合适。”错在哪里？

**答案**

1. 这是负序（b 相超前 a 相）。由 1.3 节取 $\theta_0=0$：$i_d=\cos2\omega t$，$i_q=-\sin2\omega t$。负序磁场与转子反向旋转，相对速度 $2\omega$。
2. 都是 $\sqrt{3/2}M_f$。$C_m$ 第一行是 $\sqrt{2/3}\cos\theta_k$，$\psi_d$ 中的系数为 $\sqrt{2/3}\cdot\frac32M_f$；$C_m^{-1}=C_m^{\mathsf T}$，另一方向是 $\sum_kM_f\cos\theta_k\cdot\sqrt{2/3}\cos\theta_k$，结果相同。正交变换下互感自然对称。
3. $X'_d=1.8-1.65^2/1.78=0.270$。$T'_{d0}=X_f/(\omega_Br_f)=1.78/(314.16\times0.0012)=4.72$ s。
4. $\dot I=1$，$X_{d\Sigma}=X_{q\Sigma}=1.5$，$X'_{d\Sigma}=0.6$。$\dot E_q=1+j1.5=1.803\angle56.31^\circ$，$\delta=56.31^\circ$，$E_q=1.803$。$I_d=\sin\delta=0.832$，$E'_q=1.803-0.9\times0.832=1.054$。$P_{E'_q}$ 含 $-\frac12\cdot\frac{1.5-0.6}{1.5\times0.6}\sin2\delta=-0.5\sin2\delta$，最大值在 $\delta>90^\circ$。代入 $\delta_0$ 核对：$\frac{1.054}{0.6}\sin56.31^\circ-0.5\sin112.62^\circ=1.462-0.462=1.000$。
5. 首摆期间近似不变的是励磁绕组磁链，即 $E'_q$；$i_f$ 会随定子电流突变，$E_q$ 不是常数。用 $E_q$ 恒定的曲线会把最大功率估得过低（算例中 1.28 对 2.09），结论过于保守。

## 课件与相关笔记

依据课程文件《暂态02-EN 同步发电机的派克方程模型及模型简化》，48 页。P2–13 派克变换；P14–21 派克方程；P22–26 标幺方程与发电机参数；P27–34 简化模型；P35–45 相量图与功角特性；P46–47 其他元件。

- 上一讲：[[电力系统分析-第13讲-暂态分析概述与同步发电机模型-pwrtr01|暂态分析概述与同步发电机模型]]
- 下一讲：[[电力系统分析-第15讲-同步发电机机端三相短路分析-pwrtr03|同步发电机机端三相短路分析]]
- 标幺制基础：[[电力系统分析-第2章-第5讲-标幺制与等值电路-pwr2l05|标幺制与等值电路]]
