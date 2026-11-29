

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

### Properties of maximal toral subalgebras of a SSFDC Lie algebra $\fg$

*This slide needs to be filled in!*

All maximal toral subalgebras of $\fg$ are conjugate w.r.t. $\ \Ad(\fg), \ {}$ the adjoint group of $\fg$.

Hence all maximal toral subalgebras of $\fg$ have the same dimension, called the *rank* of $\fg$.

---

### Roots and root spaces of a SSFDC Lie algebra $\fg$

A *root* $\alpha$ of a maximal toral subalgebra $\ft$ of $\fg$ is a nonzero element of $\, \ft^*\, {}$ with nontrivial *root space* 
$$
\fg_\alpha := \cap_{\zeta \in \fh} \ker \, S_\alpha(\zeta), \qquad \text{where} \qquad S_\alpha(\zeta) := \ad_\zeta -  \alpha(\zeta) \idm_{\!\fg}.
%\setdef{\fg_\alpha} \xi \fg {\ad_\zeta(\xi) = \alpha(\zeta) \, \xi \ \ \forall \ \zeta \in \ft}.
$$
<Spacer size="5px"/>

If $\Phi$ denotes the set of roots of $\fg$ w.r.t. $\ft$, the *root space decomposition of $\fg$ w.r.t. $\ft$* is 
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

Nondegeneracy of $\kappa$ and orthogonality w.r.t. $\kappa$ of $\fg_\alpha$ and $\fg_\beta$ for $\alpha + \beta \neq 0$ imply 
$- \alpha \in \Phi$ if $\alpha \in \Phi$.
<Spacer size="5px"/>

The root space decomposition reveals subalgebras of $\fg$ isomorphic to $\mathfrak{sl}(2, \C)$.

Non-degeneracy of $\kappa|_\ft \ \ \Longrightarrow \ \ {}$ we can define $\phantom{|}^\sharp: \Phi \to \ft\ {}$ by
$$
\kappa(\alpha^\sharp, \zeta) = \alpha(\zeta) \qquad \qquad \forall \ \zeta \in \ft,
$$
analogous to our previous use of $\phantom{|}^\sharp$ in the context of symplectic structures.

---

### Existence of subalgebras isomorphic to $\mathfrak{sl}(2, \C)$

***Claim:***

1. $\alpha \in \Phi$, $\eta \in \fg_\alpha$, $\zeta \in \fg_{-\alpha} \ \ \Longrightarrow$
$$
[\eta, \zeta] = \kappa(\eta, \zeta) \alpha^\sharp. \phantom{X_{\int_\int}}
$$

2. $\alpha(\alpha^\sharp) \neq 0 \qquad \forall \ \alpha \in \Phi$

3. Given $\alpha \in \Phi$ and $\eta \in \fg_\alpha, \ \ \exists \ \ \zeta \in \fg_{-\alpha}\ {}$ such that 
$$
[\eta, \zeta] = \kappa(\eta, \zeta) \alpha^\sharp = \frac 2 {\alpha(\alpha^\sharp)} \alpha^\sharp.
$$ 

4. $\eta, \zeta$ as above and $[\eta, \zeta]$ determine a three-dimensional simple subalgebra of $\fg$ isomorphic to $\mathfrak{sl}(2, \C)$:
$$
\eta \mapsto \esl, \qquad \zeta \mapsto \fsl, \sands [\eta, \zeta] \mapsto \hsl.
$$

---

#### Proof of 1. in the existence of subalgebras isomorphic to $\mathfrak{sl}(2, \C)$
<Spacer size="5px"/>

Given $\xi \in \ft$, $\eta \in \fg_\alpha$, and $\zeta \in \fg_{-\alpha}$, 
$$
\kappa(\xi, [\eta, \zeta] - \kappa(\eta, \zeta) \alpha^\sharp) =
\kappa(\underbrace{[\xi, \eta]}_{\alpha(\xi)\eta}, \zeta) - \kappa(\eta, \zeta) \underbrace{\kappa(\xi,  \alpha^\sharp)}_{\alpha(\xi)} 
= 0
$$
$\Longrightarrow \ \ \ft$ is orthogonal to $[\eta, \zeta] - \kappa(\eta, \zeta) \alpha^\sharp$.
<Spacer size="5px"/>

