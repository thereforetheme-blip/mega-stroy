"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[939],{5399:(e,t,r)=>{r.d(t,{g:()=>a});var n=r(87548),i=r(67536);class a{static init(){i.l.init();let{LTC_FLOAT_1:e,LTC_FLOAT_2:t,LTC_HALF_1:r,LTC_HALF_2:a}=i.l;n.UniformsLib.LTC_FLOAT_1=e,n.UniformsLib.LTC_FLOAT_2=t,n.UniformsLib.LTC_HALF_1=r,n.UniformsLib.LTC_HALF_2=a}}},5661:(e,t,r)=>{r.d(t,{O:()=>s});var n=r(88945),i=r(86595),a=r(12115),o=r(85339);let s=a.forwardRef(({light:e,args:t,map:r,toneMapped:s=!1,color:l="white",form:c="rect",intensity:u=1,scale:d=1,target:f=[0,0,0],children:h,...p},m)=>{let v=a.useRef(null);return a.useImperativeHandle(m,()=>v.current,[]),a.useLayoutEffect(()=>{h||p.material||((0,i.v)(v.current.material,{color:l}),v.current.material.color.multiplyScalar(u))},[l,u,h,p.material]),a.useLayoutEffect(()=>{p.rotation||v.current.quaternion.identity(),f&&!p.rotation&&("boolean"==typeof f?v.current.lookAt(0,0,0):v.current.lookAt(Array.isArray(f)?new o.Pq0(...f):f))},[f,p.rotation]),d=Array.isArray(d)&&2===d.length?[d[0],d[1],1]:d,a.createElement("mesh",(0,n.A)({ref:v,scale:d},p),"circle"===c?a.createElement("ringGeometry",{args:t||[0,.5,64]}):"ring"===c?a.createElement("ringGeometry",{args:t||[.25,.5,64]}):"rect"===c||"plane"===c?a.createElement("planeGeometry",{args:t||[1,1]}):"box"===c?a.createElement("boxGeometry",{args:t||[1,1,1]}):a.createElement(c,{args:t}),h||a.createElement("meshBasicMaterial",{toneMapped:s,map:r,side:o.$EB}),e&&a.createElement("pointLight",(0,n.A)({castShadow:!0},e)))})},8828:(e,t,r)=>{e.exports=r(83654)},14806:(e,t,r)=>{e.exports=r(30125)},14814:(e,t,r)=>{r.d(t,{r:()=>n});let n=parseInt(r(85339).sPf.replace(/\D+/g,""))},16750:(e,t,r)=>{r.d(t,{N:()=>v});var n=r(88945),i=r(86595),a=r(12115),o=r(85339),s=Object.defineProperty;class l{constructor(){((e,t,r)=>((e,t,r)=>t in e?s(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r)(e,"symbol"!=typeof t?t+"":t,r))(this,"_listeners")}addEventListener(e,t){void 0===this._listeners&&(this._listeners={});let r=this._listeners;void 0===r[e]&&(r[e]=[]),-1===r[e].indexOf(t)&&r[e].push(t)}hasEventListener(e,t){if(void 0===this._listeners)return!1;let r=this._listeners;return void 0!==r[e]&&-1!==r[e].indexOf(t)}removeEventListener(e,t){if(void 0===this._listeners)return;let r=this._listeners[e];if(void 0!==r){let e=r.indexOf(t);-1!==e&&r.splice(e,1)}}dispatchEvent(e){if(void 0===this._listeners)return;let t=this._listeners[e.type];if(void 0!==t){e.target=this;let r=t.slice(0);for(let t=0,n=r.length;t<n;t++)r[t].call(this,e);e.target=null}}}var c=Object.defineProperty,u=(e,t,r)=>(((e,t,r)=>t in e?c(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r)(e,"symbol"!=typeof t?t+"":t,r),r);let d=new o.RlV,f=new o.Zcv,h=Math.cos(Math.PI/180*70),p=(e,t)=>(e%t+t)%t;class m extends l{constructor(e,t){super(),u(this,"object"),u(this,"domElement"),u(this,"enabled",!0),u(this,"target",new o.Pq0),u(this,"minDistance",0),u(this,"maxDistance",1/0),u(this,"minZoom",0),u(this,"maxZoom",1/0),u(this,"minPolarAngle",0),u(this,"maxPolarAngle",Math.PI),u(this,"minAzimuthAngle",-1/0),u(this,"maxAzimuthAngle",1/0),u(this,"enableDamping",!1),u(this,"dampingFactor",.05),u(this,"enableZoom",!0),u(this,"zoomSpeed",1),u(this,"enableRotate",!0),u(this,"rotateSpeed",1),u(this,"enablePan",!0),u(this,"panSpeed",1),u(this,"screenSpacePanning",!0),u(this,"keyPanSpeed",7),u(this,"zoomToCursor",!1),u(this,"autoRotate",!1),u(this,"autoRotateSpeed",2),u(this,"reverseOrbit",!1),u(this,"reverseHorizontalOrbit",!1),u(this,"reverseVerticalOrbit",!1),u(this,"keys",{LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"}),u(this,"mouseButtons",{LEFT:o.kBv.ROTATE,MIDDLE:o.kBv.DOLLY,RIGHT:o.kBv.PAN}),u(this,"touches",{ONE:o.wtR.ROTATE,TWO:o.wtR.DOLLY_PAN}),u(this,"target0"),u(this,"position0"),u(this,"zoom0"),u(this,"_domElementKeyEvents",null),u(this,"getPolarAngle"),u(this,"getAzimuthalAngle"),u(this,"setPolarAngle"),u(this,"setAzimuthalAngle"),u(this,"getDistance"),u(this,"getZoomScale"),u(this,"listenToKeyEvents"),u(this,"stopListenToKeyEvents"),u(this,"saveState"),u(this,"reset"),u(this,"update"),u(this,"connect"),u(this,"dispose"),u(this,"dollyIn"),u(this,"dollyOut"),u(this,"getScale"),u(this,"setScale"),this.object=e,this.domElement=t,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>m.phi,this.getAzimuthalAngle=()=>m.theta,this.setPolarAngle=e=>{let t=p(e,2*Math.PI),n=m.phi;n<0&&(n+=2*Math.PI),t<0&&(t+=2*Math.PI);let i=Math.abs(t-n);2*Math.PI-i<i&&(t<n?t+=2*Math.PI:n+=2*Math.PI),v.phi=t-n,r.update()},this.setAzimuthalAngle=e=>{let t=p(e,2*Math.PI),n=m.theta;n<0&&(n+=2*Math.PI),t<0&&(t+=2*Math.PI);let i=Math.abs(t-n);2*Math.PI-i<i&&(t<n?t+=2*Math.PI:n+=2*Math.PI),v.theta=t-n,r.update()},this.getDistance=()=>r.object.position.distanceTo(r.target),this.listenToKeyEvents=e=>{e.addEventListener("keydown",ee),this._domElementKeyEvents=e},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener("keydown",ee),this._domElementKeyEvents=null},this.saveState=()=>{r.target0.copy(r.target),r.position0.copy(r.object.position),r.zoom0=r.object.zoom},this.reset=()=>{r.target.copy(r.target0),r.object.position.copy(r.position0),r.object.zoom=r.zoom0,r.object.updateProjectionMatrix(),r.dispatchEvent(n),r.update(),l=s.NONE},this.update=(()=>{let t=new o.Pq0,i=new o.Pq0(0,1,0),a=new o.PTz().setFromUnitVectors(e.up,i),u=a.clone().invert(),p=new o.Pq0,w=new o.PTz,b=2*Math.PI;return function(){let x=r.object.position;a.setFromUnitVectors(e.up,i),u.copy(a).invert(),t.copy(x).sub(r.target),t.applyQuaternion(a),m.setFromVector3(t),r.autoRotate&&l===s.NONE&&I(2*Math.PI/60/60*r.autoRotateSpeed),r.enableDamping?(m.theta+=v.theta*r.dampingFactor,m.phi+=v.phi*r.dampingFactor):(m.theta+=v.theta,m.phi+=v.phi);let E=r.minAzimuthAngle,S=r.maxAzimuthAngle;isFinite(E)&&isFinite(S)&&(E<-Math.PI?E+=b:E>Math.PI&&(E-=b),S<-Math.PI?S+=b:S>Math.PI&&(S-=b),E<=S?m.theta=Math.max(E,Math.min(S,m.theta)):m.theta=m.theta>(E+S)/2?Math.max(E,m.theta):Math.min(S,m.theta)),m.phi=Math.max(r.minPolarAngle,Math.min(r.maxPolarAngle,m.phi)),m.makeSafe(),!0===r.enableDamping?r.target.addScaledVector(y,r.dampingFactor):r.target.add(y),r.zoomToCursor&&U||r.object.isOrthographicCamera?m.radius=B(m.radius):m.radius=B(m.radius*g),t.setFromSpherical(m),t.applyQuaternion(u),x.copy(r.target).add(t),r.object.matrixAutoUpdate||r.object.updateMatrix(),r.object.lookAt(r.target),!0===r.enableDamping?(v.theta*=1-r.dampingFactor,v.phi*=1-r.dampingFactor,y.multiplyScalar(1-r.dampingFactor)):(v.set(0,0,0),y.set(0,0,0));let M=!1;if(r.zoomToCursor&&U){let n=null;if(r.object instanceof o.ubm&&r.object.isPerspectiveCamera){let e=t.length();n=B(e*g);let i=e-n;r.object.position.addScaledVector(O,i),r.object.updateMatrixWorld()}else if(r.object.isOrthographicCamera){let e=new o.Pq0(T.x,T.y,0);e.unproject(r.object),r.object.zoom=Math.max(r.minZoom,Math.min(r.maxZoom,r.object.zoom/g)),r.object.updateProjectionMatrix(),M=!0;let i=new o.Pq0(T.x,T.y,0);i.unproject(r.object),r.object.position.sub(i).add(e),r.object.updateMatrixWorld(),n=t.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),r.zoomToCursor=!1;null!==n&&(r.screenSpacePanning?r.target.set(0,0,-1).transformDirection(r.object.matrix).multiplyScalar(n).add(r.object.position):(d.origin.copy(r.object.position),d.direction.set(0,0,-1).transformDirection(r.object.matrix),Math.abs(r.object.up.dot(d.direction))<h?e.lookAt(r.target):(f.setFromNormalAndCoplanarPoint(r.object.up,r.target),d.intersectPlane(f,r.target))))}else r.object instanceof o.qUd&&r.object.isOrthographicCamera&&(M=1!==g)&&(r.object.zoom=Math.max(r.minZoom,Math.min(r.maxZoom,r.object.zoom/g)),r.object.updateProjectionMatrix());return g=1,U=!1,!!(M||p.distanceToSquared(r.object.position)>c||8*(1-w.dot(r.object.quaternion))>c)&&(r.dispatchEvent(n),p.copy(r.object.position),w.copy(r.object.quaternion),M=!1,!0)}})(),this.connect=e=>{r.domElement=e,r.domElement.style.touchAction="none",r.domElement.addEventListener("contextmenu",et),r.domElement.addEventListener("pointerdown",Z),r.domElement.addEventListener("pointercancel",K),r.domElement.addEventListener("wheel",J)},this.dispose=()=>{var e,t,n,i,a,o;r.domElement&&(r.domElement.style.touchAction="auto"),null==(e=r.domElement)||e.removeEventListener("contextmenu",et),null==(t=r.domElement)||t.removeEventListener("pointerdown",Z),null==(n=r.domElement)||n.removeEventListener("pointercancel",K),null==(i=r.domElement)||i.removeEventListener("wheel",J),null==(a=r.domElement)||a.ownerDocument.removeEventListener("pointermove",Q),null==(o=r.domElement)||o.ownerDocument.removeEventListener("pointerup",K),null!==r._domElementKeyEvents&&r._domElementKeyEvents.removeEventListener("keydown",ee)};let r=this,n={type:"change"},i={type:"start"},a={type:"end"},s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},l=s.NONE,c=1e-6,m=new o.YHV,v=new o.YHV,g=1,y=new o.Pq0,w=new o.I9Y,b=new o.I9Y,x=new o.I9Y,E=new o.I9Y,S=new o.I9Y,M=new o.I9Y,_=new o.I9Y,A=new o.I9Y,P=new o.I9Y,O=new o.Pq0,T=new o.I9Y,U=!1,L=[],R={};function C(){return Math.pow(.95,r.zoomSpeed)}function I(e){r.reverseOrbit||r.reverseHorizontalOrbit?v.theta+=e:v.theta-=e}function k(e){r.reverseOrbit||r.reverseVerticalOrbit?v.phi+=e:v.phi-=e}let z=(()=>{let e=new o.Pq0;return function(t,r){e.setFromMatrixColumn(r,0),e.multiplyScalar(-t),y.add(e)}})(),D=(()=>{let e=new o.Pq0;return function(t,n){!0===r.screenSpacePanning?e.setFromMatrixColumn(n,1):(e.setFromMatrixColumn(n,0),e.crossVectors(r.object.up,e)),e.multiplyScalar(t),y.add(e)}})(),j=(()=>{let e=new o.Pq0;return function(t,n){let i=r.domElement;if(i&&r.object instanceof o.ubm&&r.object.isPerspectiveCamera){let a=r.object.position;e.copy(a).sub(r.target);let o=e.length();z(2*t*(o*=Math.tan(r.object.fov/2*Math.PI/180))/i.clientHeight,r.object.matrix),D(2*n*o/i.clientHeight,r.object.matrix)}else i&&r.object instanceof o.qUd&&r.object.isOrthographicCamera?(z(t*(r.object.right-r.object.left)/r.object.zoom/i.clientWidth,r.object.matrix),D(n*(r.object.top-r.object.bottom)/r.object.zoom/i.clientHeight,r.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),r.enablePan=!1)}})();function F(e){r.object instanceof o.ubm&&r.object.isPerspectiveCamera||r.object instanceof o.qUd&&r.object.isOrthographicCamera?g=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),r.enableZoom=!1)}function H(e){if(!r.zoomToCursor||!r.domElement)return;U=!0;let t=r.domElement.getBoundingClientRect(),n=e.clientX-t.left,i=e.clientY-t.top,a=t.width,o=t.height;T.x=n/a*2-1,T.y=-(i/o*2)+1,O.set(T.x,T.y,1).unproject(r.object).sub(r.object.position).normalize()}function B(e){return Math.max(r.minDistance,Math.min(r.maxDistance,e))}function N(e){w.set(e.clientX,e.clientY)}function q(e){E.set(e.clientX,e.clientY)}function W(){if(1==L.length)w.set(L[0].pageX,L[0].pageY);else{let e=.5*(L[0].pageX+L[1].pageX),t=.5*(L[0].pageY+L[1].pageY);w.set(e,t)}}function Y(){if(1==L.length)E.set(L[0].pageX,L[0].pageY);else{let e=.5*(L[0].pageX+L[1].pageX),t=.5*(L[0].pageY+L[1].pageY);E.set(e,t)}}function G(){let e=L[0].pageX-L[1].pageX,t=L[0].pageY-L[1].pageY,r=Math.sqrt(e*e+t*t);_.set(0,r)}function V(e){if(1==L.length)b.set(e.pageX,e.pageY);else{let t=en(e),r=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);b.set(r,n)}x.subVectors(b,w).multiplyScalar(r.rotateSpeed);let t=r.domElement;t&&(I(2*Math.PI*x.x/t.clientHeight),k(2*Math.PI*x.y/t.clientHeight)),w.copy(b)}function X(e){if(1==L.length)S.set(e.pageX,e.pageY);else{let t=en(e),r=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);S.set(r,n)}M.subVectors(S,E).multiplyScalar(r.panSpeed),j(M.x,M.y),E.copy(S)}function $(e){var t;let n=en(e),i=e.pageX-n.x,a=e.pageY-n.y,o=Math.sqrt(i*i+a*a);A.set(0,o),P.set(0,Math.pow(A.y/_.y,r.zoomSpeed)),t=P.y,F(g/t),_.copy(A)}function Z(e){var t,n,a;!1!==r.enabled&&(0===L.length&&(null==(t=r.domElement)||t.ownerDocument.addEventListener("pointermove",Q),null==(n=r.domElement)||n.ownerDocument.addEventListener("pointerup",K)),a=e,L.push(a),"touch"===e.pointerType?function(e){switch(er(e),L.length){case 1:switch(r.touches.ONE){case o.wtR.ROTATE:if(!1===r.enableRotate)return;W(),l=s.TOUCH_ROTATE;break;case o.wtR.PAN:if(!1===r.enablePan)return;Y(),l=s.TOUCH_PAN;break;default:l=s.NONE}break;case 2:switch(r.touches.TWO){case o.wtR.DOLLY_PAN:if(!1===r.enableZoom&&!1===r.enablePan)return;r.enableZoom&&G(),r.enablePan&&Y(),l=s.TOUCH_DOLLY_PAN;break;case o.wtR.DOLLY_ROTATE:if(!1===r.enableZoom&&!1===r.enableRotate)return;r.enableZoom&&G(),r.enableRotate&&W(),l=s.TOUCH_DOLLY_ROTATE;break;default:l=s.NONE}break;default:l=s.NONE}l!==s.NONE&&r.dispatchEvent(i)}(e):function(e){let t;switch(e.button){case 0:t=r.mouseButtons.LEFT;break;case 1:t=r.mouseButtons.MIDDLE;break;case 2:t=r.mouseButtons.RIGHT;break;default:t=-1}switch(t){case o.kBv.DOLLY:if(!1===r.enableZoom)return;H(e),_.set(e.clientX,e.clientY),l=s.DOLLY;break;case o.kBv.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(!1===r.enablePan)return;q(e),l=s.PAN}else{if(!1===r.enableRotate)return;N(e),l=s.ROTATE}break;case o.kBv.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(!1===r.enableRotate)return;N(e),l=s.ROTATE}else{if(!1===r.enablePan)return;q(e),l=s.PAN}break;default:l=s.NONE}l!==s.NONE&&r.dispatchEvent(i)}(e))}function Q(e){!1!==r.enabled&&("touch"===e.pointerType?function(e){switch(er(e),l){case s.TOUCH_ROTATE:if(!1===r.enableRotate)return;V(e),r.update();break;case s.TOUCH_PAN:if(!1===r.enablePan)return;X(e),r.update();break;case s.TOUCH_DOLLY_PAN:if(!1===r.enableZoom&&!1===r.enablePan)return;r.enableZoom&&$(e),r.enablePan&&X(e),r.update();break;case s.TOUCH_DOLLY_ROTATE:if(!1===r.enableZoom&&!1===r.enableRotate)return;r.enableZoom&&$(e),r.enableRotate&&V(e),r.update();break;default:l=s.NONE}}(e):function(e){if(!1!==r.enabled)switch(l){case s.ROTATE:if(!1===r.enableRotate)return;b.set(e.clientX,e.clientY),x.subVectors(b,w).multiplyScalar(r.rotateSpeed);let t=r.domElement;t&&(I(2*Math.PI*x.x/t.clientHeight),k(2*Math.PI*x.y/t.clientHeight)),w.copy(b),r.update();break;case s.DOLLY:var n,i;if(!1===r.enableZoom)return;(A.set(e.clientX,e.clientY),P.subVectors(A,_),P.y>0)?(n=C(),F(g/n)):P.y<0&&(i=C(),F(g*i)),_.copy(A),r.update();break;case s.PAN:if(!1===r.enablePan)return;S.set(e.clientX,e.clientY),M.subVectors(S,E).multiplyScalar(r.panSpeed),j(M.x,M.y),E.copy(S),r.update()}}(e))}function K(e){var t,n,i;(function(e){delete R[e.pointerId];for(let t=0;t<L.length;t++)if(L[t].pointerId==e.pointerId)return void L.splice(t,1)})(e),0===L.length&&(null==(t=r.domElement)||t.releasePointerCapture(e.pointerId),null==(n=r.domElement)||n.ownerDocument.removeEventListener("pointermove",Q),null==(i=r.domElement)||i.ownerDocument.removeEventListener("pointerup",K)),r.dispatchEvent(a),l=s.NONE}function J(e){if(!1!==r.enabled&&!1!==r.enableZoom&&(l===s.NONE||l===s.ROTATE)){var t,n;e.preventDefault(),r.dispatchEvent(i),(H(e),e.deltaY<0)?(t=C(),F(g*t)):e.deltaY>0&&(n=C(),F(g/n)),r.update(),r.dispatchEvent(a)}}function ee(e){if(!1!==r.enabled&&!1!==r.enablePan){let t=!1;switch(e.code){case r.keys.UP:j(0,r.keyPanSpeed),t=!0;break;case r.keys.BOTTOM:j(0,-r.keyPanSpeed),t=!0;break;case r.keys.LEFT:j(r.keyPanSpeed,0),t=!0;break;case r.keys.RIGHT:j(-r.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),r.update())}}function et(e){!1!==r.enabled&&e.preventDefault()}function er(e){let t=R[e.pointerId];void 0===t&&(t=new o.I9Y,R[e.pointerId]=t),t.set(e.pageX,e.pageY)}function en(e){return R[(e.pointerId===L[0].pointerId?L[1]:L[0]).pointerId]}this.dollyIn=(e=C())=>{F(g*e),r.update()},this.dollyOut=(e=C())=>{F(g/e),r.update()},this.getScale=()=>g,this.setScale=e=>{F(e),r.update()},this.getZoomScale=()=>C(),void 0!==t&&this.connect(t),this.update()}}let v=a.forwardRef(({makeDefault:e,camera:t,regress:r,domElement:o,enableDamping:s=!0,keyEvents:l=!1,onChange:c,onStart:u,onEnd:d,...f},h)=>{let p=(0,i.D)(e=>e.invalidate),v=(0,i.D)(e=>e.camera),g=(0,i.D)(e=>e.gl),y=(0,i.D)(e=>e.events),w=(0,i.D)(e=>e.setEvents),b=(0,i.D)(e=>e.set),x=(0,i.D)(e=>e.get),E=(0,i.D)(e=>e.performance),S=t||v,M=o||y.connected||g.domElement,_=a.useMemo(()=>new m(S),[S]);return(0,i.F)(()=>{_.enabled&&_.update()},-1),a.useEffect(()=>(l&&_.connect(!0===l?M:l),_.connect(M),()=>void _.dispose()),[l,M,r,_,p]),a.useEffect(()=>{let e=e=>{p(),r&&E.regress(),c&&c(e)},t=e=>{u&&u(e)},n=e=>{d&&d(e)};return _.addEventListener("change",e),_.addEventListener("start",t),_.addEventListener("end",n),()=>{_.removeEventListener("start",t),_.removeEventListener("end",n),_.removeEventListener("change",e)}},[c,u,d,_,p,w]),a.useEffect(()=>{if(e){let e=x().controls;return b({controls:_}),()=>b({controls:e})}},[e,_]),a.createElement("primitive",(0,n.A)({ref:h,object:_,enableDamping:s},f))})},20878:(e,t,r)=>{r.d(t,{l:()=>s});var n=r(88945),i=r(12115),a=r(85339),o=r(51288);let s=i.forwardRef(({threshold:e=15,geometry:t,...r},s)=>{let l=i.useRef(null);i.useImperativeHandle(s,()=>l.current,[]);let c=i.useMemo(()=>[0,0,0,1,0,0],[]),u=i.useRef(null),d=i.useRef(null);return i.useLayoutEffect(()=>{let r=l.current.parent,n=null!=t?t:null==r?void 0:r.geometry;if(!n||u.current===n&&d.current===e)return;u.current=n,d.current=e;let i=new a.TDQ(n,e).attributes.position.array;l.current.geometry.setPositions(i),l.current.geometry.attributes.instanceStart.needsUpdate=!0,l.current.geometry.attributes.instanceEnd.needsUpdate=!0,l.current.computeLineDistances()}),i.createElement(o.N,(0,n.A)({segments:!0,points:c,ref:l,raycast:()=>null},r))})},23689:(e,t,r)=>{r.d(t,{DY:()=>o,IU:()=>l,uv:()=>s});let n=[];function i(e,t,r=(e,t)=>e===t){if(e===t)return!0;if(!e||!t)return!1;let n=e.length;if(t.length!==n)return!1;for(let i=0;i<n;i++)if(!r(e[i],t[i]))return!1;return!0}function a(e,t=null,r=!1,o={}){for(let a of(null===t&&(t=[e]),n))if(i(t,a.keys,a.equal)){if(r)return;if(Object.prototype.hasOwnProperty.call(a,"error"))throw a.error;if(Object.prototype.hasOwnProperty.call(a,"response"))return o.lifespan&&o.lifespan>0&&(a.timeout&&clearTimeout(a.timeout),a.timeout=setTimeout(a.remove,o.lifespan)),a.response;if(!r)throw a.promise}let s={keys:t,equal:o.equal,remove:()=>{let e=n.indexOf(s);-1!==e&&n.splice(e,1)},promise:("object"==typeof e&&"function"==typeof e.then?e:e(...t)).then(e=>{s.response=e,o.lifespan&&o.lifespan>0&&(s.timeout=setTimeout(s.remove,o.lifespan))}).catch(e=>s.error=e)};if(n.push(s),!r)throw s.promise}let o=(e,t,r)=>a(e,t,!1,r),s=(e,t,r)=>void a(e,t,!0,r),l=e=>{if(void 0===e||0===e.length)n.splice(0,n.length);else{let t=n.find(t=>i(e,t.keys,t.equal));t&&t.remove()}}},30125:(e,t,r)=>{var n=r(12115),i="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},a=n.useState,o=n.useEffect,s=n.useLayoutEffect,l=n.useDebugValue;function c(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!i(e,r)}catch(e){return!0}}var u="undefined"==typeof window||void 0===window.document||void 0===window.document.createElement?function(e,t){return t()}:function(e,t){var r=t(),n=a({inst:{value:r,getSnapshot:t}}),i=n[0].inst,u=n[1];return s(function(){i.value=r,i.getSnapshot=t,c(i)&&u({inst:i})},[e,r,t]),o(function(){return c(i)&&u({inst:i}),e(function(){c(i)&&u({inst:i})})},[e]),l(r),r};t.useSyncExternalStore=void 0!==n.useSyncExternalStore?n.useSyncExternalStore:u},30258:(e,t,r)=>{r.d(t,{Hl:()=>d});var n=r(86595),i=r(12115),a=r(87548);function o(e,t){let r;return(...n)=>{window.clearTimeout(r),r=window.setTimeout(()=>e(...n),t)}}let s=["x","y","top","bottom","left","right","width","height"];var l=r(54735),c=r(95155);function u({ref:e,children:t,fallback:r,resize:l,style:u,gl:d,events:f=n.f,eventSource:h,eventPrefix:p,shadows:m,linear:v,flat:g,legacy:y,orthographic:w,frameloop:b,dpr:x,performance:E,raycaster:S,camera:M,scene:_,onPointerMissed:A,onCreated:P,...O}){i.useMemo(()=>(0,n.e)(a),[]);let T=(0,n.u)(),[U,L]=function({debounce:e,scroll:t,polyfill:r,offsetSize:n}={debounce:0,scroll:!1,offsetSize:!1}){var a,l,c;let u=r||("undefined"==typeof window?class{}:window.ResizeObserver);if(!u)throw Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");let[d,f]=(0,i.useState)({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),h=(0,i.useRef)({element:null,scrollContainers:null,resizeObserver:null,lastBounds:d,orientationHandler:null}),p=e?"number"==typeof e?e:e.scroll:null,m=e?"number"==typeof e?e:e.resize:null,v=(0,i.useRef)(!1);(0,i.useEffect)(()=>(v.current=!0,()=>void(v.current=!1)));let[g,y,w]=(0,i.useMemo)(()=>{let e=()=>{let e,t;if(!h.current.element)return;let{left:r,top:i,width:a,height:o,bottom:l,right:c,x:u,y:d}=h.current.element.getBoundingClientRect(),p={left:r,top:i,width:a,height:o,bottom:l,right:c,x:u,y:d};h.current.element instanceof HTMLElement&&n&&(p.height=h.current.element.offsetHeight,p.width=h.current.element.offsetWidth),Object.freeze(p),v.current&&(e=h.current.lastBounds,t=p,!s.every(r=>e[r]===t[r]))&&f(h.current.lastBounds=p)};return[e,m?o(e,m):e,p?o(e,p):e]},[f,n,p,m]);function b(){h.current.scrollContainers&&(h.current.scrollContainers.forEach(e=>e.removeEventListener("scroll",w,!0)),h.current.scrollContainers=null),h.current.resizeObserver&&(h.current.resizeObserver.disconnect(),h.current.resizeObserver=null),h.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",h.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",h.current.orientationHandler))}function x(){h.current.element&&(h.current.resizeObserver=new u(w),h.current.resizeObserver.observe(h.current.element),t&&h.current.scrollContainers&&h.current.scrollContainers.forEach(e=>e.addEventListener("scroll",w,{capture:!0,passive:!0})),h.current.orientationHandler=()=>{w()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",h.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",h.current.orientationHandler))}return a=w,l=!!t,(0,i.useEffect)(()=>{if(l)return window.addEventListener("scroll",a,{capture:!0,passive:!0}),()=>void window.removeEventListener("scroll",a,!0)},[a,l]),c=y,(0,i.useEffect)(()=>(window.addEventListener("resize",c),()=>void window.removeEventListener("resize",c)),[c]),(0,i.useEffect)(()=>{b(),x()},[t,w,y]),(0,i.useEffect)(()=>b,[]),[e=>{e&&e!==h.current.element&&(b(),h.current.element=e,h.current.scrollContainers=function e(t){let r=[];if(!t||t===document.body)return r;let{overflow:n,overflowX:i,overflowY:a}=window.getComputedStyle(t);return[n,i,a].some(e=>"auto"===e||"scroll"===e)&&r.push(t),[...r,...e(t.parentElement)]}(e),x())},d,g]}({scroll:!0,debounce:{scroll:50,resize:0},...l}),R=i.useRef(null),C=i.useRef(null);i.useImperativeHandle(e,()=>R.current);let I=(0,n.a)(A),k=i.useCallback(e=>null==I.current?void 0:I.current(e),[I]),[z,D]=i.useState(!1),[j,F]=i.useState(!1);if(z)throw z;if(j)throw j;let H=i.useRef(null),[B,N]=(0,n.b)(),q=i.useRef(null),W=()=>h?(0,n.i)(h)?h.current:h:C.current;i.useInsertionEffect(()=>()=>{let e=H.current;H.current=null,null==e||e.unmount()},[]),(0,n.c)(()=>{let e=R.current;L.width>0&&L.height>0&&e&&(H.current||(H.current=(0,n.d)(e)),H.current.configure({gl:d,scene:_,events:f,shadows:m,linear:v,flat:g,legacy:y,orthographic:w,frameloop:b,dpr:x,performance:E,raycaster:S,camera:M,size:L,onPointerMissed:k,onCreated:e=>{var t;q.current=e,null==e.events.connect||e.events.connect(null!=(t=W())?t:C.current),p&&e.setEvents({compute:(e,t)=>{let r=e[p+"X"],n=e[p+"Y"];t.pointer.set(r/t.size.width*2-1,-(2*(n/t.size.height))+1),t.raycaster.setFromCamera(t.pointer,t.camera)}}),null==P||P(e)}}).catch(F),"fulfilled"===H.current.ready.status?H.current.render((0,c.jsx)(T,{children:(0,c.jsx)(n.E,{set:F,children:(0,c.jsx)(i.Suspense,{fallback:(0,c.jsx)(n.B,{set:D}),children:null!=t?t:null})})})):"pending"===H.current.ready.status&&N(H.current.ready))}),i.useEffect(()=>{var e;let t=null==(e=q.current)?void 0:e.get(),r=W();t&&r&&t.events.connected!==r&&(null==t.events.connect||t.events.connect(r))}),i.useEffect(()=>{let e=R.current;return()=>{var t;e.isConnected||null==(t=H.current)||t.unmount()}},[]);let Y=h?"none":"auto";return(0,c.jsxs)("div",{ref:C,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",pointerEvents:Y,...u},...O,children:[(0,c.jsx)("div",{ref:U,style:{width:"100%",height:"100%"},children:(0,c.jsx)("canvas",{ref:R,style:{display:"block"},children:r})}),B]})}function d(e){return(0,c.jsx)(l.Af,{children:(0,c.jsx)(u,{...e})})}r(49914)},43646:(e,t,r)=>{let n,i;r.d(t,{E:()=>w});var a=r(88945),o=r(12115),s=r(12669),l=r(85339),c=r(86595);let u=new l.Pq0,d=new l.Pq0,f=new l.Pq0,h=new l.I9Y;function p(e,t,r){let n=u.setFromMatrixPosition(e.matrixWorld);n.project(t);let i=r.width/2,a=r.height/2;return[n.x*i+i,-(n.y*a)+a]}let m=e=>1e-10>Math.abs(e)?0:e;function v(e,t,r=""){let n="matrix3d(";for(let r=0;16!==r;r++)n+=m(t[r]*e.elements[r])+(15!==r?",":")");return r+n}let g=(n=[1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1],e=>v(e,n)),y=(i=e=>[1/e,1/e,1/e,1,-1/e,-1/e,-1/e,-1,1/e,1/e,1/e,1,1,1,1,1],(e,t)=>v(e,i(t),"translate(-50%,-50%)")),w=o.forwardRef(({children:e,eps:t=.001,style:r,className:n,prepend:i,center:v,fullscreen:w,portal:b,distanceFactor:x,sprite:E=!1,transform:S=!1,occlude:M,onOcclude:_,castShadow:A,receiveShadow:P,material:O,geometry:T,zIndexRange:U=[0x1000037,0],calculatePosition:L=p,as:R="div",wrapperClass:C,pointerEvents:I="auto",...k},z)=>{let{gl:D,camera:j,scene:F,size:H,raycaster:B,events:N,viewport:q}=(0,c.D)(),[W]=o.useState(()=>document.createElement(R)),Y=o.useRef(null),G=o.useRef(null),V=o.useRef(0),X=o.useRef([0,0]),$=o.useRef(null),Z=o.useRef(null),Q=(null==b?void 0:b.current)||N.connected||D.domElement.parentNode,K=o.useRef(null),J=o.useRef(!1),ee=o.useMemo(()=>M&&"blending"!==M||Array.isArray(M)&&M.length&&function(e){return e&&"object"==typeof e&&"current"in e}(M[0]),[M]);o.useLayoutEffect(()=>{let e=D.domElement;M&&"blending"===M?(e.style.zIndex=`${Math.floor(U[0]/2)}`,e.style.position="absolute",e.style.pointerEvents="none"):(e.style.zIndex=null,e.style.position=null,e.style.pointerEvents=null)},[M]),o.useLayoutEffect(()=>{if(G.current){let e=Y.current=s.createRoot(W);if(F.updateMatrixWorld(),S)W.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{let e=L(G.current,j,H);W.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${e[0]}px,${e[1]}px,0);transform-origin:0 0;`}return Q&&(i?Q.prepend(W):Q.appendChild(W)),()=>{Q&&Q.removeChild(W),e.unmount()}}},[Q,S]),o.useLayoutEffect(()=>{C&&(W.className=C)},[C]);let et=o.useMemo(()=>S?{position:"absolute",top:0,left:0,width:H.width,height:H.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:v?"translate3d(-50%,-50%,0)":"none",...w&&{top:-H.height/2,left:-H.width/2,width:H.width,height:H.height},...r},[r,v,w,H,S]),er=o.useMemo(()=>({position:"absolute",pointerEvents:I}),[I]);o.useLayoutEffect(()=>{var t,i;J.current=!1,S?null==(t=Y.current)||t.render(o.createElement("div",{ref:$,style:et},o.createElement("div",{ref:Z,style:er},o.createElement("div",{ref:z,className:n,style:r,children:e})))):null==(i=Y.current)||i.render(o.createElement("div",{ref:z,style:et,className:n,children:e}))});let en=o.useRef(!0);(0,c.F)(e=>{if(G.current){j.updateMatrixWorld(),G.current.updateWorldMatrix(!0,!1);let e=S?X.current:L(G.current,j,H);if(S||Math.abs(V.current-j.zoom)>t||Math.abs(X.current[0]-e[0])>t||Math.abs(X.current[1]-e[1])>t){let t=function(e,t){let r=u.setFromMatrixPosition(e.matrixWorld),n=d.setFromMatrixPosition(t.matrixWorld),i=r.sub(n),a=t.getWorldDirection(f);return i.angleTo(a)>Math.PI/2}(G.current,j),r=!1;ee&&(Array.isArray(M)?r=M.map(e=>e.current):"blending"!==M&&(r=[F]));let n=en.current;r?en.current=function(e,t,r,n){let i=u.setFromMatrixPosition(e.matrixWorld),a=i.clone();a.project(t),h.set(a.x,a.y),r.setFromCamera(h,t);let o=r.intersectObjects(n,!0);if(o.length){let e=o[0].distance;return i.distanceTo(r.ray.origin)<e}return!0}(G.current,j,B,r)&&!t:en.current=!t,n!==en.current&&(_?_(!en.current):W.style.display=en.current?"block":"none");let i=Math.floor(U[0]/2),a=M?ee?[U[0],i]:[i-1,0]:U;if(W.style.zIndex=`${function(e,t,r){if(t instanceof l.ubm||t instanceof l.qUd){let n=u.setFromMatrixPosition(e.matrixWorld),i=d.setFromMatrixPosition(t.matrixWorld),a=n.distanceTo(i),o=(r[1]-r[0])/(t.far-t.near),s=r[1]-o*t.far;return Math.round(o*a+s)}}(G.current,j,a)}`,S){let[e,t]=[H.width/2,H.height/2],r=j.projectionMatrix.elements[5]*t,{isOrthographicCamera:n,top:i,left:a,bottom:o,right:s}=j,l=g(j.matrixWorldInverse),c=n?`scale(${r})translate(${m(-(s+a)/2)}px,${m((i+o)/2)}px)`:`translateZ(${r}px)`,u=G.current.matrixWorld;E&&((u=j.matrixWorldInverse.clone().transpose().copyPosition(u).scale(G.current.scale)).elements[3]=u.elements[7]=u.elements[11]=0,u.elements[15]=1),W.style.width=H.width+"px",W.style.height=H.height+"px",W.style.perspective=n?"":`${r}px`,$.current&&Z.current&&($.current.style.transform=`${c}${l}translate(${e}px,${t}px)`,Z.current.style.transform=y(u,1/((x||10)/400)))}else{let t=void 0===x?1:function(e,t){if(t instanceof l.qUd)return t.zoom;if(!(t instanceof l.ubm))return 1;{let r=u.setFromMatrixPosition(e.matrixWorld),n=d.setFromMatrixPosition(t.matrixWorld);return 1/(2*Math.tan(t.fov*Math.PI/180/2)*r.distanceTo(n))}}(G.current,j)*x;W.style.transform=`translate3d(${e[0]}px,${e[1]}px,0) scale(${t})`}X.current=e,V.current=j.zoom}}if(!ee&&K.current&&!J.current)if(S){if($.current){let e=$.current.children[0];if(null!=e&&e.clientWidth&&null!=e&&e.clientHeight){let{isOrthographicCamera:t}=j;if(t||T)k.scale&&(Array.isArray(k.scale)?k.scale instanceof l.Pq0?K.current.scale.copy(k.scale.clone().divideScalar(1)):K.current.scale.set(1/k.scale[0],1/k.scale[1],1/k.scale[2]):K.current.scale.setScalar(1/k.scale));else{let t=(x||10)/400,r=e.clientWidth*t,n=e.clientHeight*t;K.current.scale.set(r,n,1)}J.current=!0}}}else{let t=W.children[0];if(null!=t&&t.clientWidth&&null!=t&&t.clientHeight){let e=1/q.factor,r=t.clientWidth*e,n=t.clientHeight*e;K.current.scale.set(r,n,1),J.current=!0}K.current.lookAt(e.camera.position)}});let ei=o.useMemo(()=>({vertexShader:S?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[S]);return o.createElement("group",(0,a.A)({},k,{ref:G}),M&&!ee&&o.createElement("mesh",{castShadow:A,receiveShadow:P,ref:K},T||o.createElement("planeGeometry",null),O||o.createElement("shaderMaterial",{side:l.$EB,vertexShader:ei.vertexShader,fragmentShader:ei.fragmentShader})))})},49914:(e,t,r)=>{e.exports=r(66451)},51288:(e,t,r)=>{let n,i;r.d(t,{N:()=>C});var a=r(88945),o=r(12115),s=r(85339),l=r(86595);let c=new s.NRn,u=new s.Pq0;class d extends s.CmU{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new s.qtW([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new s.qtW([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,r=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),r.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let r=new s.LuO(t,6,1);return this.setAttribute("instanceStart",new s.eHs(r,3,0)),this.setAttribute("instanceEnd",new s.eHs(r,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let r;e instanceof Float32Array?r=e:Array.isArray(e)&&(r=new Float32Array(e));let n=new s.LuO(r,2*t,1);return this.setAttribute("instanceColorStart",new s.eHs(n,t,0)),this.setAttribute("instanceColorEnd",new s.eHs(n,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new s.XJ7(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new s.NRn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),c.setFromBufferAttribute(t),this.boundingBox.union(c))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new s.iyt),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let r=this.boundingSphere.center;this.boundingBox.getCenter(r);let n=0;for(let i=0,a=e.count;i<a;i++)u.fromBufferAttribute(e,i),n=Math.max(n,r.distanceToSquared(u)),u.fromBufferAttribute(t,i),n=Math.max(n,r.distanceToSquared(u));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var f=r(87548),h=r(14814);class p extends s.BKk{constructor(e){super({type:"LineMaterial",uniforms:s.LlO.clone(s.LlO.merge([f.UniformsLib.common,f.UniformsLib.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new s.I9Y(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${h.r>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let m=h.r>=125?"uv1":"uv2",v=new s.IUQ,g=new s.Pq0,y=new s.Pq0,w=new s.IUQ,b=new s.IUQ,x=new s.IUQ,E=new s.Pq0,S=new s.kn4,M=new s.cZY,_=new s.Pq0,A=new s.NRn,P=new s.iyt,O=new s.IUQ;function T(e,t,r){return O.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),O.multiplyScalar(1/O.w),O.x=i/r.width,O.y=i/r.height,O.applyMatrix4(e.projectionMatrixInverse),O.multiplyScalar(1/O.w),Math.abs(Math.max(O.x,O.y))}class U extends s.eaF{constructor(e=new d,t=new p({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,r=e.attributes.instanceEnd,n=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)g.fromBufferAttribute(t,e),y.fromBufferAttribute(r,e),n[i]=0===i?0:n[i-1],n[i+1]=n[i]+g.distanceTo(y);let i=new s.LuO(n,2,1);return e.setAttribute("instanceDistanceStart",new s.eHs(i,1,0)),e.setAttribute("instanceDistanceEnd",new s.eHs(i,1,1)),this}raycast(e,t){let r,a,o=this.material.worldUnits,l=e.camera;null!==l||o||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let c=void 0!==e.params.Line2&&e.params.Line2.threshold||0;n=e.ray;let u=this.matrixWorld,d=this.geometry,f=this.material;if(i=f.linewidth+c,null===d.boundingSphere&&d.computeBoundingSphere(),P.copy(d.boundingSphere).applyMatrix4(u),o)r=.5*i;else{let e=Math.max(l.near,P.distanceToPoint(n.origin));r=T(l,e,f.resolution)}if(P.radius+=r,!1!==n.intersectsSphere(P)){if(null===d.boundingBox&&d.computeBoundingBox(),A.copy(d.boundingBox).applyMatrix4(u),o)a=.5*i;else{let e=Math.max(l.near,A.distanceToPoint(n.origin));a=T(l,e,f.resolution)}A.expandByScalar(a),!1!==n.intersectsBox(A)&&(o?function(e,t){let r=e.matrixWorld,a=e.geometry,o=a.attributes.instanceStart,l=a.attributes.instanceEnd,c=Math.min(a.instanceCount,o.count);for(let a=0;a<c;a++){M.start.fromBufferAttribute(o,a),M.end.fromBufferAttribute(l,a),M.applyMatrix4(r);let c=new s.Pq0,u=new s.Pq0;n.distanceSqToSegment(M.start,M.end,u,c),u.distanceTo(c)<.5*i&&t.push({point:u,pointOnLine:c,distance:n.origin.distanceTo(u),object:e,face:null,faceIndex:a,uv:null,[m]:null})}}(this,t):function(e,t,r){let a=t.projectionMatrix,o=e.material.resolution,l=e.matrixWorld,c=e.geometry,u=c.attributes.instanceStart,d=c.attributes.instanceEnd,f=Math.min(c.instanceCount,u.count),h=-t.near;n.at(1,x),x.w=1,x.applyMatrix4(t.matrixWorldInverse),x.applyMatrix4(a),x.multiplyScalar(1/x.w),x.x*=o.x/2,x.y*=o.y/2,x.z=0,E.copy(x),S.multiplyMatrices(t.matrixWorldInverse,l);for(let t=0;t<f;t++){if(w.fromBufferAttribute(u,t),b.fromBufferAttribute(d,t),w.w=1,b.w=1,w.applyMatrix4(S),b.applyMatrix4(S),w.z>h&&b.z>h)continue;if(w.z>h){let e=w.z-b.z,t=(w.z-h)/e;w.lerp(b,t)}else if(b.z>h){let e=b.z-w.z,t=(b.z-h)/e;b.lerp(w,t)}w.applyMatrix4(a),b.applyMatrix4(a),w.multiplyScalar(1/w.w),b.multiplyScalar(1/b.w),w.x*=o.x/2,w.y*=o.y/2,b.x*=o.x/2,b.y*=o.y/2,M.start.copy(w),M.start.z=0,M.end.copy(b),M.end.z=0;let c=M.closestPointToPointParameter(E,!0);M.at(c,_);let f=s.cj9.lerp(w.z,b.z,c),p=f>=-1&&f<=1,v=E.distanceTo(_)<.5*i;if(p&&v){M.start.fromBufferAttribute(u,t),M.end.fromBufferAttribute(d,t),M.start.applyMatrix4(l),M.end.applyMatrix4(l);let i=new s.Pq0,a=new s.Pq0;n.distanceSqToSegment(M.start,M.end,a,i),r.push({point:a,pointOnLine:i,distance:n.origin.distanceTo(a),object:e,face:null,faceIndex:t,uv:null,[m]:null})}}}(this,l,t))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(v),this.material.uniforms.resolution.value.set(v.z,v.w))}}class L extends d{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,r=new Float32Array(2*t);for(let n=0;n<t;n+=3)r[2*n]=e[n],r[2*n+1]=e[n+1],r[2*n+2]=e[n+2],r[2*n+3]=e[n+3],r[2*n+4]=e[n+4],r[2*n+5]=e[n+5];return super.setPositions(r),this}setColors(e,t=3){let r=e.length-t,n=new Float32Array(2*r);if(3===t)for(let i=0;i<r;i+=t)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];else for(let i=0;i<r;i+=t)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5],n[2*i+6]=e[i+6],n[2*i+7]=e[i+7];return super.setColors(n,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class R extends U{constructor(e=new L,t=new p({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let C=o.forwardRef(function({points:e,color:t=0xffffff,vertexColors:r,linewidth:n,lineWidth:i,segments:c,dashed:u,...f},h){var m,v;let g=(0,l.D)(e=>e.size),y=o.useMemo(()=>c?new U:new R,[c]),[w]=o.useState(()=>new p),b=(null==r||null==(m=r[0])?void 0:m.length)===4?4:3,x=o.useMemo(()=>{let n=c?new d:new L,i=e.map(e=>{let t=Array.isArray(e);return e instanceof s.Pq0||e instanceof s.IUQ?[e.x,e.y,e.z]:e instanceof s.I9Y?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(n.setPositions(i.flat()),r){t=0xffffff;let e=r.map(e=>e instanceof s.Q1f?e.toArray():e);n.setColors(e.flat(),b)}return n},[e,c,r,b]);return o.useLayoutEffect(()=>{y.computeLineDistances()},[e,y]),o.useLayoutEffect(()=>{u?w.defines.USE_DASH="":delete w.defines.USE_DASH,w.needsUpdate=!0},[u,w]),o.useEffect(()=>()=>{x.dispose(),w.dispose()},[x]),o.createElement("primitive",(0,a.A)({object:y,ref:h},f),o.createElement("primitive",{object:x,attach:"geometry"}),o.createElement("primitive",(0,a.A)({object:w,attach:"material",color:t,vertexColors:!!r,resolution:[g.width,g.height],linewidth:null!=(v=null!=n?n:i)?v:1,dashed:u,transparent:4===b},f)))})},54735:(e,t,r)=>{r.d(t,{Af:()=>s,Go:()=>f,Nz:()=>i,u5:()=>l,y3:()=>d});var n=r(12115);function i(e,t,r){if(!e)return;if(!0===r(e))return e;let n=t?e.return:e.child;for(;n;){let e=i(n,t,r);if(e)return e;n=t?null:n.sibling}}function a(e){try{return Object.defineProperties(e,{_currentRenderer:{get:()=>null,set(){}},_currentRenderer2:{get:()=>null,set(){}}})}catch(t){return e}}(()=>{var e,t;return"undefined"!=typeof window&&((null==(e=window.document)?void 0:e.createElement)||(null==(t=window.navigator)?void 0:t.product)==="ReactNative")})()?n.useLayoutEffect:n.useEffect;let o=a(n.createContext(null));class s extends n.Component{render(){return n.createElement(o.Provider,{value:this._reactInternals},this.props.children)}}function l(){let e=n.useContext(o);if(null===e)throw Error("its-fine: useFiber must be called within a <FiberProvider />!");let t=n.useId();return n.useMemo(()=>{for(let r of[e,null==e?void 0:e.alternate]){if(!r)continue;let e=i(r,!1,e=>{let r=e.memoizedState;for(;r;){if(r.memoizedState===t)return!0;r=r.next}});if(e)return e}},[e,t])}let c=Symbol.for("react.context"),u=e=>null!==e&&"object"==typeof e&&"$$typeof"in e&&e.$$typeof===c;function d(){let e=function(){let e=l(),[t]=n.useState(()=>new Map);t.clear();let r=e;for(;r;){let e=r.type;u(e)&&e!==o&&!t.has(e)&&t.set(e,n.use(a(e))),r=r.return}return t}();return n.useMemo(()=>Array.from(e.keys()).reduce((t,r)=>i=>n.createElement(t,null,n.createElement(r.Provider,{...i,value:e.get(r)})),e=>n.createElement(s,{...e})),[e])}function f(){if(!n.Activity)throw Error("its-fine: useActivityBridge requires React 19.2 or later!");let e=l(),[t]=n.useState(()=>{let t,r=[],a=!1;i(e,!0,e=>{var t,i;if(e.elementType===n.Activity){let n=(null==(t=e.child)?void 0:t.tag)===22?e.child.stateNode:null;if("number"!=typeof(null==n?void 0:n._visibility))throw Error("its-fine: unsupported React Activity internals!");r.push(n)}else 22===e.tag&&(null==(i=e.return)?void 0:i.elementType)!==n.Activity&&(a=!0)});let o="hidden",s=new Set,l={mounted:!1,connected:!1,subscribe:e=>(s.add(e),()=>{s.delete(e)}),sync(e){l.mounted&&!l.connected&&a&&r.length>0?t||(t=function(e){if("function"==typeof requestAnimationFrame){let t=requestAnimationFrame(e);return()=>cancelAnimationFrame(t)}let t=setTimeout(e,16);return()=>clearTimeout(t)}(()=>{t=void 0,l.sync(!0)})):(null==t||t(),t=void 0);let n=o;if(l.mounted?l.connected?n="visible":e&&(n=r.every(e=>(1&e._visibility)!=0)?"visible":"hidden"):n="hidden",o!==n)for(let e of(o=n,s))e()},Bridge:({children:e})=>n.createElement(n.Activity,{mode:n.useSyncExternalStore(l.subscribe,()=>o,()=>"hidden")},e)};return l});return n.useInsertionEffect(()=>(t.mounted=!0,queueMicrotask(()=>t.sync(!1)),()=>{t.mounted=!1,queueMicrotask(()=>t.sync(!1))}),[t]),n.useLayoutEffect(()=>(t.connected=!0,t.sync(!1),()=>{t.connected=!1,t.sync(!0)}),[t]),t.Bridge}},66451:(e,t)=>{function r(e,t){var r=e.length;for(e.push(t);0<r;){var n=r-1>>>1,i=e[n];if(0<a(i,t))e[n]=t,e[r]=i,r=n;else break}}function n(e){return 0===e.length?null:e[0]}function i(e){if(0===e.length)return null;var t=e[0],r=e.pop();if(r!==t){e[0]=r;for(var n=0,i=e.length,o=i>>>1;n<o;){var s=2*(n+1)-1,l=e[s],c=s+1,u=e[c];if(0>a(l,r))c<i&&0>a(u,l)?(e[n]=u,e[c]=r,n=c):(e[n]=l,e[s]=r,n=s);else if(c<i&&0>a(u,r))e[n]=u,e[c]=r,n=c;else break}}return t}function a(e,t){var r=e.sortIndex-t.sortIndex;return 0!==r?r:e.id-t.id}if(t.unstable_now=void 0,"object"==typeof performance&&"function"==typeof performance.now){var o,s=performance;t.unstable_now=function(){return s.now()}}else{var l=Date,c=l.now();t.unstable_now=function(){return l.now()-c}}var u=[],d=[],f=1,h=null,p=3,m=!1,v=!1,g=!1,y=!1,w="function"==typeof setTimeout?setTimeout:null,b="function"==typeof clearTimeout?clearTimeout:null,x="undefined"!=typeof setImmediate?setImmediate:null;function E(e){for(var t=n(d);null!==t;){if(null===t.callback)i(d);else if(t.startTime<=e)i(d),t.sortIndex=t.expirationTime,r(u,t);else break;t=n(d)}}function S(e){if(g=!1,E(e),!v)if(null!==n(u))v=!0,M||(M=!0,o());else{var t=n(d);null!==t&&R(S,t.startTime-e)}}var M=!1,_=-1,A=5,P=-1;function O(){return!!y||!(t.unstable_now()-P<A)}function T(){if(y=!1,M){var e=t.unstable_now();P=e;var r=!0;try{e:{v=!1,g&&(g=!1,b(_),_=-1),m=!0;var a=p;try{t:{for(E(e),h=n(u);null!==h&&!(h.expirationTime>e&&O());){var s=h.callback;if("function"==typeof s){h.callback=null,p=h.priorityLevel;var l=s(h.expirationTime<=e);if(e=t.unstable_now(),"function"==typeof l){h.callback=l,E(e),r=!0;break t}h===n(u)&&i(u),E(e)}else i(u);h=n(u)}if(null!==h)r=!0;else{var c=n(d);null!==c&&R(S,c.startTime-e),r=!1}}break e}finally{h=null,p=a,m=!1}}}finally{r?o():M=!1}}}if("function"==typeof x)o=function(){x(T)};else if("undefined"!=typeof MessageChannel){var U=new MessageChannel,L=U.port2;U.port1.onmessage=T,o=function(){L.postMessage(null)}}else o=function(){w(T,0)};function R(e,r){_=w(function(){e(t.unstable_now())},r)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(e){e.callback=null},t.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<e?Math.floor(1e3/e):5},t.unstable_getCurrentPriorityLevel=function(){return p},t.unstable_next=function(e){switch(p){case 1:case 2:case 3:var t=3;break;default:t=p}var r=p;p=t;try{return e()}finally{p=r}},t.unstable_requestPaint=function(){y=!0},t.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var r=p;p=e;try{return t()}finally{p=r}},t.unstable_scheduleCallback=function(e,i,a){var s=t.unstable_now();switch(a="object"==typeof a&&null!==a&&"number"==typeof(a=a.delay)&&0<a?s+a:s,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=0x3fffffff;break;case 4:l=1e4;break;default:l=5e3}return l=a+l,e={id:f++,callback:i,priorityLevel:e,startTime:a,expirationTime:l,sortIndex:-1},a>s?(e.sortIndex=a,r(d,e),null===n(u)&&e===n(d)&&(g?(b(_),_=-1):g=!0,R(S,a-s))):(e.sortIndex=l,r(u,e),v||m||(v=!0,M||(M=!0,o()))),e},t.unstable_shouldYield=O,t.unstable_wrapCallback=function(e){var t=p;return function(){var r=p;p=t;try{return e.apply(this,arguments)}finally{p=r}}}},76364:(e,t,r)=>{let n;r.d(t,{OH:()=>eE});var i=r(88945),a=r(12115),o=r(86595),s=r(85339),l=r(14814);class c extends s.eaF{constructor(e,t){var r,n;let i=(e=>e&&e.isCubeTexture)(e),a=Math.floor(Math.log2((null!=(n=i?null==(r=e.image[0])?void 0:r.width:e.image.width)?n:1024)/4)),o=Math.pow(2,a),c=3*Math.max(o,112),u=`
        varying vec3 vWorldPosition;
        void main() 
        {
            vec4 worldPosition = ( modelMatrix * vec4( position, 1.0 ) );
            vWorldPosition = worldPosition.xyz;
            
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
        }
        `,d=[i?"#define ENVMAP_TYPE_CUBE":"",`#define CUBEUV_TEXEL_WIDTH ${1/c}`,`#define CUBEUV_TEXEL_HEIGHT ${1/(4*o)}`,`#define CUBEUV_MAX_MIP ${a}.0`].join("\n")+`
        #define ENVMAP_TYPE_CUBE_UV
        varying vec3 vWorldPosition;
        uniform float radius;
        uniform float height;
        uniform float angle;
        #ifdef ENVMAP_TYPE_CUBE
            uniform samplerCube map;
        #else
            uniform sampler2D map;
        #endif
        // From: https://www.shadertoy.com/view/4tsBD7
        float diskIntersectWithBackFaceCulling( vec3 ro, vec3 rd, vec3 c, vec3 n, float r ) 
        {
            float d = dot ( rd, n );
            
            if( d > 0.0 ) { return 1e6; }
            
            vec3  o = ro - c;
            float t = - dot( n, o ) / d;
            vec3  q = o + rd * t;
            
            return ( dot( q, q ) < r * r ) ? t : 1e6;
        }
        // From: https://www.iquilezles.org/www/articles/intersectors/intersectors.htm
        float sphereIntersect( vec3 ro, vec3 rd, vec3 ce, float ra ) 
        {
            vec3 oc = ro - ce;
            float b = dot( oc, rd );
            float c = dot( oc, oc ) - ra * ra;
            float h = b * b - c;
            
            if( h < 0.0 ) { return -1.0; }
            
            h = sqrt( h );
            
            return - b + h;
        }
        vec3 project() 
        {
            vec3 p = normalize( vWorldPosition );
            vec3 camPos = cameraPosition;
            camPos.y -= height;
            float intersection = sphereIntersect( camPos, p, vec3( 0.0 ), radius );
            if( intersection > 0.0 ) {
                
                vec3 h = vec3( 0.0, - height, 0.0 );
                float intersection2 = diskIntersectWithBackFaceCulling( camPos, p, h, vec3( 0.0, 1.0, 0.0 ), radius );
                p = ( camPos + min( intersection, intersection2 ) * p ) / radius;
            } else {
                p = vec3( 0.0, 1.0, 0.0 );
            }
            return p;
        }
        #include <common>
        #include <cube_uv_reflection_fragment>
        void main() 
        {
            vec3 projectedWorldPosition = project();
            
            #ifdef ENVMAP_TYPE_CUBE
                vec3 outcolor = textureCube( map, projectedWorldPosition ).rgb;
            #else
                vec3 direction = normalize( projectedWorldPosition );
                vec2 uv = equirectUv( direction );
                vec3 outcolor = texture2D( map, uv ).rgb;
            #endif
            gl_FragColor = vec4( outcolor, 1.0 );
            #include <tonemapping_fragment>
            #include <${l.r>=154?"colorspace_fragment":"encodings_fragment"}>
        }
        `,f={map:{value:e},height:{value:(null==t?void 0:t.height)||15},radius:{value:(null==t?void 0:t.radius)||100}};super(new s.WBB(1,16),new s.BKk({uniforms:f,fragmentShader:d,vertexShader:u,side:s.$EB}))}set radius(e){this.material.uniforms.radius.value=e}get radius(){return this.material.uniforms.radius.value}set height(e){this.material.uniforms.height.value=e}get height(){return this.material.uniforms.height.value}}class u extends s.BRH{constructor(e){super(e),this.type=s.ix0}parse(e){let t,r,n,i=function(e,t){switch(e){case 1:throw Error("THREE.RGBELoader: Read Error: "+(t||""));case 2:throw Error("THREE.RGBELoader: Write Error: "+(t||""));case 3:throw Error("THREE.RGBELoader: Bad File Format: "+(t||""));default:throw Error("THREE.RGBELoader: Memory Error: "+(t||""))}},a=function(e,t,r){t=t||1024;let n=e.pos,i=-1,a=0,o="",s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(n,n+128)));for(;0>(i=s.indexOf("\n"))&&a<t&&n<e.byteLength;)o+=s,a+=s.length,n+=128,s+=String.fromCharCode.apply(null,new Uint16Array(e.subarray(n,n+128)));return -1<i&&(!1!==r&&(e.pos+=a+i+1),o+s.slice(0,i))},o=new Uint8Array(e);o.pos=0;let l=function(e){let t,r,n=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,s=/^\s*FORMAT=(\S+)\s*$/,l=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};for(!(e.pos>=e.byteLength)&&(t=a(e))||i(1,"no header found"),(r=t.match(/^#\?(\S+)/))||i(3,"bad initial token"),c.valid|=1,c.programtype=r[1],c.string+=t+"\n";!1!==(t=a(e));){if(c.string+=t+"\n","#"===t.charAt(0)){c.comments+=t+"\n";continue}if((r=t.match(n))&&(c.gamma=parseFloat(r[1])),(r=t.match(o))&&(c.exposure=parseFloat(r[1])),(r=t.match(s))&&(c.valid|=2,c.format=r[1]),(r=t.match(l))&&(c.valid|=4,c.height=parseInt(r[1],10),c.width=parseInt(r[2],10)),2&c.valid&&4&c.valid)break}return 2&c.valid||i(3,"missing format specifier"),4&c.valid||i(3,"missing image size specifier"),c}(o),c=l.width,u=l.height,d=function(e,t,r){if(t<8||t>32767||2!==e[0]||2!==e[1]||128&e[2])return new Uint8Array(e);t!==(e[2]<<8|e[3])&&i(3,"wrong scanline width");let n=new Uint8Array(4*t*r);n.length||i(4,"unable to allocate buffer space");let a=0,o=0,s=4*t,l=new Uint8Array(4),c=new Uint8Array(s),u=r;for(;u>0&&o<e.byteLength;){o+4>e.byteLength&&i(1),l[0]=e[o++],l[1]=e[o++],l[2]=e[o++],l[3]=e[o++],(2!=l[0]||2!=l[1]||(l[2]<<8|l[3])!=t)&&i(3,"bad rgbe scanline format");let r=0,d;for(;r<s&&o<e.byteLength;){let t=(d=e[o++])>128;if(t&&(d-=128),(0===d||r+d>s)&&i(3,"bad scanline data"),t){let t=e[o++];for(let e=0;e<d;e++)c[r++]=t}else c.set(e.subarray(o,o+d),r),r+=d,o+=d}for(let e=0;e<t;e++){let r=0;n[a]=c[e+r],r+=t,n[a+1]=c[e+r],r+=t,n[a+2]=c[e+r],r+=t,n[a+3]=c[e+r],a+=4}u--}return n}(o.subarray(o.pos),c,u);switch(this.type){case s.RQf:let f=new Float32Array(4*(n=d.length/4));for(let e=0;e<n;e++)!function(e,t,r,n){let i=Math.pow(2,e[t+3]-128)/255;r[n+0]=e[t+0]*i,r[n+1]=e[t+1]*i,r[n+2]=e[t+2]*i,r[n+3]=1}(d,4*e,f,4*e);t=f,r=s.RQf;break;case s.ix0:let h=new Uint16Array(4*(n=d.length/4));for(let e=0;e<n;e++)!function(e,t,r,n){let i=Math.pow(2,e[t+3]-128)/255;r[n+0]=s.GxU.toHalfFloat(Math.min(e[t+0]*i,65504)),r[n+1]=s.GxU.toHalfFloat(Math.min(e[t+1]*i,65504)),r[n+2]=s.GxU.toHalfFloat(Math.min(e[t+2]*i,65504)),r[n+3]=s.GxU.toHalfFloat(1)}(d,4*e,h,4*e);t=h,r=s.ix0;break;default:throw Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:c,height:u,data:t,header:l.string,gamma:l.gamma,exposure:l.exposure,type:r}}setDataType(e){return this.type=e,this}load(e,t,r,n){return super.load(e,function(e,r){switch(e.type){case s.RQf:case s.ix0:"colorSpace"in e?e.colorSpace="srgb-linear":e.encoding=3e3,e.minFilter=s.k6q,e.magFilter=s.k6q,e.generateMipmaps=!1,e.flipY=!0}t&&t(e,r)},r,n)}}var d=Uint8Array,f=Uint16Array,h=Uint32Array,p=new d([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),m=new d([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),v=new d([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),g=function(e,t){for(var r=new f(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new h(r[30]),n=1;n<30;++n)for(var a=r[n];a<r[n+1];++a)i[a]=a-r[n]<<5|n;return[r,i]},y=g(p,2),w=y[0],b=y[1];w[28]=258,b[258]=28;var x=g(m,0),E=x[0];x[1];for(var S=new f(32768),M=0;M<32768;++M){var _=(43690&M)>>>1|(21845&M)<<1;_=(61680&(_=(52428&_)>>>2|(13107&_)<<2))>>>4|(3855&_)<<4,S[M]=((65280&_)>>>8|(255&_)<<8)>>>1}for(var A=function(e,t,r){for(var n,i=e.length,a=0,o=new f(t);a<i;++a)++o[e[a]-1];var s=new f(t);for(a=0;a<t;++a)s[a]=s[a-1]+o[a-1]<<1;if(r){n=new f(1<<t);var l=15-t;for(a=0;a<i;++a)if(e[a])for(var c=a<<4|e[a],u=t-e[a],d=s[e[a]-1]++<<u,h=d|(1<<u)-1;d<=h;++d)n[S[d]>>>l]=c}else for(a=0,n=new f(i);a<i;++a)e[a]&&(n[a]=S[s[e[a]-1]++]>>>15-e[a]);return n},P=new d(288),M=0;M<144;++M)P[M]=8;for(var M=144;M<256;++M)P[M]=9;for(var M=256;M<280;++M)P[M]=7;for(var M=280;M<288;++M)P[M]=8;for(var O=new d(32),M=0;M<32;++M)O[M]=5;var T=A(P,9,1),U=A(O,5,1),L=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},R=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(7&t)&r},C=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(7&t)},I=function(e,t,r){(null==t||t<0)&&(t=0),(null==r||r>e.length)&&(r=e.length);var n=new(e instanceof f?f:e instanceof h?h:d)(r-t);return n.set(e.subarray(t,r)),n},k=function(e,t,r){var n=e.length;if(!n||r&&!r.l&&n<5)return t||new d(0);var i=!t||r,a=!r||r.i;r||(r={}),t||(t=new d(3*n));var o=function(e){var r=t.length;if(e>r){var n=new d(Math.max(2*r,e));n.set(t),t=n}},s=r.f||0,l=r.p||0,c=r.b||0,u=r.l,f=r.d,h=r.m,g=r.n,y=8*n;do{if(!u){r.f=s=R(e,l,1);var b=R(e,l+1,3);if(l+=3,b)if(1==b)u=T,f=U,h=9,g=5;else if(2==b){var x=R(e,l,31)+257,S=R(e,l+10,15)+4,M=x+R(e,l+5,31)+1;l+=14;for(var _=new d(M),P=new d(19),O=0;O<S;++O)P[v[O]]=R(e,l+3*O,7);l+=3*S;for(var k=L(P),z=(1<<k)-1,D=A(P,k,1),O=0;O<M;){var j=D[R(e,l,z)];l+=15&j;var F=j>>>4;if(F<16)_[O++]=F;else{var H=0,B=0;for(16==F?(B=3+R(e,l,3),l+=2,H=_[O-1]):17==F?(B=3+R(e,l,7),l+=3):18==F&&(B=11+R(e,l,127),l+=7);B--;)_[O++]=H}}var N=_.subarray(0,x),q=_.subarray(x);h=L(N),g=L(q),u=A(N,h,1),f=A(q,g,1)}else throw"invalid block type";else{var W,F=((W=l)/8|0)+(7&W&&1)+4,Y=e[F-4]|e[F-3]<<8,G=F+Y;if(G>n){if(a)throw"unexpected EOF";break}i&&o(c+Y),t.set(e.subarray(F,G),c),r.b=c+=Y,r.p=l=8*G;continue}if(l>y){if(a)throw"unexpected EOF";break}}i&&o(c+131072);for(var V=(1<<h)-1,X=(1<<g)-1,$=l;;$=l){var H=u[C(e,l)&V],Z=H>>>4;if((l+=15&H)>y){if(a)throw"unexpected EOF";break}if(!H)throw"invalid length/literal";if(Z<256)t[c++]=Z;else if(256==Z){$=l,u=null;break}else{var Q=Z-254;if(Z>264){var O=Z-257,K=p[O];Q=R(e,l,(1<<K)-1)+w[O],l+=K}var J=f[C(e,l)&X],ee=J>>>4;if(!J)throw"invalid distance";l+=15&J;var q=E[ee];if(ee>3){var K=m[ee];q+=C(e,l)&(1<<K)-1,l+=K}if(l>y){if(a)throw"unexpected EOF";break}i&&o(c+131072);for(var et=c+Q;c<et;c+=4)t[c]=t[c-q],t[c+1]=t[c+1-q],t[c+2]=t[c+2-q],t[c+3]=t[c+3-q];c=et}}r.l=u,r.p=$,r.b=c,u&&(s=1,r.m=h,r.d=f,r.n=g)}while(!s);return c==t.length?t:I(t,0,c)},z=new d(0),D=function(e){if((15&e[0])!=8||e[0]>>>4>7||(e[0]<<8|e[1])%31)throw"invalid zlib data";if(32&e[1])throw"invalid zlib data: preset dictionaries not supported"};function j(e,t){return k((D(e),e.subarray(2,-4)),t)}var F="undefined"!=typeof TextDecoder&&new TextDecoder;try{F.decode(z,{stream:!0})}catch(e){}let H=l.r>=152;class B extends s.BRH{constructor(e){super(e),this.type=s.ix0}parse(e){let t={l:0,c:0,lc:0};function r(e,r,n,i,a){for(;n<e;)r=r<<8|A(i,a),n+=8;t.l=r>>(n-=e)&(1<<e)-1,t.c=r,t.lc=n}let n=Array(59),i={c:0,lc:0};function a(e,t,r,n){e=e<<8|A(r,n),t+=8,i.c=e,i.lc=t}let o={c:0,lc:0};function l(e,t,r,n,s,l,c,u,d,f){if(e==t){n<8&&(a(r,n,s,c),r=i.c,n=i.lc);var h=r>>(n-=8),h=new Uint8Array([h])[0];if(d.value+h>f)return!1;for(var p=u[d.value-1];h-- >0;)u[d.value++]=p}else{if(!(d.value<f))return!1;u[d.value++]=e}o.c=r,o.lc=n}function c(e){var t=65535&e;return t>32767?t-65536:t}let u={a:0,b:0};function d(e,t){var r=c(e),n=c(t),i=r+(1&n)+(n>>1),a=i-n;u.a=i,u.b=a}function f(e,t){var r=65535&t,n=(65535&e)-(r>>1)&65535;u.a=r+n-32768&65535,u.b=n}function h(e,s,c,u,d,f){var h=c.value,p=_(s,c),m=_(s,c);c.value+=4;var v=_(s,c);if(c.value+=4,p<0||p>=65537||m<0||m>=65537)throw"Something wrong with HUF_ENCSIZE";for(var g=Array(65537),y=Array(16384),w=0;w<16384;w++)y[w]={},y[w].len=0,y[w].lit=0,y[w].p=null;var b=u-(c.value-h);if(!function(e,i,a,o,s,l,c){for(var u=0,d=0;s<=l;s++){if(a.value-a.value>o)return!1;r(6,u,d,e,a);var f=t.l;if(u=t.c,d=t.lc,c[s]=f,63==f){if(a.value-a.value>o)throw"Something wrong with hufUnpackEncTable";r(8,u,d,e,a);var h=t.l+6;if(u=t.c,d=t.lc,s+h>l+1)throw"Something wrong with hufUnpackEncTable";for(;h--;)c[s++]=0;s--}else if(f>=59){var h=f-59+2;if(s+h>l+1)throw"Something wrong with hufUnpackEncTable";for(;h--;)c[s++]=0;s--}}!function(e){for(var t=0;t<=58;++t)n[t]=0;for(var t=0;t<65537;++t)n[e[t]]+=1;for(var r=0,t=58;t>0;--t){var i=r+n[t]>>1;n[t]=r,r=i}for(var t=0;t<65537;++t){var a=e[t];a>0&&(e[t]=a|n[a]++<<6)}}(c)}(e,0,c,b,p,m,g),v>8*(u-(c.value-h)))throw"Something wrong with hufUncompress";!function(e,t,r,n){for(;t<=r;t++){var i=e[t]>>6,a=63&e[t];if(i>>a)throw"Invalid table entry";if(a>14){var o=n[i>>a-14];if(o.len)throw"Invalid table entry";if(o.lit++,o.p){var s=o.p;o.p=Array(o.lit);for(var l=0;l<o.lit-1;++l)o.p[l]=s[l]}else o.p=[,];o.p[o.lit-1]=t}else if(a)for(var c=0,l=1<<14-a;l>0;l--){var o=n[(i<<14-a)+c];if(o.len||o.p)throw"Invalid table entry";o.len=a,o.lit=t,c++}}}(g,p,m,y),function(e,t,r,n,s,c,u,d,f,h){for(var p=0,m=0,v=Math.trunc(s.value+(c+7)/8);s.value<v;)for(a(p,m,r,s),p=i.c,m=i.lc;m>=14;){var g=t[p>>m-14&16383];if(g.len)m-=g.len,l(g.lit,u,p,m,r,n,s,f,h,d),p=o.c,m=o.lc;else{if(!g.p)throw"hufDecode issues";for(y=0;y<g.lit;y++){for(var y,w=63&e[g.p[y]];m<w&&s.value<v;)a(p,m,r,s),p=i.c,m=i.lc;if(m>=w&&e[g.p[y]]>>6==(p>>m-w&(1<<w)-1)){m-=w,l(g.p[y],u,p,m,r,n,s,f,h,d),p=o.c,m=o.lc;break}}if(y==g.lit)throw"hufDecode issues"}}var b=8-c&7;for(p>>=b,m-=b;m>0;){var g=t[p<<14-m&16383];if(g.len)m-=g.len,l(g.lit,u,p,m,r,n,s,f,h,d),p=o.c,m=o.lc;else throw"hufDecode issues"}}(g,y,e,s,c,v,m,f,d,{value:0})}function p(e){for(var t=1;t<e.length;t++){var r=e[t-1]+e[t]-128;e[t]=r}}function m(e,t){for(var r=0,n=Math.floor((e.length+1)/2),i=0,a=e.length-1;!(i>a)&&(t[i++]=e[r++],!(i>a));){;t[i++]=e[n++]}}function v(e){for(var t=e.byteLength,r=[],n=0,i=new DataView(e);t>0;){var a=i.getInt8(n++);if(a<0){var o=-a;t-=o+1;for(var s=0;s<o;s++)r.push(i.getUint8(n++))}else{var o=a;t-=2;for(var l=i.getUint8(n++),s=0;s<o+1;s++)r.push(l)}}return r}function g(e){return new DataView(e.array.buffer,e.offset.value,e.size)}function y(e){var t=new Uint8Array(v(e.viewer.buffer.slice(e.offset.value,e.offset.value+e.size))),r=new Uint8Array(t.length);return p(t),m(t,r),new DataView(r.buffer)}function w(e){var t=j(e.array.slice(e.offset.value,e.offset.value+e.size)),r=new Uint8Array(t.length);return p(t),m(t,r),new DataView(r.buffer)}function b(e){for(var t=e.viewer,r={value:e.offset.value},n=new Uint16Array(e.width*e.scanlineBlockSize*(e.channels*e.type)),i=new Uint8Array(8192),a=0,o=Array(e.channels),s=0;s<e.channels;s++)o[s]={},o[s].start=a,o[s].end=o[s].start,o[s].nx=e.width,o[s].ny=e.lines,o[s].size=e.type,a+=o[s].nx*o[s].ny*o[s].size;var l=R(t,r),c=R(t,r);if(c>=8192)throw"Something is wrong with PIZ_COMPRESSION BITMAP_SIZE";if(l<=c)for(var s=0;s<c-l+1;s++)i[s+l]=P(t,r);var p=new Uint16Array(65536),m=function(e,t){for(var r=0,n=0;n<65536;++n)(0==n||e[n>>3]&1<<(7&n))&&(t[r++]=n);for(var i=r-1;r<65536;)t[r++]=0;return i}(i,p),v=_(t,r);h(e.array,t,r,v,n,a);for(var s=0;s<e.channels;++s)for(var g=o[s],y=0;y<o[s].size;++y)!function(e,t,r,n,i,a,o){for(var s=o<16384,l=r>i?i:r,c=1;c<=l;)c<<=1;for(c>>=1,h=c,c>>=1;c>=1;){for(var h,p,m,v,g,y=0,w=0+a*(i-h),b=a*c,x=a*h,E=n*c,S=n*h;y<=w;y+=x){for(var M=y,_=y+n*(r-h);M<=_;M+=S){var A=M+E,P=M+b,O=P+E;s?(d(e[M+t],e[P+t]),p=u.a,v=u.b,d(e[A+t],e[O+t]),m=u.a,g=u.b,d(p,m),e[M+t]=u.a,e[A+t]=u.b,d(v,g)):(f(e[M+t],e[P+t]),p=u.a,v=u.b,f(e[A+t],e[O+t]),m=u.a,g=u.b,f(p,m),e[M+t]=u.a,e[A+t]=u.b,f(v,g)),e[P+t]=u.a,e[O+t]=u.b}if(r&c){var P=M+b;s?d(e[M+t],e[P+t]):f(e[M+t],e[P+t]),p=u.a,e[P+t]=u.b,e[M+t]=p}}if(i&c)for(var M=y,_=y+n*(r-h);M<=_;M+=S){var A=M+E;s?d(e[M+t],e[A+t]):f(e[M+t],e[A+t]),p=u.a,e[A+t]=u.b,e[M+t]=p}h=c,c>>=1}}(n,g.start+y,g.nx,g.size,g.ny,g.nx*g.size,m);for(var w=a,b=0;b<w;++b)n[b]=p[n[b]];for(var x=0,E=new Uint8Array(n.buffer.byteLength),S=0;S<e.lines;S++)for(var M=0;M<e.channels;M++){var g=o[M],A=g.nx*g.size,O=new Uint8Array(n.buffer,2*g.end,2*A);E.set(O,x),x+=2*A,g.end+=A}return new DataView(E.buffer)}function x(e){var t=j(e.array.slice(e.offset.value,e.offset.value+e.size));let r=e.lines*e.channels*e.width,n=1==e.type?new Uint16Array(r):new Uint32Array(r),i=0,a=0,o=[,,,,];for(let r=0;r<e.lines;r++)for(let r=0;r<e.channels;r++){let r=0;switch(e.type){case 1:o[0]=i,o[1]=o[0]+e.width,i=o[1]+e.width;for(let i=0;i<e.width;++i)r+=t[o[0]++]<<8|t[o[1]++],n[a]=r,a++;break;case 2:o[0]=i,o[1]=o[0]+e.width,o[2]=o[1]+e.width,i=o[2]+e.width;for(let i=0;i<e.width;++i)r+=t[o[0]++]<<24|t[o[1]++]<<16|t[o[2]++]<<8,n[a]=r,a++}}return new DataView(n.buffer)}function E(e){var t=e.viewer,r={value:e.offset.value},n=new Uint8Array(e.width*e.lines*(e.channels*e.type*2)),i={version:O(t,r),unknownUncompressedSize:O(t,r),unknownCompressedSize:O(t,r),acCompressedSize:O(t,r),dcCompressedSize:O(t,r),rleCompressedSize:O(t,r),rleUncompressedSize:O(t,r),rleRawSize:O(t,r),totalAcUncompressedCount:O(t,r),totalDcUncompressedCount:O(t,r),acCompression:O(t,r)};if(i.version<2)throw"EXRLoader.parse: "+D.compression+" version "+i.version+" is unsupported";for(var a=[],o=R(t,r)-2;o>0;){var l=S(t.buffer,r),c=P(t,r),u=c>>2&3,d=new Int8Array([(c>>4)-1])[0],f=P(t,r);a.push({name:l,index:d,type:f,compression:u}),o-=l.length+3}for(var p=D.channels,m=Array(e.channels),g=0;g<e.channels;++g){var y=m[g]={},b=p[g];y.name=b.name,y.compression=0,y.decoded=!1,y.type=b.pixelType,y.pLinear=b.pLinear,y.width=e.width,y.height=e.lines}for(var x={idx:[,,,]},E=0;E<e.channels;++E)for(var y=m[E],g=0;g<a.length;++g){var M=a[g];y.name==M.name&&(y.compression=M.compression,M.index>=0&&(x.idx[M.index]=E),y.offset=E)}if(i.acCompressedSize>0)switch(i.acCompression){case 0:var _=new Uint16Array(i.totalAcUncompressedCount);h(e.array,t,r,i.acCompressedSize,_,i.totalAcUncompressedCount);break;case 1:var A=e.array.slice(r.value,r.value+i.totalAcUncompressedCount),T=j(A),_=new Uint16Array(T.buffer);r.value+=i.totalAcUncompressedCount}if(i.dcCompressedSize>0){var U=new Uint16Array(w({array:e.array,offset:r,size:i.dcCompressedSize}).buffer);r.value+=i.dcCompressedSize}if(i.rleRawSize>0){var A=e.array.slice(r.value,r.value+i.rleCompressedSize),T=j(A),C=v(T.buffer);r.value+=i.rleCompressedSize}for(var I=0,k=Array(m.length),g=0;g<k.length;++g)k[g]=[];for(var z=0;z<e.lines;++z)for(var F=0;F<m.length;++F)k[F].push(I),I+=m[F].width*e.type*2;!function(e,t,r,n,i,a){var o=new DataView(a.buffer),l=r[e.idx[0]].width,c=r[e.idx[0]].height,u=Math.floor(l/8),d=Math.ceil(l/8),f=Math.ceil(c/8),h=l-(d-1)*8,p=c-(f-1)*8,m={value:0},v=[,,,],g=[,,,],y=[,,,],w=[,,,],b=[,,,];for(let r=0;r<3;++r)b[r]=t[e.idx[r]],v[r]=r<1?0:v[r-1]+d*f,g[r]=new Float32Array(64),y[r]=new Uint16Array(64),w[r]=new Uint16Array(64*d);for(let t=0;t<f;++t){var x,E,S=8;t==f-1&&(S=p);var M=8;for(let e=0;e<d;++e){e==d-1&&(M=h);for(let e=0;e<3;++e){y[e].fill(0),y[e][0]=i[v[e]++],function(e,t,r){for(var n,i=1;i<64;)65280==(n=t[e.value])?i=64:n>>8==255?i+=255&n:(r[i]=n,i++),e.value++}(m,n,y[e]),x=y[e],(E=g[e])[0]=L(x[0]),E[1]=L(x[1]),E[2]=L(x[5]),E[3]=L(x[6]),E[4]=L(x[14]),E[5]=L(x[15]),E[6]=L(x[27]),E[7]=L(x[28]),E[8]=L(x[2]),E[9]=L(x[4]),E[10]=L(x[7]),E[11]=L(x[13]),E[12]=L(x[16]),E[13]=L(x[26]),E[14]=L(x[29]),E[15]=L(x[42]),E[16]=L(x[3]),E[17]=L(x[8]),E[18]=L(x[12]),E[19]=L(x[17]),E[20]=L(x[25]),E[21]=L(x[30]),E[22]=L(x[41]),E[23]=L(x[43]),E[24]=L(x[9]),E[25]=L(x[11]),E[26]=L(x[18]),E[27]=L(x[24]),E[28]=L(x[31]),E[29]=L(x[40]),E[30]=L(x[44]),E[31]=L(x[53]),E[32]=L(x[10]),E[33]=L(x[19]),E[34]=L(x[23]),E[35]=L(x[32]),E[36]=L(x[39]),E[37]=L(x[45]),E[38]=L(x[52]),E[39]=L(x[54]),E[40]=L(x[20]),E[41]=L(x[22]),E[42]=L(x[33]),E[43]=L(x[38]),E[44]=L(x[46]),E[45]=L(x[51]),E[46]=L(x[55]),E[47]=L(x[60]),E[48]=L(x[21]),E[49]=L(x[34]),E[50]=L(x[37]),E[51]=L(x[47]),E[52]=L(x[50]),E[53]=L(x[56]),E[54]=L(x[59]),E[55]=L(x[61]),E[56]=L(x[35]),E[57]=L(x[36]),E[58]=L(x[48]),E[59]=L(x[49]),E[60]=L(x[57]),E[61]=L(x[58]),E[62]=L(x[62]),E[63]=L(x[63]),function(e){let t=.5*Math.cos(3.14159/16),r=.5*Math.cos(3.14159/8),n=.5*Math.cos(3*3.14159/16),i=.5*Math.cos(3*3.14159/8);for(var a=[,,,,],o=[,,,,],s=[,,,,],l=[,,,,],c=0;c<8;++c){var u=8*c;a[0]=r*e[u+2],a[1]=i*e[u+2],a[2]=r*e[u+6],a[3]=i*e[u+6],o[0]=t*e[u+1]+n*e[u+3]+.2777854612564676*e[u+5]+.09754573032714427*e[u+7],o[1]=n*e[u+1]-.09754573032714427*e[u+3]-t*e[u+5]-.2777854612564676*e[u+7],o[2]=.2777854612564676*e[u+1]-t*e[u+3]+.09754573032714427*e[u+5]+n*e[u+7],o[3]=.09754573032714427*e[u+1]-.2777854612564676*e[u+3]+n*e[u+5]-t*e[u+7],s[0]=.35355362513961314*(e[u+0]+e[u+4]),s[3]=.35355362513961314*(e[u+0]-e[u+4]),s[1]=a[0]+a[3],s[2]=a[1]-a[2],l[0]=s[0]+s[1],l[1]=s[3]+s[2],l[2]=s[3]-s[2],l[3]=s[0]-s[1],e[u+0]=l[0]+o[0],e[u+1]=l[1]+o[1],e[u+2]=l[2]+o[2],e[u+3]=l[3]+o[3],e[u+4]=l[3]-o[3],e[u+5]=l[2]-o[2],e[u+6]=l[1]-o[1],e[u+7]=l[0]-o[0]}for(var d=0;d<8;++d)a[0]=r*e[16+d],a[1]=i*e[16+d],a[2]=r*e[48+d],a[3]=i*e[48+d],o[0]=t*e[8+d]+n*e[24+d]+.2777854612564676*e[40+d]+.09754573032714427*e[56+d],o[1]=n*e[8+d]-.09754573032714427*e[24+d]-t*e[40+d]-.2777854612564676*e[56+d],o[2]=.2777854612564676*e[8+d]-t*e[24+d]+.09754573032714427*e[40+d]+n*e[56+d],o[3]=.09754573032714427*e[8+d]-.2777854612564676*e[24+d]+n*e[40+d]-t*e[56+d],s[0]=.35355362513961314*(e[d]+e[32+d]),s[3]=.35355362513961314*(e[d]-e[32+d]),s[1]=a[0]+a[3],s[2]=a[1]-a[2],l[0]=s[0]+s[1],l[1]=s[3]+s[2],l[2]=s[3]-s[2],l[3]=s[0]-s[1],e[0+d]=l[0]+o[0],e[8+d]=l[1]+o[1],e[16+d]=l[2]+o[2],e[24+d]=l[3]+o[3],e[32+d]=l[3]-o[3],e[40+d]=l[2]-o[2],e[48+d]=l[1]-o[1],e[56+d]=l[0]-o[0]}(g[e])}for(var _=g,A=0;A<64;++A){var P=_[0][A],O=_[1][A],T=_[2][A];_[0][A]=P+1.5747*T,_[1][A]=P-.1873*O-.4682*T,_[2][A]=P+1.8556*O}for(let t=0;t<3;++t)!function(e,t,r){for(var n,i=0;i<64;++i){t[r+i]=s.GxU.toHalfFloat((n=e[i])<=1?Math.sign(n)*Math.pow(Math.abs(n),2.2):Math.sign(n)*Math.pow(9.025013291561939,Math.abs(n)-1))}}(g[t],w[t],64*e)}let a=0;for(let n=0;n<3;++n){let i=r[e.idx[n]].type;for(let e=8*t;e<8*t+S;++e){a=b[n][e];for(let t=0;t<u;++t){let r=64*t+(7&e)*8;o.setUint16(a+0*i,w[n][r+0],!0),o.setUint16(a+2*i,w[n][r+1],!0),o.setUint16(a+4*i,w[n][r+2],!0),o.setUint16(a+6*i,w[n][r+3],!0),o.setUint16(a+8*i,w[n][r+4],!0),o.setUint16(a+10*i,w[n][r+5],!0),o.setUint16(a+12*i,w[n][r+6],!0),o.setUint16(a+14*i,w[n][r+7],!0),a+=16*i}}if(u!=d)for(let e=8*t;e<8*t+S;++e){let t=b[n][e]+8*u*2*i,r=64*u+(7&e)*8;for(let e=0;e<M;++e)o.setUint16(t+2*e*i,w[n][r+e],!0)}}}for(var U=new Uint16Array(l),o=new DataView(a.buffer),R=0;R<3;++R){r[e.idx[R]].decoded=!0;var C=r[e.idx[R]].type;if(2==r[R].type)for(var I=0;I<c;++I){let e=b[R][I];for(var k=0;k<l;++k)U[k]=o.getUint16(e+2*k*C,!0);for(var k=0;k<l;++k)o.setFloat32(e+2*k*C,L(U[k]),!0)}}}(x,k,m,_,U,n);for(var g=0;g<m.length;++g){var y=m[g];if(!y.decoded)if(2===y.compression)for(var H=0,B=0,z=0;z<e.lines;++z){for(var N=k[g][H],q=0;q<y.width;++q){for(var W=0;W<2*y.type;++W)n[N++]=C[B+W*y.width*y.height];B++}H++}else throw"EXRLoader.parse: unsupported channel compression"}return new DataView(n.buffer)}function S(e,t){for(var r=new Uint8Array(e),n=0;0!=r[t.value+n];)n+=1;var i=new TextDecoder().decode(r.slice(t.value,t.value+n));return t.value=t.value+n+1,i}function M(e,t){var r=e.getInt32(t.value,!0);return t.value=t.value+4,r}function _(e,t){var r=e.getUint32(t.value,!0);return t.value=t.value+4,r}function A(e,t){var r=e[t.value];return t.value=t.value+1,r}function P(e,t){var r=e.getUint8(t.value);return t.value=t.value+1,r}let O=function(e,t){let r;return r="getBigInt64"in DataView.prototype?Number(e.getBigInt64(t.value,!0)):e.getUint32(t.value+4,!0)+Number(e.getUint32(t.value,!0)<<32),t.value+=8,r};function T(e,t){var r=e.getFloat32(t.value,!0);return t.value+=4,r}function U(e,t){return s.GxU.toHalfFloat(T(e,t))}function L(e){var t=(31744&e)>>10,r=1023&e;return(e>>15?-1:1)*(t?31===t?r?NaN:1/0:Math.pow(2,t-15)*(1+r/1024):r/1024*6103515625e-14)}function R(e,t){var r=e.getUint16(t.value,!0);return t.value+=2,r}function C(e,t){return L(R(e,t))}let I=new DataView(e),k=new Uint8Array(e),z={value:0},D=function(e,t,r){let n={};if(0x1312f76!=e.getUint32(0,!0))throw"THREE.EXRLoader: provided file doesn't appear to be in OpenEXR format.";n.version=e.getUint8(4);let i=e.getUint8(5);n.spec={singleTile:!!(2&i),longName:!!(4&i),deepFormat:!!(8&i),multiPart:!!(16&i)},r.value=8;for(var a=!0;a;){var o=S(t,r);if(0==o)a=!1;else{var s=S(t,r),l=_(e,r),c=function(e,t,r,n,i){var a,o,s,l,c,u,d;if("string"===n||"stringvector"===n||"iccProfile"===n)return a=new TextDecoder().decode(new Uint8Array(t).slice(r.value,r.value+i)),r.value=r.value+i,a;if("chlist"===n)return function(e,t,r,n){for(var i=r.value,a=[];r.value<i+n-1;){var o=S(t,r),s=M(e,r),l=P(e,r);r.value+=3;var c=M(e,r),u=M(e,r);a.push({name:o,pixelType:s,pLinear:l,xSampling:c,ySampling:u})}return r.value+=1,a}(e,t,r,i);if("chromaticities"===n)return o=T(e,r),s=T(e,r),l=T(e,r),c=T(e,r),u=T(e,r),{redX:o,redY:s,greenX:l,greenY:c,blueX:u,blueY:T(e,r),whiteX:T(e,r),whiteY:T(e,r)};if("compression"===n)return["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"][P(e,r)];if("box2i"===n)return d=_(e,r),{xMin:d,yMin:_(e,r),xMax:_(e,r),yMax:_(e,r)};else if("lineOrder"===n)return["INCREASING_Y"][P(e,r)];else if("float"===n)return T(e,r);else if("v2f"===n)return[T(e,r),T(e,r)];else if("v3f"===n)return[T(e,r),T(e,r),T(e,r)];else if("int"===n)return M(e,r);else if("rational"===n)return[M(e,r),_(e,r)];else if("timecode"===n)return[_(e,r),_(e,r)];else return"preview"===n?(r.value+=i,"skipped"):(r.value+=i,void 0)}(e,t,r,s,l);void 0===c?console.warn(`EXRLoader.parse: skipped unknown header attribute type '${s}'.`):n[o]=c}}if((-5&i)!=0)throw console.error("EXRHeader:",n),"THREE.EXRLoader: provided file is currently unsupported.";return n}(I,e,z),F=function(e,t,r,n,i){let a={size:0,viewer:t,array:r,offset:n,width:e.dataWindow.xMax-e.dataWindow.xMin+1,height:e.dataWindow.yMax-e.dataWindow.yMin+1,channels:e.channels.length,bytesPerLine:null,lines:null,inputSize:null,type:e.channels[0].pixelType,uncompress:null,getter:null,format:null,[H?"colorSpace":"encoding"]:null};switch(e.compression){case"NO_COMPRESSION":a.lines=1,a.uncompress=g;break;case"RLE_COMPRESSION":a.lines=1,a.uncompress=y;break;case"ZIPS_COMPRESSION":a.lines=1,a.uncompress=w;break;case"ZIP_COMPRESSION":a.lines=16,a.uncompress=w;break;case"PIZ_COMPRESSION":a.lines=32,a.uncompress=b;break;case"PXR24_COMPRESSION":a.lines=16,a.uncompress=x;break;case"DWAA_COMPRESSION":a.lines=32,a.uncompress=E;break;case"DWAB_COMPRESSION":a.lines=256,a.uncompress=E;break;default:throw"EXRLoader.parse: "+e.compression+" is unsupported"}if(a.scanlineBlockSize=a.lines,1==a.type)switch(i){case s.RQf:a.getter=C,a.inputSize=2;break;case s.ix0:a.getter=R,a.inputSize=2}else if(2==a.type)switch(i){case s.RQf:a.getter=T,a.inputSize=4;break;case s.ix0:a.getter=U,a.inputSize=4}else throw"EXRLoader.parse: unsupported pixelType "+a.type+" for "+e.compression+".";a.blockCount=(e.dataWindow.yMax+1)/a.scanlineBlockSize;for(var o=0;o<a.blockCount;o++)O(t,n);a.outputChannels=3==a.channels?4:a.channels;let l=a.width*a.height*a.outputChannels;switch(i){case s.RQf:a.byteArray=new Float32Array(l),a.channels<a.outputChannels&&a.byteArray.fill(1,0,l);break;case s.ix0:a.byteArray=new Uint16Array(l),a.channels<a.outputChannels&&a.byteArray.fill(15360,0,l);break;default:console.error("THREE.EXRLoader: unsupported type: ",i)}return a.bytesPerLine=a.width*a.inputSize*a.channels,4==a.outputChannels?a.format=s.GWd:a.format=s.VT0,H?a.colorSpace="srgb-linear":a.encoding=3e3,a}(D,I,k,z,this.type),B={value:0},N={R:0,G:1,B:2,A:3,Y:0};for(let e=0;e<F.height/F.scanlineBlockSize;e++){let t=_(I,z);F.size=_(I,z),F.lines=t+F.scanlineBlockSize>F.height?F.height-t:F.scanlineBlockSize;let r=F.size<F.lines*F.bytesPerLine?F.uncompress(F):g(F);z.value+=F.size;for(let t=0;t<F.scanlineBlockSize;t++){let n=t+e*F.scanlineBlockSize;if(n>=F.height)break;for(let e=0;e<F.channels;e++){let i=N[D.channels[e].name];for(let a=0;a<F.width;a++){B.value=(t*(F.channels*F.width)+e*F.width+a)*F.inputSize;let o=(F.height-1-n)*(F.width*F.outputChannels)+a*F.outputChannels+i;F.byteArray[o]=F.getter(r,B)}}}}return{header:D,width:F.width,height:F.height,data:F.byteArray,format:F.format,[H?"colorSpace":"encoding"]:F[H?"colorSpace":"encoding"],type:this.type}}setDataType(e){return this.type=e,this}load(e,t,r,n){return super.load(e,function(e,r){H?e.colorSpace=r.colorSpace:e.encoding=r.encoding,e.minFilter=s.k6q,e.magFilter=s.k6q,e.generateMipmaps=!1,e.flipY=!1,t&&t(e,r)},r,n)}}var N=r(87548);let q=(e,t,r)=>{let n;switch(e){case s.OUM:n=new Uint8ClampedArray(t*r*4);break;case s.ix0:n=new Uint16Array(t*r*4);break;case s.bkx:n=new Uint32Array(t*r*4);break;case s.tJf:n=new Int8Array(t*r*4);break;case s.fBL:n=new Int16Array(t*r*4);break;case s.Yuy:n=new Int32Array(t*r*4);break;case s.RQf:n=new Float32Array(t*r*4);break;default:throw Error("Unsupported data type")}return n};class W{_renderer;_rendererIsDisposable=!1;_material;_scene;_camera;_quad;_renderTarget;_width;_height;_type;_colorSpace;_supportsReadPixels=!0;constructor(e){this._width=e.width,this._height=e.height,this._type=e.type,this._colorSpace=e.colorSpace;let t={format:s.GWd,depthBuffer:!1,stencilBuffer:!1,type:this._type,colorSpace:this._colorSpace,anisotropy:e.renderTargetOptions?.anisotropy!==void 0?e.renderTargetOptions?.anisotropy:1,generateMipmaps:e.renderTargetOptions?.generateMipmaps!==void 0&&e.renderTargetOptions?.generateMipmaps,magFilter:e.renderTargetOptions?.magFilter!==void 0?e.renderTargetOptions?.magFilter:s.k6q,minFilter:e.renderTargetOptions?.minFilter!==void 0?e.renderTargetOptions?.minFilter:s.k6q,samples:e.renderTargetOptions?.samples!==void 0?e.renderTargetOptions?.samples:void 0,wrapS:e.renderTargetOptions?.wrapS!==void 0?e.renderTargetOptions?.wrapS:s.ghU,wrapT:e.renderTargetOptions?.wrapT!==void 0?e.renderTargetOptions?.wrapT:s.ghU};if(this._material=e.material,e.renderer?this._renderer=e.renderer:(this._renderer=W.instantiateRenderer(),this._rendererIsDisposable=!0),this._scene=new s.Z58,this._camera=new s.qUd,this._camera.position.set(0,0,10),this._camera.left=-.5,this._camera.right=.5,this._camera.top=.5,this._camera.bottom=-.5,this._camera.updateProjectionMatrix(),!((e,t,r,i)=>{if(void 0!==n)return n;let a=new s.nWS(1,1,i);t.setRenderTarget(a);let o=new s.eaF(new s.bdM,new s.V9B({color:0xffffff}));t.render(o,r),t.setRenderTarget(null);let l=q(e,a.width,a.height);return t.readRenderTargetPixels(a,0,0,a.width,a.height,l),a.dispose(),o.geometry.dispose(),o.material.dispose(),n=0!==l[0]})(this._type,this._renderer,this._camera,t)){let e;this._type===s.ix0&&(e=this._renderer.extensions.has("EXT_color_buffer_float")?s.RQf:void 0),void 0!==e?(console.warn(`This browser does not support reading pixels from ${this._type} RenderTargets, switching to ${s.RQf}`),this._type=e):(this._supportsReadPixels=!1,console.warn("This browser dos not support toArray or toDataTexture, calls to those methods will result in an error thrown"))}this._quad=new s.eaF(new s.bdM,this._material),this._quad.geometry.computeBoundingBox(),this._scene.add(this._quad),this._renderTarget=new s.nWS(this.width,this.height,t),this._renderTarget.texture.mapping=e.renderTargetOptions?.mapping!==void 0?e.renderTargetOptions?.mapping:s.UTZ}static instantiateRenderer(){let e=new N.WebGLRenderer;return e.setSize(128,128),e}render=()=>{this._renderer.setRenderTarget(this._renderTarget);try{this._renderer.render(this._scene,this._camera)}catch(e){throw this._renderer.setRenderTarget(null),e}this._renderer.setRenderTarget(null)};toArray(){if(!this._supportsReadPixels)throw Error("Can't read pixels in this browser");let e=q(this._type,this._width,this._height);return this._renderer.readRenderTargetPixels(this._renderTarget,0,0,this._width,this._height,e),e}toDataTexture(e){let t=new s.GYF(this.toArray(),this.width,this.height,s.GWd,this._type,e?.mapping||s.UTZ,e?.wrapS||s.ghU,e?.wrapT||s.ghU,e?.magFilter||s.k6q,e?.minFilter||s.k6q,e?.anisotropy||1,s.Zr2);return t.generateMipmaps=e?.generateMipmaps!==void 0&&e?.generateMipmaps,t}disposeOnDemandRenderer(){this._renderer.setRenderTarget(null),this._rendererIsDisposable&&(this._renderer.dispose(),this._renderer.forceContextLoss())}dispose(e){this.disposeOnDemandRenderer(),e&&this.renderTarget.dispose(),this.material instanceof s.BKk&&Object.values(this.material.uniforms).forEach(e=>{e.value instanceof s.gPd&&e.value.dispose()}),Object.values(this.material).forEach(e=>{e instanceof s.gPd&&e.dispose()}),this.material.dispose(),this._quad.geometry.dispose()}get width(){return this._width}set width(e){this._width=e,this._renderTarget.setSize(this._width,this._height)}get height(){return this._height}set height(e){this._height=e,this._renderTarget.setSize(this._width,this._height)}get renderer(){return this._renderer}get renderTarget(){return this._renderTarget}set renderTarget(e){this._renderTarget=e,this._width=e.width,this._height=e.height}get material(){return this._material}get type(){return this._type}get colorSpace(){return this._colorSpace}}new Uint8Array(4);let Y=e=>{let t=new DataView(e.buffer,e.byteOffset,e.byteLength),r=0,n=()=>{let e=t.getUint16(r);return r+=2,e},i=()=>{let e=t.getUint32(r);return r+=4,e},a=n();if(0!==a)throw Error(`Unsupported ISO 21496-1 minimum_version ${a}`);n();let o=t.getUint8(r++);if(4&o)throw Error("ISO 21496-1 metadata with HDR base image is not supported");let s=128&o?3:1,l=8&o?i():void 0,c=e=>{let n=e?(()=>{let e=t.getInt32(r);return r+=4,e})():i(),a=l??i();if(0===a)throw Error("Invalid ISO 21496-1 fraction with zero denominator");return n/a},u=c(!1),d=c(!1);if(u>d)throw Error("ISO 21496-1 metadata with HDR base image is not supported");let f=[],h=[],p=[],m=[],v=[];for(let e=0;e<s;e++)f.push(c(!0)),h.push(c(!0)),p.push(c(!1)),m.push(c(!0)),v.push(c(!0));let g=e=>3===s?e:[e[0],e[0],e[0]];return{gainMapMin:g(f),gainMapMax:g(h),gamma:g(p),offsetSdr:g(m),offsetHdr:g(v),hdrCapacityMin:u,hdrCapacityMax:d}};class G extends Error{}class V extends Error{}let X=Array.from("urn:iso:std:iso:ts:21496:-1\0",e=>e.charCodeAt(0)),$=(e,t,r)=>{let n=RegExp(`${t}="([^"]*)"`,"i").exec(e);if(n)return n[1];let i=RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`,"i").exec(e);if(i){let e=i[1].match(/<rdf:li>([^<]*)<\/rdf:li>/g);return e&&3===e.length?e.map(e=>e.replace(/<\/?rdf:li>/g,"")):i[1].trim()}if(void 0!==r)return r;throw Error(`Can't find ${t} in gainmap metadata`)};class Z{options;constructor(e){this.options={debug:!!e&&void 0!==e.debug&&e.debug,extractFII:!e||void 0===e.extractFII||e.extractFII,extractNonFII:!e||void 0===e.extractNonFII||e.extractNonFII}}extract(e){return new Promise((t,r)=>{let n,i=this.options.debug,a=new DataView(e.buffer);if(65496!==a.getUint16(0))return void r(Error("Not a valid jpeg"));let o=a.byteLength,s=2,l=0;for(;s<o;){if(++l>250)return void r(Error(`Found no marker after ${l} loops 😵`));if(255!==a.getUint8(s))return void r(Error(`Not a valid marker at offset 0x${s.toString(16)}, found: 0x${a.getUint8(s).toString(16)}`));if(n=a.getUint8(s+1),i&&console.log(`Marker: ${n.toString(16)}`),226===n){i&&console.log("Found APP2 marker (0xffe2)");let e=s+4;if(0x4d504600===a.getUint32(e)){let n,i=e+4;if(18761===a.getUint16(i))n=!1;else{if(19789!==a.getUint16(i))return void r(Error("No valid endianness marker found in TIFF header"));n=!0}if(42!==a.getUint16(i+2,!n))return void r(Error("Not valid TIFF data! (no 0x002A marker)"));let o=a.getUint32(i+4,!n);if(o<8)return void r(Error("Not valid TIFF data! (First offset less than 8)"));let s=i+o,l=a.getUint16(s,!n),c=s+2,u=0;for(let e=c;e<c+12*l;e+=12)45057===a.getUint16(e,!n)&&(u=a.getUint32(e+8,!n));let d=s+2+12*l+4,f=[];for(let e=d;e<d+16*u;e+=16){let t={MPType:a.getUint32(e,!n),size:a.getUint32(e+4,!n),dataOffset:a.getUint32(e+8,!n),dependantImages:a.getUint32(e+12,!n),start:-1,end:-1,isFII:!1};t.dataOffset?(t.start=i+t.dataOffset,t.isFII=!1):(t.start=0,t.isFII=!0),t.end=t.start+t.size,f.push(t)}if(this.options.extractNonFII&&f.length){let e=new Blob([a]),r=[];for(let t of f){if(t.isFII&&!this.options.extractFII)continue;let n=e.slice(t.start,t.end+1,"image/jpeg");r.push(n)}t(r)}}}s+=2+a.getUint16(s+2)}})}}let Q=async e=>{let t=(e=>{let t=new DataView(e.buffer,e.byteOffset,e.byteLength),r=4+X.length;for(let n=0;n+r<e.length;n++){if(255!==e[n]||226!==e[n+1]||!X.every((t,r)=>e[n+4+r]===t))continue;let i=Math.min(e.length,n+2+t.getUint16(n+2));if(!(i-(n+r)<=4))try{return Y(e.subarray(n+r,i))}catch(e){return}}})(e)??(e=>{let t,r=(t="undefined"!=typeof TextDecoder?new TextDecoder().decode(e):e.toString()).indexOf("<x:xmpmeta");for(;-1!==r;){let e=t.indexOf("x:xmpmeta>",r);if(-1===e)break;let n=t.slice(r,e+10);try{let e=$(n,"hdrgm:GainMapMin","0"),t=$(n,"hdrgm:GainMapMax"),r=$(n,"hdrgm:Gamma","1"),i=$(n,"hdrgm:OffsetSDR","0.015625"),a=$(n,"hdrgm:OffsetHDR","0.015625"),o=/hdrgm:HDRCapacityMin="([^"]*)"/.exec(n),s=o?o[1]:"0",l=/hdrgm:HDRCapacityMax="([^"]*)"/.exec(n);if(!l)throw Error("Incomplete gainmap metadata");let c=l[1];return{gainMapMin:Array.isArray(e)?e.map(e=>parseFloat(e)):[parseFloat(e),parseFloat(e),parseFloat(e)],gainMapMax:Array.isArray(t)?t.map(e=>parseFloat(e)):[parseFloat(t),parseFloat(t),parseFloat(t)],gamma:Array.isArray(r)?r.map(e=>parseFloat(e)):[parseFloat(r),parseFloat(r),parseFloat(r)],offsetSdr:Array.isArray(i)?i.map(e=>parseFloat(e)):[parseFloat(i),parseFloat(i),parseFloat(i)],offsetHdr:Array.isArray(a)?a.map(e=>parseFloat(e)):[parseFloat(a),parseFloat(a),parseFloat(a)],hdrCapacityMin:parseFloat(s),hdrCapacityMax:parseFloat(c)}}catch(e){}r=t.indexOf("<x:xmpmeta",e)}})(e);if(!t)throw new V("Gain map XMP metadata not found");let r=new Z({extractFII:!0,extractNonFII:!0}),n=await r.extract(e);if(2!==n.length)throw new G("Gain map recovery image not found");return{sdr:new Uint8Array(await n[0].arrayBuffer()),gainMap:new Uint8Array(await n[1].arrayBuffer()),metadata:t}},K=e=>new Promise((t,r)=>{let n=document.createElement("img");n.onload=()=>{t(n)},n.onerror=e=>{r(e)},n.src=URL.createObjectURL(e)}),J=async(e,t,r)=>{let n,i,a=t?new Blob([t],{type:"image/jpeg"}):void 0,o=new Blob([e],{type:"image/jpeg"}),s=!1;if("undefined"==typeof createImageBitmap){let e=await Promise.all([a?K(a):Promise.resolve(void 0),K(o)]);i=e[0],n=e[1],s="flipY"===r}else{let e=await Promise.all([a?createImageBitmap(a,{imageOrientation:r||"flipY"}):Promise.resolve(void 0),createImageBitmap(o,{imageOrientation:r||"flipY"})]);i=e[0],n=e[1]}return{sdrImage:n,gainMapImage:i,needsFlip:s}};class ee extends s.aHM{_renderer;_renderTargetOptions;_internalLoadingManager;_config;constructor(e,t){super(t),this._config=e,e.renderer&&(this._renderer=e.renderer),this._internalLoadingManager=new s.KPJ}setRenderer(e){return this._renderer=e,this}setRenderTargetOptions(e){return this._renderTargetOptions=e,this}prepareQuadRenderer(){this._renderer||console.warn("WARNING: A Renderer was not passed to this Loader constructor or in setRenderer, the result of this Loader will need to be converted to a Data Texture with toDataTexture() before you can use it in your renderer.");let e=this._config.createMaterial({gainMapMax:[1,1,1],gainMapMin:[0,0,0],gamma:[1,1,1],offsetHdr:[1,1,1],offsetSdr:[1,1,1],hdrCapacityMax:1,hdrCapacityMin:0,maxDisplayBoost:1,gainMap:new s.gPd,sdr:new s.gPd});return this._config.createQuadRenderer({width:16,height:16,type:s.ix0,colorSpace:s.Zr2,material:e,renderer:this._renderer,renderTargetOptions:this._renderTargetOptions})}processImages(e,t,r){return J(e,t,r)}createTextures(e,t,r){let n=new s.gPd(t||new ImageData(2,2),s.UTZ,s.ghU,s.ghU,s.k6q,s.NZq,s.GWd,s.OUM,1,s.Zr2);n.flipY=r,n.needsUpdate=!0;let i=new s.gPd(e,s.UTZ,s.ghU,s.ghU,s.k6q,s.NZq,s.GWd,s.OUM,1,s.er$);return i.flipY=r,i.needsUpdate=!0,{gainMap:n,sdr:i}}updateQuadRenderer(e,t,r,n,i){e.width=t.width,e.height=t.height,e.material.gainMap=r,e.material.sdr=n,e.material.gainMapMin=i.gainMapMin,e.material.gainMapMax=i.gainMapMax,e.material.offsetHdr=i.offsetHdr,e.material.offsetSdr=i.offsetSdr,e.material.gamma=i.gamma,e.material.hdrCapacityMin=i.hdrCapacityMin,e.material.hdrCapacityMax=i.hdrCapacityMax,e.material.maxDisplayBoost=Math.pow(2,i.hdrCapacityMax),e.material.needsUpdate=!0}}let et=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,er=`
