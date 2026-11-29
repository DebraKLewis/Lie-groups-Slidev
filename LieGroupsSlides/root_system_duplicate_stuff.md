<!--
## $\mathfrak{g}$ semisimple $\ \ \Longrightarrow \ \ \exists \ {}$ compact group with Lie algebra $\mathfrak{g}$

We've showed that 
- $\ \ \fg$ semisimple $\quad \Longrightarrow \quad \fg\ {}$ is the Lie algebra of $\ \text{Aut}(\fg)$

- $\ \ \text{Aut}(\fg)\ {}$ is a closed Lie subgroup of $\ GL(\fg)$. 

Lie's Theorems guarantee existence of a connected Lie group $G$ with algebra $\fg$.

$\Ad(G)\ {}$ is the connected component of $\ \text{Aut}(\fg)\ {}$ containing the identity so it suffices to show that $\Ad(G)$ is compact.

***Claim:*** $\kappa_\fg$ is invariant w.r.t. inner automorphisms $\ \Ad_g, \ g \in G. \ {}$

---

$$\eqa{
\Ad_g(\ad_\xi(\eta)) &= \Ad_g([\xi, \eta]) \\
&= [\Ad_g(\xi), \Ad_g(\eta)]) \\
&= \ad_{\Ad_g(\xi)}(\Ad_g(\eta))
}
$$
$\forall \ \xi, \eta \in \fg$, i.e. 
$$
\ad_{\Ad_g(\xi)}\, \Ad_g  = \Ad_g \,\ad_\xi. 
$$

Equivalently, 
$$\ad_{\Ad_g(\xi)}  = \Ad_g \, \ad_\xi \, \Ad_{g^{-1}}, \ {}$$ 
and hence
$$\eqa{
\kappa_\fg(\Ad_g(\xi), \Ad_g(\eta)) &= \tr(\ad_{\Ad_g(\xi)}\, \ad_{\Ad_g(\eta)}) \\
&= \tr(\Ad_g \,\ad_\xi \,\Ad_{g^{-1}} \,\Ad_g \,\ad_\eta\, \Ad_{g^{-1}}) \\
%&= \tr (\ad_\xi \,\ad_\eta) \\
&= \kappa_\fg(\xi, \eta).
}
$$

---

Negative-definiteness of $\ \kappa_\fg \ \Longrightarrow \ - \kappa_\fg\ {}$ is an $\Ad(G)$-invariant inner product on $\fg,\ {}$ so 
$$
\Ad(G) \subseteq O(\fg),
$$
the group of orthogonal transformations of $\fg$. 

Since $\ \text{Aut}(\fg)\ {}$ is closed in $\ GL(\fg), \ {}$ and $\ \Ad(G) \, {}$ is a  connected component of $\, \text{Aut}(\fg),$ compactness of $\ \Ad(G)\ {}$ follows from that of $\ O(\fg). \ {}$ 

---

*Sidebar:* $O(\fg)$ is compact.

A choice of orthonormal basis for $\fg$ determines an isomorphism of $\ O(\fg)\ {}$ with $\ O(n, \R), \ {}$ where $n = \text{dim} \, \fg$.

$O(n, \R)\ {}$ is the preimage of $\ \idm_{\!n}\ {}$ w.r.t. $\ A \mapsto A^TA, \ {}$  so  $O(n, \R)\ {}$ is closed.

$A \in O(n, \R) \ {}$ satisfies 
$$\eqa{|A|^2 &= \textstyle{\sum_{j, k = 1}^\ell } a_{jk}^2 \\
&= \tr{A^T A} \\
&= \tr(\idm_{\!n}) \\
&= n,
}
$$
where $|A|$ is the usual norm on $\ gl(n, \R) \approx \R^{n \times n}$, so $\ O(n, \R)\ {}$ is bounded, 
$\Longrightarrow \ O(n, \R)\ {}$ is  compact. 

---

## Generalized Jordan decomposition

Let $\fg$ be a complex semisimple Lie algebra, and $\, \xi \in \fg$.

The generalized eigenspace decomposition of $\fg$ w.r.t. $\ad_\xi$ is
$$
\fg = \oplus_{λ ∈ \Lambda(\xi)} \fg_λ,
$$
where $\ \Lambda(\xi)\ {}$ is the set of eigenvalues of $\ \ad_\xi, \ {}$ and
$$
\setdef {\fg_λ} \eta \fg {(\ad_\xi − λ \, \text{id}_\fg)^n(\eta) = 0} \quad \text{for some}\ n \in \N.
$$
$~$
***Claim***: $\lambda, \mu \in \Lambda(\xi) \ \Longrightarrow$ 
$$
[\fg_λ, \fg_µ] ⊆ \fg_{λ+µ}.
$$

