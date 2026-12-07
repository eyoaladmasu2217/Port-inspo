const r="cubic-bezier(0.77, 0, 0.175, 1)",i="@media (hover: hover) and (pointer: fine)",t=(e,o)=>`
  ${e} {
    position: relative;
    isolation: isolate;
    overflow: visible;
    background: none;
  }
  ${e}::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: ${o};
    transition: scale 300ms ${r};
  }
  ${i} {
    ${e}:hover:not(:active) {
      transform: none;
    }
    ${e}:hover::before {
      scale: 1.03;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    ${e}::before {
      transition: none;
    }
  }
`,s=(e,o,n)=>`
  ${o} {
    transition: scale 600ms ${r};
  }
  ${i} {
    ${e}:hover:not(:active)${n?` ${n}`:""} {
      transform: none;
    }
    ${e}:hover ${o} {
      scale: 1.06;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    ${o} {
      transition: none;
    }
  }
`;export{t as f,s as m};