$$ \zeta \in \fg_{-\alpha} \quad \Longrightarrow \quad [\eta, \zeta] \in \fg_0 = \fh,\phantom{X^\int_\int}$$ 

so nondegeneracy of $\kappa|_\ft \quad \Longrightarrow \quad [\eta, \zeta] - \kappa(\eta, \zeta) \alpha^\sharp = 0$.
<Spacer size="5px"/>

Nondegeneracy of $\kappa$ and orthogonality of root spaces other than $\fg_{-\alpha}$ to $\fg_\alpha$
$\ \ \Longrightarrow \ \ \exists \ \zeta \in \fg_\alpha$ satisfying
$$
\kappa(\eta, \zeta) = 1, \qquad \text{and hence} \qquad [\eta, \zeta] = \alpha^\sharp.
$$

---

#### Proof of 2. in the existence of subalgebras isomorphic to $\mathfrak{sl}(2, \C)$
<Spacer size="5px"/>

Assume that $\alpha \neq 0$ and $\alpha(\alpha^\sharp) = 0$.

$\eta \in \fg_\alpha$ and $\zeta \in \fg_{-\alpha} \quad \Longrightarrow$
$$
\ad_{\alpha^\sharp}(\eta) = 0 = \ad_{\alpha^\sharp}(\zeta),
$$
so $\eta, \zeta, \alpha^\sharp$ form a solvable Lie algebra. 

Lie's Theorem $\ \ \Longrightarrow \ \ \exists \ {}$ basis of this algebra w.r.t. infinitesimal adjoint actions are all upper triangular.

$$
\ad_{\alpha^\sharp} = \ad_{[\eta, \zeta]} = [\ad_\eta, \ad_\zeta]
$$
has a strictly upper triangular matrix representation w.r.t. this basis, so $\ad_{\alpha^\sharp}$ is nilpotent. 

$\alpha^\sharp \in \ft \ \ \Longrightarrow \ \ \alpha^\sharp$ is both semisimple and nilpotent, and hence equals 0, which contradicts $\alpha \neq 0$.

---

#### Proof of 3. and 4. in the existence of subalgebras isomorphic to $\mathfrak{sl}(2, \C)$
<Spacer size="5px"/>

Rescaling the $\zeta \in \fg_{-\alpha}$ used above, and retaining the name, we have
$$
\chi_\alpha := [\eta, \zeta] = \frac 2 {\alpha(\alpha^\sharp)} \alpha^\sharp, \qquad \text{with} \qquad \alpha(\zeta)  = 2.
$$ 

Hence $\ad_{\chi_\alpha}$ has eigenvectors $\eta, \zeta, \chi_\alpha$, with eigenvalues $2, -2, 0$.

$\Longrightarrow \ \  \{\eta, \zeta, \chi_\alpha\}$ determine a subalgebra $\mathfrak{sl}(2, \C)_α$ of $\fg$ isomorphic to $\mathfrak{sl}(2, \C)$.

---

### $V = \C \, \chi_\alpha ⊕ \bigoplus_{k \in \Z, k \neq 0} \, \fg_{k\, \alpha}$ is an irreducible representation of $\mathfrak{sl}(2, \C)_α$ 