*Verify:*  $\, \ad_\xi \in \derg \quad \Longrightarrow$
$$
(\ad_\xi − (λ + µ) \text{id}_\fg)[\eta, \zeta] = [\ad_\xi(\eta) − λ \, \eta, \zeta] + [\eta,\ad_\xi(\zeta) − µ \, \zeta].
$$

---

Repeated application of $\ \ad_\xi − (λ + µ) \text{id}_\fg\ {}$ yields
$$
(\ad_\xi − (λ + µ) \text{id}_\fg)^n[\eta, \zeta] 
= \sum_{k = 0}^n \begin{pmatrix}n \\ k \end{pmatrix} 
[(\ad_\xi − λ \, \text{id}_\fg)^k \eta, (\ad_\xi − µ\,\text{id}_\fg)^{n - k}\zeta].
$$

$\eta ∈ \fg_λ \ {}$ and $\ \zeta ∈ \fg_µ \ \Longrightarrow$ 
$$
(\ad_\xi − λ − µ)^n[\eta, \zeta] = 0 
\qquad \text{if} \qquad n > \text{dim} \, \fg_λ + \text{dim} \, \fg_µ,
$$
so $\ [\eta, \zeta] \in\fg_{λ+µ}$.
$~$
***Claim***: $\exists \ \xi_s, \xi_n \in \fg\ {}$ such that the semisimple and nilpotent components of the Jordan decomposition of $\,\ad_\xi \, {}$ satisfy
$$
 (\ad_\xi)_s = \ad_{\xi_s} \sands (\ad_\xi)_n = \ad_{\xi_n}.
 $$

*Verify:* Since $\ (\ad_\xi)_s \ {}$ is the diagonalizable component of $\ \ad_\xi$,
$$
(\ad_\xi)_s|_{\fg_λ}= λ \, \text{id}_{\fg_λ} \qquad \forall \ \lambda \in \Lambda(\xi). 
$$

---

Consider $\ \eta ∈ \fg_λ\ {}$ and $\ \zeta ∈ \fg_µ$.

