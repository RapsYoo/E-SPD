import{n as e,r as t,t as n}from"./terbilang-C5zqotJy.js";function r(e,t){this.v=e,this.k=t}function i(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function a(e){if(Array.isArray(e))return e}function o(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function s(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function c(e,t){return a(e)||o(e,t)||l(e,t)||s()}function l(e,t){if(e){if(typeof e==`string`)return i(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?i(e,t):void 0}}function u(e){var t,n;function i(t,n){try{var o=e[t](n),s=o.value,c=s instanceof r;Promise.resolve(c?s.v:s).then(function(n){if(c){var r=t===`return`&&s.k?t:`next`;if(!s.k||n.done)return i(r,n);n=e[r](n).value}a(!!o.done,n)},function(e){i(`throw`,e)})}catch(e){a(2,e)}}function a(e,r){e===2?t.reject(r):t.resolve({value:r,done:e}),(t=t.next)?i(t.key,t.arg):n=null}this._invoke=function(e,r){return new Promise(function(a,o){var s={key:e,arg:r,resolve:a,reject:o,next:null};n?n=n.next=s:(t=n=s,i(e,r))})},typeof e.return!=`function`&&(this.return=void 0)}u.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},u.prototype.next=function(e){return this._invoke(`next`,e)},u.prototype.throw=function(e){return this._invoke(`throw`,e)},u.prototype.return=function(e){return this._invoke(`return`,e)};var d=Object.entries,f=Object.keys,p=Object.setPrototypeOf,m=Object.isFrozen,ee=Object.getPrototypeOf,te=Object.getOwnPropertyDescriptor,h=Object.freeze,g=Object.seal,_=Object.create,ne=typeof Reflect<`u`&&Reflect,v=ne.apply,y=ne.construct;h||=function(e){return e},g||=function(e){return e},v||=function(e,t){var n=[...arguments].slice(2);return e.apply(t,n)},y||=function(e){return new e(...[...arguments].slice(1))};var b=A(Array.prototype.forEach),re=A(Array.prototype.lastIndexOf),ie=A(Array.prototype.pop),ae=A(Array.prototype.push),oe=A(Array.prototype.slice),se=A(Array.prototype.splice),x=Array.isArray,ce=Se(Set),le=A(Set.prototype.add),ue=A(Set.prototype.has),de=A(Set.prototype.delete),fe=Se(Map),pe=A(Map.prototype.get),me=A(Map.prototype.set),S=A(String.prototype.toLowerCase),he=A(String.prototype.toString),ge=A(String.prototype.match),_e=A(String.prototype.replace),ve=A(String.prototype.indexOf),ye=A(String.prototype.trim),be=A(Number.prototype.toString),xe=A(Boolean.prototype.toString),C=typeof BigInt>`u`?null:A(BigInt.prototype.toString),w=typeof Symbol>`u`?null:A(Symbol.prototype.toString),T=A(Object.prototype.hasOwnProperty),E=A(Object.prototype.toString),D=RegExp.prototype.test,O=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),v(D,e,[t])},k=Se(TypeError);function A(e){return function(t){var n=[...arguments].slice(1);return v(e,t,n)}}function Se(e){return function(){return y(e,[...arguments])}}function j(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:S;if(p&&p(e,null),!x(t))return e;let r=t.length;for(;r--;){let i=t[r];if(typeof i==`string`){let e=n(i);e!==i&&(m(t)||(t[r]=e),i=e)}e[i]=!0}return e}function Ce(e){for(let t=0;t<e.length;t++)T(e,t)||(e[t]=null);return e}function we(e){let t=_(null);for(let r of d(e)){var n=c(r,2);let i=n[0],a=n[1];T(e,i)&&(t[i]=x(a)?Ce(a):a&&typeof a==`object`&&a.constructor===Object?we(a):a)}return t}function Te(e){let t=_(null),n=f(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function Ee(e){switch(typeof e){case`string`:return e;case`number`:return be(e);case`boolean`:return xe(e);case`bigint`:return C?C(e):`0`;case`symbol`:return w?w(e):`Symbol()`;case`undefined`:return E(e);case`function`:case`object`:{if(e===null)return E(e);let t=e,n=M(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:E(e)}return E(e)}default:return E(e)}}function M(e,t){for(;e!==null;){let n=te(e,t);if(n){if(n.get)return A(n.get);if(typeof n.value==`function`)return A(n.value)}e=ee(e)}function n(){return null}return n}function De(e,t){for(;e!==null;){let n=te(e,t);if(n)return n.get?A(n.get):null;e=ee(e)}return null}function Oe(e){if(!e)return!1;try{return O(e,``),!0}catch{return!1}}var ke=h(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),Ae=h(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),je=h([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),Me=h([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),Ne=h(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),Pe=h([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`mprescripts`,`none`]),Fe=h([`#text`]),Ie=h(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),Le=h(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),Re=h(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),ze=h([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),Be=g(/{{[\w\W]*|^[\w\W]*}}/g),Ve=g(/<%[\w\W]*|^[\w\W]*%>/g),He=g(/\${[\w\W]*/g),Ue=g(/{{|}}|\${|<%|%>/),We=g(/[^\t\n\f\r ]/),Ge=g(/\u0000/g),Ke=g(/^data-[\-\w.\u00B7-\uFFFF]+$/),qe=g(/^aria-[\-\w]+$/),Je=g(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Ye=g(/^(?:\w+script|data):/i),Xe=g(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Ze=g(/^html$/i),Qe=g(/^[a-z][.\w]*(-[.\w]+)+$/i),$e=g(/<[/\w!]/g),et=g(/<[/\w]/g),tt=g(/<[/\w]|^-?>|--!?>|<!-$/g),nt=g(/<\/no(script|embed|frames)/i),rt=g(/\/>/i),it=g(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),at=g(/^[\r\n\t ]+/),N={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},ot=h(j({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),st=h(j({},[`textarea`,`title`])),ct=h(j({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),lt=function(){return typeof window>`u`?null:window},ut=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch{return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},dt=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},P=function(e,t,n,r){return T(e,t)&&x(e[t])?j(r.base?Te(r.base):{},e[t],r.transform):n},ft=function(e,t,n){let r=T(e,t)?e[t]:void 0;return r&&typeof r==`object`?we(r):n};function pt(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:lt(),t=e=>pt(e);if(t.version=`3.5.0`,t.removed=[],!e||!e.document||e.document.nodeType!==N.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=r.currentScript,a=e.HTMLTemplateElement,o=e.Node,s=e.Element,c=e.NodeFilter,l=e.DOMParser,u=e.trustedTypes,f=s.prototype,p=M(f,`cloneNode`),m=M(f,`remove`),ee=M(f,`removeChild`),te=M(f,`removeAttributeNode`),ne=M(f,`nextSibling`),v=M(f,`childNodes`),y=M(f,`parentNode`),be=M(f,`shadowRoot`),xe=M(f,`attributes`),C=o&&o.prototype?M(o.prototype,`nodeType`):null,w=o&&o.prototype?M(o.prototype,`nodeName`):null,E=o&&o.prototype?M(o.prototype,`ownerDocument`):null,D=function(e){return C?C(e):e.nodeType},A=function(e){return w?w(e):e.nodeName},Se=De(f,`namespaceURI`),Ce=function(e){return Se?Se(e):e.namespaceURI},mt=function(e){return D(e)===N.element?xe(e):null};if(typeof a==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let F,I=``,L,ht=!1,R=0,gt=function(){if(R>0)throw k(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},_t=function(e){gt(),R++;try{return F.createHTML(e)}finally{R--}},vt=function(e){return F&&Xt?_t(e):e},yt=function(e){gt(),R++;try{return F.createScriptURL(e)}finally{R--}},bt=function(){return ht||=(L=ut(u,i),!0),L},xt=n,St=xt.implementation,Ct=xt.createNodeIterator,wt=xt.createDocumentFragment,Tt=xt.getElementsByTagName,Et=r.importNode,z=dt();t.isSupported=typeof d==`function`&&typeof y==`function`&&St&&St.createHTMLDocument!==void 0;let Dt=Be,Ot=Ve,kt=He,At=Ke,jt=qe,Mt=Ye,Nt=Xe,Pt=Qe,Ft=Je,B=null,It=j({},[...ke,...Ae,...je,...Ne,...Fe]),V=null,Lt=j({},[...Ie,...Le,...Re,...ze]),H=null,Rt=null,zt=null,U=Object.seal(_(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),Bt=!0,Vt=!0,Ht=!1,Ut=!0,W=!1,G=!0,K=!1,Wt=!1,Gt=null,Kt=null,qt=!1,Jt=!1,Yt=!1,Xt=!1,Zt=!0,Qt=!1,$t=`user-content-`,en=!0,tn=!1,q=null,J=null,nn=!1,Y=null,rn=j({},`annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),an=null,on=j({},[`audio`,`video`,`img`,`source`,`image`,`track`]),sn=null,cn=j({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),ln=`http://www.w3.org/1998/Math/MathML`,un=`http://www.w3.org/2000/svg`,X=`http://www.w3.org/1999/xhtml`,dn=X,fn=!1,pn=null,mn=j({},[ln,un,X],he),hn=h(j({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),gn=null,_n=h(j({},[`annotation-xml`])),vn=null,yn=h(_(null)),bn=j({},[`title`,`style`,`font`,`a`,`script`]),xn=null,Sn=[`application/xhtml+xml`,`text/html`],Z=null,Cn=null,wn=null,Tn=n.createElement(`form`),En=function(e){return e instanceof RegExp||e instanceof Function},Dn=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=we(e),xn=Sn.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,Z=xn===`application/xhtml+xml`?he:S,B=P(e,`ALLOWED_TAGS`,It,{transform:Z}),V=P(e,`ALLOWED_ATTR`,Lt,{transform:Z}),pn=P(e,`ALLOWED_NAMESPACES`,mn,{transform:he}),sn=P(e,`ADD_URI_SAFE_ATTR`,cn,{transform:Z,base:cn}),an=P(e,`ADD_DATA_URI_TAGS`,on,{transform:Z,base:on}),Y=P(e,`FORBID_CONTENTS`,rn,{transform:Z}),Rt=P(e,`FORBID_TAGS`,_(null),{transform:Z}),zt=P(e,`FORBID_ATTR`,_(null),{transform:Z}),nn=T(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?we(e.USE_PROFILES):e.USE_PROFILES:!1,Bt=e.ALLOW_ARIA_ATTR!==!1,Vt=e.ALLOW_DATA_ATTR!==!1,Ht=e.ALLOW_UNKNOWN_PROTOCOLS||!1,Ut=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,W=e.SAFE_FOR_TEMPLATES||!1,G=e.SAFE_FOR_XML!==!1,K=e.WHOLE_DOCUMENT||!1,Jt=e.RETURN_DOM||!1,Yt=e.RETURN_DOM_FRAGMENT||!1,Xt=e.RETURN_TRUSTED_TYPE||!1,qt=e.FORCE_BODY||!1,Zt=e.SANITIZE_DOM!==!1,Qt=e.SANITIZE_NAMED_PROPS||!1,en=e.KEEP_CONTENT!==!1,tn=e.IN_PLACE||!1,Ft=Oe(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:Je,dn=typeof e.NAMESPACE==`string`?e.NAMESPACE:X,gn=ft(e,`MATHML_TEXT_INTEGRATION_POINTS`,hn),vn=ft(e,`HTML_INTEGRATION_POINTS`,_n);let t=ft(e,`CUSTOM_ELEMENT_HANDLING`,yn);if(H=_(null),T(t,`tagNameCheck`)&&En(t.tagNameCheck)&&(H.tagNameCheck=t.tagNameCheck),T(t,`attributeNameCheck`)&&En(t.attributeNameCheck)&&(H.attributeNameCheck=t.attributeNameCheck),T(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(H.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),g(H),W&&(Vt=!1),Yt&&(Jt=!0),nn&&((T(e,`ALLOWED_TAGS`)||T(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),B=j({},Fe),V=_(null),nn.html===!0&&(j(B,ke),j(V,Ie)),nn.svg===!0&&(j(B,Ae),j(V,Le),j(V,ze)),nn.svgFilters===!0&&(j(B,je),j(V,Le),j(V,ze)),nn.mathMl===!0&&(j(B,Ne),j(V,Re),j(V,ze))),U.tagCheck=null,U.attributeCheck=null,T(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?U.tagCheck=e.ADD_TAGS:x(e.ADD_TAGS)&&(B===It&&(B=Te(B)),j(B,e.ADD_TAGS,Z))),T(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?U.attributeCheck=e.ADD_ATTR:x(e.ADD_ATTR)&&(V===Lt&&(V=Te(V)),j(V,e.ADD_ATTR,Z))),T(e,`ADD_FORBID_CONTENTS`)&&x(e.ADD_FORBID_CONTENTS)&&(Y===rn&&(Y=Te(Y)),j(Y,e.ADD_FORBID_CONTENTS,Z)),en&&(B[`#text`]=!0),K&&j(B,[`html`,`head`,`body`]),B.table&&(B.tbody=!0,delete Rt.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw k(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw k(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=F;F=e.TRUSTED_TYPES_POLICY;try{I=_t(``)}catch(e){throw F=t,e}}else e.TRUSTED_TYPES_POLICY===null?(F=void 0,I=``):(F===void 0&&(F=bt()),F&&typeof I==`string`&&(I=_t(``)));Cn=h(e)},On=j({},[...Ae,...je,...Me]),kn=j({},[...Ne,...Pe]),An=function(e,t,n){return t===X?e===`svg`:t===ln?e===`svg`&&(n===`annotation-xml`||gn[n]):!!On[e]},jn=function(e,t,n){return t===X?e===`math`:t===un?e===`math`&&vn[n]:!!kn[e]},Mn=function(e,t,n){return t===un&&!vn[n]||t===ln&&!gn[n]?!1:!kn[e]&&(bn[e]||!On[e])},Nn=function(e){let t=Ce(e),n=S(A(e)),r=y(e),i=dn,a=`template`;return r&&D(r)===N.element&&(i=Ce(r),a=S(A(r))),pn[t]?t===un?An(n,i,a):t===ln?jn(n,i,a):t===X?Mn(n,i,a):xn===`application/xhtml+xml`:!1},Q=function(e){ae(t.removed,{element:e}),qn(e);try{y(e).removeChild(e)}catch{if(m(e),!y(e))throw k(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)}},Pn=function(e,t,n){try{te(e,t)}catch{try{e.removeAttribute(n)}catch{}}},Fn=function(e){zn(e);let t=v(e);t&&b(oe(t),t=>{try{ee(e,t)}catch{}}),D(e)===N.element&&Ln(e,!1)},In=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch{r=null}if(ae(t.removed,{attribute:r||null,from:n}),r)Pn(n,r,e);else try{n.removeAttribute(e)}catch{}if(e===`is`){if(Jt||Yt)try{Q(n)}catch{}else try{n.setAttribute(e,``)}catch{}}},Ln=function(e,t){let n=xe(e);if(n)for(let r=n.length-1;r>=0;--r){let i=n[r],a=i&&i.name;typeof a==`string`&&!(t&&V[Z(a)])&&Pn(e,i,a)}},Rn=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=[e];for(;r.length>0;){let e=r.pop();if(t(e)===!1)continue;if(n&&D(e)===N.element){let t=be(e);ar(t)&&r.push(t)}let i=v(e);if(i)for(let e=i.length-1;e>=0;--e)r.push(i[e])}},zn=function(e){Rn(e,e=>{D(e)===N.element&&Ln(e,!0)})},Bn=function(e){let t=[];return Rn(e,e=>{t.push(e)},!0),t},Vn=function(e,t){let n=ce();b(Bn(e),e=>{D(e)===N.element&&le(n,e)}),b(t,e=>{D(e)===N.element&&!ue(n,e)&&Ln(e,!0)})},Hn=function(e,n){let r=!1;return b(t.removed,t=>{t.element&&(r||=t.element===e,zn(t.element))}),Vn(e,n),r},Un=function(e,t){Fn(e),Hn(e,t)},Wn=function(e,t){let n=q,r=null,i=()=>(r||(r=ce(),b(t,e=>{le(r,e)})),r);for(let t=0;;t++){let r=Bn(e),a=[e],o=!1;if(b(r,e=>{D(e)===N.documentFragment?ae(a,e):!o&&!ue(n,e)&&(o=ue(i(),e))}),!o)return;if(t>=8)throw k(`the tree kept changing during in-place sanitization; refusing to return it`);b(a,(t,n)=>{Gn(t,n>0,e,i())})}},Gn=function(e,t,n,r){let i=Zn(e),a;for(;a=i.nextNode();)ue(r,a)&&!ue(q,a)&&(t&&$(z.uponSanitizeShadowNode,a,null),xr(a,n))},Kn=function(e){if(!q)return;le(q,e);let t=pe(J,e);if(t!==void 0){if(t>=8)throw k(`the tree kept changing during in-place sanitization; refusing to return it`);me(J,e,t+1)}},qn=function(e){q&&(de(q,e),pe(J,e)===void 0&&me(J,e,0))},Jn=function(e,t){return G?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},Yn=function(e){G&&Rn(e,e=>{let t=D(e);if(t===N.processingInstruction||t===N.comment&&O(et,e.data)){try{m(e)}catch{}return!1}if(t===N.element){let t=e,n=Z(A(e));try{t.hasAttribute&&t.hasAttribute(`patchsrc`)&&t.removeAttribute(`patchsrc`),t.hasAttribute&&t.hasAttribute(`for`)&&Jn(`for`,n)&&t.removeAttribute(`for`)}catch{}}return!0})},Xn=function(e){let t=null,r=null;if(qt)e=`<remove></remove>`+e;else{let t=ge(e,at);r=t&&t[0]}xn===`application/xhtml+xml`&&dn===X&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=F?_t(e):e;if(dn===X)try{t=new l().parseFromString(i,xn)}catch{}if(!t||!t.documentElement){t=St.createDocument(dn,`template`,null);try{t.documentElement.innerHTML=fn?I:i}catch{}}let a=t.body||t.documentElement;return e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),dn===X?Tt.call(t,K?`html`:`body`)[0]:K?t.documentElement:a},Zn=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=E?E(e):e.ownerDocument;return Ct.call(n||e,e,(t?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},Qn=function(e){return e=_e(e,Dt,` `),e=_e(e,Ot,` `),e=_e(e,kt,` `),e},$n=function(e){nr(e);let t=e.querySelectorAll?.call(e,`template`);t&&b(t,e=>{ar(e.content)&&$n(e.content)})},er=j({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),tr=function(e){if(xn===`application/xhtml+xml`)return;let t=e.querySelectorAll?.call(e,`table,tbody,thead,tfoot,tr,colgroup`);t&&t.length!==0&&b(t,t=>{b(oe(v(t)),n=>{let r=D(n);if(!(r===N.text?O(We,n.data):r===N.element&&!er[S(A(n))]))return;let i=t;for(;i&&S(A(i))!==`table`;)i=i===e?null:y(i);let a=i&&i!==e?y(i):null;if(a)try{a.insertBefore(n,i)}catch{}})})},nr=function(e){tr(e),e.normalize();let t=Zn(e,!0),n=null,r=t.nextNode();for(;r;){let e=r.data;if(O(Ge,e)&&(e=_e(e,Ge,``),r.data=e),O(Ue,e)&&(e=Qn(e),r.data=e),e&&D(r)===N.text){if(n){let t=n.data;O(Ue,t[t.length-1]+e[0])&&(n.data=Qn(t+e[0]))}n=r}r=t.nextNode()}},rr=function(e){let t=w?w(e):null;return typeof t!=`string`||Z(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==xe(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==C(e)||e.childNodes!==v(e)},ir=function(e){if(!C||typeof e!=`object`||!e)return null;try{let t=C(e);return typeof t==`number`?t:null}catch{return null}},ar=function(e){return ir(e)===N.documentFragment},or=function(e){return ir(e)!==null};function $(e,n,r){e.length!==0&&b(e,e=>{e.call(t,n,r,Cn)})}let sr=function(e,t){let n=!!ct[t],r=!!ot[t];return!n&&!r&&!st[t]||Ce(e)!==X?!1:n?e.hasChildNodes():or(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&O($e,e.textContent)},cr=function(e,t,n){return!!(G&&n===N.element&&e.hasChildNodes()&&!or(e.firstElementChild)&&O($e,e.textContent)&&O($e,e.innerHTML)||G&&n===N.element&&sr(e,t)||n===N.processingInstruction||G&&n===N.comment&&O(tt,e.data))},lr=function(e,t){return e instanceof RegExp?O(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},ur=function(e,t,n){if(!Rt[t]&&gr(t)&&lr(H.tagNameCheck,t))return!1;if(en&&!Y[t]&&!Y[S(t)]){let t=y(e),r=v(e);if(r&&t){let i=r.length;for(let a=i-1;a>=0;--a){let i=e===n?p(r[a],!0):r[a];t.insertBefore(i,ne(e))}}}return Q(e),!0},dr=function(e,t,n,r){return e.length===0?t:t===n||t===r?Te(t):t},fr=function(e,t){return e===t||y(e)!==null?!1:(tn&&zn(e),qn(e),!0)},pr=function(e,n){if(Kn(e),$(z.beforeSanitizeElements,e,null),fr(e,n))return!0;if(rr(e))return Q(e),!0;let r=Z(A(e)),i=D(e);if(B=dr(z.uponSanitizeElement,B,It,Gt),$(z.uponSanitizeElement,e,{tagName:r,allowedTags:B}),fr(e,n))return!0;if(cr(e,r,i))return Q(e),!0;if((Rt[r]||!(U.tagCheck instanceof Function&&U.tagCheck(r))&&!B[r])&&ur(e,r,n))return!0;if(i===N.element&&!Nn(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&O(nt,e.innerHTML))return Q(e),!0;if(W&&i===N.text){let n=e.textContent,r=Qn(n);n!==r&&(ae(t.removed,{element:e.cloneNode()}),e.textContent=r)}return $(z.afterSanitizeElements,e,null),fr(e,n)},mr=function(e,t,r){if(zt[t]||Jn(t,e)||Zt&&(t===`id`||t===`name`)&&(r in n||r in Tn))return!1;let i=V[t]||U.attributeCheck instanceof Function&&U.attributeCheck(t,e);if(Vt&&O(At,t)||Bt&&O(jt,t))return!0;if(!i)return gr(e)&&lr(H.tagNameCheck,e)&&lr(H.attributeNameCheck,t,e)||t===`is`&&H.allowCustomizedBuiltInElements&&lr(H.tagNameCheck,r);if(sn[t])return!0;let a=_e(r,Nt,``);return O(Ft,a)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&ve(r,`data:`)===0&&an[e]||Ht&&!O(Mt,a)?!0:!r},hr=j({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),gr=function(e){return!hr[S(e)]&&O(Pt,e)},_r=function(e,t,n,r){if(F&&typeof u==`object`&&typeof u.getAttributeType==`function`&&!n)switch(u.getAttributeType(e,t)){case`TrustedHTML`:return _t(r);case`TrustedScriptURL`:return yt(r)}return r},vr=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!rr(e)||(Q(e),!1)}catch{return In(t,e),!1}},yr=function(e,t){return G&&O(it,t)?!0:S(e)===`attributename`&&ve(t,`href`)!==-1},br=function(e,n){if($(z.beforeSanitizeAttributes,e,null),fr(e,n))return;let r=mt(e);if(!r||rr(e))return;V=dr(z.uponSanitizeAttribute,V,Lt,Kt);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:V,forceKeepAttr:void 0},a=r.length,o=Z(A(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=Z(s),d=l,f=s===`value`?d:ye(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,$(z.uponSanitizeAttribute,e,i),f=i.attrValue,Qt&&(u===`id`||u===`name`)&&ve(f,$t)!==0&&(In(s,e,n),f=$t+f,p=!0),yr(s,f)?In(s,e,n):i.forceKeepAttr||(i.keepAttr?!Ut&&O(rt,f)?In(s,e,n):(W&&(f=Qn(f)),mr(o,u,f)?(f=_r(o,u,c,f),f!==d&&vr(e,s,c,f)&&p&&ie(t.removed)):In(s,e,n)):In(s,e,n))}$(z.afterSanitizeAttributes,e,null),fr(e,n)},xr=function(e,t){pr(e,t),br(e,t),ar(e.content)&&Sr(e.content)},Sr=function(e){let t=null,n=Zn(e);for($(z.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if($(z.uponSanitizeShadowNode,t,null),xr(t,e),D(t)===N.element){let e=be(t);ar(e)&&(Cr(e),Sr(e))}W&&nr(e),$(z.afterSanitizeShadowDOM,e,null)},Cr=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){Sr(e.shadow);continue}let n=e.node,r=D(n)===N.element,i=v(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=w?w(n):null;if(typeof e==`string`&&Z(e)===`template`){let e=n.content;ar(e)&&t.push({node:e,shadow:null})}}if(r){let e=be(n);ar(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},wr=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(fn=!e,fn&&(e=`<!-->`),typeof e!=`string`&&!or(e)&&(e=Ee(e),typeof e!=`string`))throw k(`dirty is not a string, aborting`);if(!t.isSupported)return e;Wt?(B=Gt,V=Kt):Dn(n),wn=Cn,t.removed=[];let c=tn&&typeof e!=`string`&&or(e),l=[],u=q,d=J;if(c){Yn(e),l=Bn(e);let t=A(e);if(typeof t==`string`){let n=Z(t);if(!B[n]||Rt[n])throw Un(e,l),k(`root node is forbidden and cannot be sanitized in-place`)}if(rr(e))throw Un(e,l),k(`root node is clobbered and cannot be sanitized in-place`);q=ce(),J=fe()}else if(or(e))i=Xn(`<!---->`),a=i.ownerDocument.importNode(e,!0),a.nodeType===N.element&&a.nodeName===`BODY`||a.nodeName===`HTML`?i=a:i.appendChild(a),Cr(i);else{if(!Jt&&!W&&!K&&e.indexOf(`<`)===-1)return vt(e);if(i=Xn(e),!i)return Jt?null:Xt?I:``}i&&qt&&Q(i.firstChild);let f=c?e:i;try{c&&Cr(e);let t=Zn(f);for(;o=t.nextNode();)xr(o,f);c&&Wn(e,l)}catch(t){throw c&&Un(e,l),t}finally{q=u,J=d}if(c){if(Hn(e,l))throw k(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return W&&$n(e),e}if(Jt){if(W&&$n(i),Yt)for(s=wt.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(V.shadowroot||V.shadowrootmode)&&(s=Et.call(r,s,!0)),s}W&&nr(i);let p=K?i.outerHTML:i.innerHTML;return K&&B[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&O(Ze,i.ownerDocument.doctype.name)&&(p=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+p),vt(p)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=wn,i=B,a=V,o=t.removed;wn=null;try{return wr(e,n)}finally{wn=r,r&&(Wt||Dn(r),B=i,V=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};Dn(e),Wt=!0,Gt=B,Kt=V},t.clearConfig=function(){Cn=null,Wt=!1,Gt=null,Kt=null,F=L,I=``},t.isValidAttribute=function(e,t,n){Cn||Dn({});let r=Z(e),i=Z(t);return typeof n==`string`&&(yr(t,n)||!Ut&&O(rt,n))?!1:mr(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&T(z,e)&&ae(z[e],t)},t.removeHook=function(e,t){if(T(z,e)){if(t!==void 0){let n=re(z[e],t);return n===-1?void 0:se(z[e],n,1)[0]}return ie(z[e])}},t.removeHooks=function(e){T(z,e)&&(z[e]=[])},t.removeAllHooks=function(){z=dt()},t}var mt=pt(),F=[`Januari`,`Februari`,`Maret`,`April`,`Mei`,`Juni`,`Juli`,`Agustus`,`September`,`Oktober`,`November`,`Desember`];function I(e){let t=/^(\d{4})-(\d{2})-(\d{2})/.exec(e||``);if(!t)return`-`;let[,n,r,i]=t;return`${Number(i)} ${F[Number(r)-1]} ${n}`}function L(e){let t=/^(\d{4})-(\d{2})-(\d{2})/.exec(e||``);if(!t)return`-`;let n=[`Jan`,`Feb`,`Mar`,`Apr`,`Mei`,`Jun`,`Jul`,`Agu`,`Sep`,`Okt`,`Nov`,`Des`],[,r,i,a]=t;return`${a}-${n[Number(i)-1]}-${r.slice(-2)}`}function ht(e){return[``,`satu`,`dua`,`tiga`,`empat`,`lima`,`enam`,`tujuh`,`delapan`,`sembilan`,`sepuluh`][e]||String(e||`-`)}function R(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function gt(e){if(!e)return`-`;let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?e:n.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})}function _t(e){if(!e)return new Date().toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`});let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?e:n.toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`})}function vt(e,t){if(!e&&!t)return`-`;let n=e=>{let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?null:n},r=n(e),i=n(t);if(r&&i){if(r.getMonth()===i.getMonth()&&r.getFullYear()===i.getFullYear()){let e=i.toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`});return r.getDate()===i.getDate()?`${r.getDate()} ${e}`:`${r.getDate()} - ${i.getDate()} ${e}`}return`${r.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})} - ${i.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})}`}let a=r||i;return a?a.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`}):`-`}function yt(t){let n=Number(t.jumlah_satuan)||0,r=t.satuan||`Hari`,i=Number(t.persentase??100),a=Number(t.besaran)||0;if(t.mata_uang===`USD`){let o=Number(t.kurs)||0;return`${n} ${r}  x  ${i}%  x  $ ${e(a)}  x  Kurs ${e(o)}`}return`${n} ${r}  x  ${i}%  x  Rp ${e(a)}`}function bt(e,{scalars:t={},blocks:n={}}={}){if(!e)return``;let r=String(e);return Object.entries(n).forEach(([e,t])=>{let n=`\\{\\{\\s*${e}\\s*\\}\\}`,i=RegExp(`<p[^>]*>\\s*${n}\\s*<\\/p>`,`gi`),a=new RegExp(n,`gi`);r=r.replace(i,t||``),r=r.replace(a,t||``)}),Object.entries(t).forEach(([e,t])=>{let n=RegExp(`\\{\\{\\s*${e}\\s*\\}\\}`,`gi`);r=r.replace(n,R(t??`-`))}),mt.sanitize(r,{ADD_TAGS:[`colgroup`,`col`],ADD_ATTR:[`style`,`class`,`colspan`,`rowspan`,`align`,`valign`,`width`,`height`,`data-align`,`data-text-box`,`data-width`,`data-border`,`data-bg`,`data-padding`,`data-tpl-frame`]})}function xt({suratTugas:e={},pegawaiList:t=[],nomorST:n=`-`,tanggalSurat:r=`-`,tanggalBerangkat:i=`-`,tanggalKembali:a=`-`,tujuanPerjalanan:o=`-`,tahunAnggaran:s=`-`,kapusNama:c=null,kapusNip:l=null}){let u=a&&a!==`-`&&a!==i?`${i} s.d. ${a}`:i,d=`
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
        <td style="border:1px solid #0f172a;padding:6px;">${R(e.nama||`-`)}<br/>NIP. ${R(e.nip||`-`)}</td>
        <td style="border:1px solid #0f172a;padding:6px;">${R(e.pangkat||`-`)} / ${R(e.golongan||`-`)}</td>
        <td style="border:1px solid #0f172a;padding:6px;">${R(e.jabatan||`-`)}</td>
      </tr>
    `).join(``):`<tr><td colspan="4" style="border:1px solid #0f172a;padding:8px;text-align:center;">Belum ada data personel.</td></tr>`}</tbody>
    </table>
  `;return{scalars:{nomor_st:n||`-`,tanggal_surat:r||`-`,tahun_anggaran:s||`-`,perihal:e.perihal_nota||`-`,perihal_bawah:e.perihal_bawah||e.perihal_nota||`-`,jenis_sumber:e.sumber_asal===`INTERNAL`?`Nota Dinas`:`Undangan`,pengirim_nota:e.pengirim_nota||`-`,nomor_nota:e.nomor_nota||`-`,tanggal_nota:I(e.tanggal_nota),tujuan:o||`-`,tanggal_berangkat:i||`-`,tanggal_kembali:a||`-`,rentang_tanggal:u||`-`,durasi_hari:e.durasi_hari||`-`,kapus_nama:c||`..............................`,kapus_nip:l||`..............................`},blocks:{tabel_pegawai:d}}}function St({suratTugas:e={},pegawaiList:t=[],nomorST:n=`-`,nomorSPD:r=`-`,tanggalSurat:i=`-`,tanggalBerangkat:a=`-`,tanggalKembali:o=`-`,tujuanPerjalanan:s=`-`,tahunAnggaran:c=`-`,ppkNama:l=`-`,ppkNip:u=`-`}){let d=t[0]||{nama:`-`,nip:`-`,pangkat:`-`,golongan:`-`,jabatan:`-`},f=t.length>1,p=t.slice(1),m=f?`${d.nama}, dkk`:d.nama||`-`,ee=f?`Terlampir`:`NIP. ${d.nip||`-`}`,te=f?`Terlampir`:`${d.pangkat||`-`} (Gol. ${d.golongan||`-`})`,h=f?`Terlampir`:`${d.jabatan||`-`} / Pusat Pendidikan dan Pelatihan`,g=f?`Terlampir`:`Tingkat ${e.tingkat_biaya_kode||`-`}`,_=`${s||`-`}${e.no_setneg?` (Izin Setneg No: ${e.no_setneg})`:``}`,ne=`${e.durasi_hari||`-`} (${ht(Number(e.durasi_hari))}) hari`,v=p.length>0?p.map((e,t)=>`<p style="margin:0;">${t+1}. ${R(e.nama)}</p>`).join(``):`<p style="margin:0;">1.<br/>2.<br/>3.<br/>4.<br/>5.</p>`,y=`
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
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;font-weight:bold;text-transform:uppercase;">${R(l)}</td>
        </tr>
        <tr>
          <td rowspan="2" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">2</td>
          <td rowspan="2" style="border:1px solid #0f172a;padding:6px;">Nama/NIP Pegawai yang melaksanakan perjalanan dinas</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${R(m)}</td>
        </tr>
        <tr>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${R(ee)}</td>
        </tr>
        <tr>
          <td rowspan="3" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">3</td>
          <td style="border:1px solid #0f172a;padding:6px;">a. Pangkat dan Golongan</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${R(te)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">b. Jabatan/Instansi</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${R(h)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">c. Tingkat Biaya Perjalanan Dinas</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${R(g)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">4</td>
          <td style="border:1px solid #0f172a;padding:6px;">Maksud Perjalanan Dinas</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${R(e.perihal_nota||`-`)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">5</td>
          <td style="border:1px solid #0f172a;padding:6px;">Alat angkutan yang dipergunakan</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${R(e.jenis_angkutan_nama||`-`)}</td>
        </tr>
        <tr>
          <td rowspan="2" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">6</td>
          <td style="border:1px solid #0f172a;padding:6px;">a. Tempat berangkat</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${R(e.tempat_berangkat||`-`)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">b. Tempat tujuan</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${R(_)}</td>
        </tr>
        <tr>
          <td rowspan="3" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">7</td>
          <td style="border:1px solid #0f172a;padding:6px;">a. Lamanya Perjalanan Dinas</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">a. ${R(ne)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">b. Tanggal Berangkat</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">b. ${R(a)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">c. Tanggal harus kembali/tiba di tempat baru *)</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">c. ${R(o)}</td>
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
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">a. Pusat Pendidikan dan Pelatihan<br/>b. DIPA Pusdiklat Kemlu Tahun Anggaran ${R(c)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">10</td>
          <td style="border:1px solid #0f172a;padding:6px;">Keterangan lain-lain</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">Surat Tugas No. ${R(n)} tanggal ${R(i)}</td>
        </tr>
      </tbody>
    </table>
  `;return{scalars:{nomor_spd:r||`-`,nomor_st:n||`-`,tanggal_surat:i||`-`,tahun_anggaran:c||`-`,ppk_nama:l||`-`,ppk_nip:u||`-`,pegawai_utama_nama:m,pegawai_utama_nip:ee,pegawai_utama_pangkat_golongan:te,pegawai_utama_jabatan:h,tingkat_biaya:g,perihal:e.perihal_nota||`-`,perihal_bawah:e.perihal_bawah||e.perihal_nota||`-`,jenis_angkutan:e.jenis_angkutan_nama||`-`,tempat_berangkat:e.tempat_berangkat||`-`,tujuan_lengkap:_,durasi_hari_terbilang:ne,tanggal_berangkat:a||`-`,tanggal_kembali:o||`-`},blocks:{daftar_pengikut:v,tabel_spd:y}}}function Ct({suratTugas:e={},pegawaiList:t=[],nomorST:n=`-`,nomorSPD:r=`-`,tanggalSurat:i=`-`,tanggalSuratRaw:a=null,tanggalBerangkat:o=`-`,tanggalKembali:s=`-`,tujuanPerjalanan:c=`-`,ppkNama:l=`-`,ppkNip:u=`-`}){let d=s&&s!==`-`&&s!==o?`${o} s.d ${s}`:o,f=String(n).toLowerCase().startsWith(`surat tugas`)?`${n} tanggal ${i}`:`Surat Tugas No. ${n} tanggal ${i}`,p=`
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
      <tbody>${t.length>0?t.map((t,n)=>{let r=n===0,i=t.pangkat&&t.golongan?`${t.pangkat} / ${t.golongan}`:t.pangkat||t.golongan||`-`;return`
        <tr>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${n+1}</td>
          <td style="border:1px solid #000;padding:5px;text-align:left;">
            <div>${R(t.nama||`-`)}</div>
            <div>NIP. ${R(t.nip||`-`)}</div>
            <div>${R(t.jabatan||`-`)}</div>
            <div>${R(i)}</div>
          </td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${R(r?e.tempat_berangkat||`-`:`idem`)}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${R(r?e.tingkat_biaya_kode||`-`:`idem`)}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${R(r?e.jenis_angkutan_nama||`-`:`idem`)}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${R(r?f:`idem`)}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;white-space:nowrap;">${R(r?L(a):`idem`)}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;white-space:nowrap;">${R(L(e.tanggal_berangkat))}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;white-space:nowrap;">${R(L(e.tanggal_kembali))}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${R(e.durasi_hari||`-`)} Hari</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;"></td>
        </tr>
      `}).join(``):`<tr><td colspan="11" style="border:1px solid #000;padding:8px;text-align:center;">Belum ada data personel.</td></tr>`}</tbody>
    </table>
  `;return{scalars:{nomor_spd:r||`-`,nomor_st:n||`-`,tanggal_surat:i||`-`,perihal:e.perihal_nota||`-`,perihal_bawah:e.perihal_bawah||e.perihal_nota||`-`,rentang_tanggal:d||`-`,tujuan:c||`-`,ppk_nama:l||`-`,ppk_nip:u||`-`},blocks:{tabel_lampiran_spd:p}}}function wt({suratTugas:e={},pegawai:t=null,tanggalBerangkat:n=`-`,tanggalKembali:r=`-`,tujuanPerjalanan:i=`-`,ppkNama:a=`-`,ppkNip:o=`-`}){let s=e.is_multi_trip&&Array.isArray(e.rute_perjalanan)&&e.rute_perjalanan.length>0?e.rute_perjalanan:null,c=e.tempat_berangkat||`-`,l=s&&s[0]?.tujuan||i,u=s&&s[0]?.tanggal_berangkat?I(s[0].tanggal_berangkat):n,d=`
    <div style="margin-top:26px;text-align:center;">
      <p style="margin:0;">( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )</p>
      <p style="margin:2px 0 0;">NIP. ____________________</p>
    </div>
  `,f=[`II`,`III`,`IV`,`V`].map((e,t)=>{let a=s?s[t]:t===0?{tujuan:i,tanggal_berangkat:null,tanggal_kembali:null}:null,o=s?s[t+1]:null,l=a?a.tujuan||i:`____________________`,u=a?s?I(a.tanggal_berangkat):n:`______________`,f=a?a.tujuan||i:`______________`,p=a?o&&o.tujuan||c:`_____________________`,m=a?s?I(o?.tanggal_berangkat||a.tanggal_kembali):r:`______________`;return`
      <tr>
        <td style="border:1px solid #000;padding:6px;text-align:center;vertical-align:top;">${e}</td>
        <td style="border:1px solid #000;padding:6px;vertical-align:top;">
          <div>Tiba di : ${R(l)}</div>
          <div>Pada tanggal : ${R(u)}</div>
          <div>Kepala : ____________________</div>
          ${d}
        </td>
        <td style="border:1px solid #000;padding:6px;vertical-align:top;">
          <div>Berangkat dari : ${R(f)}</div>
          <div>Ke : ${R(p)}</div>
          <div>Pada tanggal : ${R(m)}</div>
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
            ${R(t?.nama||``)}
          </td>
          <td style="border:1px solid #000;padding:6px;vertical-align:top;">
            <div>I. Berangkat dari : ${R(c)}</div>
            <div>Ke : ${R(l)}</div>
            <div>Pada tanggal : ${R(u)}</div>
            <div style="margin-top:8px;text-align:center;">Pejabat Pembuat Komitmen</div>
            <div style="height:36px;"></div>
            <div style="text-align:center;font-weight:bold;text-decoration:underline;">${R(a)}</div>
            <div style="text-align:center;">NIP. ${R(o)}</div>
          </td>
        </tr>
        ${f}
        <tr>
          <td style="border:1px solid #000;padding:6px;text-align:center;vertical-align:top;">VI</td>
          <td style="border:1px solid #000;padding:6px;vertical-align:top;">
            <div>Tiba di : ${R(c)}</div>
            <div>Pada tanggal : ${R(r)}</div>
            <div style="margin-top:10px;text-align:center;">Pejabat Pembuat Komitmen</div>
            <div style="height:32px;"></div>
            <div style="text-align:center;font-weight:bold;text-decoration:underline;">${R(a)}</div>
            <div style="text-align:center;">NIP. ${R(o)}</div>
          </td>
          <td style="border:1px solid #000;padding:6px;vertical-align:top;">
            <div>Telah diperiksa dengan keterangan bahwa perjalanan tersebut atas perintahnya dan semata-mata untuk kepentingan jabatan dalam waktu yang sesingkat-singkatnya.</div>
            <div style="margin-top:8px;text-align:center;">Pejabat Pembuat Komitmen</div>
            <div style="height:28px;"></div>
            <div style="text-align:center;font-weight:bold;text-decoration:underline;">${R(a)}</div>
            <div style="text-align:center;">NIP. ${R(o)}</div>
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
  `;return{scalars:{pegawai_nama:t?.nama||`-`,pegawai_nip:t?.nip||`-`,tempat_berangkat:c,tujuan:i||`-`,tanggal_berangkat:n||`-`,tanggal_kembali:r||`-`,ppk_nama:a||`-`,ppk_nip:o||`-`},blocks:{tabel_visum:p}}}function Tt({suratTugas:r={},peserta:i={},nomorSPD:a=`-`,ppkNama:o=`-`,ppkNip:s=`-`,bendaharaNama:c=null,bendaharaNip:l=null}){let u=Array.isArray(i.rpd_items)?i.rpd_items:[],d=u.length>0?u.reduce((e,t)=>e+(Number(t.jumlah)||n(t)),0):Number(i.rpd_total)||0,f=i.rpd_telah_dibayar!==null&&i.rpd_telah_dibayar!==void 0?Number(i.rpd_telah_dibayar):d,p=d-f,m=r.tanggal_rpd||r.tanggal_surat||r.tanggal_berangkat,ee=`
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
          <td style="border-left:1px solid #000;border-right:1px solid #000;padding:5px;vertical-align:top;">${R(t.uraian||t.jenis||`-`)}</td>
          <td style="border-left:1px solid #000;border-right:1px solid #000;padding:5px;font-family:monospace;font-size:10px;vertical-align:top;">${R(yt(t))}</td>
          <td style="border-left:1px solid #000;border-right:1px solid #000;padding:5px;font-family:monospace;vertical-align:top;">
            <div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${R(e(i))}</span></div>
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
            <div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${R(e(d))}</span></div>
          </td>
        </tr>
        <tr>
          <td colspan="4" style="border:1px solid #000;padding:6px;">
            <strong>Terbilang :</strong> <em><strong>${R(t(d))}</strong></em>
          </td>
        </tr>
      </tbody>
    </table>
  `;return{scalars:{nomor_spd:a||r.nomor_spd||`[Belum diisi TU]`,tanggal_rpd:gt(m),peserta_nama:i.nama||`-`,peserta_nip:i.nip||`-`,rpd_total:e(d),rpd_terbilang:t(d),rpd_telah_dibayar:e(f),rpd_sisa:e(p),bendahara_nama:c||`........................................`,bendahara_nip:l||`-`,ppk_nama:o||`-`,ppk_nip:s||`-`},blocks:{tabel_rincian_biaya:ee}}}function Et({suratTugas:t={},pegawaiList:r=[],tujuanPerjalanan:i=`-`,ppkNama:a=`-`,ppkNip:o=`-`,bendaharaNama:s=null,bendaharaNip:c=null}){let l=t.tanggal_rpd||t.tanggal_surat||t.tanggal_berangkat,u=r.map(e=>{let t=(Array.isArray(e.rpd_items)&&e.rpd_items.length>0?e.rpd_items:[{jenis:`-`,jumlah_satuan:``,besaran:0,jumlah:0,persentase:100}]).map(e=>{let t=Number(e.jumlah)||n(e),r=e.mata_uang===`USD`?Math.round((Number(e.besaran)||0)*(Number(e.kurs)||1)):Number(e.besaran)||0;return{...e,besaran_idr:r,jumlah_idr:t}});return{peg:e,items:t,total:t.reduce((e,t)=>e+t.jumlah_idr,0)}}),d=u.reduce((e,t)=>e+t.total,0),f=`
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
            <div style="font-weight:600;">${R(t.nama||`-`)}</div>
            <div>NIP. ${R(t.nip||`-`)}</div>
            <div>${R(t.jabatan||`-`)}</div>
            <div>${R([t.pangkat,t.golongan].filter(Boolean).join(`/ `)||`-`)}</div>
          </td>
        `:``}
        <td style="${s}padding:4px;">${R(a.jenis||a.uraian||`-`)}</td>
        <td style="${s}padding:4px;text-align:center;font-family:monospace;">${R(a.jumlah_satuan||``)}</td>
        <td style="${s}padding:4px;font-family:monospace;">
          ${a.besaran_idr>0?`<div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${R(e(a.besaran_idr))}</span></div>`:``}
        </td>
        <td style="${s}padding:4px;font-family:monospace;">
          ${a.jumlah_idr>0?`<div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${R(e(a.jumlah_idr))}</span></div>`:``}
        </td>
        <td style="${s}padding:4px;text-align:center;font-family:monospace;">${a.jumlah_idr>0?`${R(a.persentase??100)}%`:``}</td>
        ${o===0?`
          <td rowspan="${n.length}" style="border:1px solid #000;padding:5px;vertical-align:middle;font-family:monospace;font-weight:600;">
            <div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${R(e(r))}</span></div>
          </td>
          <td rowspan="${n.length}" style="border:1px solid #000;padding:5px;text-align:center;vertical-align:top;">
            <div style="font-weight:500;">${R(t.nama_rekening||t.nama||`-`)}</div>
            <div style="font-family:monospace;">${R(t.no_rekening||`-`)}</div>
            <div style="text-transform:uppercase;">${R(t.kode_bank||`-`)}</div>
          </td>
        `:``}
      </tr>
    `}).join(``)).join(``)}
        <tr style="background:#e2e8f0;font-weight:bold;">
          <td colspan="7" style="border:1px solid #000;padding:6px;text-align:center;text-transform:uppercase;">TOTAL</td>
          <td style="border:1px solid #000;padding:6px;font-family:monospace;">
            <div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${R(e(d))}</span></div>
          </td>
          <td style="border:1px solid #000;"></td>
        </tr>
      </tbody>
    </table>
  `;return{scalars:{perihal:t.perihal_nota||`-`,perihal_bawah:t.perihal_bawah||t.perihal_nota||`-`,tujuan:i||`-`,rentang_tanggal_ringkas:vt(t.tanggal_berangkat,t.tanggal_kembali),bulan_tahun_dokumen:_t(l),grand_total:e(d),ppk_nama:a||`-`,ppk_nip:o||`-`,bendahara_nama:s||`........................................`,bendahara_nip:c||`-`},blocks:{tabel_nominatif:f}}}function z({suratTugas:e={},pegawai:t={}}){let n=[e.tempat_tujuan,e.kategori_perjalanan===`LUAR_NEGERI`?e.negara_tujuan:null].filter(Boolean).join(`, `)||`-`,r=`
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
            <td style="border:1px solid #000;padding:6px;">${R(e)}</td>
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
  `;return{scalars:{pegawai_nama:t.nama||`-`,pegawai_nip:t.nip||`-`,pegawai_pangkat:t.pangkat||`-`,pegawai_golongan:t.golongan||`-`,pegawai_jabatan:t.jabatan||`-`,pegawai_unit_kerja:t.unit_kerja||`-`,nomor_st:e.nomor_st||`-`,nomor_spd:e.nomor_spd||`-`,perihal:e.perihal_nota||`-`,perihal_bawah:e.perihal_bawah||e.perihal_nota||`-`,tujuan:n,tanggal_berangkat:gt(e.tanggal_berangkat),tanggal_kembali:gt(e.tanggal_kembali),ppk_nama:e.ppk_nama_snapshot||`..............................`,ppk_nip:e.ppk_nip_snapshot||`____________________`},blocks:{tabel_pengeluaran_riil:r}}}function Dt(e){let t={perihal_nota:`Rapat Koordinasi Kurikulum Pendidikan dan Pelatihan Diplomatik Tahun 2026`,sumber_asal:`INTERNAL`,pengirim_nota:`Sekretariat Pusat Pendidikan dan Pelatihan`,nomor_nota:`ND-0124/PD/04/2026/11`,tanggal_nota:`2026-04-10`,nomor_st:`ST/0089/PD/04/2026/11`,nomor_spd:`SPD/0089/PD/04/2026/11`,tanggal_surat:`2026-04-12`,tanggal_rpd:`2026-04-12`,tanggal_berangkat:`2026-04-15`,tanggal_kembali:`2026-04-17`,durasi_hari:3,tempat_berangkat:`Jakarta`,tempat_tujuan:`Bandung`,kategori_perjalanan:`DALAM_NEGERI`,tingkat_biaya_kode:`C`,jenis_angkutan_nama:`Kereta Api / Kendaraan Dinas`,ppk_nama_snapshot:`Drs. Hendra Wijaya, M.Si.`,ppk_nip_snapshot:`197504122000031002`},n=[{id:1,nama:`Budi Santoso, S.Sos., M.A.`,nip:`198205142008011005`,pangkat:`Pembina`,golongan:`IV/a`,jabatan:`Analis Kebijakan Ahli Madya`,unit_kerja:`Pusat Pendidikan dan Pelatihan`,nama_rekening:`Budi Santoso`,no_rekening:`1234567890`,kode_bank:`BNI`,rpd_items:[{uraian:`Uang Harian (Bandung)`,jenis:`Uang Harian`,jumlah_satuan:3,satuan:`Hari`,persentase:100,besaran:43e4,mata_uang:`IDR`,jumlah:129e4},{uraian:`Biaya Penginapan`,jenis:`Penginapan`,jumlah_satuan:2,satuan:`Malam`,persentase:100,besaran:95e4,mata_uang:`IDR`,jumlah:19e5}],rpd_total:319e4,rpd_telah_dibayar:319e4},{id:2,nama:`Siti Rahmawati, S.IP.`,nip:`199008212015032004`,pangkat:`Penata`,golongan:`III/c`,jabatan:`Pranata Humas Ahli Muda`,unit_kerja:`Pusat Pendidikan dan Pelatihan`,nama_rekening:`Siti Rahmawati`,no_rekening:`0987654321`,kode_bank:`BRI`,rpd_items:[{uraian:`Uang Harian (Bandung)`,jenis:`Uang Harian`,jumlah_satuan:3,satuan:`Hari`,persentase:100,besaran:43e4,mata_uang:`IDR`,jumlah:129e4},{uraian:`Biaya Penginapan`,jenis:`Penginapan`,jumlah_satuan:2,satuan:`Malam`,persentase:100,besaran:75e4,mata_uang:`IDR`,jumlah:15e5}],rpd_total:279e4,rpd_telah_dibayar:279e4}],r={suratTugas:t,pegawaiList:n,nomorST:t.nomor_st,nomorSPD:t.nomor_spd,tanggalSurat:I(t.tanggal_surat),tanggalSuratRaw:t.tanggal_surat,tanggalBerangkat:I(t.tanggal_berangkat),tanggalKembali:I(t.tanggal_kembali),tujuanPerjalanan:t.tempat_tujuan,tahunAnggaran:`2026`,kapusNama:`Dr. Ahmad Fauzi, M.A.`,kapusNip:`196910051996031001`,ppkNama:t.ppk_nama_snapshot,ppkNip:t.ppk_nip_snapshot,bendaharaNama:`Rina Kusuma, S.E.`,bendaharaNip:`198603182010122003`};switch(e){case`surat_tugas`:return xt(r);case`spd`:return St(r);case`lampiran_spd`:return Ct(r);case`visum`:return wt({...r,pegawai:n[0]});case`rpd`:return Tt({...r,peserta:n[0]});case`nominatif`:return Et(r);case`pengeluaran_riil`:return z({suratTugas:t,pegawai:n[0]});default:return{scalars:{},blocks:{}}}}var Ot=`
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
`;export{Tt as a,xt as c,I as d,L as f,z as i,wt as l,Ct as n,Dt as o,ht as p,Et as r,St as s,Ot as t,bt as u};