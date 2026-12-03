

### Toral subalgebras

A subalgebra $\ft$ of $\fg$ is *toral* if $\ft$ is Abelian and all elements of $\ft$ are semisimple. 
<Spacer size="1px"/>

***Example:*** $\fg = \mathfrak{sl}(n, \C). \ {}$  The subalgebra of diagonal traceless matrices is toral.
<Spacer size="1px"/>

***Claim***: If $\fg$ is a Lie algebra over an algebraically closed field, any subalgebra $\ft$ of $\fg$ consisting of semisimple elements is Abelian, and hence toral.

*Verify:* Let $\widetilde \ad \in \text{Der}(\ft)$ denote the restriction of $\ad$ to $\ft$.

$\xi \in \ft \ \ \Longrightarrow \ \ \widetilde \ad_\xi$ is diagonalizable. We now show that $0$ is the only eigenvalue of $\widetilde \ad_\xi$. 

If $\eta$ is an eigenvector of $\widetilde \ad_\xi$ with eigenvalue $\lambda$, 
$$
\eqa{
\widetilde \ad_\eta^2(\xi) &= - \widetilde \ad_\eta(\widetilde \ad_\xi(\eta))\\
&= - \lambda \, \widetilde \ad_\eta(\eta)  = 0.
}
$$

---

#### Second slide of proof that a subalgebra of semisimple elements is toral <br/>(for algebras over algebraically closed fields)
<Spacer size="5px"/>

$\eta$ semisimple $\quad \Longrightarrow \quad \widetilde \ad_\eta$ diagonalizable 

$\Longrightarrow \quad \exists\ {}$ eigenbasis $\{\zeta_1, \cdots, \zeta_k\}$ of $\ft$, with associated eigenvalues $\lambda_1, \ldots, \lambda_k$.

$$
\xi = \textstyle{\sum_j} c_j \, \zeta_j \qquad \Longrightarrow \qquad 0 = \widetilde \ad_\eta^2(\xi) = \textstyle{\sum_j} c_j \, \lambda_j^2 \,\zeta_j,
$$
$\Longrightarrow \quad c_j \, \lambda_j^2 = 0,  \quad j = 1, \ldots, k$

$\Longrightarrow \quad \xi \in \ker \widetilde \ad_\eta$

$\Longrightarrow \quad \eta \in \ker \widetilde \ad_\xi$.

Since $\eta$ was an arbitrary eigenvector of the diagonalizable operator $\widetilde \ad_\xi$, $\widetilde \ad_\xi = 0$.

$\Longrightarrow \ \ \ft$ is toral.


---

### Eigenspace decompositions relative to toral subalgebras $\fh$

Commuting semisimple elements can be simultaneously diagonalized. 
<Spacer size="1px"/>

Given a common eigenvector $\,\xi ∈ \fg\ {}$ for all elements of $\ad(\ft),\ \exists \ α \in \ft^*\ {}$ such that
$$
\ad_\eta(\xi) = α(\eta) \xi \qquad \forall \ \eta \in \ft,
$$
and associated subspace
$$
\fg_α := \cap_{\eta \in \ft} \text{ker}(\ad_\eta - α(\eta) \text{id}_\fg).
$$
<Spacer size="2px"/>

The eigenspace decomposition of $\fg$ with respect to a toral subalgebra $\ft$ is
$$
\fg = \oplus_{α∈\ft^*} \fg_α.
$$


---

### Properties of toral decompositions

***Claim***: If $\, \ft ⊆ \fg\ {}$ is a toral subalgebra, the decomposition
$\, \fg = \oplus_{α∈\ft^*} \fg_α\ {}$ 
satisfies
1. $[\fg_α, \fg_β] ⊆ \fg_{α+β}$.

2. $\ α + β \neq 0\ \Longrightarrow \  \fg_α\ {}$ and $\ \fg_β\ {}$ are orthogonal w.r.t. the Killing form $\kappa$ of $\fg$.

3. $\kappa\ {}$ induces nondegenerate pairings $\ \fg_α ⊗ \fg_{−α} → \C$.

4. The restriction $\ \kappa|_{\fg_0}\ {}$ is nondegenerate, and hence $\fg_0 = Z(\ft) \, {}$ is reductive.

*Verify: 1.*  Let $\xi ∈ \fg_α, \eta ∈ \fg_β, \zeta ∈ \ft. \ {}$  

$$
\eqa{
\ad_\zeta([\xi, \eta])
&= [\ad_\zeta(\xi), \eta] + [\xi, \ad_\zeta(\eta)] \phantom{\sum}\\
&= [α(\zeta) \xi, \eta] + [\xi, β(\zeta) \eta]\phantom{\sum}\\
&= (α + β)(\zeta)[\xi, \eta].
}
$$

---

#### Second slide of proof of properties of toral decompositions

*2.* $\quad α + β \neq 0 \ \Longrightarrow \ \kappa(\fg_α, \fg_β) = 0$.
Invariance of $\kappa \ \Longrightarrow$

$$
\eqa{
0 &= \kappa([\zeta, \xi], \eta) + \kappa(\xi, [\zeta, \eta])\phantom{\sum}\\
&= \kappa(α(\zeta)\xi, \eta) + \kappa(\xi, β(\zeta)\eta)\phantom{\sum}\\
&= (α + β)(\zeta) \, \kappa(\xi, \eta).
}
$$
$\ α + β \neq 0 \ \Longrightarrow \ \kappa(\xi, \eta) = 0$.

*3.* Follows from 2. and nondegeneracy of $\kappa$.

*4.*  &nbsp; 3. $\Longrightarrow \ \ \kappa|_{\fg_0}\ {}$ is nondegenerate, and nondegeneracy of a symmetric invariant bilinear form implies reductivity.

<Spacer size="5px"/>

The 'bigger' the toral subalgebra, the finer-grained the decomposition, so let's look for big toral subalgebras.

-----

### Existence of maximal toral subalgebras

***Claim***: $\ \fg$ semisimple, finite dimensional, and complex (SSFDC) $\ \Longrightarrow\ \fg\ {}$ has a maximal toral subalgebra (no uniqueness implied). 