$[\eta, \zeta] ∈ \fg_{λ+µ} \quad \Longrightarrow$
$$\eqa{
(\ad_\xi)_s([\eta, \zeta]) &= (λ + µ) [\eta, \zeta] \\
&= [λ\,\eta, \zeta] + [\eta, µ\,\zeta] \\
&= [(\ad_\xi)_s(\eta), \zeta] + [\eta, (\ad_\xi)_s(\zeta)]
}
$$
Linearity of $\ (\ad_\xi)_s \ \Longrightarrow$ 
$$
(\ad_\xi)_s ∈ \derg = \ad(\fg).
$$
$~$
Semisimplicity of $\fg \ \Longrightarrow \ \derg = \ad(\fg).\ {}$ 
$~$
Let $\xi_s$ be such that $\ ((\ad_\xi)_s = \ad_{\xi_s}$ and set 
$$
\xi_n = \xi - \xi_s.
$$

---

Uniqueness of $\xi_s$ and $\xi_n$ follows from uniqueness of the Jordan decomposition, since
$$
%\xi_s + \xi_n = \xi_s′ + \xi_n′
\ad_{\xi_s} = (\ad_\xi)_s = \ad_{\xi_s'}
\quad \Longrightarrow \quad
\xi_s - \xi_s' \in \ker{\ad} = \fz(\fg),
$$
and semisimplicity of $\ \fg \Longrightarrow \fz(\fg) = \triv.$
$~$
Note that
$$\eqa{
  \ad_\xi(\eta) = 0 \ &\Longrightarrow \ \eta \in \fg_0 \\
 &\Longrightarrow \  (\ad_\xi)_s (\eta) = 0,
}
$$
and hence
$$
(\ad_\xi)_n (\eta) = \ad_{\xi - \xi_s}(\eta) = \ad_\xi(\eta) - (\ad_\xi)_s (\eta) = 0.
$$

The block structure of $\ad_\xi \ \Longrightarrow \ {}$
$$
\ad_{[\xi_s, \xi_n]} = [\ad_{\xi_s}, \ad_{\xi_n}] = 0, \qquad
\text{and hence} \qquad  [\xi_s, \xi_n] = 0.
$$

-->

<!--


## Recap: Toral subalgebras

A subalgebra $\ft$ of $\fg$ is *toral* if $\ft$ is abelian and all elements of $\ft$ are semisimple. 

Commuting semisimple elements can be diagonalized simultaneously. 

$~$
A *Cartan subalgebra* is a self-normalizing nilpotent subalgebra.
$~$
In the context of finite-dimensional semisimple Lie algebras over $\C$, Cartan subalgebras are the same thing as maximal toral subalgebras.
$~$
***"Canonical" example:*** $\fg = \mathfrak{sl}(n, \C). \ {}$  

The subalgebra  $\ \ft\ {}$ of diagonal traceless matrices is toral.
$~$

---

## Roots and root spaces

A *root* $\alpha$ of a Cartan subalgebra $\fh$ of $\fg$ is a nonzero element of $\, \fh^*\, {}$ with nontrivial *root space* 
$$
\fg_\alpha := \cap_{\zeta \in \fh} \ker \, S_\alpha(\zeta), \qquad \text{where} \qquad S_\alpha(\zeta) := \ad_\zeta -  \alpha(\zeta) \idm_{\!\fg}.
%\setdef{\fg_\alpha} \xi \fg {\ad_\zeta(\xi) = \alpha(\zeta) \, \xi \ \ \forall \ \zeta \in \fh}.
$$
$~$
If $\Phi$ denotes the set of roots of $\fg$ w.r.t. $\fh$, the *root space decomposition of $\fg$ w.r.t. $\fh$* is 
$$
\fg = \fh \oplus \bigoplus_{\alpha \in \Phi} \fg_\alpha.
$$
$~$
The set $\Phi$ of all roots forms the *root system*.
$~$
A partial list of properties of $\Phi$ is given on the next two slides.

---

- $\ \text{span}\, \Phi = \fh^*$ 
- $\ [\fg_α, \fg_β] ⊆ \fg_{α+β}$
- $\ α + β \neq 0\ \Longrightarrow \  \fg_α\ {}$ and $\ \fg_β\ {}$ are orthogonal w.r.t. the Killing form $\kappa$ of $\fg$
- $\ \alpha \in \Phi \quad \Longrightarrow \quad - \alpha \in \Phi$
- $\ \kappa\ {}$ induces nondegenerate pairings $\ \fg_α ⊗ \fg_{−α} → \C$
- The restriction $\ \kappa|_{\fh}\ {}$ is nondegenerate; $\fh \, {}$ is reductive
- $\ \alpha \in \Phi$, $\xi\in \fg_\alpha$, $\eta \in \fg_{-\alpha} \ \ \Longrightarrow$
$$
[\xi, \eta] = \kappa(\xi, \eta) \alpha^\sharp, \phantom{X_{\int_\int}}
$$
$\qquad{}$where $\ \kappa(\alpha^\sharp, \zeta) = \alpha(\zeta) \quad \forall \ \zeta \in \fh$
- $\ \ \alpha(\alpha^\sharp) \neq 0 \qquad \forall \ \alpha \in \Phi$

---

Given $\alpha \in \Phi$ and $\xi \in \fg_\alpha, \ \ \exists \ \ \eta \in \fg_{-\alpha}\ {}$ such that 
$$h_\alpha := [\xi, \eta] = \kappa(\xi, \eta) \alpha^\sharp = \frac 2 {\alpha(\alpha^\sharp)} \alpha^\sharp.$$
$~$
$\ \xi, \eta, h_\alpha$ determine a 3D simple subalgebra of $\fg$ isomorphic to $\mathfrak{sl}(2, \C)$, with
$$
\xi \mapsto e = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \qquad \eta \mapsto f = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix} , \sands h_\alpha \mapsto h = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix},
$$
and
$$
[e,f] = h, \qquad [h,e] = 2e, \sands [h,f] = −2f.
$$


---

## Recap from earlier this quarter: Irreducible representations of $\fg = \mathfrak{sl}(2, \mathbb{C})$

$\fg$-modules are completely reducible, so it suffices to consider the irreducible submodules.
$~$
Given a $\fg$-module $V$, let $\Lambda_V$ denote the set of eigenvalues of $\rho(h)$.

Elements of $\Lambda_V$ are called *weights*.
$~$
Given $λ \in \Lambda_V$, let $V[λ] ⊂ V$ denote the eigenspace of $λ$.
$~$

