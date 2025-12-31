# Random Matrix Theory – Exam Cheat Sheet

## Definitions & Ensembles

### **Classical Gaussian Ensembles**

**Dyson Index $\beta$:**
- **GOE** (Gaussian Orthogonal Ensemble): $\beta = 1$ (real symmetric)
- **GUE** (Gaussian Unitary Ensemble): $\beta = 2$ (complex Hermitian)
- **GSE** (Gaussian Symplectic Ensemble): $\beta = 4$ (quaternionic self-dual)

**Joint Probability Density Function (JPDF) for Eigenvalues:**

$$
P(\lambda_1, \dots, \lambda_N) \propto \prod_{i<j} |\lambda_i - \lambda_j|^\beta \exp\left(-\frac{1}{2}\sum_{i=1}^N \lambda_i^2\right)
$$

- **Vandermonde determinant:** $\Delta(\lambda) = \prod_{i<j} (\lambda_i - \lambda_j)$
- Repulsion term: $|\Delta(\lambda)|^\beta$ enforces level repulsion
- Gaussian weight: $e^{-\sum \lambda_i^2/2}$ confines eigenvalues

---

## Global Laws

### **Wigner's Semicircle Law**

For $N \times N$ symmetric/Hermitian matrices with i.i.d. entries (mean 0, variance $\sigma^2$):

**Eigenvalue Density (scaled limit $N \to \infty$):**

$$
\rho_{sc}(x) = \frac{1}{2\pi\sigma^2} \sqrt{4\sigma^2 - x^2} \cdot \mathbb{1}_{|x| \leq 2\sigma}
$$

- **Support:** $[-2\sigma, 2\sigma]$
- **Normalization:** $\int_{-2\sigma}^{2\sigma} \rho_{sc}(x) \, dx = 1$
- **Scaling:** Eigenvalues scale as $\lambda_i / \sqrt{N}$ in limit

**For GUE (standard scaling $\sigma^2 = 1/2$):**

$$
\rho_{sc}(x) = \frac{1}{\pi}\sqrt{2 - x^2}, \quad |x| \leq \sqrt{2}
$$

---

### **Marchenko-Pastur Law**

For **Wishart matrices** $W = \frac{1}{M} X X^*$ where $X$ is $N \times M$ with i.i.d. entries:

**Aspect Ratio:** $c = N/M$ (assume $c \leq 1$ for convention)

**Eigenvalue Density ($M, N \to \infty$, $c$ fixed):**

$$
\rho_{MP}(x) = \frac{1}{2\pi x} \sqrt{(\lambda_+ - x)(x - \lambda_-)} \cdot \mathbb{1}_{\lambda_- \leq x \leq \lambda_+}
$$

where

$$
\lambda_\pm = (1 \pm \sqrt{c})^2
$$

- **Support:** $[(1-\sqrt{c})^2, (1+\sqrt{c})^2]$
- **Special case ($c = 1$):** $\lambda_- = 0$, $\lambda_+ = 4$
- **Normalization:** $\int \rho_{MP}(x) \, dx = 1$

---

## Local Statistics

### **Correlation Functions**

**$n$-Point Correlation Function:**

$$
R_n(x_1, \dots, x_n) = \frac{N!}{(N-n)!} \int P(\lambda_1, \dots, \lambda_N) \prod_{j=n+1}^N d\lambda_j
$$

**Two-Point Kernel (GUE):**

$$
K_N(x, y) = \sum_{k=0}^{N-1} \psi_k(x) \psi_k(y)
$$

where $\psi_k$ are normalized eigenfunctions of the Gaussian weight.

---

### **Sine Kernel (Bulk Universality)**

In the **bulk** of the spectrum, after rescaling $x \to x/(\rho N)$ where $\rho$ is local density:

$$
K_{bulk}(x, y) = \frac{\sin[\pi(x-y)]}{\pi(x-y)} = \text{sinc}[\pi(x-y)]
$$

**Gap Probability (no eigenvalues in interval):**

$$
E_2(s) = \det(I - K_{sine}|_{[0,s]})
$$

**Nearest-neighbor spacing distribution (GUE):**

$$
p(s) \sim s \, e^{-\frac{\pi}{4}s^2} \quad \text{(Wigner surmise)}
$$

---

### **Tracy-Widom Distribution (Edge Universality)**

**Soft edge scaling:** Largest eigenvalue $\lambda_{max}$ near edge $E$ (e.g., $E = 2$ for GUE with $\sigma^2 = 1/2$):

$$
\text{Pr}\left(\frac{\lambda_{max} - E}{N^{-2/3}} \leq s\right) \xrightarrow{N \to \infty} F_\beta(s)
$$

