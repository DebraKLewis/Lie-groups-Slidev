### Cartan subalgebras and rank of finite-dimensional semisimple Lie algebras over $\C$

A *Cartan subalgebra* is a nilpotent subalgebra $\fh$ of $\fg$ that is self-normalizing, i.e. 

$$
\fh = N_\fg(\fh) =  \{ \xi \in \fg : \ad_\xi(\fh) \subseteq \fh \}.
$$

If $\fg$ is a finite-dimensional semisimple Lie algebras over $\C$, 
$\fh$ is a  Cartan subalgebra of $\fg \ \ \Longleftrightarrow \ \ \fh \,{}$ is a maximal toral subalgebras.

***Claim***: If $\ \ft ⊆ \fg\ {}$ is a maximal toral subalgebra, then $\ft$ is self-centralizing, i.e.
$$\fg_0 = \fz(\ft) = \ft.$$

*Verify*: $\quad{}$ If $\xi ∈ \fg_0\ {}$ has Jordan decomposition 

$$
\xi = \xi_s + \xi_n, \qquad \text{then} \qquad \xi_s, \xi_n \in \fg_0.
$$
$\xi_s \, {}$ semisimple $\ \Longrightarrow \ \ft ⊕ \text{span}\{\xi_s \}\ {}$ is toral.

Maximality of $\, \ft \ \Longrightarrow \ \xi_s ∈ \ft$.

$\xi_s \in \ft \quad \Longrightarrow \quad \ad_\xi|_{\fg_0} = \ad_{\xi_n}|_{\fg_0}$ is nilpotent. 

Engel's theorem $\ \Longrightarrow \ \fg_0\, {}$ is nilpotent. 

If we consider $\fg$ as a representation of $\fg_0$, the Killing form of $\fg_0$ is the restriction of the Killing form of $\fg$ to $\fg_0$, and is non-degenerate, so $\fg_0$ is reductive.

---

$\fg_0$ nilpotent and reductive $\ \Longrightarrow \ {}$ $\fg_0$ is abelian.

NTS that all elements of $\, \fg_0\, {}$ are semisimple.

Consider $\xi, \eta \in \fg_0. \ {}$ 

$\ad_{\xi_n} \, {}$ and $\, \fg_0\, {}$ abelian $\ \Longrightarrow\  \ad_{\xi_n} \, \ad_\eta\, {}$ is nilpotent:
$$
( \ad_{\xi_n})^k = 0 \quad\Longrightarrow \quad (\ad_{\xi_n} \, \ad_\eta)^k
= (\ad_\eta)^k (\ad_{\xi_n} )^k = 0.
$$
Hence
$$
\kappa(\xi_n, \eta) = \tr(\ad_{\xi_n} \, \ad_\eta) = 0.
$$

$\kappa|_{\fg_0}\, {}$ nondegenerate implies $\xi_n = 0, \ {}$ so $\, \xi = \xi_s$ is semisimple.

Since $\fg_0 = \fz(\ft)$ is toral, maximality of $\, \ft \ \Longrightarrow \ \fg_0 = \ft. \ {}$ 

---
routeAlias: Cartan-subalgebras
---

### Cartan subalgebras of finite-dimensional semisimple Lie algebras over $\C$

A *Cartan subalgebra* is a nilpotent subalgebra $\fh$ of $\fg$ that is self-normalizing, i.e. 

$$
\fh = N_\fg(\fh) =  \{ \xi \in \fg : \ad_\xi(\fh) \subseteq \fh \}.
$$

We'll restrict our attention to finite-dimensional semisimple Lie algebras over $\C$; 
in this context, Cartan subalgebras are the same thing as maximal toral subalgebras.

Since all maximal toral subalgebras of a semisimple Lie algebra $\fg$ are conjugate w.r.t. $\ \Ad(\fg), \ {}$ the adjoint group of $\fg$.

Hence all Cartan subalgebras of $\fg$ have the same dimension, called the *rank* of $\fg$.

<Spacer size="5px"/>

***Examples***: 
- $\fg = \mathfrak{sl}(n, \C), \ \ft = {}$ traceless diagonal matrices.

- $Z(\text{span} \{\zeta\}) \subseteq \fg,\ {}$ where $\zeta$ is a semisimple element of $\fg$  with distinct eigenvalues

***Example***: $\quad \mathfrak{sl}(n, \C)\ {}$ has rank $n - 1, \ {}$ since the subalgebra of traceless diagonal matrices is a Cartan subalgebra of $\ \mathfrak{sl}(n, \C)$.