***Heads up!*** &nbsp; Under the SSFDC hypotheses, $\ft$ is a maximal toral subalgebra $\ \ \Longleftrightarrow \ \ \ft$ is a *Cartan subalgebra* of $\fg$, i.e. a nilpotent self-normalizing subalgebra of $\fg$. 

Time permitting, we'll loop back to the proof of that equivalence, but we won't work with Cartan subalgebras outside the SSFDC context, so we can stick with maximal toral subalgebra jargon.
<!--
$$
\fh = N_\fg(\fh) =  \{ \xi \in \fg : \ad_\xi(\fh) \subseteq \fh \}.
$$
-->
<Spacer size="1px"/>

*Verify:* We first show that $\fg$  contains nonzero semisimple elements. <br/> If not,
the Jordan decomposition $\ \Longrightarrow\ {}$ every element of $\fg$ is nilpotent, i.e. $\ \ad_\xi \ {}$ is nilpotent$\quad \forall \ \xi ∈ \fg$.

[Engel’s theorem](solvable-nilpotent-algebras) $\ \ \Longrightarrow\ \ \fg\ {}$ is nilpotent, and hence solvable, so $\fg$ is not semisimple. &#9889;

Existence of nonzero semisimple elements implies that semisimple Lie algebras have nontrivial toral subalgebras.
$\fg$ finite dimensional $\ \ \Longrightarrow\ \ \exists \ {}$ of a maximal toral subalgebra.

---

### Roots and root spaces of a SSFDC Lie algebra $\fg$

A *root* $\alpha$ of a maximal toral subalgebra $\ft$ of $\fg$ is a nonzero element of $\, \ft^*\, {}$ with nontrivial *root space* 
$$
\fg_\alpha := \cap_{\xi \in \ft} \ker \, S_\alpha(\xi), \qquad \text{where} \qquad S_\alpha(\xi) := \ad_\xi -  \alpha(\xi) \idm_{\!\fg}.
%\setdef{\fg_\alpha} \xi \fg {\ad_\xi(\xi) = \alpha(\xi) \, \xi \ \ \forall \ \xi \in \ft}.
$$
<Spacer size="5px"/>

If $\Phi$ denotes the set of roots of $\fg$ with respect to $\ft$, the *root space decomposition of $\fg$ with respect to $\ft$* is 
$$
\fg = \ft \oplus \bigoplus_{\alpha \in \Phi} \fg_\alpha.
$$

The set $\Phi$ of all roots forms the *root system*.

***Claim:***  
- $\text{span}\, \Phi = \ft^*$ 

- $\alpha \in \Phi \quad \Longrightarrow \quad - \alpha \in \Phi$.

---

#### Proof of root system properties

$\ \ \alpha(\zeta) = 0  \quad \Longrightarrow \quad S_\alpha(\zeta) = \ad_\zeta \quad \Longrightarrow \quad \ad_\zeta(\fg_\alpha) = \{0 \}$.

Since $\fg = \ft \oplus \bigoplus_{\alpha \in \Phi} \fg_\alpha \ {}$ and $\ft$ is Abelian, 

$\alpha(\zeta) = 0 \quad \forall \ \alpha \in \Phi \quad \Longrightarrow \quad \ad_\zeta = 0 \quad \Longrightarrow \quad \zeta = 0$.

Nondegeneracy of $\kappa$ and orthogonality  of $\fg_\alpha$ and $\fg_\beta$ with respect to $\kappa$ for $\alpha + \beta \neq 0$ <br/>
$\Longrightarrow \ \ \ - \alpha \in \Phi\ {}$ if $\alpha \in \Phi. \phantom{\int^\int}$
<Spacer size="5px"/>

The root space decomposition reveals subalgebras of $\fg$ isomorphic to $\mathfrak{sl}(2, \C)$.

Non-degeneracy of $\kappa|_\ft \ \ \Longrightarrow \ \ {}$ we can define $\phantom{|}^\sharp: \Phi \to \ft\ {}$ by
$$
\kappa(\alpha^\sharp, \zeta) = \alpha(\zeta) \qquad \qquad \forall \ \zeta \in \ft,
$$
analogous to our previous use of $\phantom{|}^\sharp$ in the context of symplectic structures.

---
routeAlias: construction-sl2C-alpha
---

### Existence of subalgebras isomorphic to $\mathfrak{sl}(2, \C)$

***Claim:***

1. $\alpha \in \Phi$, $\esla \in \fg_\alpha$, $\fsla \in \fg_{-\alpha} \ \ \Longrightarrow$
$$
[\esla, \fsla] = \kappa(\esla, \fsla) \alpha^\sharp. \phantom{X_{\int_\int}}
$$

2. $\alpha(\alpha^\sharp) \neq 0 \qquad \forall \ \alpha \in \Phi$

3. Given $\alpha \in \Phi$ and $\esla \in \fg_\alpha, \ \ \exists \ \ \fsla \in \fg_{-\alpha}\ {}$ such that 
$$
\hsla := [\esla, \fsla] = \kappa(\esla, \fsla) \alpha^\sharp = \frac 2 {\alpha(\alpha^\sharp)} \alpha^\sharp.
$$ 
$\quad{}$In particular, $\alpha(\hsla) = 2$.

4. $\esla, \fsla, \hsla$ as above determine a three-dimensional simple subalgebra of $\fg$ isomorphic to $\mathfrak{sl}(2, \C)$:
$$
\esla \mapsto \esl, \qquad \fsla \mapsto \fsl, \sands \hsla \mapsto \hsl.
$$

---

#### Proof of 1. in the existence of subalgebras isomorphic to $\mathfrak{sl}(2, \C)$
<Spacer size="5px"/>

Given $\xi \in \ft$, $0 \neq \esla \in \fg_\alpha$, and $\fsla \in \fg_{-\alpha}$, 
$$
\kappa(\xi, [\esla, \fsla] - \kappa(\esla, \fsla) \alpha^\sharp) =
\kappa(\underbrace{[\xi, \esla]}_{\alpha(\xi)\esla}, \fsla) - \kappa(\esla, \fsla) \underbrace{\kappa(\xi,  \alpha^\sharp)}_{\alpha(\xi)} 
= 0
$$
$\Longrightarrow \ \ \ft$ is orthogonal to $[\esla, \fsla] - \kappa(\esla, \fsla) \alpha^\sharp$.
<Spacer size="5px"/>