If $V$ is a finite-dimensional $\fg$-module, then
$$
V= \oplus_{λ \in \Lambda_V} V[λ] .
$$
$~$
This decomposition is called the *weight decomposition of* $V$.
$~$
$~$
$~$
$~$

---

A *highest weight of* $V$ is a weight $\tilde λ$ satisfying
$$\text{re} \, \tilde λ = \textstyle{\max_{λ \in \Lambda_V}} \ \text{re} \, λ. 
$$ 
$~$
A vector in $V[λ]$ is called a *vector of weight* $λ$. 
$~$
If $\lambda$ is a highest weight, then vectors in $V[λ]$ are *highest weight vectors*.
$~$
$~$
$~$
$~$
$~$
$~$

---

***Very important example:*** $\ V = (\fg, \ad)$ 

$\ad_h$ has eigenvalues $-2, 0, 2$, with associated eigenspaces
$$
\eqa{
\fg[-2] &= \span f,\phantom{X_{\int_\int}} \\
\fg[0] &= \span h, \phantom{X_{\int_\int}}\\
\fg[2] &= \span e.\phantom{X_{\int_\int}}
}
$$

$\Lambda_{(\fg, \ad)} = \{-2, 0, 2 \}, \ {}$ the highest weight is $2$, and the highest weight vectors are rescalings of $e$. 

If $v$ is a vector of weight $λ \ {}$ of a $\fg$-module $V, \ {}$ then
$$\eqa{
(he) \cdot v &= ([h, e] + e h) \cdot v \\
&= 2e \cdot v + e \cdot (λv)\\
&= (λ + 2)e \cdot v
}$$

---

and
$$
\eqa{
(hf) \cdot v &= ([h, f] + f h) \cdot v \\
&= - 2f \cdot v + f \cdot (λv)\\
&= (λ - 2)f  \cdot v
}$$
$\Longrightarrow$
$$
e \cdot V[λ] ⊂ V [λ + 2] 
\sands
f \cdot V [λ] ⊂ V [λ − 2].
$$

$~$
Let $v ∈ V[λ]$ be a highest weight vector, and define
$$
v^k : = \frac {f^k}{k!} \cdot v \qquad \quad k≥0.
$$
$~$


---

- $f \cdot v^k = (k + 1)v^{k+1}$
- $h \cdot v^k =(λ−2k)v^k$
- $e \cdot v = 0, \ {}$ and $\ e \cdot v^k =(λ−k+1)v^{k−1} \qquad \quad \forall \ k >0$.

$~$

A finite-dimensional complex $\mathfrak{sl}(2, \C)$-module has a weight decomposition with integer weights:
$$
V= \bigoplus_{n∈\Z} V[n].
$$ 
The maps 
$$e^n : V [n] → V [−n] \sands f^n : V [−n] → V [n]
$$ 
are isomorphisms.

---

### Constructing irreducible $\fg$-modules with highest weight $n \in \N$

We can use these relationships to construct a family of irreducible $\fg$-modules. 
$~$
Given $n \in \N$, let $V_n$ denote the vector space with basis $\{ v^0, v^1, \ldots, v^n \}$, and define an action of $\fg$ on $V$ by
$$
\eqa{
h \cdot v^k & =(n−2k) v^k \\
f \cdot v^k &=(k+1)v^{k+1} \qquad 0 \leq k<n \\ 
f \cdot v^n &=0 = e \cdot v^0\\
e \cdot v^k &= (n+1−k)v^{k−1} \qquad 0 < k \leq n.
}
$$
$~$
This action makes $V_n$ an irreducible $\fg$-module with highest weight $n$.
$~$
$~$


---

### $\fg$-modules of semisimple complex Lie algebras

We can apply the constructions and results for [irreducible $\mathfrak{sl}(2, \mathbb{C})$-modules](irreducible-sl2C-modules) to the subalgebras $\mathfrak{sl}(2, \C)_α$.