**Tracy-Widom Distributions:**
- $F_1$: GOE ($\beta = 1$)
- $F_2$: GUE ($\beta = 2$)
- $F_4$: GSE ($\beta = 4$)

**$F_2$ via Painlevé II:**

$$
F_2(s) = \exp\left(-\int_s^\infty (x-s)q^2(x) \, dx\right)
$$

where $q(x)$ solves $q''(x) = 2q^3(x) + xq(x)$ with $q(x) \sim \text{Ai}(x)$ as $x \to \infty$.

**Airy Kernel:**

$$
K_{Airy}(x, y) = \frac{\text{Ai}(x)\text{Ai}'(y) - \text{Ai}'(x)\text{Ai}(y)}{x - y}
$$

---

## Key Transforms & Techniques

### **Stieltjes Transform (Resolvent)**

**Definition:**

$$
m(z) = \int_{-\infty}^\infty \frac{\rho(\lambda)}{\lambda - z} \, d\lambda = \mathbb{E}\left[\text{Tr}\frac{1}{\lambda - z}\right]
$$

where $z \in \mathbb{C} \setminus \mathbb{R}$ (or $\text{Im}(z) > 0$).

**Inversion Formula:**

$$
\rho(\lambda) = -\frac{1}{\pi} \lim_{\epsilon \to 0^+} \text{Im} \, m(\lambda + i\epsilon)
$$

**Alternate form:**

$$
\rho(\lambda) = \frac{1}{\pi} \lim_{\epsilon \to 0^+} \text{Im} \, m(\lambda - i\epsilon)
$$

**For Wigner Semicircle (GUE):**

$$
m(z) = \frac{z - \sqrt{z^2 - 2}}{1}
$$

---

### **Method of Moments**

**$k$-th moment of eigenvalue distribution:**

$$
\mu_k = \frac{1}{N}\mathbb{E}[\text{Tr}(A^k)] = \int \lambda^k \rho(\lambda) \, d\lambda
$$

- **Catalan numbers** arise in GUE moments: $\mu_{2k} = C_k = \frac{1}{k+1}\binom{2k}{k}$
- Use combinatorial methods (non-crossing pairings) to compute

---

### **Coulomb Gas Analogy**

**Effective Hamiltonian:**

$$
H(\lambda_1, \dots, \lambda_N) = -\beta \sum_{i<j} \log|\lambda_i - \lambda_j| + \sum_{i=1}^N V(\lambda_i)
$$

- **Logarithmic repulsion:** Eigenvalues behave as 2D Coulomb charges
- **External potential:** $V(\lambda) = \lambda^2/2$ for Gaussian ensembles
- **Temperature:** $T = 1/\beta$

**Free Energy:**

$$
F = -\frac{1}{\beta}\log Z, \quad Z = \int \prod_i d\lambda_i \, e^{-\beta H}
$$

---

## Important Identities & Facts

**Level Spacing:**
- **Poisson (random):** $p(s) = e^{-s}$ (uncorrelated)
- **Wigner-Dyson (RMT):** $p(s) \sim s^\beta e^{-const \cdot s^2}$ (repulsion)

**Dyson's Threefold Way:** Only $\beta = 1, 2, 4$ for classical compact groups (Wigner-Dyson classes)

**Universal Class:**
- Bulk: Sine kernel (all $\beta$)
- Edge: Tracy-Widom (all $\beta$)
- Universality extends beyond Gaussian ensembles (Wigner matrices, etc.)

**Eigenvalue Rigidity:**
- **Number variance:** $\Sigma^2(L) \sim \frac{\beta}{2\pi^2}\log L$ in bulk (GUE)

---

## Quick Reference Formulae

| **Ensemble** | **$\beta$** | **Symmetry** | **Random Matrix Group** |
|--------------|-------------|--------------|-------------------------|
| GOE          | 1           | Real symmetric | $O(N)$ |
| GUE          | 2           | Hermitian    | $U(N)$ |
| GSE          | 4           | Symplectic   | $USp(2N)$ |

**Wigner Semicircle (standard):** $\rho(x) = \frac{1}{\pi}\sqrt{2-x^2}$, support $[-\sqrt{2}, \sqrt{2}]$

**Marchenko-Pastur ($c=1$):** $\rho(x) = \frac{1}{2\pi x}\sqrt{4x}$, support $[0, 4]$

**Tracy-Widom mean/variance (GUE, $F_2$):**
- $\mathbb{E}[s] \approx -1.771$
- $\text{Var}(s) \approx 0.8131$

---

**End of Cheat Sheet**