$$ \fsla \in \fg_{-\alpha} \quad \Longrightarrow \quad [\esla, \fsla] \in \fg_0 = \ft,\phantom{X^\int_\int}$$ 

so nondegeneracy of $\kappa|_\ft \quad \Longrightarrow \quad [\esla, \fsla] - \kappa(\esla, \fsla) \alpha^\sharp = 0$.
<Spacer size="5px"/> 

Nondegeneracy of $\kappa$ and orthogonality of root spaces other than $\fg_{-\alpha}$ to $\fg_\alpha$
$\ \ \Longrightarrow \ \ \exists \ \fsla \in \fg_{-\alpha}$ satisfying
$$
\kappa(\esla, \fsla) = 1, \qquad \text{and hence} \qquad [\esla, \fsla] = \alpha^\sharp.
$$

---

#### Proof of 2. in the existence of subalgebras isomorphic to $\mathfrak{sl}(2, \C)$
<Spacer size="5px"/>

Assume that $\alpha \neq 0$ and $\alpha(\alpha^\sharp) = 0$.

$\esla \in \fg_\alpha$ and $\fsla \in \fg_{-\alpha} \quad \Longrightarrow$
$$
\ad_{\alpha^\sharp}(\esla) = 0 = \ad_{\alpha^\sharp}(\fsla),
$$
so $\esla, \fsla, \alpha^\sharp$ form a solvable Lie algebra. 

Lie's Theorem $\ \ \Longrightarrow \ \ \exists \ {}$ basis of this algebra with respect to infinitesimal adjoint actions are all upper triangular.

$$
\ad_{\alpha^\sharp} = \ad_{[\esla, \fsla]} = [\ad_\esla, \ad_\fsla]
$$
has a strictly upper triangular matrix representation with respect to this basis, so $\ad_{\alpha^\sharp}$ is nilpotent. 

$\alpha^\sharp \in \ft \ \ \Longrightarrow \ \ \alpha^\sharp$ is both semisimple and nilpotent, and hence equals 0, which contradicts $\alpha \neq 0$.

---

#### Proof of 3. and 4. in the existence of subalgebras isomorphic to $\mathfrak{sl}(2, \C)$
<Spacer size="5px"/>

Rescaling the $\fsla \in \fg_{-\alpha}$ used above, and retaining the name, we have
$$
\hsla := [\esla, \fsla] = \frac 2 {\alpha(\alpha^\sharp)} \alpha^\sharp, \qquad \text{with} \qquad \alpha(\fsla)  = 2.
$$ 

Hence $\ad_{\hsla}$ has eigenvectors $\esla, \fsla, \hsla$, with eigenvalues $2, -2, 0$.

$\Longrightarrow \ \  \{\esla, \fsla, \hsla\}$ determine a subalgebra $\mathfrak{sl}(2, \C)_α$ of $\fg$ isomorphic to $\mathfrak{sl}(2, \C)$.

<!--
---

### The weights of finite dimensional $\mathfrak{sl}(2, \C)_\alpha$-modules are integers.

***Claim:*** Elements of $\fg_β$ have weight $\beta({\hsla}) = n$. 

*Reminder:* If $V$ is a $\mathfrak{sl}(2, \C)$&ndash;module,  
- $\fsl^{\!\!\!n}$ is an isomorphism between $V[n], \ {}$ the space of vectors of weight $n$, and $V[-n]$. 

- $\esl^{\!\!\!n}$ is an isomorphism between $V[-n]$ and $V[n]$. 
<Spacer size = "2px"/>

Case 1.  $\ \ n > 0.$  <br/>
If $\fsla \in \mathfrak{sl}(2, \C)_α$ corresponds to $\fsl$, then $\fsla^n$ takes nonzero elements of $\fg_\beta$ to nonzero elements of $\fg_{\beta - n \, \alpha}$.

$\Longrightarrow \ \ β − n \, α \in \Phi$.
<Spacer size = "2px"/>

Case 2.  $\ \ n < 0.$   <br/>
Use $\esla$, corresponding to $\esl$, in place of $\fsla$.
-->

---
routeAlias: weight-decomposition-sum-root-spaces
---

### Weight space decomposition and irreducibility of $\, \C \, \hsla ⊕ \bigoplus_{k \in \Z, k \neq 0}\, \fg_{k\, \alpha}$ 

***Claim:*** $V = \C \, \hsla ⊕ \bigoplus_{k \in \Z, k \neq 0} \, \fg_{k\, \alpha}$ is an irreducible $\mathfrak{sl}(2, \C)_α$-module with weight decomposition
$$
\eqa{
&V[2 \, k] = \fg_{k \, \alpha} \\[5pt]
&V[2 \, k + 1] = \{0\},
}
$$

