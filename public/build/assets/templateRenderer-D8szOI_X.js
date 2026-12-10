import{n as e,r as t,t as n}from"./terbilang-C5zqotJy.js";function r(e,t){this.v=e,this.k=t}function i(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function a(e){if(Array.isArray(e))return e}function o(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function s(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function c(e,t){return a(e)||o(e,t)||l(e,t)||s()}function l(e,t){if(e){if(typeof e==`string`)return i(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?i(e,t):void 0}}function u(e){var t,n;function i(t,n){try{var o=e[t](n),s=o.value,c=s instanceof r;Promise.resolve(c?s.v:s).then(function(n){if(c){var r=t===`return`&&s.k?t:`next`;if(!s.k||n.done)return i(r,n);n=e[r](n).value}a(!!o.done,n)},function(e){i(`throw`,e)})}catch(e){a(2,e)}}function a(e,r){e===2?t.reject(r):t.resolve({value:r,done:e}),(t=t.next)?i(t.key,t.arg):n=null}this._invoke=function(e,r){return new Promise(function(a,o){var s={key:e,arg:r,resolve:a,reject:o,next:null};n?n=n.next=s:(t=n=s,i(e,r))})},typeof e.return!=`function`&&(this.return=void 0)}u.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},u.prototype.next=function(e){return this._invoke(`next`,e)},u.prototype.throw=function(e){return this._invoke(`throw`,e)},u.prototype.return=function(e){return this._invoke(`return`,e)};var d=Object.entries,f=Object.keys,p=Object.setPrototypeOf,m=Object.isFrozen,ee=Object.getPrototypeOf,te=Object.getOwnPropertyDescriptor,h=Object.freeze,g=Object.seal,_=Object.create,ne=typeof Reflect<`u`&&Reflect,v=ne.apply,y=ne.construct;h||=function(e){return e},g||=function(e){return e},v||=function(e,t){var n=[...arguments].slice(2);return e.apply(t,n)},y||=function(e){return new e(...[...arguments].slice(1))};var b=k(Array.prototype.forEach),re=k(Array.prototype.lastIndexOf),ie=k(Array.prototype.pop),ae=k(Array.prototype.push),oe=k(Array.prototype.slice),se=k(Array.prototype.splice),ce=Array.isArray,le=Ce(Set),ue=k(Set.prototype.add),de=k(Set.prototype.has),fe=k(Set.prototype.delete),pe=Ce(Map),me=k(Map.prototype.get),he=k(Map.prototype.set),x=k(String.prototype.toLowerCase),ge=k(String.prototype.toString),_e=k(String.prototype.match),ve=k(String.prototype.replace),ye=k(String.prototype.indexOf),be=k(String.prototype.trim),xe=k(Number.prototype.toString),Se=k(Boolean.prototype.toString),S=typeof BigInt>`u`?null:k(BigInt.prototype.toString),C=typeof Symbol>`u`?null:k(Symbol.prototype.toString),w=k(Object.prototype.hasOwnProperty),T=k(Object.prototype.toString),E=RegExp.prototype.test,D=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),v(E,e,[t])},O=Ce(TypeError);function k(e){return function(t){var n=[...arguments].slice(1);return v(e,t,n)}}function Ce(e){return function(){return y(e,[...arguments])}}function A(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:x;if(p&&p(e,null),!ce(t))return e;let r=t.length;for(;r--;){let i=t[r];if(typeof i==`string`){let e=n(i);e!==i&&(m(t)||(t[r]=e),i=e)}e[i]=!0}return e}function we(e){for(let t=0;t<e.length;t++)w(e,t)||(e[t]=null);return e}function Te(e){let t=_(null);for(let r of d(e)){var n=c(r,2);let i=n[0],a=n[1];w(e,i)&&(t[i]=ce(a)?we(a):a&&typeof a==`object`&&a.constructor===Object?Te(a):a)}return t}function Ee(e){let t=_(null),n=f(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function De(e){switch(typeof e){case`string`:return e;case`number`:return xe(e);case`boolean`:return Se(e);case`bigint`:return S?S(e):`0`;case`symbol`:return C?C(e):`Symbol()`;case`undefined`:return T(e);case`function`:case`object`:{if(e===null)return T(e);let t=e,n=j(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:T(e)}return T(e)}default:return T(e)}}function j(e,t){for(;e!==null;){let n=te(e,t);if(n){if(n.get)return k(n.get);if(typeof n.value==`function`)return k(n.value)}e=ee(e)}function n(){return null}return n}function Oe(e,t){for(;e!==null;){let n=te(e,t);if(n)return n.get?k(n.get):null;e=ee(e)}return null}function ke(e){if(!e)return!1;try{return D(e,``),!0}catch{return!1}}var Ae=h(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),je=h(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),Me=h([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),Ne=h([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),Pe=h(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),Fe=h([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`mprescripts`,`none`]),Ie=h([`#text`]),Le=h(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),Re=h(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),ze=h(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),Be=h([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),Ve=g(/{{[\w\W]*|^[\w\W]*}}/g),He=g(/<%[\w\W]*|^[\w\W]*%>/g),Ue=g(/\${[\w\W]*/g),We=g(/{{|}}|\${|<%|%>/),Ge=g(/[^\t\n\f\r ]/),Ke=g(/\u0000/g),qe=g(/^data-[\-\w.\u00B7-\uFFFF]+$/),Je=g(/^aria-[\-\w]+$/),Ye=g(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Xe=g(/^(?:\w+script|data):/i),Ze=g(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Qe=g(/^html$/i),$e=g(/^[a-z][.\w]*(-[.\w]+)+$/i),et=g(/<[/\w!]/g),tt=g(/<[/\w]/g),nt=g(/<[/\w]|^-?>|--!?>|<!-$/g),rt=g(/<\/no(script|embed|frames)/i),it=g(/\/>/i),at=g(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),ot=g(/^[\r\n\t ]+/),M={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},st=h(A({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),ct=h(A({},[`textarea`,`title`])),lt=h(A({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),ut=function(){return typeof window>`u`?null:window},dt=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch{return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},ft=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},N=function(e,t,n,r){return w(e,t)&&ce(e[t])?A(r.base?Ee(r.base):{},e[t],r.transform):n},pt=function(e,t,n){let r=w(e,t)?e[t]:void 0;return r&&typeof r==`object`?Te(r):n};function mt(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:ut(),t=e=>mt(e);if(t.version=`3.5.0`,t.removed=[],!e||!e.document||e.document.nodeType!==M.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=r.currentScript,a=e.HTMLTemplateElement,o=e.Node,s=e.Element,c=e.NodeFilter,l=e.DOMParser,u=e.trustedTypes,f=s.prototype,p=j(f,`cloneNode`),m=j(f,`remove`),ee=j(f,`removeChild`),te=j(f,`removeAttributeNode`),ne=j(f,`nextSibling`),v=j(f,`childNodes`),y=j(f,`parentNode`),xe=j(f,`shadowRoot`),Se=j(f,`attributes`),S=o&&o.prototype?j(o.prototype,`nodeType`):null,C=o&&o.prototype?j(o.prototype,`nodeName`):null,T=o&&o.prototype?j(o.prototype,`ownerDocument`):null,E=function(e){return S?S(e):e.nodeType},k=function(e){return C?C(e):e.nodeName},Ce=Oe(f,`namespaceURI`),we=function(e){return Ce?Ce(e):e.namespaceURI},ht=function(e){return E(e)===M.element?Se(e):null};if(typeof a==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let P,F=``,I,gt=!1,L=0,_t=function(){if(L>0)throw O(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},R=function(e){_t(),L++;try{return P.createHTML(e)}finally{L--}},vt=function(e){return P&&Jt?R(e):e},yt=function(e){_t(),L++;try{return P.createScriptURL(e)}finally{L--}},z=function(){return gt||=(I=dt(u,i),!0),I},B=n,bt=B.implementation,xt=B.createNodeIterator,St=B.createDocumentFragment,Ct=B.getElementsByTagName,wt=r.importNode,V=ft();t.isSupported=typeof d==`function`&&typeof y==`function`&&bt&&bt.createHTMLDocument!==void 0;let Tt=Ve,Et=He,Dt=Ue,Ot=qe,kt=Je,At=Xe,jt=Ze,Mt=$e,Nt=Ye,H=null,Pt=A({},[...Ae,...je,...Me,...Pe,...Ie]),U=null,Ft=A({},[...Le,...Re,...ze,...Be]),W=null,It=null,Lt=null,G=Object.seal(_(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),Rt=!0,zt=!0,Bt=!1,Vt=!0,K=!1,q=!0,J=!1,Ht=!1,Ut=null,Wt=null,Gt=!1,Kt=!1,qt=!1,Jt=!1,Yt=!0,Xt=!1,Zt=`user-content-`,Qt=!0,$t=!1,Y=null,X=null,en=!1,tn=null,nn=A({},`annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),rn=null,an=A({},[`audio`,`video`,`img`,`source`,`image`,`track`]),on=null,sn=A({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),cn=`http://www.w3.org/1998/Math/MathML`,ln=`http://www.w3.org/2000/svg`,Z=`http://www.w3.org/1999/xhtml`,un=Z,dn=!1,fn=null,pn=A({},[cn,ln,Z],ge),mn=h(A({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),hn=null,gn=h(A({},[`annotation-xml`])),_n=null,vn=h(_(null)),yn=A({},[`title`,`style`,`font`,`a`,`script`]),bn=null,xn=[`application/xhtml+xml`,`text/html`],Q=null,Sn=null,Cn=null,wn=n.createElement(`form`),Tn=function(e){return e instanceof RegExp||e instanceof Function},En=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=Te(e),bn=xn.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,Q=bn===`application/xhtml+xml`?ge:x,H=N(e,`ALLOWED_TAGS`,Pt,{transform:Q}),U=N(e,`ALLOWED_ATTR`,Ft,{transform:Q}),fn=N(e,`ALLOWED_NAMESPACES`,pn,{transform:ge}),on=N(e,`ADD_URI_SAFE_ATTR`,sn,{transform:Q,base:sn}),rn=N(e,`ADD_DATA_URI_TAGS`,an,{transform:Q,base:an}),tn=N(e,`FORBID_CONTENTS`,nn,{transform:Q}),It=N(e,`FORBID_TAGS`,_(null),{transform:Q}),Lt=N(e,`FORBID_ATTR`,_(null),{transform:Q}),en=w(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?Te(e.USE_PROFILES):e.USE_PROFILES:!1,Rt=e.ALLOW_ARIA_ATTR!==!1,zt=e.ALLOW_DATA_ATTR!==!1,Bt=e.ALLOW_UNKNOWN_PROTOCOLS||!1,Vt=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,K=e.SAFE_FOR_TEMPLATES||!1,q=e.SAFE_FOR_XML!==!1,J=e.WHOLE_DOCUMENT||!1,Kt=e.RETURN_DOM||!1,qt=e.RETURN_DOM_FRAGMENT||!1,Jt=e.RETURN_TRUSTED_TYPE||!1,Gt=e.FORCE_BODY||!1,Yt=e.SANITIZE_DOM!==!1,Xt=e.SANITIZE_NAMED_PROPS||!1,Qt=e.KEEP_CONTENT!==!1,$t=e.IN_PLACE||!1,Nt=ke(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:Ye,un=typeof e.NAMESPACE==`string`?e.NAMESPACE:Z,hn=pt(e,`MATHML_TEXT_INTEGRATION_POINTS`,mn),_n=pt(e,`HTML_INTEGRATION_POINTS`,gn);let t=pt(e,`CUSTOM_ELEMENT_HANDLING`,vn);if(W=_(null),w(t,`tagNameCheck`)&&Tn(t.tagNameCheck)&&(W.tagNameCheck=t.tagNameCheck),w(t,`attributeNameCheck`)&&Tn(t.attributeNameCheck)&&(W.attributeNameCheck=t.attributeNameCheck),w(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(W.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),g(W),K&&(zt=!1),qt&&(Kt=!0),en&&((w(e,`ALLOWED_TAGS`)||w(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),H=A({},Ie),U=_(null),en.html===!0&&(A(H,Ae),A(U,Le)),en.svg===!0&&(A(H,je),A(U,Re),A(U,Be)),en.svgFilters===!0&&(A(H,Me),A(U,Re),A(U,Be)),en.mathMl===!0&&(A(H,Pe),A(U,ze),A(U,Be))),G.tagCheck=null,G.attributeCheck=null,w(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?G.tagCheck=e.ADD_TAGS:ce(e.ADD_TAGS)&&(H===Pt&&(H=Ee(H)),A(H,e.ADD_TAGS,Q))),w(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?G.attributeCheck=e.ADD_ATTR:ce(e.ADD_ATTR)&&(U===Ft&&(U=Ee(U)),A(U,e.ADD_ATTR,Q))),w(e,`ADD_FORBID_CONTENTS`)&&ce(e.ADD_FORBID_CONTENTS)&&(tn===nn&&(tn=Ee(tn)),A(tn,e.ADD_FORBID_CONTENTS,Q)),Qt&&(H[`#text`]=!0),J&&A(H,[`html`,`head`,`body`]),H.table&&(H.tbody=!0,delete It.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw O(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw O(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=P;P=e.TRUSTED_TYPES_POLICY;try{F=R(``)}catch(e){throw P=t,e}}else e.TRUSTED_TYPES_POLICY===null?(P=void 0,F=``):(P===void 0&&(P=z()),P&&typeof F==`string`&&(F=R(``)));Sn=h(e)},Dn=A({},[...je,...Me,...Ne]),On=A({},[...Pe,...Fe]),kn=function(e,t,n){return t===Z?e===`svg`:t===cn?e===`svg`&&(n===`annotation-xml`||hn[n]):!!Dn[e]},An=function(e,t,n){return t===Z?e===`math`:t===ln?e===`math`&&_n[n]:!!On[e]},jn=function(e,t,n){return t===ln&&!_n[n]||t===cn&&!hn[n]?!1:!On[e]&&(yn[e]||!Dn[e])},Mn=function(e){let t=we(e),n=x(k(e)),r=y(e),i=un,a=`template`;return r&&E(r)===M.element&&(i=we(r),a=x(k(r))),fn[t]?t===ln?kn(n,i,a):t===cn?An(n,i,a):t===Z?jn(n,i,a):bn===`application/xhtml+xml`:!1},Nn=function(e){ae(t.removed,{element:e}),qn(e);try{y(e).removeChild(e)}catch{if(m(e),!y(e))throw O(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)}},Pn=function(e,t,n){try{te(e,t)}catch{try{e.removeAttribute(n)}catch{}}},Fn=function(e){zn(e);let t=v(e);t&&b(oe(t),t=>{try{ee(e,t)}catch{}}),E(e)===M.element&&Ln(e,!1)},In=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch{r=null}if(ae(t.removed,{attribute:r||null,from:n}),r)Pn(n,r,e);else try{n.removeAttribute(e)}catch{}if(e===`is`){if(Kt||qt)try{Nn(n)}catch{}else try{n.setAttribute(e,``)}catch{}}},Ln=function(e,t){let n=Se(e);if(n)for(let r=n.length-1;r>=0;--r){let i=n[r],a=i&&i.name;typeof a==`string`&&!(t&&U[Q(a)])&&Pn(e,i,a)}},Rn=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=[e];for(;r.length>0;){let e=r.pop();if(t(e)===!1)continue;if(n&&E(e)===M.element){let t=xe(e);ar(t)&&r.push(t)}let i=v(e);if(i)for(let e=i.length-1;e>=0;--e)r.push(i[e])}},zn=function(e){Rn(e,e=>{E(e)===M.element&&Ln(e,!0)})},Bn=function(e){let t=[];return Rn(e,e=>{t.push(e)},!0),t},Vn=function(e,t){let n=le();b(Bn(e),e=>{E(e)===M.element&&ue(n,e)}),b(t,e=>{E(e)===M.element&&!de(n,e)&&Ln(e,!0)})},Hn=function(e,n){let r=!1;return b(t.removed,t=>{t.element&&(r||=t.element===e,zn(t.element))}),Vn(e,n),r},Un=function(e,t){Fn(e),Hn(e,t)},Wn=function(e,t){let n=Y,r=null,i=()=>(r||(r=le(),b(t,e=>{ue(r,e)})),r);for(let t=0;;t++){let r=Bn(e),a=[e],o=!1;if(b(r,e=>{E(e)===M.documentFragment?ae(a,e):!o&&!de(n,e)&&(o=de(i(),e))}),!o)return;if(t>=8)throw O(`the tree kept changing during in-place sanitization; refusing to return it`);b(a,(t,n)=>{Gn(t,n>0,e,i())})}},Gn=function(e,t,n,r){let i=Zn(e),a;for(;a=i.nextNode();)de(r,a)&&!de(Y,a)&&(t&&$(V.uponSanitizeShadowNode,a,null),xr(a,n))},Kn=function(e){if(!Y)return;ue(Y,e);let t=me(X,e);if(t!==void 0){if(t>=8)throw O(`the tree kept changing during in-place sanitization; refusing to return it`);he(X,e,t+1)}},qn=function(e){Y&&(fe(Y,e),me(X,e)===void 0&&he(X,e,0))},Jn=function(e,t){return q?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},Yn=function(e){q&&Rn(e,e=>{let t=E(e);if(t===M.processingInstruction||t===M.comment&&D(tt,e.data)){try{m(e)}catch{}return!1}if(t===M.element){let t=e,n=Q(k(e));try{t.hasAttribute&&t.hasAttribute(`patchsrc`)&&t.removeAttribute(`patchsrc`),t.hasAttribute&&t.hasAttribute(`for`)&&Jn(`for`,n)&&t.removeAttribute(`for`)}catch{}}return!0})},Xn=function(e){let t=null,r=null;if(Gt)e=`<remove></remove>`+e;else{let t=_e(e,ot);r=t&&t[0]}bn===`application/xhtml+xml`&&un===Z&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=P?R(e):e;if(un===Z)try{t=new l().parseFromString(i,bn)}catch{}if(!t||!t.documentElement){t=bt.createDocument(un,`template`,null);try{t.documentElement.innerHTML=dn?F:i}catch{}}let a=t.body||t.documentElement;return e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),un===Z?Ct.call(t,J?`html`:`body`)[0]:J?t.documentElement:a},Zn=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=T?T(e):e.ownerDocument;return xt.call(n||e,e,(t?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},Qn=function(e){return e=ve(e,Tt,` `),e=ve(e,Et,` `),e=ve(e,Dt,` `),e},$n=function(e){nr(e);let t=e.querySelectorAll?.call(e,`template`);t&&b(t,e=>{ar(e.content)&&$n(e.content)})},er=A({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),tr=function(e){if(bn===`application/xhtml+xml`)return;let t=e.querySelectorAll?.call(e,`table,tbody,thead,tfoot,tr,colgroup`);t&&t.length!==0&&b(t,t=>{b(oe(v(t)),n=>{let r=E(n);if(!(r===M.text?D(Ge,n.data):r===M.element&&!er[x(k(n))]))return;let i=t;for(;i&&x(k(i))!==`table`;)i=i===e?null:y(i);let a=i&&i!==e?y(i):null;if(a)try{a.insertBefore(n,i)}catch{}})})},nr=function(e){tr(e),e.normalize();let t=Zn(e,!0),n=null,r=t.nextNode();for(;r;){let e=r.data;if(D(Ke,e)&&(e=ve(e,Ke,``),r.data=e),D(We,e)&&(e=Qn(e),r.data=e),e&&E(r)===M.text){if(n){let t=n.data;D(We,t[t.length-1]+e[0])&&(n.data=Qn(t+e[0]))}n=r}r=t.nextNode()}},rr=function(e){let t=C?C(e):null;return typeof t!=`string`||Q(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==Se(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==S(e)||e.childNodes!==v(e)},ir=function(e){if(!S||typeof e!=`object`||!e)return null;try{let t=S(e);return typeof t==`number`?t:null}catch{return null}},ar=function(e){return ir(e)===M.documentFragment},or=function(e){return ir(e)!==null};function $(e,n,r){e.length!==0&&b(e,e=>{e.call(t,n,r,Sn)})}let sr=function(e,t){let n=!!lt[t],r=!!st[t];return!n&&!r&&!ct[t]||we(e)!==Z?!1:n?e.hasChildNodes():or(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&D(et,e.textContent)},cr=function(e,t,n){return!!(q&&n===M.element&&e.hasChildNodes()&&!or(e.firstElementChild)&&D(et,e.textContent)&&D(et,e.innerHTML)||q&&n===M.element&&sr(e,t)||n===M.processingInstruction||q&&n===M.comment&&D(nt,e.data))},lr=function(e,t){return e instanceof RegExp?D(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},ur=function(e,t,n){if(!It[t]&&gr(t)&&lr(W.tagNameCheck,t))return!1;if(Qt&&!tn[t]&&!tn[x(t)]){let t=y(e),r=v(e);if(r&&t){let i=r.length;for(let a=i-1;a>=0;--a){let i=e===n?p(r[a],!0):r[a];t.insertBefore(i,ne(e))}}}return Nn(e),!0},dr=function(e,t,n,r){return e.length===0?t:t===n||t===r?Ee(t):t},fr=function(e,t){return e===t||y(e)!==null?!1:($t&&zn(e),qn(e),!0)},pr=function(e,n){if(Kn(e),$(V.beforeSanitizeElements,e,null),fr(e,n))return!0;if(rr(e))return Nn(e),!0;let r=Q(k(e)),i=E(e);if(H=dr(V.uponSanitizeElement,H,Pt,Ut),$(V.uponSanitizeElement,e,{tagName:r,allowedTags:H}),fr(e,n))return!0;if(cr(e,r,i))return Nn(e),!0;if((It[r]||!(G.tagCheck instanceof Function&&G.tagCheck(r))&&!H[r])&&ur(e,r,n))return!0;if(i===M.element&&!Mn(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&D(rt,e.innerHTML))return Nn(e),!0;if(K&&i===M.text){let n=e.textContent,r=Qn(n);n!==r&&(ae(t.removed,{element:e.cloneNode()}),e.textContent=r)}return $(V.afterSanitizeElements,e,null),fr(e,n)},mr=function(e,t,r){if(Lt[t]||Jn(t,e)||Yt&&(t===`id`||t===`name`)&&(r in n||r in wn))return!1;let i=U[t]||G.attributeCheck instanceof Function&&G.attributeCheck(t,e);if(zt&&D(Ot,t)||Rt&&D(kt,t))return!0;if(!i)return gr(e)&&lr(W.tagNameCheck,e)&&lr(W.attributeNameCheck,t,e)||t===`is`&&W.allowCustomizedBuiltInElements&&lr(W.tagNameCheck,r);if(on[t])return!0;let a=ve(r,jt,``);return D(Nt,a)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&ye(r,`data:`)===0&&rn[e]||Bt&&!D(At,a)?!0:!r},hr=A({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),gr=function(e){return!hr[x(e)]&&D(Mt,e)},_r=function(e,t,n,r){if(P&&typeof u==`object`&&typeof u.getAttributeType==`function`&&!n)switch(u.getAttributeType(e,t)){case`TrustedHTML`:return R(r);case`TrustedScriptURL`:return yt(r)}return r},vr=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!rr(e)||(Nn(e),!1)}catch{return In(t,e),!1}},yr=function(e,t){return q&&D(at,t)?!0:x(e)===`attributename`&&ye(t,`href`)!==-1},br=function(e,n){if($(V.beforeSanitizeAttributes,e,null),fr(e,n))return;let r=ht(e);if(!r||rr(e))return;U=dr(V.uponSanitizeAttribute,U,Ft,Wt);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:U,forceKeepAttr:void 0},a=r.length,o=Q(k(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=Q(s),d=l,f=s===`value`?d:be(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,$(V.uponSanitizeAttribute,e,i),f=i.attrValue,Xt&&(u===`id`||u===`name`)&&ye(f,Zt)!==0&&(In(s,e,n),f=Zt+f,p=!0),yr(s,f)?In(s,e,n):i.forceKeepAttr||(i.keepAttr?!Vt&&D(it,f)?In(s,e,n):(K&&(f=Qn(f)),mr(o,u,f)?(f=_r(o,u,c,f),f!==d&&vr(e,s,c,f)&&p&&ie(t.removed)):In(s,e,n)):In(s,e,n))}$(V.afterSanitizeAttributes,e,null),fr(e,n)},xr=function(e,t){pr(e,t),br(e,t),ar(e.content)&&Sr(e.content)},Sr=function(e){let t=null,n=Zn(e);for($(V.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if($(V.uponSanitizeShadowNode,t,null),xr(t,e),E(t)===M.element){let e=xe(t);ar(e)&&(Cr(e),Sr(e))}K&&nr(e),$(V.afterSanitizeShadowDOM,e,null)},Cr=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){Sr(e.shadow);continue}let n=e.node,r=E(n)===M.element,i=v(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=C?C(n):null;if(typeof e==`string`&&Q(e)===`template`){let e=n.content;ar(e)&&t.push({node:e,shadow:null})}}if(r){let e=xe(n);ar(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},wr=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(dn=!e,dn&&(e=`<!-->`),typeof e!=`string`&&!or(e)&&(e=De(e),typeof e!=`string`))throw O(`dirty is not a string, aborting`);if(!t.isSupported)return e;Ht?(H=Ut,U=Wt):En(n),Cn=Sn,t.removed=[];let c=$t&&typeof e!=`string`&&or(e),l=[],u=Y,d=X;if(c){Yn(e),l=Bn(e);let t=k(e);if(typeof t==`string`){let n=Q(t);if(!H[n]||It[n])throw Un(e,l),O(`root node is forbidden and cannot be sanitized in-place`)}if(rr(e))throw Un(e,l),O(`root node is clobbered and cannot be sanitized in-place`);Y=le(),X=pe()}else if(or(e))i=Xn(`<!---->`),a=i.ownerDocument.importNode(e,!0),a.nodeType===M.element&&a.nodeName===`BODY`||a.nodeName===`HTML`?i=a:i.appendChild(a),Cr(i);else{if(!Kt&&!K&&!J&&e.indexOf(`<`)===-1)return vt(e);if(i=Xn(e),!i)return Kt?null:Jt?F:``}i&&Gt&&Nn(i.firstChild);let f=c?e:i;try{c&&Cr(e);let t=Zn(f);for(;o=t.nextNode();)xr(o,f);c&&Wn(e,l)}catch(t){throw c&&Un(e,l),t}finally{Y=u,X=d}if(c){if(Hn(e,l))throw O(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return K&&$n(e),e}if(Kt){if(K&&$n(i),qt)for(s=St.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(U.shadowroot||U.shadowrootmode)&&(s=wt.call(r,s,!0)),s}K&&nr(i);let p=J?i.outerHTML:i.innerHTML;return J&&H[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&D(Qe,i.ownerDocument.doctype.name)&&(p=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+p),vt(p)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=Cn,i=H,a=U,o=t.removed;Cn=null;try{return wr(e,n)}finally{Cn=r,r&&(Ht||En(r),H=i,U=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};En(e),Ht=!0,Ut=H,Wt=U},t.clearConfig=function(){Sn=null,Ht=!1,Ut=null,Wt=null,P=I,F=``},t.isValidAttribute=function(e,t,n){Sn||En({});let r=Q(e),i=Q(t);return typeof n==`string`&&(yr(t,n)||!Vt&&D(it,n))?!1:mr(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&w(V,e)&&ae(V[e],t)},t.removeHook=function(e,t){if(w(V,e)){if(t!==void 0){let n=re(V[e],t);return n===-1?void 0:se(V[e],n,1)[0]}return ie(V[e])}},t.removeHooks=function(e){w(V,e)&&(V[e]=[])},t.removeAllHooks=function(){V=ft()},t}var ht=mt(),P=[`Januari`,`Februari`,`Maret`,`April`,`Mei`,`Juni`,`Juli`,`Agustus`,`September`,`Oktober`,`November`,`Desember`];function F(e){let t=/^(\d{4})-(\d{2})-(\d{2})/.exec(e||``);if(!t)return`-`;let[,n,r,i]=t;return`${Number(i)} ${P[Number(r)-1]} ${n}`}function I(e){let t=/^(\d{4})-(\d{2})-(\d{2})/.exec(e||``);if(!t)return`-`;let n=[`Jan`,`Feb`,`Mar`,`Apr`,`Mei`,`Jun`,`Jul`,`Agu`,`Sep`,`Okt`,`Nov`,`Des`],[,r,i,a]=t;return`${a}-${n[Number(i)-1]}-${r.slice(-2)}`}function gt(e){return[``,`satu`,`dua`,`tiga`,`empat`,`lima`,`enam`,`tujuh`,`delapan`,`sembilan`,`sepuluh`][e]||String(e||`-`)}function L(e={}){let t=e?.perihal_bawah||e?.perihal_nota||``,n=String(t).trim().replace(/,+$/,``).trim();if(!n)return`-`;let r=String(e?.tempat_tujuan||``).trim();if(!r||r===`-`)return n;let i=e?.kategori_perjalanan===`LUAR_NEGERI`,a=String(e?.negara_tujuan||``).trim(),o=i&&a&&!r.toLowerCase().includes(a.toLowerCase())?`${r}, ${a}`:r,s=n.toLowerCase(),c=o.toLowerCase();return s.includes(c)?n:/\bdi$/i.test(n)?`${n} ${o}`:/\bdi\s+\S+/i.test(n)?`${n}, ${o}`:`${n} di ${o}`}function _t(e){let t=String(e??``).trim();return t&&t!==`-`?t:``}function R(e,t,n=` / `){let r=_t(e),i=_t(t);return r&&i?`${r}${n}${i}`:r||i||`-`}function vt(e,t){let n=_t(e),r=_t(t);return n&&r?`${n} (Gol. ${r})`:r?`Gol. ${r}`:n||`-`}function yt(e={},t=`-`,n=`-`,r=`-`){let i=String(e?.perihal_nota||``).trim().replace(/,+$/,``).trim();if(!i)return`-`;let a=String(t||e?.tempat_tujuan||``).trim(),o=!!a&&a!==`-`,s=``,c=/^(\d{4})-(\d{2})-(\d{2})/.exec(e?.tanggal_berangkat||``),l=/^(\d{4})-(\d{2})-(\d{2})/.exec(e?.tanggal_kembali||``);if(c&&l){let[,e,t,n]=c,[,r,i,a]=l;s=e===r&&t===i&&n===a?`${Number(n)} ${P[Number(t)-1]} ${e}`:e===r&&t===i?`${Number(n)} - ${Number(a)} ${P[Number(t)-1]} ${e}`:`${Number(n)} ${P[Number(t)-1]} ${e} - ${Number(a)} ${P[Number(i)-1]} ${r}`}else n&&n!==`-`&&(s=r&&r!==`-`&&r!==n?`${n} - ${r}`:n);let u=i;return o&&!u.toLowerCase().includes(a.toLowerCase())&&(u+=`, di ${a}`),s&&(u+=` pada tanggal ${s}`),u}function z(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function B(e){if(!e)return`-`;let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?e:n.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})}function bt(e){if(!e)return new Date().toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`});let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?e:n.toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`})}function xt(e,t){if(!e&&!t)return`-`;let n=e=>{let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?null:n},r=n(e),i=n(t);if(r&&i){if(r.getMonth()===i.getMonth()&&r.getFullYear()===i.getFullYear()){let e=i.toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`});return r.getDate()===i.getDate()?`${r.getDate()} ${e}`:`${r.getDate()} - ${i.getDate()} ${e}`}return`${r.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})} - ${i.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})}`}let a=r||i;return a?a.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`}):`-`}function St(t){let n=Number(t.jumlah_satuan)||0,r=t.satuan||`Hari`,i=Number(t.persentase??100),a=Number(t.besaran)||0;if(t.mata_uang===`USD`){let o=Number(t.kurs)||0;return`${n} ${r}  x  ${i}%  x  $ ${e(a)}  x  Kurs ${e(o)}`}return`${n} ${r}  x  ${i}%  x  Rp ${e(a)}`}function Ct(e,{scalars:t={},blocks:n={}}={}){if(!e)return``;let r=String(e);return r=r.replace(/<strong[^>]*>\s*Kepala Pusat Pendidikan dan Pelatihan\s*<\/strong>/gi,`Kepala Pusat Pendidikan dan Pelatihan`),[`pengirim_nota`,`nomor_nota`,`rentang_tanggal`].forEach(e=>{let t=`\\{\\{\\s*${e}\\s*\\}\\}`;r=r.replace(RegExp(`<strong[^>]*>\\s*${t}\\s*<\\/strong>`,`gi`),`{{${e}}}`)}),Object.entries(n).forEach(([e,t])=>{let n=`\\{\\{\\s*${e}\\s*\\}\\}`,i=RegExp(`<p[^>]*>\\s*${n}\\s*<\\/p>`,`gi`),a=new RegExp(n,`gi`);r=r.replace(i,t||``),r=r.replace(a,t||``)}),Object.entries(t).forEach(([e,t])=>{let n=RegExp(`\\{\\{\\s*${e}\\s*\\}\\}`,`gi`);r=r.replace(n,z(t??`-`))}),ht.sanitize(r,{ADD_TAGS:[`colgroup`,`col`],ADD_ATTR:[`style`,`class`,`colspan`,`rowspan`,`align`,`valign`,`width`,`height`,`data-align`,`data-text-box`,`data-width`,`data-border`,`data-bg`,`data-padding`,`data-tpl-frame`]})}function wt({suratTugas:e={},pegawaiList:t=[],nomorST:n=`-`,tanggalSurat:r=`-`,tanggalBerangkat:i=`-`,tanggalKembali:a=`-`,tujuanPerjalanan:o=`-`,tahunAnggaran:s=`-`,kapusNama:c=null,kapusNip:l=null}){let u=a&&a!==`-`&&a!==i?`${i} s.d. ${a}`:i,d=`
    <table class="w-full table-fixed border-collapse text-[12px]" style="width:100%;border-collapse:collapse;font-size:12px;">
      <colgroup>
        <col style="width:8%" />
        <col style="width:36%" />
        <col style="width:28%" />
        <col style="width:28%" />
      </colgroup>
      <thead>
        <tr style="font-weight:bold;background-color:#ccebf7;-webkit-print-color-adjust:exact;print-color-adjust:exact;">
          <th style="border:1px solid #0f172a;padding:6px;text-align:center;">No</th>
          <th style="border:1px solid #0f172a;padding:6px;text-align:center;">Nama/NIP</th>
          <th style="border:1px solid #0f172a;padding:6px;text-align:center;">Pangkat/Golongan</th>
          <th style="border:1px solid #0f172a;padding:6px;text-align:center;">Jabatan</th>
        </tr>
      </thead>
      <tbody>${t.length>0?t.map((e,t)=>`
      <tr>
        <td style="border:1px solid #0f172a;padding:6px;text-align:center;">${t+1}</td>
        <td style="border:1px solid #0f172a;padding:6px;">${z(e.nama||`-`)}<br/>NIP. ${z(e.nip||`-`)}</td>
        <td style="border:1px solid #0f172a;padding:6px;">${z(R(e.pangkat,e.golongan))}</td>
        <td style="border:1px solid #0f172a;padding:6px;">${z(e.jabatan||`-`)}</td>
      </tr>
    `).join(``):`<tr><td colspan="4" style="border:1px solid #0f172a;padding:8px;text-align:center;">Belum ada data personel.</td></tr>`}</tbody>
    </table>
  `;return{scalars:{nomor_st:n||`-`,tanggal_surat:r||`-`,tahun_anggaran:s||`-`,perihal:e.perihal_nota||`-`,perihal_bawah:L(e),jenis_sumber:e.sumber_asal===`INTERNAL`?`Nota Dinas`:`Undangan`,pengirim_nota:e.pengirim_nota||`-`,nomor_nota:e.nomor_nota||`-`,tanggal_nota:F(e.tanggal_nota),tujuan:o||`-`,tanggal_berangkat:i||`-`,tanggal_kembali:a||`-`,rentang_tanggal:u||`-`,durasi_hari:e.durasi_hari||`-`,kapus_nama:c||`..............................`,kapus_nip:l||`..............................`},blocks:{tabel_pegawai:d}}}function V({suratTugas:e={},pegawaiList:t=[],nomorST:n=`-`,nomorSPD:r=`-`,tanggalSurat:i=`-`,tanggalBerangkat:a=`-`,tanggalKembali:o=`-`,tujuanPerjalanan:s=`-`,tahunAnggaran:c=`-`,ppkNama:l=`-`,ppkNip:u=`-`}){let d=t[0]||{nama:`-`,nip:`-`,pangkat:`-`,golongan:`-`,jabatan:`-`},f=t.length>1,p=e.tampilkan_pengikut_spd?t.slice(1):[],m=f?`${d.nama}, dkk`:d.nama||`-`,ee=f?`Terlampir`:`NIP. ${d.nip||`-`}`,te=f?`Terlampir`:vt(d.pangkat,d.golongan),h=f?`Terlampir`:`${d.jabatan||`-`} / Pusat Pendidikan dan Pelatihan`,g=f?`Terlampir`:`Tingkat ${e.tingkat_biaya_kode||`-`}`,_=`${s||`-`}${e.no_setneg?` (Izin Setneg No: ${e.no_setneg})`:``}`,ne=`${e.durasi_hari||`-`} (${gt(Number(e.durasi_hari))}) hari`,v=p.length>0?p.map((e,t)=>`<p style="margin:0;">${t+1}. ${z(e.nama)}</p>`).join(``):`<p style="margin:0;">1.<br/>2.<br/>3.<br/>4.<br/>5.</p>`,y=`
    <table class="spd-table w-full table-fixed border-collapse border border-slate-900 text-[11px] leading-snug" style="width:100%;border-collapse:collapse;font-size:11px;">
      <colgroup>
        <col style="width:6%" />
        <col style="width:38%" />
        <col style="width:28%" />
        <col style="width:28%" />
      </colgroup>
      <tbody>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">1</td>
          <td style="border:1px solid #0f172a;padding:6px;">Pejabat Pembuat Komitmen</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;font-weight:bold;text-transform:uppercase;">${z(l)}</td>
        </tr>
        <tr>
          <td rowspan="2" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">2</td>
          <td rowspan="2" style="border:1px solid #0f172a;padding:6px;">Nama/NIP Pegawai yang melaksanakan perjalanan dinas</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${z(m)}</td>
        </tr>
        <tr>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${z(ee)}</td>
        </tr>
        <tr>
          <td rowspan="3" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">3</td>
          <td style="border:1px solid #0f172a;padding:6px;">a. Pangkat dan Golongan</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${z(te)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">b. Jabatan/Instansi</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${z(h)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">c. Tingkat Biaya Perjalanan Dinas</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${z(g)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">4</td>
          <td style="border:1px solid #0f172a;padding:6px;">Maksud Perjalanan Dinas</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${z(L(e))}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">5</td>
          <td style="border:1px solid #0f172a;padding:6px;">Alat angkutan yang dipergunakan</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${z(e.jenis_angkutan_nama||`-`)}</td>
        </tr>
        <tr>
          <td rowspan="2" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">6</td>
          <td style="border:1px solid #0f172a;padding:6px;">a. Tempat berangkat</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${z(e.tempat_berangkat||`-`)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">b. Tempat tujuan</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${z(_)}</td>
        </tr>
        <tr>
          <td rowspan="3" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">7</td>
          <td style="border:1px solid #0f172a;padding:6px;">a. Lamanya Perjalanan Dinas</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">a. ${z(ne)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">b. Tanggal Berangkat</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">b. ${z(a)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">c. Tanggal harus kembali/tiba di tempat baru *)</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">c. ${z(o)}</td>
        </tr>
        <tr>
          <td rowspan="2" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">8</td>
          <td style="border:1px solid #0f172a;padding:6px;">Pengikut: Nama</td>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;">Tanggal Lahir</td>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;">Keterangan</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;vertical-align:top;">${v}</td>
          <td style="border:1px solid #0f172a;padding:6px;"></td>
          <td style="border:1px solid #0f172a;padding:6px;"></td>
        </tr>
        <tr>
          <td rowspan="2" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">9</td>
          <td style="border:1px solid #0f172a;padding:6px;">Pembebanan Anggaran</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;"></td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">a. Instansi<br/>b. Akun</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">a. Pusat Pendidikan dan Pelatihan<br/>b.</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">10</td>
          <td style="border:1px solid #0f172a;padding:6px;">Keterangan lain-lain</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">Surat Tugas No. ${z(n)} tanggal ${z(i)}</td>
        </tr>
      </tbody>
    </table>
  `;return{scalars:{nomor_spd:r||`-`,nomor_st:n||`-`,tanggal_surat:i||`-`,tahun_anggaran:c||`-`,ppk_nama:l||`-`,ppk_nip:u||`-`,pegawai_utama_nama:m,pegawai_utama_nip:ee,pegawai_utama_pangkat_golongan:te,pegawai_utama_jabatan:h,tingkat_biaya:g,perihal:L(e),perihal_bawah:L(e),jenis_angkutan:e.jenis_angkutan_nama||`-`,tempat_berangkat:e.tempat_berangkat||`-`,tujuan_lengkap:_,durasi_hari_terbilang:ne,tanggal_berangkat:a||`-`,tanggal_kembali:o||`-`},blocks:{daftar_pengikut:v,tabel_spd:y}}}function Tt({suratTugas:e={},pegawaiList:t=[],nomorST:n=`-`,nomorSPD:r=`-`,tanggalSurat:i=`-`,tanggalSuratRaw:a=null,tanggalBerangkat:o=`-`,tanggalKembali:s=`-`,tujuanPerjalanan:c=`-`,ppkNama:l=`-`,ppkNip:u=`-`}){let d=s&&s!==`-`&&s!==o?`${o} s.d ${s}`:o,f=String(n).toLowerCase().startsWith(`surat tugas`)?`${n} tanggal ${i}`:`Surat Tugas No. ${n} tanggal ${i}`,p=t.some(e=>!!e.tingkat_biaya_kode),m=`
    <table style="width:100%;table-layout:fixed;border-collapse:collapse;font-size:8.5px;text-align:center;">
      <colgroup>
        <col style="width:5%" /><col style="width:22%" /><col style="width:9%" /><col style="width:7%" />
        <col style="width:8%" /><col style="width:14%" /><col style="width:7%" /><col style="width:8%" />
        <col style="width:8%" /><col style="width:7%" /><col style="width:5%" />
      </colgroup>
      <thead>
        <tr style="font-weight:bold;">
          <th rowspan="2" style="border:1px solid #000;padding:4px;">No</th>
          <th rowspan="2" style="border:1px solid #000;padding:4px;">Nama Pelaksana SPD/NIP/Jabatan/Pangkat Golongan</th>
          <th rowspan="2" style="border:1px solid #000;padding:4px;">Tempat Kedudukan Asal</th>
          <th rowspan="2" style="border:1px solid #000;padding:4px;">Tingkat Biaya Perjalanan Dinas</th>
          <th rowspan="2" style="border:1px solid #000;padding:4px;">Alat Angkutan yang digunakan</th>
          <th colspan="2" style="border:1px solid #000;padding:4px;">Surat Tugas</th>
          <th colspan="2" style="border:1px solid #000;padding:4px;">Tanggal</th>
          <th rowspan="2" style="border:1px solid #000;padding:4px;">Lama dinas (hari)</th>
          <th rowspan="2" style="border:1px solid #000;padding:4px;">Ket</th>
        </tr>
        <tr style="font-weight:bold;">
          <th style="border:1px solid #000;padding:4px;">Nomor</th>
          <th style="border:1px solid #000;padding:4px;">Tanggal</th>
          <th style="border:1px solid #000;padding:4px;">Berangkat</th>
          <th style="border:1px solid #000;padding:4px;">Kembali</th>
        </tr>
      </thead>
      <tbody>${t.length>0?t.map((t,n)=>{let r=n===0,i=R(t.pangkat,t.golongan),o=p?t.tingkat_biaya_kode||e.tingkat_biaya_kode||`-`:r?e.tingkat_biaya_kode||`-`:`idem`;return`
        <tr>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${n+1}</td>
          <td style="border:1px solid #000;padding:5px;text-align:left;">
            <div>${z(t.nama||`-`)}</div>
            <div>NIP. ${z(t.nip||`-`)}</div>
            <div>${z(t.jabatan||`-`)}</div>
            <div>${z(i)}</div>
          </td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${z(r?e.tempat_berangkat||`-`:`idem`)}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${z(o)}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${z(r?e.jenis_angkutan_nama||`-`:`idem`)}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${z(r?f:`idem`)}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;white-space:nowrap;">${z(r?I(a):`idem`)}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;white-space:nowrap;">${z(I(e.tanggal_berangkat))}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;white-space:nowrap;">${z(I(e.tanggal_kembali))}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${z(e.durasi_hari||`-`)} Hari</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;"></td>
        </tr>
      `}).join(``):`<tr><td colspan="11" style="border:1px solid #000;padding:8px;text-align:center;">Belum ada data personel.</td></tr>`}</tbody>
    </table>
  `;return{scalars:{nomor_spd:r||`-`,nomor_st:n||`-`,tanggal_surat:i||`-`,perihal:yt(e,c,o,s),perihal_bawah:L(e),rentang_tanggal:d||`-`,tujuan:c||`-`,ppk_nama:l||`-`,ppk_nip:u||`-`},blocks:{tabel_lampiran_spd:m}}}function Et({suratTugas:e={},pegawai:t=null,tanggalBerangkat:n=`-`,tanggalKembali:r=`-`,tujuanPerjalanan:i=`-`,ppkNama:a=`-`,ppkNip:o=`-`}){let s=e.is_multi_trip&&Array.isArray(e.rute_perjalanan)&&e.rute_perjalanan.length>0?e.rute_perjalanan:null,c=e.tempat_berangkat||`-`,l=s&&s[0]?.tujuan||i,u=s&&s[0]?.tanggal_berangkat?F(s[0].tanggal_berangkat):n,d=`
    <div style="margin-top:26px;text-align:center;">
      <p style="margin:0;">( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )</p>
      <p style="margin:2px 0 0;">NIP. ____________________</p>
    </div>
  `,f=[`II`,`III`,`IV`,`V`].map((e,t)=>{let a=s?s[t]:t===0?{tujuan:i,tanggal_berangkat:null,tanggal_kembali:null}:null,o=s?s[t+1]:null,l=a?a.tujuan||i:`____________________`,u=a?s?F(a.tanggal_berangkat):n:`______________`,f=a?a.tujuan||i:`______________`,p=a?o&&o.tujuan||c:`_____________________`,m=a?s?F(o?.tanggal_berangkat||a.tanggal_kembali):r:`______________`;return`
      <tr>
        <td style="border:1px solid #000;padding:6px;text-align:center;vertical-align:top;">${e}</td>
        <td style="border:1px solid #000;padding:6px;vertical-align:top;">
          <div>Tiba di : ${z(l)}</div>
          <div>Pada tanggal : ${z(u)}</div>
          <div>Kepala : ____________________</div>
          ${d}
        </td>
        <td style="border:1px solid #000;padding:6px;vertical-align:top;">
          <div>Berangkat dari : ${z(f)}</div>
          <div>Ke : ${z(p)}</div>
          <div>Pada tanggal : ${z(m)}</div>
          <div>Kepala : ____________________</div>
          ${d}
        </td>
      </tr>
    `}).join(``),p=`
    <table style="width:100%;table-layout:fixed;border-collapse:collapse;font-size:9px;line-height:1.35;">
      <colgroup>
        <col style="width:6%" /><col style="width:47%" /><col style="width:47%" />
      </colgroup>
      <tbody>
        <tr>
          <td colspan="2" style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;font-weight:bold;">
            ${z(t?.nama||``)}
          </td>
          <td style="border:1px solid #000;padding:6px;vertical-align:top;">
            <div>I. Berangkat dari : ${z(c)}</div>
            <div>Ke : ${z(l)}</div>
            <div>Pada tanggal : ${z(u)}</div>
            <div style="margin-top:8px;text-align:center;">Pejabat Pembuat Komitmen</div>
            <div style="height:36px;"></div>
            <div style="text-align:center;font-weight:bold;text-decoration:underline;">${z(a)}</div>
            <div style="text-align:center;">NIP. ${z(o)}</div>
          </td>
        </tr>
        ${f}
        <tr>
          <td style="border:1px solid #000;padding:6px;text-align:center;vertical-align:top;">VI</td>
          <td style="border:1px solid #000;padding:6px;vertical-align:top;">
            <div>Tiba di : ${z(c)}</div>
            <div>Pada tanggal : ${z(r)}</div>
            <div style="margin-top:10px;text-align:center;">Pejabat Pembuat Komitmen</div>
            <div style="height:32px;"></div>
            <div style="text-align:center;font-weight:bold;text-decoration:underline;">${z(a)}</div>
            <div style="text-align:center;">NIP. ${z(o)}</div>
          </td>
          <td style="border:1px solid #000;padding:6px;vertical-align:top;">
            <div>Telah diperiksa dengan keterangan bahwa perjalanan tersebut atas perintahnya dan semata-mata untuk kepentingan jabatan dalam waktu yang sesingkat-singkatnya.</div>
            <div style="margin-top:8px;text-align:center;">Pejabat Pembuat Komitmen</div>
            <div style="height:28px;"></div>
            <div style="text-align:center;font-weight:bold;text-decoration:underline;">${z(a)}</div>
            <div style="text-align:center;">NIP. ${z(o)}</div>
          </td>
        </tr>
        <tr>
          <td style="border:1px solid #000;padding:6px;text-align:center;">VII</td>
          <td colspan="2" style="border:1px solid #000;padding:6px;">Catatan Lain-lain:</td>
        </tr>
        <tr>
          <td style="border:1px solid #000;padding:6px;text-align:center;vertical-align:top;">VIII</td>
          <td colspan="2" style="border:1px solid #000;padding:6px;">PERHATIAN: PPK yang menerbitkan SPD, pegawai yang melakukan perjalanan dinas, para pejabat yang mengesahkan tanggal berangkat/tiba, serta bendahara pengeluaran bertanggung jawab berdasarkan peraturan-peraturan Keuangan negara apabila negara menderita rugi akibat kesalahan, kelalaian, dan kealpaannya.</td>
        </tr>
      </tbody>
    </table>
  `;return{scalars:{pegawai_nama:t?.nama||`-`,pegawai_nip:t?.nip||`-`,tempat_berangkat:c,tujuan:i||`-`,tanggal_berangkat:n||`-`,tanggal_kembali:r||`-`,ppk_nama:a||`-`,ppk_nip:o||`-`},blocks:{tabel_visum:p}}}function Dt({suratTugas:r={},peserta:i={},nomorSPD:a=`-`,ppkNama:o=`-`,ppkNip:s=`-`,bendaharaNama:c=null,bendaharaNip:l=null}){let u=Array.isArray(i.rpd_items)?i.rpd_items:[],d=u.length>0?u.reduce((e,t)=>e+(Number(t.jumlah)||n(t)),0):Number(i.rpd_total)||0,f=i.rpd_telah_dibayar!==null&&i.rpd_telah_dibayar!==void 0?Number(i.rpd_telah_dibayar):d,p=d-f,m=r.tanggal_rpd||r.tanggal_surat||r.tanggal_berangkat,ee=`
    <table style="width:100%;border-collapse:collapse;border:1px solid #000;font-size:10.5px;">
      <thead>
        <tr style="text-align:center;font-weight:bold;">
          <th style="width:36px;border:1px solid #000;padding:6px;">No.</th>
          <th style="border:1px solid #000;padding:6px;">Uraian/Keterangan</th>
          <th style="width:42%;border:1px solid #000;padding:6px;">Perincian Biaya</th>
          <th style="width:18%;border:1px solid #000;padding:6px;">Jumlah</th>
        </tr>
      </thead>
      <tbody>
        ${u.length===0?`<tr><td colspan="4" style="border:1px solid #000;padding:16px;text-align:center;font-style:italic;color:#64748b;">Belum ada rincian komponen biaya untuk pegawai ini.</td></tr>`:u.map((t,r)=>{let i=Number(t.jumlah)||n(t);return`
        <tr>
          <td style="border-left:1px solid #000;border-right:1px solid #000;padding:5px;text-align:center;vertical-align:top;">${r+1}</td>
          <td style="border-left:1px solid #000;border-right:1px solid #000;padding:5px;vertical-align:top;">${z(t.uraian||t.jenis||`-`)}</td>
          <td style="border-left:1px solid #000;border-right:1px solid #000;padding:5px;font-family:monospace;font-size:10px;vertical-align:top;">${z(St(t))}</td>
          <td style="border-left:1px solid #000;border-right:1px solid #000;padding:5px;font-family:monospace;vertical-align:top;">
            <div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${z(e(i))}</span></div>
          </td>
        </tr>
      `}).join(``)}
        <tr>
          <td style="border-left:1px solid #000;border-right:1px solid #000;height:28px;"></td>
          <td style="border-left:1px solid #000;border-right:1px solid #000;"></td>
          <td style="border-left:1px solid #000;border-right:1px solid #000;"></td>
          <td style="border-left:1px solid #000;border-right:1px solid #000;"></td>
        </tr>
        <tr style="font-weight:bold;">
          <td colspan="3" style="border:1px solid #000;padding:6px;text-align:right;">Jumlah</td>
          <td style="border:1px solid #000;padding:6px;font-family:monospace;">
            <div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${z(e(d))}</span></div>
          </td>
        </tr>
        <tr>
          <td colspan="4" style="border:1px solid #000;padding:6px;text-align:center;">
            <strong>Terbilang :</strong> <em>${z(t(d))}</em>
          </td>
        </tr>
      </tbody>
    </table>
  `;return{scalars:{nomor_spd:a||r.nomor_spd||`[Belum diisi TU]`,tanggal_rpd:B(m),peserta_nama:i.nama||`-`,peserta_nip:i.nip||`-`,rpd_total:e(d),rpd_terbilang:t(d),rpd_telah_dibayar:e(f),rpd_sisa:e(p),bendahara_nama:c||`........................................`,bendahara_nip:l||`-`,ppk_nama:o||`-`,ppk_nip:s||`-`},blocks:{tabel_rincian_biaya:ee}}}function Ot({suratTugas:t={},pegawaiList:r=[],tujuanPerjalanan:i=`-`,ppkNama:a=`-`,ppkNip:o=`-`,bendaharaNama:s=null,bendaharaNip:c=null}){let l=t.tanggal_rpd||t.tanggal_surat||t.tanggal_berangkat,u=r.map(e=>{let t=(Array.isArray(e.rpd_items)&&e.rpd_items.length>0?e.rpd_items:[{jenis:`-`,jumlah_satuan:``,besaran:0,jumlah:0,persentase:100}]).map(e=>{let t=Number(e.jumlah)||n(e),r=e.mata_uang===`USD`?Math.round((Number(e.besaran)||0)*(Number(e.kurs)||1)):Number(e.besaran)||0;return{...e,besaran_idr:r,jumlah_idr:t}});return{peg:e,items:t,total:t.reduce((e,t)=>e+t.jumlah_idr,0)}}),d=u.reduce((e,t)=>e+t.total,0),f=`
    <table style="width:100%;border-collapse:collapse;border:1px solid #000;font-size:9.5px;">
      <thead>
        <tr style="background:#e2e8f0;text-align:center;font-weight:bold;">
          <th rowspan="2" style="width:32px;border:1px solid #000;padding:5px;">No.</th>
          <th rowspan="2" style="width:21%;border:1px solid #000;padding:5px;">Nama/NIP/Jabatan/Golongan</th>
          <th colspan="6" style="border:1px solid #000;padding:4px;">Penerimaan</th>
          <th rowspan="2" style="width:15%;border:1px solid #000;padding:5px;">Data Rekening</th>
        </tr>
        <tr style="background:#e2e8f0;text-align:center;font-weight:bold;">
          <th style="border:1px solid #000;padding:4px;">Jenis</th>
          <th style="width:32px;border:1px solid #000;padding:4px;">hr</th>
          <th style="width:11%;border:1px solid #000;padding:4px;">Besaran</th>
          <th style="width:11%;border:1px solid #000;padding:4px;">Jumlah</th>
          <th style="width:56px;border:1px solid #000;padding:4px;">Persentase</th>
          <th style="width:12%;border:1px solid #000;padding:4px;">Total</th>
        </tr>
      </thead>
      <tbody>
        ${u.map(({peg:t,items:n,total:r},i)=>n.map((a,o)=>{let s=`border-left:1px solid #000;border-right:1px solid #000;border-top:0;${o===n.length-1?`border-bottom:1px solid #000;`:`border-bottom:0;`}`;return`
      <tr>
        ${o===0?`
          <td rowspan="${n.length}" style="border:1px solid #000;padding:5px;text-align:center;vertical-align:middle;">${i+1}</td>
          <td rowspan="${n.length}" style="border:1px solid #000;padding:5px;vertical-align:top;">
            <div style="font-weight:600;">${z(t.nama||`-`)}</div>
            <div>NIP. ${z(t.nip||`-`)}</div>
            <div>${z(t.jabatan||`-`)}</div>
            <div>${z(R(t.pangkat,t.golongan))}</div>
          </td>
        `:``}
        <td style="${s}padding:4px;">${z(a.jenis||a.uraian||`-`)}</td>
        <td style="${s}padding:4px;text-align:center;font-family:monospace;">${z(a.jumlah_satuan||``)}</td>
        <td style="${s}padding:4px;font-family:monospace;">
          ${a.besaran_idr>0?`<div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${z(e(a.besaran_idr))}</span></div>`:``}
        </td>
        <td style="${s}padding:4px;font-family:monospace;">
          ${a.jumlah_idr>0?`<div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${z(e(a.jumlah_idr))}</span></div>`:``}
        </td>
        <td style="${s}padding:4px;text-align:center;font-family:monospace;">${a.jumlah_idr>0?`${z(a.persentase??100)}%`:``}</td>
        ${o===0?`
          <td rowspan="${n.length}" style="border:1px solid #000;padding:5px;vertical-align:middle;font-family:monospace;font-weight:600;">
            <div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${z(e(r))}</span></div>
          </td>
          <td rowspan="${n.length}" style="border:1px solid #000;padding:5px;text-align:center;vertical-align:top;">
            <div style="font-weight:500;">${z(t.nama_rekening||t.nama||`-`)}</div>
            <div style="font-family:monospace;">${z(t.no_rekening||`-`)}</div>
            <div style="text-transform:uppercase;">${z(t.kode_bank||`-`)}</div>
          </td>
        `:``}
      </tr>
    `}).join(``)).join(``)}
        <tr style="background:#e2e8f0;font-weight:bold;">
          <td colspan="7" style="border:1px solid #000;padding:6px;text-align:center;text-transform:uppercase;">TOTAL</td>
          <td style="border:1px solid #000;padding:6px;font-family:monospace;">
            <div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${z(e(d))}</span></div>
          </td>
          <td style="border:1px solid #000;"></td>
        </tr>
      </tbody>
    </table>
  `;return{scalars:{perihal:t.perihal_nota||`-`,perihal_bawah:L(t),tujuan:i||`-`,rentang_tanggal_ringkas:xt(t.tanggal_berangkat,t.tanggal_kembali),bulan_tahun_dokumen:bt(l),grand_total:e(d),ppk_nama:a||`-`,ppk_nip:o||`-`,bendahara_nama:s||`........................................`,bendahara_nip:c||`-`},blocks:{tabel_nominatif:f}}}function kt({suratTugas:e={},pegawai:t={}}){let n=[e.tempat_tujuan,e.kategori_perjalanan===`LUAR_NEGERI`?e.negara_tujuan:null].filter(Boolean).join(`, `)||`-`,r=`
    <table style="width:100%;border-collapse:collapse;font-size:13px;">
      <thead>
        <tr style="text-align:center;font-weight:bold;">
          <th style="width:40px;border:1px solid #000;padding:6px;">No.</th>
          <th style="border:1px solid #000;padding:6px;">Uraian Pengeluaran</th>
          <th style="width:140px;border:1px solid #000;padding:6px;">Jumlah (Rp)</th>
          <th style="width:140px;border:1px solid #000;padding:6px;">Keterangan</th>
        </tr>
      </thead>
      <tbody>
        ${[`Tiket/transportasi perjalanan dinas`,`Transportasi lokal`,`Penginapan`,`Pengeluaran lainnya`,``,``].map((e,t)=>`
          <tr style="height:36px;">
            <td style="border:1px solid #000;padding:6px;text-align:center;">${t+1}</td>
            <td style="border:1px solid #000;padding:6px;">${z(e)}</td>
            <td style="border:1px solid #000;padding:6px;"></td>
            <td style="border:1px solid #000;padding:6px;"></td>
          </tr>
        `).join(``)}
        <tr style="height:36px;font-weight:bold;">
          <td colspan="2" style="border:1px solid #000;padding:6px;text-align:right;">Jumlah</td>
          <td style="border:1px solid #000;padding:6px;"></td>
          <td style="border:1px solid #000;padding:6px;"></td>
        </tr>
      </tbody>
    </table>
  `;return{scalars:{pegawai_nama:t.nama||`-`,pegawai_nip:t.nip||`-`,pegawai_pangkat:t.pangkat||`-`,pegawai_golongan:t.golongan||`-`,pegawai_jabatan:t.jabatan||`-`,pegawai_unit_kerja:t.unit_kerja||`-`,nomor_st:e.nomor_st||`-`,nomor_spd:e.nomor_spd||`-`,perihal:e.perihal_nota||`-`,perihal_bawah:L(e),tujuan:n,tanggal_berangkat:B(e.tanggal_berangkat),tanggal_kembali:B(e.tanggal_kembali),ppk_nama:e.ppk_nama_snapshot||`..............................`,ppk_nip:e.ppk_nip_snapshot||`____________________`},blocks:{tabel_pengeluaran_riil:r}}}function At(e){let t={perihal_nota:`Rapat Koordinasi Kurikulum Pendidikan dan Pelatihan Diplomatik Tahun 2026`,sumber_asal:`INTERNAL`,pengirim_nota:`Sekretariat Pusat Pendidikan dan Pelatihan`,nomor_nota:`ND-0124/PD/04/2026/11`,tanggal_nota:`2026-04-10`,nomor_st:`ST/0089/PD/04/2026/11`,nomor_spd:`SPD/0089/PD/04/2026/11`,tanggal_surat:`2026-04-12`,tanggal_rpd:`2026-04-12`,tanggal_berangkat:`2026-04-15`,tanggal_kembali:`2026-04-17`,durasi_hari:3,tempat_berangkat:`Jakarta`,tempat_tujuan:`Bandung`,kategori_perjalanan:`DALAM_NEGERI`,tingkat_biaya_kode:`C`,jenis_angkutan_nama:`Kereta Api / Kendaraan Dinas`,ppk_nama_snapshot:`Drs. Hendra Wijaya, M.Si.`,ppk_nip_snapshot:`197504122000031002`},n=[{id:1,nama:`Budi Santoso, S.Sos., M.A.`,nip:`198205142008011005`,pangkat:`Pembina`,golongan:`IV/a`,jabatan:`Analis Kebijakan Ahli Madya`,unit_kerja:`Pusat Pendidikan dan Pelatihan`,nama_rekening:`Budi Santoso`,no_rekening:`1234567890`,kode_bank:`BNI`,rpd_items:[{uraian:`Uang Harian (Bandung)`,jenis:`Uang Harian`,jumlah_satuan:3,satuan:`Hari`,persentase:100,besaran:43e4,mata_uang:`IDR`,jumlah:129e4},{uraian:`Biaya Penginapan`,jenis:`Penginapan`,jumlah_satuan:2,satuan:`Malam`,persentase:100,besaran:95e4,mata_uang:`IDR`,jumlah:19e5}],rpd_total:319e4,rpd_telah_dibayar:319e4},{id:2,nama:`Siti Rahmawati, S.IP.`,nip:`199008212015032004`,pangkat:`Penata`,golongan:`III/c`,jabatan:`Pranata Humas Ahli Muda`,unit_kerja:`Pusat Pendidikan dan Pelatihan`,nama_rekening:`Siti Rahmawati`,no_rekening:`0987654321`,kode_bank:`BRI`,rpd_items:[{uraian:`Uang Harian (Bandung)`,jenis:`Uang Harian`,jumlah_satuan:3,satuan:`Hari`,persentase:100,besaran:43e4,mata_uang:`IDR`,jumlah:129e4},{uraian:`Biaya Penginapan`,jenis:`Penginapan`,jumlah_satuan:2,satuan:`Malam`,persentase:100,besaran:75e4,mata_uang:`IDR`,jumlah:15e5}],rpd_total:279e4,rpd_telah_dibayar:279e4}],r={suratTugas:t,pegawaiList:n,nomorST:t.nomor_st,nomorSPD:t.nomor_spd,tanggalSurat:F(t.tanggal_surat),tanggalSuratRaw:t.tanggal_surat,tanggalBerangkat:F(t.tanggal_berangkat),tanggalKembali:F(t.tanggal_kembali),tujuanPerjalanan:t.tempat_tujuan,tahunAnggaran:`2026`,kapusNama:`Dr. Ahmad Fauzi, M.A.`,kapusNip:`196910051996031001`,ppkNama:t.ppk_nama_snapshot,ppkNip:t.ppk_nip_snapshot,bendaharaNama:`Rina Kusuma, S.E.`,bendaharaNip:`198603182010122003`};switch(e){case`surat_tugas`:return wt(r);case`spd`:return V(r);case`lampiran_spd`:return Tt(r);case`visum`:return Et({...r,pegawai:n[0]});case`rpd`:return Dt({...r,peserta:n[0]});case`nominatif`:return Ot(r);case`pengeluaran_riil`:return kt({suratTugas:t,pegawai:n[0]});default:return{scalars:{},blocks:{}}}}var jt=`
  .tpl-rendered-document {
    font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
    color: #000;
    line-height: 1.5;
    font-size: 13px;
  }
  .tpl-rendered-document p {
    margin: 0.35rem 0;
  }
  .tpl-rendered-document h1 { font-size: 1.35rem; font-weight: 700; margin: 0.5rem 0; }
  .tpl-rendered-document h2 { font-size: 1.15rem; font-weight: 700; margin: 0.45rem 0; }
  .tpl-rendered-document h3 { font-size: 1rem; font-weight: 700; margin: 0.4rem 0; }
  .tpl-rendered-document::after {
    content: "";
    display: table;
    clear: both;
  }
  .tpl-rendered-document img {
    height: auto;
    max-width: 100%;
    object-fit: contain;
  }
  .tpl-rendered-document img:not([width]):not([style*="width"]) {
    max-height: 8.5rem;
    width: auto;
  }
  .tpl-rendered-document .tpl-text-box {
    box-sizing: border-box;
    clear: both;
  }
  .tpl-rendered-document .tpl-text-box > :first-child {
    margin-top: 0;
  }
  .tpl-rendered-document .tpl-text-box > :last-child {
    margin-bottom: 0;
  }
  .tpl-rendered-document .tpl-page-frame {
    box-sizing: border-box;
  }
  .tpl-rendered-document ol {
    list-style-type: decimal;
    padding-left: 1.5rem;
    margin: 0.35rem 0;
  }
  .tpl-rendered-document ul {
    list-style-type: disc;
    padding-left: 1.5rem;
    margin: 0.35rem 0;
  }
  .tpl-rendered-document hr {
    border: 0;
    border-top: 2px solid #000;
    margin: 0.9rem 0;
  }
  .tpl-rendered-document table {
    width: 100%;
    border-collapse: collapse;
    margin: 0.55rem 0;
  }
  .tpl-rendered-document table:not(.tpl-layout-table) td,
  .tpl-rendered-document table:not(.tpl-layout-table) th {
    border: 1px solid #0f172a;
    padding: 0.35rem 0.45rem;
    vertical-align: top;
  }
  .tpl-rendered-document table.tpl-layout-table {
    table-layout: fixed;
    width: 100%;
    border: 0 !important;
  }
  .tpl-rendered-document table.tpl-layout-table td,
  .tpl-rendered-document table.tpl-layout-table th {
    border: 0 !important;
    padding: 0.15rem 0.35rem !important;
    vertical-align: top;
  }
    vertical-align: top;
  }
`;export{gt as _,Dt as a,wt as c,F as d,yt as f,I as g,L as h,kt as i,Et as l,vt as m,Tt as n,At as o,R as p,Ot as r,V as s,jt as t,Ct as u};