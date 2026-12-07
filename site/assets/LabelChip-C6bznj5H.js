import{m as x,j as e,d as n,f as g}from"./glyphs-CdgH-4HG.js";import{I as h,v as w}from"./breakpoints-Bi3GWicc.js";w({Close:g});function S({label:t,color:u="b60",size:f="sm",active:s,keepCase:v,swatch:d,icon:p,onClick:r,href:l,onRemove:b}){let a={"--label-color":`var(--palette-${u})`},i=x(f,{interactive:!!(r||l),active:!!s,"keep-case":!!v}),o=e.jsxs(e.Fragment,{children:[d&&e.jsx(k,{"aria-hidden":!0,style:{background:d}}),p&&e.jsx(h,{name:p,size:12,style:{position:"relative",flexShrink:0}}),t&&e.jsx(z,{children:t})]});return b?e.jsxs(m,{className:x(i,"removable"),style:a,children:[o,e.jsx(C,{type:"button","aria-label":`Remove ${t}`,onClick:b,children:e.jsx(h,{name:"Close",size:10})})]}):l?e.jsx(j,{href:l,className:i,style:a,"aria-current":s?"page":void 0,onClick:r,children:o}):r?e.jsx(y,{type:"button",className:i,style:a,"aria-pressed":s,onClick:r,children:o}):e.jsx(m,{className:i,style:a,children:o})}var c=`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 20px;
  max-width: 160px;
  padding: 0 6px;
  border: none;
  background: none;
  color: var(--label-color);
  font-size: 12px;
  font-weight: 500;
  text-transform: capitalize;
  user-select: none;
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: var(--radius-xs);
    background: var(--label-color);
    opacity: 0.06;
    transition: opacity 0.1s ease;
  }
  &.md {
    gap: 6px;
    height: 24px;
    padding: 0 8px;
    font-size: 13px;
    &::before {
      border-radius: var(--radius-sm);
    }
  }
  &.lg {
    gap: 6px;
    height: 28px;
    padding: 0 10px;
    font-size: 13px;
    &::before {
      border-radius: var(--radius-sm);
    }
  }
  &.interactive {
    cursor: pointer;
    &:hover::before,
    &:focus-visible::before,
    &:active::before {
      opacity: 0.15;
    }
    &:focus-visible {
      outline: 1.5px solid var(--focus-ring-color);
      outline-offset: 1px;
      border-radius: var(--radius-xs);
    }
  }
  &.active::before {
    opacity: 0.15;
  }
  /* Room for Close is always inside the tint, so the chip never changes width. At rest the
     label sits centred across it; on hover it slides back as Close scales in. */
  &.removable {
    padding-right: 4px;
    > span:not([aria-hidden]) {
      transform: translateX(7px);
      transition: transform 0.12s cubic-bezier(0.22, 1, 0.36, 1);
    }
  }
  &.removable:hover,
  &.removable:focus-within {
    &::before {
      opacity: 0.15;
    }
    > span:not([aria-hidden]) {
      transform: none;
      transition-duration: 0.2s;
    }
  }
  &.keep-case {
    max-width: 100%;
    text-transform: none;
  }
`,m=n("span",{target:"ebi1wwa0"})(c),y=n("button",{target:"ebi1wwa0"})(c),j=n("a",{target:"ebi1wwa0"})(c),k=n("span",{target:"e1h7jvwa1"})({name:"1y8pqns",styles:"position:relative;flex-shrink:0;width:8px;height:8px;border-radius:var(--radius-round);box-shadow:0 0 0 1px var(--line-faded)"}),z=n("span",{target:"ebi1wwa1"})({name:"8wfnra",styles:"position:relative;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"}),C=n("button",{target:"e1h7jvwa0"})({name:"1mi4jwz",styles:"position:relative;display:grid;place-items:center;width:14px;height:14px;margin-left:-2px;padding:0;border:none;border-radius:var(--radius-xs);background:none;color:var(--label-color);opacity:0;transform:scale(0.6);cursor:pointer;transition:opacity 0.12s cubic-bezier(0.22, 1, 0.36, 1),transform 0.12s cubic-bezier(0.22, 1, 0.36, 1);.removable:hover>&,.removable:focus-within>&{opacity:1;transform:none;transition-duration:0.2s;}&:hover{background:color-mix(in srgb, var(--label-color) 15%, transparent);}&:focus-visible{outline:1.5px solid var(--focus-ring-color);}@media (prefers-reduced-motion: reduce){transform:none;transition:opacity 0.12s ease-out;.removable>span{transform:none;}}"});export{S as l};