$V$ has weight decomposition
$$
V[k] = \left \{ \eqa {\text{span}\{ \chi_\alpha \} & \qquad k = 0 \\
0 \quad \ \ & \qquad k \ \text{odd} \\
\fg_{k \, \alpha} \quad & \qquad 0 \neq k \ \text{even}} \right.
$$

See Kirillov for proof.
<!--
is 1D, which implies $V$ is irreducible.
--> 

---

***Claim:***  
- $\ \ \alpha, \beta \in \Phi \quad \Longrightarrow \quad \beta(\chi_\alpha) \in \Z$.

- $\ \ W_\alpha: \ft^* \to \ft^*$ given by
$$
W_\alpha(\mu) := \mu - 2 \, \mu(\chi_\alpha) \alpha
$$
$\qquad{}$ is a reflection, and takes roots to roots.

In particular, $\alpha \in \Phi \quad \Longrightarrow \quad - \alpha = W_\alpha(\alpha) \in \Phi$.


*Verify:* $\fg$ is a representation of $\mathfrak{sl}(2, \C)_α$.

$$\xi \in \fg_\beta \quad \Longrightarrow \quad \ad_{\chi_\alpha}(\xi) = \beta({\chi_\alpha}) \xi,$$
so $\beta({\chi_\alpha})$ is a weight (AKA eigenvalue) of $\ad_{\chi_\alpha}$.

---

### The weights of finite dimensional $\mathfrak{sl}(2, \C)$-modules are integers.

Elements of $\fg_β$ have weight $\beta({\chi_\alpha}) = n$. 

Reminder: In $\mathfrak{sl}(2, \C), \ {}$  
- $\fsl^n$ is an isomorphism between $V[n], \ {}$ the space of vectors of weight $n$, and $V[-n]$. 

- $\esl^n$ is an isomorphism between $V[-n]$ and $V[n]$. 
<Spacer size = "2px"/>

Case 1.  $\ \ n > 0.$  <br/>
If $\zeta \in \mathfrak{sl}(2, \C)_α$ corresponds to $\fsl$, then $\zeta^n$ takes nonzero elements of $\fg_\beta$ to nonzero elements of $\fg_{\beta - n \, \alpha}$.

$\Longrightarrow \ W_\alpha(\beta) = β − n \, α \in \Phi$.
<Spacer size = "2px"/>

Case 2.  $\ \ n < 0.$   <br/>
Use $\eta$, corresponding to $\esl$, in place of $\zeta$.

---

### A few more facts about roots

- $α \in \Phi$ and $s \, \alpha \in \Phi \quad \Longrightarrow \quad s = \pm 1$.

- $α, β \in \Phi$ and  $β \neq ±α \quad \Longrightarrow \quad  
\bigoplus_{n \in \Z} \fg_{\beta + n \alpha}
\quad{}$
is an irreducible representation of $\mathfrak{sl}(2, \C)_α$.

- If $α,β, α+β \in \Phi$, then 
$$[\fg_α,\fg_β]= \fg_{α+β}.$$

*Verify first claim (sketchy):*

A few slides back, we defined the irreducible representation
$$
V = \C \, h_\alpha ⊕ \bigoplus_{k \in \Z, k \neq 0} \!\!\fg_{k\, \alpha}. \phantom{|^{\int^\int}_{\int_\int}}
$$

---

$$
V[2] = \fg_α = \C\ \eta, 
$$
where $\eta \in \mathfrak{sl}(2, \C)_α$ corresponds to $\esl \in \mathfrak{sl}(2, \C)$. 

$\Longrightarrow \quad \ad_\eta : \fg_α → \fg_{2α}\ {}$ is zero. 

In an irreducible representation, $\ker\ \esl$ is the highest weight subspace, so the highest weight of $V$ is $2$.

Hence
$$
V = \fg_{−α} ⊕ \C \, \chi_α ⊕ \fg_α, 
$$
so the only integer multiples of $α$ that are roots are $±α$. 

(See your preferred text for proofs.)

---

### Abstract root systems

If $(\mathbb{E}, \langle \ , \ \rangle)$ is a Euclidean space, and $R$ is a finite set of vectors in $\mathbb{E}$ satisfying

1. $\text{span}\, R = \mathbb{E}$,

2. $\alpha \in R \quad \Longrightarrow \quad s \, \alpha \in R \ \ \Longleftrightarrow \ \ s = \pm 1$,

3. for any $\alpha \in R$, reflection $W_\alpha$ in the hyperplane $\alpha^\perp$ maps $R$ to itself, and

4. for any $\alpha, \beta \in R$, 
$$
n_{\beta \alpha} := 2 \frac {\langle \beta, \alpha \rangle}{\langle \alpha, \alpha \rangle} \in {\mathbb Z},
$$
then $R$ is called an *abstract root system*.

Root spaces of complex semisimple Lie algebras are abstract root spaces. 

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

<!--
---

## FIX

For any semisimple complex Lie algebra $\fg$,
- the subspace $W$ of $V$ generated by the images of a highest weight vector v
E R- is an irreducible under successive applications of root spaces 9/1 for P
subrepresentation;

- an irreducible representation possesses a unique highest weight vector up to rescaling.

---

### Classical semisimple complex algebras

$A_n : \ \ \mathfrak {sl}(n+1, \C)$

$B_n : \ \ \mathfrak {so}(2 \, n+1, \C)$

$C_n : \ \ \mathfrak {sp}(2 \, n, \C)$

$D_n : \ \ \mathfrak {so}(2 \, n, \C), n > 1$
<Spacer size="2px"/>

***Combining root systems:*** If $R_1 ⊂ \mathbb{E}_1$ and $R_2 ⊂ \mathbb{E}_2$ are two root systems, then 
$$
R = R_1 ⊔R_2 ⊂ \mathbb{E}_1 ⊕\mathbb{E}_2, 
$$
with inner product on $\mathbb{E}_1 ⊕\mathbb{E}_2$ such that $\mathbb{E}_1$ and $\mathbb{E}_2$ are orthogonal, is a root system.
<Spacer size="2px"/>

A root system $R$ is called *reducible* if it can be written in the form $R = R_1 ⊔ R_2$, with $R_1 ⊥ R_2$. <br/>
$R$ is *irreducible* if it is not reducible.

-->

---

### Rank of a finite dimensional Lie algebra, regular elements

$\operatorname{rank} \fg$ is the dimension of a Cartan subalgebra of $\fg$. <br/>
(All Cartan subalgebras of $\fg$ have the same dimension.)

Let $\nu(\xi)$ denote the multiplicity of $0$ as a generalized eigenvalue of $\ad_\xi$.

$\xi \in \fg$ is *regular* if $\nu(\xi) = \operatorname{rank} \fg$.
<Spacer size="2px"/>

***Claim:*** $\fg$ complex $\ \ \Longrightarrow \ \ {}$ the set of regular elements is connected, open, and dense in $\fg$.

<Spacer size="2px"/>

***Claim:*** If $\fg$ is a SSFDC Lie algebra, $\operatorname{rank} \fg$ equals the minimum of $\nu: \fg \to \mathbb{N}$. 
<Spacer size="2px"/>

*Neither claim will be proven here.*

<!--
---`

### Example: Rank and regular element calculations for  $\fg =\mathfrak{sl}(n, \C)$

Let $N_j$ denote the $n \times n$ matrix with $1$'s on the $j$-th superdiagonal and $0$'s elsewhere (e.g., $N_j$ is the $n \times n$ Jordan block with eigenvalue $0$).

  has multiplicity $n - 1$.

Let $\xi \in \fg$ have eigenvalues $\lambda_i$. Then eigenvalues of $\operatorname{ad} x$ are $\lambda_i-\lambda_j, i, j=1 \ldots n$; thus, $n(x) \geq n$ with the equality iff all $\lambda_i$ are distinct. Therefore, $\operatorname{rank}(\mathfrak{g l}(n, \mathbb{C}))=n$ and $x \in \mathfrak{g} \mathfrak{l}(n, \mathbb{C})$ is regular iff its eigenvalues are distinct (in which case it must be diagonalizable). A minor modification of this argument shows that $\operatorname{rank}(\mathfrak{sl}(n, \C))= n - 1$ and $\xi \in \mathfrak{sl}(n, \C)$ is regular iff its eigenvalues are distinct.

-->


---
layout: image-right
image: "/Images/rank2rootSystems.png"
backgroundSize: 80%
---

### Possible rank 2 root systems

$$
\begin{array}{|c|c|c|c|}
\hline
n_{αβ} & n_{βα} & \frac {|α|^{2\phantom{\!\!\!\!\!\!|^X}}}{|β|^2} & \varphi \\[7pt]
\hline 
0 & 0 & \phantom{\int^\int} &  \frac π 2\\[7pt]
1 & 1 &  1& \frac {π} 3  \\[7pt] 
-1 &  −1 & 1&  \frac {2π} 3  \\[7pt]
2 & 1 & 2 & \frac {π} 4  \\[7pt]
−2 &  −1 & 2  & \frac {3 π} 4  \\[7pt] 
3 & 1 & 3 & \frac {5 π} 6  \\[7pt] 
- 3 &  −1 & 3 & \frac {π} 6 \\[7pt]  
\hline
\end{array}
$$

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

The *Weyl group* $W$ is the finite subgroup of the orthogonal group $O(\mathbb{E})$ generated by the reflections $\phi_\alpha, \alpha \in R$.
<Spacer size="2px"/>

***Claim:*** The root system $R$ is invariant under the action of $W$. For any $w∈W$ and $α∈R,\ {}$ 
$$
\phi_{w(α)} =w\, \phi_α\, w^{−1}.
$$
<Spacer size="2px"/>

*Verify:* Since reflections are orthogonal, $W ⊂ O(\mathbb{E})$. 

$\text{span}\, R = \mathbb{E} \quad \Longrightarrow \quad{}$ the identity element in the group generated by the $\phi_\alpha$'s must be the identity element of $O(\mathbb{E})$, so $W$ is a subgroup of $O(\mathbb{E})$.

$R$ finite $\quad \Longrightarrow \quad \text{Aut}(R)\ {}$ finite $\quad \Longrightarrow \quad W \ {}$ finite.

The last assertion is a reflection thing.

---

### Weyl chambers

A Weyl chamber is a connected component of $\, \mathbb{E}\backslash \! \lp \cup_{\alpha \in R} \, \alpha^\perp \rp$. 
<Spacer size="1px"/>

There is a bijection between polarizations and Weyl chambers:
$$
C \mapsto \{α∈R : \langle α, v \rangle>0, v∈C \}
$$
and
$$
R_+ \mapsto \{ v∈ \mathbb{E} : \langle α, v \rangle >0 \quad \forall \ α∈R_+\}
$$
<Spacer size="1px"/>

The Weyl chamber determined by $R_+$ is called the *positive Weyl chamber* 
(with respect to the polarization $R = R_+ \cup R_-$ ).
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
The positive Weyl Chamber is shown in the right hand image. $\alpha_1$, $\alpha_2$, and $\alpha_2$ are the simple roots.

---

### Simple roots and Dynkin diagrams

A root $α ∈ R^+$ is called *simple* if it can not be written as a sum of two positive roots.

Denote the set of simple roots by $Π ⊂ R^+$. 

Every positive root can be written as a sum of simple roots.
The Weyl group is generated by reflections determined by simple roots.

If $α, β ∈ R^+$ are simple roots, then $\ \langle α, β \rangle ≤ 0$.

A *Dynkin diagram* is a graph describing the set $\Pi$ of simple roots, with one vertex for each simple root.

The number of edges encodes the angle between simple roots:  $\ \frac {2 \pi} 3$: 1, $\ \frac {3 \pi} 4$: 2, $\ \frac {5 \pi} 6$: 3.

An arrow points to the shorter root if the root length ratio is contrained and $\neq 1$.

---

### Dynkin diagrams of the classical semisimple complex algebras

- $A_n : \ \ \mathfrak {sl}(n+1, \C)$

- $B_n : \ \ \mathfrak {so}(2 \, n+1, \C)$

- $C_n : \ \ \mathfrak {sp}(2 \, n, \C)$

- $D_n : \ \ \mathfrak {so}(2 \, n, \C), n > 1\phantom{X_{\int_\int}}$
<Spacer size="5px"/>

<p align="center">
  <img alt="classical Dynkin diagrams" src="/Images/classicalDynkinDiagrams.png" width="450" >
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
