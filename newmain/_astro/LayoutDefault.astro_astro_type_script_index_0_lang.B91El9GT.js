const r={color:"hsl(0, 0%, 93%)",size:300,blur:80,opacity:.6,zIndex:1};let t=null,i=!1;function s(o={}){if(i)return;const e={...r,...o};t=document.createElement("div"),t.style.cssText=`
    position: fixed;
    top: 0;
    left: 0;
    width: ${e.size}px;
    height: ${e.size}px;
    background: ${e.color};
    border-radius: 50%;
    filter: blur(${e.blur}px);
    opacity: ${e.opacity};
    pointer-events: none;
    z-index: ${e.zIndex};
    transform: translate(-50%, -50%);
  `,document.body.firstChild?document.body.insertBefore(t,document.body.firstChild):document.body.appendChild(t),document.addEventListener("mousemove",d),i=!0}function d(o){if(!t)return;const e=o.clientX,l=o.clientY;t.style.left=`${e}px`,t.style.top=`${l}px`}const n=()=>s({color:"rgba(100, 150, 255, 0.3)",size:300,blur:80,opacity:.5});"requestIdleCallback"in window?requestIdleCallback(n,{timeout:2e3}):setTimeout(n,200);