<!--
V[k] = \left \{ \eqa {\fg_{k \, \alpha} \quad & \qquad k \ \text{even} \\
0 \quad \ \ & \qquad k \ \text{odd} }\right.,
$$
-->
where $V[\lambda]$ denotes the weight space (eigenspace of $\ad_\hsla$) with weight (eigenvalue) $\lambda$.

*Verify:* $[\fg_\alpha, \fg_\beta] \subseteq \fg_{\alpha + \beta}\ \ \Longrightarrow$
<!--
$\esla \approx \esl, \ \fsla \approx \fsl$, and $\hsla \approx \hsl \ \ \ \Longrightarrow$
-->

- $\ad_{\esla}(\fg_{k \, \alpha}) \subset \fg_{(k+1) \alpha},$ 

- $\ad_\fsla(\fg_{k \, \alpha}) \subset \fg_{(k-1) \alpha}, \ {}$ and

- $\ad_\esla(\fg_{-\alpha}) \cup \ad_\fsla(\fg_{\alpha}) \subset \fg_0 = \C \, \hsla$ 

$\Longrightarrow \ \  V$ is a representation of $\mathfrak{sl}(2, \C)_\alpha$. 

---

#### Sketch of proof of the weight space decomposition of $V = \C \, \hsla ⊕ \bigoplus_{k \in \Z, k \neq 0} \, \fg_{k\, \alpha}$
<Spacer size="10px"/>

*Reminder:* Given $\alpha \in \ft^*$, 
$$
\fg_\alpha = \cap_{\xi \in \ft} \, \text{ker} \, S_\alpha(\xi),
\qquad \text{where} \quad S_\alpha(\xi) = \ad_\xi - \alpha(\xi) \, \text{id}_\fg.
$$

In the case at hand, $\ft = \C \, \hsla$. 

By construction of $V$, 
$$
V[0] = \fg_0 = \ker \, \ad_{\hsla} = \C \, \hsla.
$$
[$\alpha(\hsla) = 2$](construction-sl2C-alpha) $\ \ \Longrightarrow \ \ {}$ 
$$
\eqa{
\fg_{k \, \alpha} &= \text{ker} \, S_{k \, \alpha}(\hsla) \\
&= \text{ker} \,(\ad_\hsla - (2 \, k) \, \text{id}_\fg) \\
&= V[2 \, k]
}
$$
$\Longrightarrow \ \ {}$ each root space $\fg_{k\, \alpha}$ is a weight space with weight $2 \, k$.

---

#### Second slide of sketch of proof of the weight space decomposition of $V$
<Spacer size="10px"/>

All terms in the direct sum $V = \C \, \hsla ⊕ \bigoplus_{k \in \Z, k \neq 0} \, \fg_{k\, \alpha}$ are accounted for as weight spaces with even weights, so
$V[2 \, k + 1] = \{0\} \quad \forall \ k \in \Z$.
<Spacer size="1px"/>

[Complete reducibility of $\mathfrak{sl}(2, \C)$-modules](weight-decompositions) $\ \ \Longrightarrow \ \ V$ can be expressed as the direct sum of irreducible $\mathfrak{sl}(2, \C)$-modules $\tilde V_1, \ldots, \tilde V_\ell$. 

Each $\tilde V_j$ has even weights $\, \{-n_j, 2 - n_j, \ldots, n_j - 2, n_j\}\, {}$ and one dimensional $\, \tilde V_j[0]$.

$\Longrightarrow \quad \ell = \text{dim} \, V[0] = 1$

$\Longrightarrow \quad V$ is irreducible.

---

### Properties of roots of a SSFDC Lie algebra with maximal toral subalgebra $\ft$

1. $\ \alpha, \beta \in \Phi \quad \Longrightarrow \quad \beta(\hsla) \in \Z$.

2. $\ \fg_\alpha$ is one dimensional for any root $\alpha$.

3. $\ \phi_\alpha: \ft^* \to \ft^*$ given by
$$
\phi_\alpha(\mu) := \mu - 2 \, \mu(\hsla) \alpha
$$
$\qquad{}$ is a reflection taking roots to roots. In particular, $\phi_\alpha(\alpha) = - \alpha$.

4. $\ α \in \Phi\, {}$ and $\, s \, \alpha \in \Phi \quad \Longrightarrow \quad s = \pm 1$.

5. $\ α, β \in \Phi$ and  $β \neq ±α \quad \Longrightarrow \quad  
\bigoplus_{n \in \Z} \fg_{\beta + n \alpha}
\quad{}$
is an irreducible representation of $\mathfrak{sl}(2, \C)_α$.

6. &nbsp;If $α,β, α+β \in \Phi$, then 
$$[\fg_α,\fg_β]= \fg_{α+β}.$$

---

#### Proofs of a few of the properties of roots of a SSFDC Lie algebra 
<Spacer size="5px"/>

*Verify:* 1. $\fg$ is a $\mathfrak{sl}(2, \C)_α$-module.

$$\xi \in \fg_\beta \quad \Longrightarrow \quad \ad_{\hsla}(\xi) = \beta({\hsla}) \xi,$$
so $\beta(\hsla)$ is a weight (AKA eigenvalue) of $\ad_{\hsla}$.
<Spacer size="5px"/>

2. $V = \C \, \hsla ⊕ \bigoplus_{k \in \Z, k \neq 0} \, \fg_{k\, \alpha}$ [is an irreducible 
$\mathfrak{sl}(2, \C)_\alpha$ module with weight spaces $V[2 \, k] = \fg_{k \, \alpha}$](weight-decomposition-sum-root-spaces) . 

[Irreducible $\mathfrak{sl}(2, \C)$-modules have one dimensional weight 
spaces](constructing-irreducible-sl2C-modules), and irreducible $\mathfrak{sl}(2, \C)_α$-modules inherit this property.
<Spacer size="5px"/>

4. The irreducible $\mathfrak{sl}(2, \C)_α$-module $V$ as above has 
$$
V[2] = \fg_α = \C\ \esla, 
$$
where $\esla \in \mathfrak{sl}(2, \C)_α$ corresponds to $\esl \in \mathfrak{sl}(2, \C)$. 

---

#### Second slide of the proof of property 4. of roots of a SSFDC Lie algebra 
<Spacer size="5px"/>

Hence $\ad_\esla : \fg_α → \fg_{2α}\ {}$ is zero. 

In an irreducible $\mathfrak{sl}(2, \C)$-module, $\ker\ \esl$ (respectively $\fsl$) is the highest (resp. lowest) weight subspace.

The irreducible $\mathfrak{sl}(2, \C)_\alpha$-module $V$ inherits that weight space structure, so  

- $\ker\, \ad_\esla = \fg_\alpha = V[2]$ is the highest weight subspace of $V$ and

- $\ker\, \ad_\fsla = \fg_{-\alpha} = V[-2]$ is the lowest weight subspace of $V$.

$\Longrightarrow$
$$
V = \fg_{−α} ⊕ \C \, \hsla ⊕ \fg_α, 
$$
$\Longrightarrow\ \ {}$ the only integer multiples of $α$ that are roots are $±α$. 
<Spacer size="1px"/>

(See your preferred text for the proofs of the other properties.)

---

### Rank of a finite dimensional Lie algebra, regular elements

***Heads up!*** Keep in mind that some of Kirillov's definitions differ from the 'standard' definitions, but agree if $\fg$ is a SSFDC Lie algebra.

***Claim:*** All Cartan subalgebras of $\fg$ are conjugate with respect to $\ \Ad(\fg), \,{}$ the adjoint group of $\fg$, and hence have the same dimension.
<br/>
*Proof:* See Theorem 6.55 in Kirillov. $\phantom{\sum^\int}$

$\operatorname{rank} \fg$ is the dimension of the Cartan subalgebras of $\fg$. 

Given $\xi \in \fg$, let $\nu(\xi)$ denote the multiplicity of $0$ as a generalized eigenvalue of $\ad_\xi$.

$\xi \in \fg$ is *regular* if $\nu(\xi) = \operatorname{rank} \fg$.
<Spacer size="2px"/>

***Claim:*** $\fg$ complex $\ \ \Longrightarrow \ \ {}$ the set of regular elements is connected, open, and dense in $\fg$.<br/>
$\qquad \ {}$ If $\fg$ is a SSFDC Lie algebra, $\operatorname{rank} \fg$ equals the minimum of $\nu: \fg \to \mathbb{N}.\phantom{\sum^{\int^\int}}$ 

*Neither claim will be proven here.*

---`

### Example: Rank and regular element calculations for $\fg =\mathfrak{gl}(n, \C)$

*In-class exercise: get started on these calculations. Informal exercise: finish them on your own.*
<Spacer size="2px"/>

Show that if $\xi \in \mathfrak{gl}(n, \C)$ is diagonalizable, with eigenvalues $\lambda_1, \ldots, \lambda_n$ (possibly repeated), the eigenvalues of $\ad_\xi$ are 
$$
\lambda_i-\lambda_j, \qquad \qquad  i, j=1, \ldots, n.
$$

Conclude that $\nu(\xi) \geq n$, and that $\nu(\xi) = n \ \ \Longleftrightarrow \ {}$ the eigenvalues of $\xi$ are distinct.

Show/use that if $\xi$ *isn't* diagonalizable, $\nu(\xi)$ equals the sum of the squares of the algebraic multiplicities of the distinct eigenvalues of $\xi$.

Conclude that 

- $\operatorname{rank} \mathfrak{gl}(n, \mathbb{C}) = n$ 

- $\xi \in \mathfrak{g} \mathfrak{l}(n, \mathbb{C})$ is regular $\ \ \Longleftrightarrow \ \ {}$ its eigenvalues are distinct.

---
routeAlias: abstract-root-systems
---

### Abstract root systems

If $(\mathbb{E}, \langle \ , \ \rangle)$ is a Euclidean space, and $R$ is a finite set of nonzero vectors in $\mathbb{E}$ satisfies conditions 1-3 of

1. $\text{span}\, R = \mathbb{E}$,

2. for any $\alpha \in R$, reflection $\phi_\alpha$ in the hyperplane $\alpha^\perp$ maps $R$ to itself, and

3. for any $\alpha, \beta \in R$, 
$$
n_{\beta \alpha} := 2 \frac {\langle \beta, \alpha \rangle}{\langle \alpha, \alpha \rangle} \in {\mathbb Z},
$$
4. $\alpha \in R \quad \Longrightarrow \quad s \, \alpha \in R \ \ \Longleftrightarrow \ \ s = \pm 1$,

$R$ is called an *(abstract) root system*. 
If $R$ satisfies all four conditions, $R$ is a *reduced root system*

The *rank* of an root system is the dimension of $\mathbb{E}$.

Root systems of SSFDC Lie algebras are reduced root spaces with rank equal to that of the algebra. 

<!--

MOVE?!?

---

### Highest weight vectors

We can choose a linear functional $\ell: \ft \to \R$ that partitions the roots into *positive* and *negative* roots:
$$
\Phi = \Phi_+ \cup \Phi_-, \qquad \text{where} \qquad \Phi_+ := \{ \alpha \in \Phi: \ell(\alpha) > 0 \}.
$$
This partition is called an *ordering of the roots*.

Let $V$ be a $\fg$-module.  An eigenvector $v \in V$ of the action of $\ft$ satisfying
$$
v \in \cap_{\alpha \in \Phi_+} \ker \rho(\alpha)
$$
is called a *highest weight vector of* $V$.

Every finite-dimensional representation $V$ of a semisimple complex Lie algebra possesses a highest weight vector.

---

## FIX

For any semisimple complex Lie algebra $\fg$,
- the subspace $W$ of $V$ generated by the images of a highest weight vector v
E R- is an irreducible under successive applications of root spaces 9/1 for P
subrepresentation;

- an irreducible representation possesses a unique highest weight vector up to rescaling.

-->
---

### Classical semisimple complex algebras

$A_n : \ \ \mathfrak {sl}(n+1, \C)$

$B_n : \ \ \mathfrak {so}(2 \, n+1, \C)$

$C_n : \ \ \mathfrak {sp}(2 \, n, \C)$

$D_n : \ \ \mathfrak {so}(2 \, n, \C), n > 1$
<Spacer size="1px"/>

***Combining root systems:*** If $R_1 ⊂ \mathbb{E}_1$ and $R_2 ⊂ \mathbb{E}_2$ are two root systems, then 
$$
R = R_1 ⊔R_2 ⊂ \mathbb{E}_1 ⊕\mathbb{E}_2, 
$$
with inner product on $\mathbb{E}_1 ⊕\mathbb{E}_2$ such that $\mathbb{E}_1$ and $\mathbb{E}_2$ are orthogonal, is a root system.

A root system $R$ is called *reducible* if it can be written in the form $R = R_1 ⊔ R_2$, with $R_1 ⊥ R_2. \phantom{\int^\int}$ <br/>
$R$ is *irreducible* if it is not reducible. $\phantom{\int^\int}$

---
layout: image-right
image: "/Images/rank2rootSystems.png"
backgroundSize: 80%
routeAlias: rank-2-root-systems
---

### Rank 2 reduced root systems

Let $\theta$ denote the angle between $\alpha$ and $\beta$ <br/>
*Reminder:* $n_{\beta \alpha} = 2 \, \frac {\langle \beta, \alpha \rangle}{\langle \alpha, \alpha \rangle} \in {\mathbb Z}$.

$$
\begin{array}{|c|c|c|c|}
\hline
n_{αβ} & n_{βα} & \frac {|α|^{2\phantom{\!\!\!\!\!\!|^X}}}{|β|^2} & \theta \\[5pt]
\hline 
0 & 0 & \phantom{\int^\int} &  \frac π 2\\[5pt]
1 & 1 &  1& \frac {π} 3  \\[5pt] 
-1 &  −1 & 1&  \frac {2π} 3  \\[5pt]
2 & 1 & 2 & \frac {π} 4  \\[5pt]
−2 &  −1 & 2  & \frac {3 π} 4  \\[5pt] 
3 & 1 & 3 & \frac {5 π} 6  \\[5pt] 
- 3 &  −1 & 3 & \frac {π} 6 \\[5pt]  
\hline
\end{array}
$$

---

#### Calculations for the rank 2 reduced root systems table
<Spacer size="12px"/>

$$
n_{\beta \alpha} = \textstyle{2 \, \frac {\langle \beta, \alpha \rangle}{\langle \alpha, \alpha \rangle}
= 2 \,  \frac {|\beta|}{|\alpha|} \cos \theta}
$$
$\Longrightarrow \qquad \qquad \qquad \qquad \qquad \qquad \quad
n_{\beta \alpha} \, n_{\alpha \beta} = 4 \, \cos^2 \theta \geq 0$

$\Longrightarrow \qquad \qquad \qquad \qquad \quad 
|\cos \theta| = \smallfrac 1 2 {\sqrt{n_{\beta \alpha} n_{\alpha \beta}}} 
\in \left \{\textstyle{ 0, \frac 1 2, \frac 1 {\sqrt{2}}, \frac {\sqrt{3}} 2} \right \}
$

$\Longrightarrow \qquad \qquad \qquad \qquad \quad 
\frac \theta \pi \in \left \{ \smallfrac 1 6, \smallfrac 1 4, \smallfrac 1 3, \smallfrac 1 2, \smallfrac 2 3,  \smallfrac 3 4, \smallfrac 5 6 \right \}.
$

*Note:* $\alpha$ and $\beta$ can't be parallel, since they span a two dimensional space.
<Spacer size="1px"/>

$n_{\alpha \beta} = 1 = n_{\beta \alpha}\quad \Longrightarrow \quad \cos \theta = \smallfrac 1 2 \quad \Longrightarrow \quad \theta = \smallfrac \pi 3 \quad \Longrightarrow \quad |\alpha| = |\beta|$,

$n_{\alpha \beta} = -1 = n_{\beta \alpha}\quad \Longrightarrow \quad \cos \theta = - \smallfrac 1 2 \quad \Longrightarrow \quad \theta = \smallfrac {2 \, \pi} 3 \quad \Longrightarrow \quad |\alpha| = |\beta|$,

$n_{\alpha \beta} = 2, \ n_{\beta \alpha} = 1 \quad \Longrightarrow \quad \cos \theta = \smallfrac 1 {\sqrt{2}} \quad \Longrightarrow \quad \theta = \smallfrac {\pi} 4\quad \Longrightarrow \quad |\alpha| = \sqrt{2} \, |\beta|$,

and so on.

---

#### Sums and differences of roots in rank 2 reduced root systems
<Spacer size="12px"/>

***Claim:*** Let $\alpha, \beta$ be nonproportional roots in a rank 2 root system.  
- $\langle \alpha, \beta \rangle > 0 \quad \Longrightarrow \quad \alpha-\beta\,{}$ is a root.

- $\langle \alpha, \beta \rangle<0 \quad \Longrightarrow \quad \alpha+\beta\,{}$ is a root.

*Verify:*  $\langle \alpha, \beta \rangle > 0 \quad \Longrightarrow \quad n_{\alpha \beta} > 0 \quad{}$
[$\Longrightarrow$](rank-2-root-systems) &nbsp; &nbsp; at least one of $n_{\alpha \beta}, n_{\beta \alpha}$ equals 1.
<Spacer size="1px"/>

If $n_{\alpha \beta} = 1$, then reflection across the line perpendicular to $\beta$ takes $\, \alpha\,{}$ to $\, \alpha - n_{\alpha \beta} \beta = \alpha-\beta$. <br/>
[Such reflections take roots to roots](abstract-root-systems), so $\, \alpha-\beta \in \Phi$. 

If $n_{\beta \alpha} = 1$, then the previous calculation $\ \ \ \Longrightarrow \ \ \ \beta-\alpha \in \Phi$. <br/>
Reflection across the line perpendicular to $\beta - \alpha$ takes $\beta-\alpha$ to its negative, [so](abstract-root-systems) $\, \alpha-\beta \in \Phi$.

<Spacer size="1px"/>

If $\langle \alpha, \beta \rangle<0$, replacing $\beta$ with $-\beta$ reduces the proof to the previous case.


---
layout: image-right
image: "/Images/positiveRootsA2.png"
backgroundSize: 80%
---

### Positive roots

Since the negative of a root must also be a root, we can compress our bookkeeping:

We can choose a linear functional $\ell: \ft \to \R$ that partitions the roots into *positive* and *negative* roots:
$$
R = R_+ \cup R_-, 
$$
where
$$
 R_+ := \{ \alpha \in R: \ell(\alpha) > 0 \}. \phantom{X_{\int_\int}}
$$
<Spacer size = "5px"/>

This partition is called an *ordering of the roots*, or *polarization*.

Example at right: $A_2 = \mathfrak {sl}(3, \C)$.

<!--
<p align="center">
  <img alt="diagram of positive and simple roots" src="/Images/positiveandSimpleRoots.png" width="375" >
</p>
-->

----

### The Weyl group

The *Weyl group* ${\mathcal W}$ is the group generated by the reflections $\{ \phi_\alpha \, : \,  \alpha \in R\}$, where $\phi_\alpha$ denotes reflection across the hyperplane $\alpha^\perp$.
<Spacer size="1px"/>

***Claim:*** 

1. ${\mathcal W}$ is a subgroup of $\, \text{Sym}(R)$, where $\, \text{Sym}(R)$ denotes the group of permutations of $R$, and a subgroup of the orthogonal group $O(\mathbb{E})$.

2. If $R$ is invariant under the action of $w \in GL(\mathbb{E})$, then 
$$
w\, \phi_α\, w^{−1} = \phi_{w(α)} \qquad \qquad \forall \ \ \alpha \in R
$$
and 
$$
\langle w(\alpha), w(\beta) \rangle = \langle \alpha, \beta \rangle \qquad \qquad \forall \ \ \alpha, \beta \in R.
$$


---

#### Proof of the properties of the Weyl group
<Spacer size="12px"/>

*Verify:* 1. follows immediately from the third property of an [abstract root system](abstract-root-systems), which implies the root system $R$ is invariant under the action of ${\mathcal W}$.

Reflections are orthogonal, so ${\mathcal W} ⊂ O(\mathbb{E})$. 
<Spacer size="5px"/>

<!--
$R\ {}$ finite $\quad \Longrightarrow \quad \text{Aut}(R)\ {}$ finite $\quad \Longrightarrow \quad {\mathcal W} \ {}$ finite.

$\text{span}\, R = \mathbb{E} \quad \Longrightarrow \quad{}$ the identity element in the group generated by the $\phi_\alpha$'s must be the identity element of $O(\mathbb{E})$, so ${\mathcal W}$ is a subgroup of $O(\mathbb{E})$.
-->

2. Given $w \in GL(\mathbb{E})$ such that $w(R) \subseteq R$, and $\alpha, \beta \in R$, $w(\beta) \in R \ \ \Longrightarrow$
$$
\eqa{
\lp w \phi_\alpha w^{-1} \rp(w(\beta)) &= w (\phi_\alpha(\beta)) \\
&= w (\beta - n_{\beta \alpha} \alpha) \\
&= w(\beta) - n_{\beta \alpha} w(\alpha) \in R.
}
$$
<!--
Invertibility of $w$ and $w(R) \subseteq R \ \ \Longrightarrow \ \ w(R) = R$.
-->
In particular, 

- $\beta \in \alpha^\perp \ \ \Longrightarrow \ \ \lp w \phi_\alpha w^{-1} \rp(w(\beta)) = w(\beta)$, so elements of $w(\alpha^\perp)$ are fixed by $w \phi_\alpha w^{-1}$, and 

- $\lp w \phi_\alpha w^{-1} \rp(w(\alpha)) = - w(\alpha)$.

---

#### Second slide of the proof of the properties of the Weyl group
<Spacer size="12px"/>

***Algebraic result*** (not proved here): If $\tilde w \in GL(\mathbb{E})$ leaves $R$ invariant, fixes pointwise some hyperplane in $\mathbb{E}$, and takes some nonzero $\gamma \in R$ to its negative, then $\tilde w = \phi_\gamma$. 

That result $\ \ \Longrightarrow \ \ w \phi_\alpha w^{-1} = \phi_{w(\alpha)}$.
<Spacer size="2px"/>

$$
\eqa{
0 &= \lp \phi_{w(\alpha)} - w \, \phi_\alpha w^{-1} \rp(w(\beta)) \\
&= \phi_{w(\alpha)}(w(\beta)) - w(\phi_\alpha(\beta)) \\
&= \lp w(\beta) - 2\, \langle w(\beta), w(\alpha) \rangle w(\alpha) \rp
- \lp w(\beta) - 2\, \langle \beta, \alpha \rangle w(\alpha) \rp \\
&= 2 \lp \langle w(\beta), w(\alpha) \rangle - \langle \beta, \alpha \rangle \rp w(\alpha)
}
$$
$\Longrightarrow \ \ \langle w(\beta), w(\alpha) \rangle = \langle \beta, \alpha \rangle \quad \ \forall \ \alpha, \beta \in R$.

---

### Weyl chambers

A Weyl chamber is a connected component of $\, \mathbb{E}\backslash \! \lp \cup_{\alpha \in R} \, \alpha^\perp \rp$. 

The *positive Weyl chamber* (with respect to the polarization $R = R_+ \cup R_-$ ) is 
$$
C_+ := \{ v \in \mathbb{E} \ : \ \langle v, \alpha \rangle > 0 \quad \forall \ \ \alpha \in R_+ \}.
$$ 
<Spacer size="1px"/>

There is a bijection between polarizations and Weyl chambers: $R_+$ determines a Weyl chamber $C_+$ as above, and designation of a Weyl chamber $C$ as positive determines a polarization
$$
R_+ := \{α∈R : \langle α, v \rangle>0 \quad \forall \ \ v∈C \}.
$$
<Spacer size="1px"/>

The Weyl group acts transitively on the set of Weyl chambers.

If $C$ and $\tilde C$ are adjacent Weyl chambers separated by the hyperplane $\alpha^\perp, \ 
\phi_α(C) = \tilde C.$

---

#### A rank 2 example: Weyl chambers for $A_2 = \mathfrak {sl}(3, \C)$
<Spacer size="10px"/>

<p align="center">
  <img alt="WeylChamberA2" src="/Images/WeylChambersA2.png" width="300" >
</p>
<Spacer size="1px"/>

$\alpha_1$ and $\alpha_2$ are the simple roots in this polarization.<br/> 
(Guess/conjecture the definition of a simple root from this and the following examples.) 

---

#### More rank 2 examples: Weyl chambers for $A_1 \cup A_1$ and $B_2$
<Spacer size="10px"/>

<p align="center">
  <img alt="WeylChamberA2" src="/Images/WeylChambers_A1UA1_B2.png" width="650" >
</p>
<Spacer size="1px"/>

$\alpha_1$ and $\alpha_2$ are the simple roots in these polarizations. 

---

#### A rank 3 example: Weyl chambers for $A_1 \cup A_1 \cup A_1$ 
<p align="center">
  <img alt="WeylChamberA2" src="/Images/WeylChambers_A1UA1UA1_side_by_side.png" width="700" >
</p>

<!--
$\alpha_1$, $\alpha_2$, and $\alpha_2$ are the simple roots in these polarizations.
-->
The positive Weyl chamber is shown in the right hand image. $\alpha_1$, $\alpha_2$, and $\alpha_2$ are the simple roots.

--- 

### "Compressing" reduced root system data

There are multiple ways to further compress/encode the information about root systems, and techniques for recovering&mdash;up to isomorphism&mdash;the Lie algebra from that data.

Starting with a reduced root system $R$ and a polarization, we'll

- extract the simple roots, 

- construct the Cartan matrix from the integers $n_{\alpha \beta}$ associated to the simple roots, 

- construct the Coxeter diagram, which graphically represents most of the information in the Cartan matrix, and then

- construct the Dynkin diagram by 'decorating' the Coxeter diagram to indicate the relative magnitudes of the simple roots.
<Spacer size="1px"/>

We won't carry out the classification of the diagrams, or the reconstruction of the Lie algebra from the Dynkin diagram. (It gets technical and arguably a little tedious.)

---

### Simple roots

A root $α ∈ R^+$ is *simple* if it can not be written as the sum of two positive roots.

Denote the set of simple roots by $Π ⊂ R^+$.
<Spacer size="1px"/>

***Properties of simple roots:***

1. The simple roots span $\mathbb{E}$.

2. Every positive root can be written as a linear combination with positive integer coefficients of simple roots.

3. The Weyl group is generated by reflections determined by simple roots.

4. If $α, β ∈ R^+$ are simple roots, then $\ \langle α, β \rangle ≤ 0$.

<Spacer size="1px"/>

See, e.g., Kirillov or Humphreys for the proofs.

---

### Cartan matrices

Given the set $\, \Pi = \{\alpha_1, \ldots, \alpha_r \}$ of simple roots determined by a polarization of a reduced root system, define the *Cartan matrix* $A \in \Z^{r \times r}$ by setting
$$
a_{jk} := n_{\alpha_k \alpha_j} = 2 \, \frac{\langle \alpha_j, \alpha_k \rangle}{|\alpha_k|^2}.
$$
<Spacer size="1px"/>

The following properties follow directly from the corresponding properties of $n_{\alpha_k \alpha_j}$:

1. The diagonal entries of $A$ equal $2$.

2. The off-diagonal entries are non-positive.

3. $a_{jk}a_{kj} = 4 \, \cos^2 \theta_{jk}$, where $\theta_{jk}$ is the angle between $\alpha_k$ and $\alpha_j$.

4. $\displaystyle \theta_{jk} \neq \frac \pi 2 \quad \Longrightarrow \quad\frac{a_{k j}}{a_{jk}} = \frac{|\alpha_j|^2}{|\alpha_k|^2}$.

---

#### Examples of Cartan matrices

- $A_n = \mathfrak{sl}(n + 1, \C), n \geq 2 \quad{}$ 
The $n \times n$ banded matrix $\,T\,{}$ with $2$'s on the diagonal, $-1$'s on the first super- and subdiagonals, and $0$'s elsewhere.<br/>
(Matrix trivia: $T$ is the negative of the discrete difference matrix for the second  derivative.)$\phantom{x^{\int^\int}}$ 

- $B_n = \mathfrak{so}(2 \, n + 1, \C), n \geq 2$: $\quad T - \ev_{n - 1}\ev_n^T$. 

- $C_n = \mathfrak{sp}(2 \, n, \C), n \geq 2$: $\quad T - \ev_n\ev_{n - 1}^T$.

- $D_n = \mathfrak{so}(2 \, n, \C), n \geq 4$: $\quad T + (\ev_{n - 1} - \ev_{n - 2})\ev_n^T + \ev_n(\ev_{n - 1} - \ev_{n - 2})^T$. 

---

### Coxeter and Dynkin diagrams

A *Coxeter diagram* is a graph describing the set $\, \Pi\,{}$ of simple roots, with one vertex for each simple root.

The number of edges encodes the angle between simple roots:  $\ 0 \mapsto \frac \pi 2, 1 \mapsto \frac {2 \pi} 3, \ 2 \mapsto \frac {3 \pi} 4, \ 3 \mapsto \frac {5 \pi} 6$.
<Spacer size="1px"/>

A *Dynkin diagram* is a modification of a Coxeter diagram, with the addition of the following: 
<br/>
an arrow points to the shorter root if the root length ratio is contrained and the lengths aren't equal.

<!--
- $A_n : \ \ \mathfrak {sl}(n+1, \C)$
 
- $B_n : \ \ \mathfrak {so}(2 \, n+1, \C)$

- $C_n : \ \ \mathfrak {sp}(2 \, n, \C)$

- $D_n : \ \ \mathfrak {so}(2 \, n, \C), n > 1\phantom{X_{\int_\int}}$
-->
<Spacer size="5px"/>

<p align="center">
  <img alt="classical Dynkin diagrams" src="/Images/classicalDynkinDiagrams.png" width="425 " >
</p>

---

### Some isomorphic algebras

$A_{1} ≃  B_{1} ≃  C_{1}, \qquad{}$ i.e. $\quad \ \mathfrak {sl}(2, \C) ≃  \mathfrak {so}(3, \C) ≃ \mathfrak {sp}(1, \C)$

$B_{2}≃ C_{2}, \qquad \qquad \ \ {}$ i.e. $\quad \ \mathfrak {so}(5, \C) ≃ \mathfrak {sp}(2, \C)$

$D_{2}≃ A_{1}\times A_{1}, \qquad{}$ i.e. $\quad \ \mathfrak {so}(4, \C) ≃  \mathfrak {sl}(2, \C) \times \mathfrak {sl}(2, \C)$

$D_{3}≃ A_{3}, \qquad\qquad \ \ {}$ i.e. $\quad \ \mathfrak {so}(6, \C) ≃  \mathfrak {so}(4, \C)$

---

### Exceptional Lie algebras

The *exceptional Lie algebras* are five complex simple Lie algebras whose Dynkin diagrams are not those of any classical Lie algebra.

<p align="center">
  <img alt="exceptional Dynkin diagrams" src="/Images/exceptionalDynkinDiagrams.png" width="350" >
</p>