// min half float value
#define HALF_FLOAT_MIN vec3( -65504, -65504, -65504 )
// max half float value
#define HALF_FLOAT_MAX vec3( 65504, 65504, 65504 )

uniform sampler2D sdr;
uniform sampler2D gainMap;
uniform vec3 gamma;
uniform vec3 offsetHdr;
uniform vec3 offsetSdr;
uniform vec3 gainMapMin;
uniform vec3 gainMapMax;
uniform float weightFactor;

varying vec2 vUv;

void main() {
  vec3 rgb = texture2D( sdr, vUv ).rgb;
  vec3 recovery = texture2D( gainMap, vUv ).rgb;
  vec3 logRecovery = pow( recovery, gamma );
  vec3 logBoost = gainMapMin * ( 1.0 - logRecovery ) + gainMapMax * logRecovery;
  vec3 hdrColor = (rgb + offsetSdr) * exp2( logBoost * weightFactor ) - offsetHdr;
  vec3 clampedHdrColor = max( HALF_FLOAT_MIN, min( HALF_FLOAT_MAX, hdrColor ));
  gl_FragColor = vec4( clampedHdrColor , 1.0 );
}
`;class en extends s.BKk{_maxDisplayBoost;_hdrCapacityMin;_hdrCapacityMax;constructor({gamma:e,offsetHdr:t,offsetSdr:r,gainMapMin:n,gainMapMax:i,maxDisplayBoost:a,hdrCapacityMin:o,hdrCapacityMax:l,sdr:c,gainMap:u}){super({name:"GainMapDecoderMaterial",vertexShader:et,fragmentShader:er,uniforms:{sdr:{value:c},gainMap:{value:u},gamma:{value:new s.Pq0(1/e[0],1/e[1],1/e[2])},offsetHdr:{value:new s.Pq0().fromArray(t)},offsetSdr:{value:new s.Pq0().fromArray(r)},gainMapMin:{value:new s.Pq0().fromArray(n)},gainMapMax:{value:new s.Pq0().fromArray(i)},weightFactor:{value:(Math.log2(a)-o)/(l-o)}},blending:s.XIg,depthTest:!1,depthWrite:!1}),this._maxDisplayBoost=a,this._hdrCapacityMin=o,this._hdrCapacityMax=l,this.needsUpdate=!0,this.uniformsNeedUpdate=!0}get sdr(){return this.uniforms.sdr.value}set sdr(e){this.uniforms.sdr.value=e}get gainMap(){return this.uniforms.gainMap.value}set gainMap(e){this.uniforms.gainMap.value=e}get offsetHdr(){return this.uniforms.offsetHdr.value.toArray()}set offsetHdr(e){this.uniforms.offsetHdr.value.fromArray(e)}get offsetSdr(){return this.uniforms.offsetSdr.value.toArray()}set offsetSdr(e){this.uniforms.offsetSdr.value.fromArray(e)}get gainMapMin(){return this.uniforms.gainMapMin.value.toArray()}set gainMapMin(e){this.uniforms.gainMapMin.value.fromArray(e)}get gainMapMax(){return this.uniforms.gainMapMax.value.toArray()}set gainMapMax(e){this.uniforms.gainMapMax.value.fromArray(e)}get gamma(){let e=this.uniforms.gamma.value;return[1/e.x,1/e.y,1/e.z]}set gamma(e){let t=this.uniforms.gamma.value;t.x=1/e[0],t.y=1/e[1],t.z=1/e[2]}get hdrCapacityMin(){return this._hdrCapacityMin}set hdrCapacityMin(e){this._hdrCapacityMin=e,this.calculateWeight()}get hdrCapacityMax(){return this._hdrCapacityMax}set hdrCapacityMax(e){this._hdrCapacityMax=e,this.calculateWeight()}get maxDisplayBoost(){return this._maxDisplayBoost}set maxDisplayBoost(e){this._maxDisplayBoost=Math.max(1,Math.min(65504,e)),this.calculateWeight()}calculateWeight(){let e=(Math.log2(this._maxDisplayBoost)-this._hdrCapacityMin)/(this._hdrCapacityMax-this._hdrCapacityMin);this.uniforms.weightFactor.value=Math.max(0,Math.min(1,e))}}!N.WebGLRenderer;class ei extends ee{constructor(e,t){super({renderer:e,createMaterial:e=>new en(e),createQuadRenderer:e=>new W(e)},t)}async render(e,t,r,n){let{sdrImage:i,gainMapImage:a,needsFlip:o}=await this.processImages(r,n,"flipY"),{gainMap:s,sdr:l}=this.createTextures(i,a,o);this.updateQuadRenderer(e,i,s,l,t),e.render()}}class ea extends ei{load([e,t,r],n,i,a){let o,l,c,u=this.prepareQuadRenderer(),d=async()=>{if(o&&l&&c){try{await this.render(u,c,o,l)}catch(n){this.manager.itemError(e),this.manager.itemError(t),this.manager.itemError(r),"function"==typeof a&&a(n),u.disposeOnDemandRenderer();return}"function"==typeof n&&n(u),this.manager.itemEnd(e),this.manager.itemEnd(t),this.manager.itemEnd(r),u.disposeOnDemandRenderer()}},f=!0,h=0,p=0,m=!0,v=0,g=0,y=!0,w=0,b=0,x=()=>{"function"==typeof i&&i(new ProgressEvent("progress",{lengthComputable:f&&m&&y,loaded:p+g+b,total:h+v+w}))};this.manager.itemStart(e),this.manager.itemStart(t),this.manager.itemStart(r);let E=new s.Y9S(this._internalLoadingManager);E.setResponseType("arraybuffer"),E.setRequestHeader(this.requestHeader),E.setPath(this.path),E.setWithCredentials(this.withCredentials),E.load(e,async e=>{if("string"==typeof e)throw Error("Invalid sdr buffer");o=e,await d()},e=>{f=e.lengthComputable,p=e.loaded,h=e.total,x()},t=>{this.manager.itemError(e),"function"==typeof a&&a(t)});let S=new s.Y9S(this._internalLoadingManager);S.setResponseType("arraybuffer"),S.setRequestHeader(this.requestHeader),S.setPath(this.path),S.setWithCredentials(this.withCredentials),S.load(t,async e=>{if("string"==typeof e)throw Error("Invalid gainmap buffer");l=e,await d()},e=>{m=e.lengthComputable,g=e.loaded,v=e.total,x()},e=>{this.manager.itemError(t),"function"==typeof a&&a(e)});let M=new s.Y9S(this._internalLoadingManager);return M.setRequestHeader(this.requestHeader),M.setPath(this.path),M.setWithCredentials(this.withCredentials),M.load(r,async e=>{if("string"!=typeof e)throw Error("Invalid metadata string");c=JSON.parse(e),await d()},e=>{y=e.lengthComputable,b=e.loaded,w=e.total,x()},e=>{this.manager.itemError(r),"function"==typeof a&&a(e)}),u}}class eo extends ei{load(e,t,r,n){let i=this.prepareQuadRenderer(),a=new s.Y9S(this._internalLoadingManager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(this.withCredentials),this.manager.itemStart(e),a.load(e,async r=>{let a,o,s;if("string"==typeof r)throw Error("Invalid buffer, received [string], was expecting [ArrayBuffer]");let l=new Uint8Array(r);try{let e=await Q(l);a=e.sdr,o=e.gainMap,s=e.metadata}catch(t){if(t instanceof V||t instanceof G)console.warn(`Failure to reconstruct an HDR image from ${e}: Gain map metadata not found in the file, HDRJPGLoader will render the SDR jpeg`),s={gainMapMin:[0,0,0],gainMapMax:[1,1,1],gamma:[1,1,1],hdrCapacityMin:0,hdrCapacityMax:1,offsetHdr:[0,0,0],offsetSdr:[0,0,0]},a=l;else throw t}try{await this.render(i,s,a.buffer,o?.buffer)}catch(t){this.manager.itemError(e),"function"==typeof n&&n(t),i.disposeOnDemandRenderer();return}"function"==typeof t&&t(i),this.manager.itemEnd(e),i.disposeOnDemandRenderer()},r,t=>{this.manager.itemError(e),"function"==typeof n&&n(t)}),i}}let es={apartment:"lebombo_1k.hdr",city:"potsdamer_platz_1k.hdr",dawn:"kiara_1_dawn_1k.hdr",forest:"forest_slope_1k.hdr",lobby:"st_fagans_interior_1k.hdr",night:"dikhololo_night_1k.hdr",park:"rooitou_park_1k.hdr",studio:"studio_small_03_1k.hdr",sunset:"venice_sunset_1k.hdr",warehouse:"empty_warehouse_01_1k.hdr"},el="https://raw.githack.com/pmndrs/drei-assets/456060a26bbeb8fdf79326f224b6d99b8bcce736/hdri/",ec=e=>Array.isArray(e),eu=["/px.png","/nx.png","/py.png","/ny.png","/pz.png","/nz.png"];function ed({files:e=eu,path:t="",preset:r,colorSpace:n,extensions:i}={}){r&&(ep(r),e=es[r],t=el);let l=ec(e),{extension:c,isCubemap:u}=em(e),d=ev(c);if(!d)throw Error("useEnvironment: Unrecognized file extension: "+e);let f=(0,o.D)(e=>e.gl);(0,a.useLayoutEffect)(()=>{("webp"===c||"jpg"===c||"jpeg"===c)&&f.domElement.addEventListener("webglcontextlost",function(){o.H.clear(d,l?[e]:e)},{once:!0})},[e,f.domElement]);let h=(0,o.H)(d,l?[e]:e,e=>{("webp"===c||"jpg"===c||"jpeg"===c)&&e.setRenderer(f),null==e.setPath||e.setPath(t),i&&i(e)}),p=l?h[0]:h;if("jpg"===c||"jpeg"===c||"webp"===c){var m;p=null==(m=p.renderTarget)?void 0:m.texture}return p.mapping=u?s.hy7:s.wfO,p.colorSpace=null!=n?n:u?"srgb":"srgb-linear",p}let ef={files:eu,path:"",preset:void 0,extensions:void 0};ed.preload=e=>{let t={...ef,...e},{files:r,path:n=""}=t,{preset:i,extensions:a}=t;i&&(ep(i),r=es[i],n=el);let{extension:s}=em(r);if("webp"===s||"jpg"===s||"jpeg"===s)throw Error("useEnvironment: Preloading gainmaps is not supported");let l=ev(s);if(!l)throw Error("useEnvironment: Unrecognized file extension: "+r);o.H.preload(l,ec(r)?[r]:r,e=>{null==e.setPath||e.setPath(n),a&&a(e)})};let eh={files:eu,preset:void 0};function ep(e){if(!(e in es))throw Error("Preset must be one of: "+Object.keys(es).join(", "))}function em(e){var t;let r=ec(e)&&6===e.length,n=ec(e)&&3===e.length&&e.some(e=>e.endsWith("json")),i=ec(e)?e[0]:e;return{extension:r?"cube":n?"webp":i.startsWith("data:application/exr")?"exr":i.startsWith("data:application/hdr")?"hdr":i.startsWith("data:image/jpeg")?"jpg":null==(t=i.split(".").pop())||null==(t=t.split("?"))||null==(t=t.shift())?void 0:t.toLowerCase(),isCubemap:r,isGainmap:n}}function ev(e){return"cube"===e?s.ScU:"hdr"===e?u:"exr"===e?B:"jpg"===e||"jpeg"===e?eo:"webp"===e?ea:null}function eg(e,t,r,n,i={}){var a,s,l,c;let u,d;i={backgroundBlurriness:0,backgroundIntensity:1,backgroundRotation:[0,0,0],environmentIntensity:1,environmentRotation:[0,0,0],...i};let f=(d=u=t||r).current&&d.current.isScene?u.current:u,h=f.background,p=f.environment,m={backgroundBlurriness:f.backgroundBlurriness,backgroundIntensity:f.backgroundIntensity,backgroundRotation:null!=(a=null==(s=f.backgroundRotation)||null==s.clone?void 0:s.clone())?a:[0,0,0],environmentIntensity:f.environmentIntensity,environmentRotation:null!=(l=null==(c=f.environmentRotation)||null==c.clone?void 0:c.clone())?l:[0,0,0]};return"only"!==e&&(f.environment=n),e&&(f.background=n),(0,o.v)(f,i),()=>{"only"!==e&&(f.environment=p),e&&(f.background=h),(0,o.v)(f,m)}}function ey({scene:e,background:t=!1,map:r,...n}){let i=(0,o.D)(e=>e.scene);return a.useLayoutEffect(()=>{if(r)return eg(t,e,i,r,n)}),null}function ew({background:e=!1,scene:t,blur:r,backgroundBlurriness:n,backgroundIntensity:i,backgroundRotation:s,environmentIntensity:l,environmentRotation:c,...u}){let d=ed(u),f=(0,o.D)(e=>e.scene);return a.useLayoutEffect(()=>eg(e,t,f,d,{backgroundBlurriness:null!=r?r:n,backgroundIntensity:i,backgroundRotation:s,environmentIntensity:l,environmentRotation:c})),a.useEffect(()=>()=>{d.dispose()},[d]),null}function eb({children:e,near:t=.1,far:r=1e3,resolution:n=256,frames:i=1,map:l,background:c=!1,blur:u,backgroundBlurriness:d,backgroundIntensity:f,backgroundRotation:h,environmentIntensity:p,environmentRotation:m,scene:v,files:g,path:y,preset:w,extensions:b}){let x=(0,o.D)(e=>e.gl),E=(0,o.D)(e=>e.scene),S=a.useRef(null),[M]=a.useState(()=>new s.Z58),_=a.useMemo(()=>{let e=new s.o6l(n);return e.texture.type=s.ix0,e},[n]);a.useEffect(()=>()=>{_.dispose()},[_]),a.useLayoutEffect(()=>{if(1===i){let e=x.autoClear;x.autoClear=!0,S.current.update(x,M),x.autoClear=e}return eg(c,v,E,_.texture,{backgroundBlurriness:null!=u?u:d,backgroundIntensity:f,backgroundRotation:h,environmentIntensity:p,environmentRotation:m})},[e,M,_.texture,v,E,c,i,x]);let A=1;return(0,o.F)(()=>{if(i===1/0||A<i){let e=x.autoClear;x.autoClear=!0,S.current.update(x,M),x.autoClear=e,A++}}),a.createElement(a.Fragment,null,(0,o.q)(a.createElement(a.Fragment,null,e,a.createElement("cubeCamera",{ref:S,args:[t,r,_]}),g||w?a.createElement(ew,{background:!0,files:g,preset:w,path:y,extensions:b}):l?a.createElement(ey,{background:!0,map:l,extensions:b}):null),M))}function ex(e){var t,r,n,s;let l=ed(e),u=e.map||l;a.useMemo(()=>(0,o.e)({GroundProjectedEnvImpl:c}),[]),a.useEffect(()=>()=>{l.dispose()},[l]);let d=a.useMemo(()=>[u],[u]),f=null==(t=e.ground)?void 0:t.height,h=null==(r=e.ground)?void 0:r.radius,p=null!=(n=null==(s=e.ground)?void 0:s.scale)?n:1e3;return a.createElement(a.Fragment,null,a.createElement(ey,(0,i.A)({},e,{map:u})),a.createElement("groundProjectedEnvImpl",{args:d,scale:p,height:f,radius:h}))}function eE(e){return e.ground?a.createElement(ex,e):e.map?a.createElement(ey,e):e.children?a.createElement(eb,e):a.createElement(ew,e)}ed.clear=e=>{let t={...eh,...e},{files:r}=t,{preset:n}=t;n&&(ep(n),r=es[n]);let{extension:i}=em(r),a=ev(i);if(!a)throw Error("useEnvironment: Unrecognized file extension: "+r);o.H.clear(a,ec(r)?[r]:r)}},83580:(e,t,r)=>{r.d(t,{h:()=>l});var n=r(12115),i=r(8828),a=r(90490);let{useSyncExternalStoreWithSelector:o}=i,s=(e,t)=>{let r=(0,a.y)(e),i=(e,i=t)=>(function(e,t=e=>e,r){let i=o(e.subscribe,e.getState,e.getInitialState,t,r);return n.useDebugValue(i),i})(r,e,i);return Object.assign(i,r),i},l=(e,t)=>e?s(e,t):s},83654:(e,t,r)=>{var n=r(12115),i=r(14806),a="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},o=i.useSyncExternalStore,s=n.useRef,l=n.useEffect,c=n.useMemo,u=n.useDebugValue;t.useSyncExternalStoreWithSelector=function(e,t,r,n,i){var d=s(null);if(null===d.current){var f={hasValue:!1,value:null};d.current=f}else f=d.current;var h=o(e,(d=c(function(){function e(e){if(!l){if(l=!0,o=e,e=n(e),void 0!==i&&f.hasValue){var t=f.value;if(i(t,e))return s=t}return s=e}if(t=s,a(o,e))return t;var r=n(e);return void 0!==i&&i(t,r)?(o=e,t):(o=e,s=r)}var o,s,l=!1,c=void 0===r?null:r;return[function(){return e(t())},null===c?void 0:function(){return e(c())}]},[t,r,n,i]))[0],d[1]);return l(function(){f.hasValue=!0,f.value=h},[h]),u(h),h}},88945:(e,t,r)=>{r.d(t,{A:()=>n});function n(){return(n=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e}).apply(null,arguments)}}}]);