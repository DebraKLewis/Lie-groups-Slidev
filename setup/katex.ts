import { defineKatexSetup } from '@slidev/types'

export default defineKatexSetup(() => {
  return {
    maxExpand: 2000,
    // Add other KaTeX options here

    macros: {
        "\\R": "\\mathbb{R}",
        "\\C": "\\mathbb{C}",
        "\\Z": "\\mathbb{Z}",
        "\\fg": "\\mathfrak{g}",
        "\\fh": "\\mathfrak{h}",
        "\\fk": "\\mathfrak{k}",
        "\\ft": "\\mathfrak{t}",
        "\\Ad": "\\text{Ad}",
        "\\ad": "\\text{ad}",
        "\\radg": "\\text{rad}(\\mathfrak{g})",
        "\\sands": "\\qquad \\text{and} \\qquad",
        "\\av": "\\mathbf{a}",
        "\\bv": "\\mathbf{b}",
        "\\ev": "\\mathbf{e}",
        "\\fv": "\\mathbf{f}",
        "\\pv": "\\mathbf{p}",
        "\\uv": "\\mathbf{u}",
        "\\vv": "\\mathbf{v}",
        "\\wv": "\\mathbf{w}",
        "\\xv": "\\mathbf{x}",
        "\\yv": "\\mathbf{y}",
        "\\gammav": "\\boldsymbol{\\gamma}",
        "\\muv": "\\boldsymbol{\\mu}",
        "\\sigmav": "\\boldsymbol{\\sigma}",
        "\\xiv": "{\\boldsymbol{\\xi}}",
        "\\esl": "{{\\color{green} \\xi_+}}",
        "\\fsl": "{{\\color{red} \\xi_-}}",
        "\\hsl": "{{\\color{blue}\\xi_0}}",
        "\\esla": "{{\\color{green} \\eta}}",
        "\\fsla": "{{\\color{red} \\zeta}}",
        "\\hsla": "{{\\color{blue}\\chi_\\alpha}}",
        "\\ed": "\\rm{d}",
        "\\idm": "\\mathbb{𝟙}",
        "\\calD": "\\mathcal{D}",
        "\\calF": "\\mathcal{F}",
        "\\calL": "\\mathcal{L}",
        "\\calX": "\\mathcal{X}",
        "\\lp": "\\left (",
        "\\rp": "\\right )",
        "\\setdef": "#1 = \\left \\{ #2 \\in #3 \: #4 \\right \\}",
        "\\diffM": "\\text{Diff}(M)",
        "\\cXM": "\\calX(M)",
        "\\smallfrac": "{\\textstyle {#1 \\over #2}}",
        "\\fd": "{\\textstyle {\\delta #1 \\over \\delta #2}}",
        "\\half": "\\smallfrac 1 2",
        "\\dep": "{\\smallfrac {d \\ }{d \\epsilon} \\left . #1 \\right |_{\\epsilon = 0}}",
        "\\eqa": "\\begin{align*} #1 \\end{align*}",
        "\\span": "\\text{span} \\left \\{ #1 \\right \\}"
    }
  }
})