$$
V = \C \, h_\alpha ⊕ \bigoplus_{k \in \Z, k \neq 0} \!\!\fg_{k\, \alpha} \phantom{|^{\int^\int}_{\int_\int}}
$$
is an irreducible representation of $\mathfrak{sl}(2, \C)_α$, with weight decomposition
$$
V[k] = \left \{ \begin{align} 0 \ \ & \quad k \ \text{odd} \\
\fg_{k \, \alpha} & \quad k \ \text{even} \end{align} \right. \phantom{|_{\int_\int}}
$$
$~$
$V[0] = \text{span}\{ h_\alpha \}$ is 1D, so $V$ is irreducible. 

(See, e.g., Kirillov for proof.)
$~$

---

***More root relationships:***  
- $\ \ \alpha, \beta \in \Phi \quad \Longrightarrow \quad \beta(h_\alpha) \in \Z$.

- $\ \ W_\alpha: \fh^* \to \fh^*$ given by
$$
W_\alpha(\mu) := \mu - 2 \, \mu(h_\alpha) \alpha
$$
$\qquad{}$ is a reflection, and takes roots to roots.

In particular, $\alpha \in \Phi \quad \Longrightarrow \quad - \alpha = W_\alpha(\alpha) \in \Phi$.

$~$
*Verify:* $\fg$ is a representation of $\mathfrak{sl}(2, \C)_α$.

$$\xi \in \fg_\beta \quad \Longrightarrow \quad \ad_{h_\alpha}(\xi) = \beta({h_\alpha}) \xi,$$
so $\beta({h_\alpha})$ is a weight (AKA eigenvalue) of $\ad_{h_\alpha}$.

---

The weights of finite dimensional $\mathfrak{sl}(2, \C)$-modules are integers.

Elements of $\fg_β$ have weight $n = \beta({h_\alpha})$. 

Case 1.  $\ \ n > 0.$ 

$f^n$ acts as an isomorphism between $V[n], \ {}$ the space of vectors of weight $n$, to $V[-n]$, so if  $\eta \in \mathfrak{sl}(2, \C)_α$ 
corresponds to $f$, then $\eta^n$ takes nonzero elements of $\fg_\beta$ to nonzero elements of $\fg_{\beta - n \alpha}$.

$\Longrightarrow \ \phi_\alpha(\beta) = β − nα \in \Phi$.

Case 2.  $\ \ n < 0.$ 

$\esl^{-n}$ maps $V[-n]$ to $V[n]$;  use $\xi$, corresponding to $e$, in place of $\eta$.

---

***Two more facts about roots***

- $α \in \Phi$ and $s \, \alpha \in \Phi \quad \Longrightarrow \quad s = \pm 1$.

- $α, β \in \Phi$ and  $β \neq ±α \quad \Longrightarrow \quad$ 
$$\bigoplus_{n \in \Z} \fg_{\beta + n \alpha}
$$
$\qquad{}$is an irreducible representation of $\mathfrak{sl}(2, \C)_α$.
$~$
*Verify first claim (sketchy):*

A few slides back, we defined the irreducible representation
$$
V = \C \, h_\alpha ⊕ \bigoplus_{k \in \Z, k \neq 0} \!\!\fg_{k\, \alpha}. \phantom{|^{\int^\int}_{\int_\int}}
$$

---

$$
V[2] = \fg_α = \C\ \xi, 
$$
where $\xi \in \mathfrak{sl}(2, \C)_α$ corresponds to $e \in \mathfrak{sl}(2, \C)$. 

$\Longrightarrow \quad \ad_\xi : \fg_α → \fg_{2α}\ {}$ is zero. 
$~$
In an  irreducible representation, $\ker\ e$ is the highest weight subspace, so the highest weight of $V$ is $2$.

Hence
$$
V = \fg_{−α} ⊕ \C \, h_α ⊕ \fg_α, 
$$
so the only integer multiples of α that are roots are $±α$. 
$~$
(See your preferred text for complete proofs.)

$~$
$~$
$~$
$~$
$~$

---

### Abstract root systems

If $\bbE$ is a Euclidean space, and $R$ is a finite set of vectors in $\bbE$ satisfying

1. $\text{span}\, R = \bbE$,
2. $\alpha \in R \quad \Longrightarrow \quad s \, \alpha \in R \ \ \Longleftrightarrow \ \ s = \pm 1$,
3. for any $\alpha \in R$, reflection $\phi_\alpha$ in the hyperplane $\alpha^\perp$ maps $R$ to itself, and
4. for any $\alpha, \beta \in R$, 
$$
n_{\beta \alpha} := 2 \frac {\langle \beta, \alpha \rangle}{\langle \alpha, \alpha \rangle} \in {\mathbb Z},
$$
then $R$ is called an *abstract root system*.
$~$
Root spaces of complex semisimple Lie algebras are abstract root spaces. 

-->
