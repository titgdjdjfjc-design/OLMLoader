// ==UserScript==
// @name         THIÊN TAI TÙ TỘI // GOD MODE v3.2 - MAX SECURE
// @namespace    https://dev.tiep.vn/
// @version      3.2
// @description  
// @author       Thiên Tai Tù Tội
// @match        https://olm.vn/*
// @match        https://*.olm.vn/*
// @run-at       document-start
// @grant        unsafeWindow
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// @connect      keyvault-vn.onrender.com
// @connect      olm.vn
// ==/UserScript==
/* ANTI-DUMP v3 MAX — code goc nguyen ven 100%. Cau hinh: AD_DBG=true|false */
;(function(){
'use strict';
var AD_DBG=true, killed=false, t1=null, t2=null;
var _k=[11,29,47,3,91,7,17,5,83,37,53,61,71,2,43,97,13,23,31,41];
function _dx(s){var o='';for(var i=0;i<s.length;i++)o+=String.fromCharCode(s.charCodeAt(i)^_k[i%_k.length]);return o;}
var SIG=new RegExp(_dx("\u005f\u0055\u0066\u00c9\u0015\u0027\u0045\u0044\u001a\u0059\u0072\u0072\u0003\u0022\u0066\u002e\u0049\u0052\u0063\u0064\u004a\u0045\u000f\u0050\u001e\u0044\u0044\u0057\u0016\u0059\u0076\u0075\u0012\u1eaa\u0065\u0041\u004f\u1edd\u003f\u0018\u003b\u003d\u013f\u004a\u1e99\u004a\u006d\u0044\u001d\u0071\u007c\u0010\u0003\u0057\u0066\u0031"));
function _N(f){try{return Function.prototype.toString.call(f).indexOf('[native code]')>=0;}catch(e){return false;}}
function _hooked(){var n=0,f=[Node.prototype.appendChild,Node.prototype.insertBefore,Node.prototype.replaceChild,Node.prototype.removeChild,document.createElement,document.createElementNS,document.write,window.eval,Function,Function.prototype.toString,Object.defineProperty,URL.createObjectURL,Blob,setTimeout,setInterval];
for(var i=0;i<f.length;i++){if(f[i]&&!_N(f[i]))n++;}
try{var d=Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype,'src');if(d&&d.set&&!_N(d.set))n++;}catch(e){}
try{var dt=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');if(dt&&dt.set&&!_N(dt.set))n++;}catch(e){}
return n>=2;}
var _DB=/^DUMP\s*\d*$/i,_DT=/(\bDUMPER\b|OLM\s*DUMP|AUTO\s*DUMP|PASSIVE\s*DUMP|dumped|olm_dump|__dump|captured\s*[:=]|Reqable|HttpCanary|PCAPdroid)/i;
function _dumper(){
try{var els=document.querySelectorAll('div,button,span,a,textarea,input');
for(var i=0;i<els.length;i++){var e=els[i],t=(e.textContent||'').trim();
if(t.length>0&&t.length<40&&_DB.test(t))return true;
if(t.length<140&&_DT.test(t))return true;
var id=e.id||'',cls=(e.className&&e.className.toString)?e.className.toString():'';
if(id.indexOf('olmd')===0||_DT.test(id)||_DT.test(cls))return true;
if((e.tagName==='TEXTAREA'||(e.tagName==='INPUT'&&e.type==='text'))&&(e.value||'').length>500&&SIG.test(e.value||'')){try{e.value='';}catch(_){}return true;}}
}catch(e){}return false;}
function _dbg(){if(!AD_DBG)return false;try{var a=performance.now();debugger;return(performance.now()-a)>100;}catch(e){return false;}}
function _rmUI(){
try{var all=document.querySelectorAll('*');
for(var i=0;i<all.length;i++){var e=all[i],cls='';
try{cls=(e.className&&e.className.toString)?e.className.toString():'';}catch(_){}
if(/(^|\s)tl-/.test(cls)){e.remove();continue;}
var id=e.id||'';
if(/^(fireBtn|tl-|olmd)/.test(id)){e.remove();continue;}
if(e.children&&e.children.length===0&&SIG.test(e.textContent||'')){var p=e.closest?e.closest('div'):e.parentNode;if(p&&p.tagName==='DIV')p.remove();else e.remove();}}
var ta=document.querySelectorAll('textarea,input[type=text]');
for(var j=0;j<ta.length;j++){if(SIG.test(ta[j].value||''))ta[j].value='';}
}catch(e){}}
function _rmSc(){
try{var ss=document.getElementsByTagName('script');
for(var i=0;i<ss.length;i++){var s=ss[i],c=s.textContent||'';
if(SIG.test(c)||/ANTI-DUMP/.test(c)){try{s.textContent=' ';s.innerHTML='';}catch(_){}s.remove();}}}catch(e){}}
function wipe(){if(killed)return;killed=true;
try{if(t1)clearTimeout(t1);if(t2)clearTimeout(t2);}catch(e){}
_rmUI();_rmSc();try{console.clear();}catch(e){}
setTimeout(function(){throw new Error('AD3');},0);}
function _tickF(){if(killed)return;
if(_hooked()||_dumper()||_dbg()){wipe();return;}
_rmSc();t1=setTimeout(_tickF,800);}
function _tickG(){if(killed)return;
if(_hooked()||_dumper()){wipe();return;}
t2=setTimeout(_tickG,1700);}
try{Object.defineProperty(window,'__ad3_hp',{configurable:false,get:function(){if(!killed)wipe();return 1;}});}catch(e){}
try{Object.defineProperty(window,'__ad3',{configurable:false,get:function(){return wipe;}});}catch(e){}
if(AD_DBG){setInterval(function(){try{debugger;}catch(e){}},250);}
setInterval(function(){try{console.clear();}catch(e){}},2500);
try{var _tr={};Object.defineProperty(_tr,'id',{configurable:true,get:function(){if(!killed)wipe();}});setInterval(function(){try{console.log(_tr);}catch(e){}},2200);}catch(e){}
_tickF();_tickG();setTimeout(_rmSc,2000);setInterval(_rmSc,500);
})();



(function() {
    'use strict';

    console.log("%c🚀 THIÊN TAI TÙ TỘI: GOD MODE v3.2 - MAX SECURE", "color: #fff; background: linear-gradient(90deg, #00f2fe, #4facfe); font-size: 16px; padding: 10px 20px; font-weight: bold; border-radius: 8px;");

    // ===== SECURE RUNTIME URL DECODE v3.2 MAX (anti source-leak + anti-forensic) =====
    // Tất cả links/domain được mã hoá XOR — không readable dưới dạng plain text trong source
    const _sxk = 0x2A;
    const _sds  = [66,94,94,90,89,16,5,5,65,79,83,92,75,95,70,94,7,92,68,4,69,68,88,79,68,78,79,88,4,73,69,71];
    const _szl  = [66,94,94,90,89,16,5,5,94,4,71,79,5,70,95,69,68,77,94,95,83,79,68,24,26];
    const _sep  = [5,75,90,67,5,92,79,88,67,76,83];   // "/api/verify" — decoded tại runtime
    const _sx   = (a) => a.map(c => String.fromCharCode(c ^ _sxk)).join('');
    const DOMAIN_SERVER = _sx(_sds);   // https://keyvault-vn.onrender.com
    const ZALO_LINK     = _sx(_szl);   // https://t.me/luongtuyen20
    const _SEC_EP       = _sx(_sep);   // endpoint path — không lộ trong source
    // ========== THÔNG BÁO CẬP NHẬT ==========
    // Thay đổi UPDATE_VERSION để popup xuất hiện lại cho tất cả user
    const UPDATE_VERSION = 'v3.2';
    const UPDATE_SEEN_KEY = `_tiep_upd_seen_${UPDATE_VERSION}`;
    
    // ========== BẢO MẬT NÂNG CAO v3.2 ==========
    let CURRENT_KEY = null;
    let KEY_STATUS = { valid: false, type: null, expires_at: null };
    let CHECK_INTERVAL = null;
    let _keyIntegrity = null; // Integrity seal chống tamper KEY_STATUS

    // ========== HỆ THỐNG GIAO DIỆN THEO CHỦ ĐỀ (THEME) ==========
    let CURRENT_THEME = localStorage.getItem('_tiep_theme') || 'default';

    function getThemeColors(theme) {
        const T = {
            default: {
                c1:'#60a5fa', c2:'#2563eb',
                bgOverlay:'rgba(5,10,30,0.96)', bgPanel:'rgba(8,16,42,0.97)',
                border:'rgba(37,99,235,0.3)', borderStrong:'rgba(59,130,246,0.5)',
                borderSubtle:'rgba(37,99,235,0.15)',
                headerBg:'linear-gradient(135deg,#0f2860,#1a3a8a)',
                glowColor:'rgba(37,99,235,0.45)', glowStrong:'rgba(96,165,250,0.75)',
                glowMid:'rgba(37,99,235,0.25)', glowSubtle:'rgba(37,99,235,0.1)',
                glowPulse:'rgba(37,99,235,0.6)',
                inputBorder:'rgba(59,130,246,0.45)', inputColor:'#93c5fd',
                floatGradient:'linear-gradient(135deg,#1d4ed8,#2563eb)',
                brandGradient:'linear-gradient(90deg,#60a5fa,#93c5fd,#60a5fa)',
                statusBorder:'rgba(37,99,235,0.25)', statusBg:'rgba(37,99,235,0.07)',
                panelInset:'rgba(37,99,235,0.1)',
                selectBorder:'rgba(37,99,235,0.25)', consoleBorder:'rgba(37,99,235,0.2)',
                fxCSS:'', panelExtra:'',
                themeLabel:'🔵 OLM Blue',
                previewBg:'linear-gradient(135deg,#0a1628,#1d4ed855)',
                previewBorder:'rgba(59,130,246,0.6)',
                previewText:'#60a5fa',
            },
            gray: {
                c1:'#e0e0e0', c2:'#a0a0a0',
                bgOverlay:'rgba(10,10,10,0.97)', bgPanel:'rgba(20,20,20,0.94)',
                border:'rgba(200,200,200,0.18)', borderStrong:'rgba(230,230,230,0.3)',
                borderSubtle:'rgba(170,170,170,0.1)',
                headerBg:'linear-gradient(135deg,rgba(120,120,120,0.12),rgba(60,60,60,0.05))',
                glowColor:'rgba(210,210,210,0.35)', glowStrong:'rgba(220,220,220,0.6)',
                glowMid:'rgba(200,200,200,0.2)', glowSubtle:'rgba(160,160,160,0.07)',
                glowPulse:'rgba(200,200,200,0.45)',
                inputBorder:'rgba(200,200,200,0.38)', inputColor:'#d8d8d8',
                floatGradient:'linear-gradient(135deg,#c0c0c0,#666)',
                brandGradient:'linear-gradient(90deg,#c0c0c0,#ffffff,#d0d0d0,#c0c0c0)',
                statusBorder:'rgba(160,160,160,0.2)', statusBg:'rgba(60,60,60,0.07)',
                panelInset:'rgba(200,200,200,0.07)',
                selectBorder:'rgba(190,190,190,0.2)', consoleBorder:'rgba(160,160,160,0.1)',
                fxCSS:`
                    #theme-fx-bar { height:2px; background:linear-gradient(90deg,transparent,rgba(255,255,255,0.08),rgba(255,255,255,0.55),rgba(255,255,255,0.08),transparent); background-size:300% 100%; animation:metalSweep 2.8s linear infinite; }
                    @keyframes metalSweep { 0%{background-position:100% 0} 100%{background-position:-200% 0} }
                    #panel { box-shadow: 0 0 60px rgba(0,0,0,0.85), 0 0 30px rgba(180,180,180,0.06), inset 0 1px 0 rgba(255,255,255,0.08); }
                    #tiep-lock-panel { box-shadow: 0 0 60px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.08); }
                `,
                panelExtra:'<div id="theme-fx-bar"></div>',
                themeLabel:'⚫ Xám Bạc',
                previewBg:'linear-gradient(135deg,#1a1a1a,#666)',
                previewBorder:'rgba(220,220,220,0.45)',
                previewText:'#e0e0e0',
            },
            pink: {
                c1:'#ff6eb4', c2:'#ff1493',
                bgOverlay:'rgba(18,4,14,0.97)', bgPanel:'rgba(26,4,18,0.93)',
                border:'rgba(255,110,180,0.2)', borderStrong:'rgba(255,110,180,0.38)',
                borderSubtle:'rgba(255,110,180,0.12)',
                headerBg:'linear-gradient(135deg,rgba(255,110,180,0.09),rgba(255,20,147,0.04))',
                glowColor:'rgba(255,110,180,0.45)', glowStrong:'rgba(255,110,180,0.75)',
                glowMid:'rgba(255,110,180,0.22)', glowSubtle:'rgba(255,20,147,0.07)',
                glowPulse:'rgba(255,110,180,0.55)',
                inputBorder:'rgba(255,110,180,0.42)', inputColor:'#ffb3d9',
                floatGradient:'linear-gradient(135deg,#ff6eb4,#ff1493)',
                brandGradient:'linear-gradient(90deg,#ff6eb4,#ffcce8,#ff1493,#ff6eb4)',
                statusBorder:'rgba(255,110,180,0.2)', statusBg:'rgba(255,20,147,0.05)',
                panelInset:'rgba(255,110,180,0.1)',
                selectBorder:'rgba(255,110,180,0.2)', consoleBorder:'rgba(255,110,180,0.12)',
                fxCSS:`
                    #panel { animation:sakuraPanelGlow 3s ease-in-out infinite; }
                    #tiep-lock-panel { animation:sakuraPanelGlow 3s ease-in-out infinite; }
                    @keyframes sakuraPanelGlow {
                        0%,100%{ box-shadow:0 0 60px rgba(0,0,0,0.8),0 0 25px rgba(255,110,180,0.1),inset 0 0 0 1px rgba(255,110,180,0.06); }
                        50%{ box-shadow:0 0 60px rgba(0,0,0,0.8),0 0 45px rgba(255,110,180,0.2),inset 0 0 0 1px rgba(255,110,180,0.12); }
                    }
                    .sakura-petal { position:absolute; pointer-events:none; border-radius:50% 0 50% 0; background:rgba(255,110,180,0.22); animation:sakuraDrift linear infinite; }
                    @keyframes sakuraDrift {
                        0%{transform:translateY(-10px) rotate(0deg);opacity:0.7}
                        100%{transform:translateY(420px) rotate(270deg);opacity:0}
                    }
                    #theme-fx-petals { position:absolute;top:0;left:0;right:0;height:100%;pointer-events:none;overflow:hidden;z-index:0;border-radius:16px; }
                `,
                panelExtra:`<div id="theme-fx-petals">
                    <div class="sakura-petal" style="width:7px;height:7px;left:8%;top:-10px;animation-duration:3.8s;animation-delay:0s;"></div>
                    <div class="sakura-petal" style="width:5px;height:5px;left:28%;top:-10px;animation-duration:5.1s;animation-delay:0.9s;"></div>
                    <div class="sakura-petal" style="width:8px;height:8px;left:55%;top:-10px;animation-duration:4.4s;animation-delay:1.7s;"></div>
                    <div class="sakura-petal" style="width:4px;height:4px;left:75%;top:-10px;animation-duration:3.2s;animation-delay:0.4s;"></div>
                    <div class="sakura-petal" style="width:6px;height:6px;left:92%;top:-10px;animation-duration:4.9s;animation-delay:2.1s;"></div>
                </div>`,
                themeLabel:'🌸 Hồng Sakura',
                previewBg:'linear-gradient(135deg,#1a0510,#ff6eb455)',
                previewBorder:'rgba(255,110,180,0.55)',
                previewText:'#ff6eb4',
            }
        };
        return T[theme] || T.default;
    }

    function getLockScreenStyles() {
        const tc = getThemeColors(CURRENT_THEME);
        return `
            @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&display=swap');

            /* ===== LOCK OVERLAY ===== */
            #tiep-lock-overlay {
                position: fixed; top: 0; left: 0;
                width: 100vw; height: 100vh;
                background: rgba(5,10,30,0.96);
                backdrop-filter: blur(16px);
                z-index: 2147483647;
                display: flex; align-items: center; justify-content: center;
                font-family: 'Rajdhani', sans-serif;
            }

            /* ===== LOCK PANEL: HORIZONTAL ===== */
            #tiep-lock-panel {
                width: 540px; max-width: 95vw;
                background: ${tc.bgPanel};
                border: 1px solid ${tc.borderStrong};
                border-radius: 16px;
                overflow: hidden;
                box-shadow: 0 0 60px rgba(0,0,0,0.9), 0 0 30px ${tc.glowColor};
                animation: tlFadeIn 0.3s ease;
                position: relative;
            }
            @keyframes tlFadeIn { from{opacity:0;transform:scale(0.95)}to{opacity:1;transform:scale(1)} }

            /* ===== HEADER ===== */
            #tl-header {
                padding: 14px 20px;
                background: ${tc.headerBg};
                border-bottom: 1px solid ${tc.border};
                display: flex; align-items: center; justify-content: space-between;
            }
            .tl-brand-name {
                font-family: 'Orbitron', sans-serif;
                font-size: 12px; font-weight: 700;
                background: ${tc.brandGradient}; background-size: 200%;
                -webkit-background-clip: text; -webkit-text-fill-color: transparent;
                animation: tlShimmer 3s linear infinite;
            }
            @keyframes tlShimmer { 100%{background-position:200% 50%} }
            .tl-header-tag {
                font-family: 'Share Tech Mono'; font-size: 9px;
                color: rgba(255,255,255,0.28); letter-spacing: 1px;
            }

            /* ===== BODY: 2 COLUMNS ===== */
            #tl-body {
                display: flex; flex-direction: row; min-height: 210px;
            }

            /* LEFT: branding */
            .tl-left-col {
                width: 150px; flex-shrink: 0;
                background: ${tc.panelInset};
                border-right: 1px solid ${tc.border};
                padding: 22px 14px;
                display: flex; flex-direction: column;
                align-items: center; justify-content: center; gap: 10px;
            }
            .tl-logo { font-size: 44px; line-height:1; filter: drop-shadow(0 0 12px ${tc.glowMid}); }
            .tl-left-title {
                font-family: 'Orbitron', sans-serif; font-size: 9px; font-weight: 700;
                color: ${tc.c1}; text-align: center; letter-spacing: 1.2px;
            }
            .tl-left-sub {
                font-size: 10px; color: rgba(255,255,255,0.3);
                text-align: center; line-height: 1.5; font-family: 'Share Tech Mono';
            }

            /* RIGHT: input area */
            .tl-right-col {
                flex: 1; padding: 20px;
                display: flex; flex-direction: column; gap: 10px;
            }
            .tl-subtitle {
                color: ${tc.c1}; font-size: 10px; font-weight: 700;
                font-family: 'Orbitron'; letter-spacing: 0.5px;
            }
            .tl-warning {
                color: #fbbf24; font-size: 11.5px;
                background: rgba(251,191,36,0.08);
                border: 1px solid rgba(251,191,36,0.2);
                padding: 7px 10px; border-radius: 8px; line-height: 1.4;
            }
            .tl-input {
                width: 100%; padding: 11px 14px;
                background: rgba(0,0,0,0.4);
                border: 1px solid ${tc.inputBorder};
                border-radius: 10px; color: ${tc.inputColor};
                font-family: 'Share Tech Mono'; font-size: 15px;
                text-align: center; transition: 0.2s;
                box-sizing: border-box; outline: none;
            }
            .tl-input:focus {
                border-color: ${tc.c1};
                box-shadow: 0 0 0 3px ${tc.glowMid};
            }
            .tl-btn {
                width: 100%; padding: 11px; border: none;
                border-radius: 10px; cursor: pointer;
                font-family: 'Orbitron'; font-size: 12.5px; font-weight: 700;
                transition: 0.2s; letter-spacing: 0.3px;
            }
            .tl-btn-unlock {
                background: ${tc.floatGradient}; color: #fff;
                box-shadow: 0 4px 16px ${tc.glowColor};
            }
            .tl-btn-unlock:hover {
                filter: brightness(1.12); transform: translateY(-1px);
                box-shadow: 0 6px 22px ${tc.glowStrong};
            }
            .tl-btn-vip {
                background: rgba(168,85,247,0.08);
                border: 1px solid rgba(168,85,247,0.35);
                color: #c084fc;
            }
            .tl-btn-vip:hover { background:rgba(168,85,247,0.18); border-color:rgba(168,85,247,0.6); }

            #error-msg {
                color: #f87171; font-size: 11.5px; display: none;
                font-family: 'Share Tech Mono';
                background: rgba(239,68,68,0.08);
                border: 1px solid rgba(239,68,68,0.2);
                padding: 8px 10px; border-radius: 8px; line-height: 1.4;
            }
            .tl-hwid {
                color: rgba(255,255,255,0.14); font-size: 9px;
                font-family: monospace; word-break: break-all;
                text-align: center; line-height: 1.5;
            }
            .tl-footer {
                font-size: 9.5px; color: rgba(255,255,255,0.12);
                font-family: 'Share Tech Mono'; line-height: 1.5; text-align: center;
            }
            ${tc.fxCSS}
        `;
    }
    function getMainUIStyles() {
        const tc = getThemeColors(CURRENT_THEME);
        return `
            @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&display=swap');

            /* ===== FLOAT BUTTON ===== */
            #floatBtn {
                position: fixed; bottom: 28px; right: 28px;
                width: 54px; height: 54px; border-radius: 50%;
                border: none; cursor: pointer; z-index: 10000;
                background: ${tc.floatGradient};
                box-shadow: 0 0 0 0 ${tc.glowStrong}, 0 0 20px ${tc.glowColor}, 0 4px 20px rgba(0,0,0,0.5);
                display: flex; align-items: center; justify-content: center;
                font-size: 22px; transition: transform 0.2s, box-shadow 0.2s;
                animation: pulseRing 2.5s ease-out infinite;
            }
            #floatBtn:hover { transform: scale(1.1) rotate(10deg); }
            @keyframes pulseRing {
                0%  { box-shadow: 0 0 0 0 ${tc.glowPulse}, 0 0 20px ${tc.glowColor}; }
                70% { box-shadow: 0 0 0 16px rgba(0,0,0,0), 0 0 20px ${tc.glowColor}; }
                100%{ box-shadow: 0 0 0 0 rgba(0,0,0,0), 0 0 20px ${tc.glowColor}; }
            }
            @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

            /* ===== MAIN PANEL ===== */
            #panel {
                position: fixed; top: 50%; left: 50%;
                transform: translate(-50%,-50%);
                width: 400px; max-width: 97vw;
                background: ${tc.bgPanel};
                backdrop-filter: blur(24px);
                border: 1px solid ${tc.border};
                border-radius: 16px;
                box-shadow: 0 20px 60px rgba(0,0,0,0.85), inset 0 0 0 1px ${tc.panelInset};
                z-index: 9999; overflow: hidden;
                font-family: 'Rajdhani', sans-serif;
            }
            #panel.hidden { display: none; }

            /* ===== HEADER ===== */
            #header {
                cursor: move; padding: 12px 15px;
                background: ${tc.headerBg};
                border-bottom: 1px solid ${tc.border};
                display: flex; align-items: center; justify-content: space-between;
                user-select: none;
            }
            .brand { display: flex; align-items: center; gap: 7px; }
            .brand-name {
                font-family: 'Orbitron'; font-size: 10.5px; font-weight: 700;
                background: ${tc.brandGradient}; background-size: 200%;
                -webkit-background-clip: text; -webkit-text-fill-color: transparent;
                animation: shimmer 3s linear infinite;
            }
            @keyframes shimmer { 100%{background-position:200% 50%} }
            .badge {
                font-family: 'Orbitron'; font-size: 7px; font-weight: 900;
                color: #fff; border-radius: 4px; padding: 3px 7px;
                background: rgba(255,255,255,0.14);
            }
            .badge.vip { background:linear-gradient(135deg,#a855f7,#6366f1); box-shadow:0 0 10px rgba(168,85,247,0.4); }
            .badge.unlimited { background:linear-gradient(135deg,#f59e0b,#ef4444); box-shadow:0 0 10px rgba(245,158,11,0.4); }

            .header-right { display: flex; align-items: center; gap: 5px; }
            .hdr-divider { width:1px; height:16px; background:rgba(255,255,255,0.1); display:inline-block; margin:0 1px; }
            #closeBtn, #settingsBtn {
                width: 28px; height: 28px; border-radius: 6px;
                border: 1px solid rgba(255,255,255,0.12);
                background: rgba(255,255,255,0.07);
                color: rgba(255,255,255,0.65);
                cursor: pointer; display: flex; align-items: center;
                justify-content: center; transition: 0.2s; font-size: 12px;
            }
            #closeBtn:hover { background:rgba(239,68,68,0.18); border-color:rgba(239,68,68,0.45); color:#f87171; }
            #settingsBtn:hover, #settingsBtn.active { background:${tc.glowSubtle}; border-color:${tc.borderStrong}; color:${tc.c1}; }

            /* ===== BODY: 2 COLUMNS ===== */
            #body { display: flex; flex-direction: row; }

            .panel-left {
                width: 55%; padding: 11px;
                border-right: 1px solid ${tc.borderSubtle};
                display: flex; flex-direction: column; gap: 4px;
                min-height: 185px;
            }
            .panel-right {
                flex: 1; padding: 11px;
                display: flex; flex-direction: column; gap: 9px;
            }

            /* Section title */
            .sect-title {
                font-size: 8.5px; font-weight: 700;
                color: rgba(255,255,255,0.28);
                text-transform: uppercase; font-family: 'Orbitron';
                letter-spacing: 1px; margin-bottom: 3px;
            }

            /* Status rows */
            .status-row {
                display: flex; align-items: center; gap: 5px;
                font-family: 'Share Tech Mono'; font-size: 10.5px;
                color: rgba(255,255,255,0.72); line-height: 1.65;
                flex-wrap: wrap;
            }

            /* Console */
            .console-wrap {
                flex: 1; min-height: 60px; max-height: 90px;
                overflow-y: auto;
                border: 1px solid ${tc.consoleBorder};
                border-radius: 8px; background: rgba(0,0,0,0.5);
                padding: 7px; font-family: 'Share Tech Mono';
                font-size: 10px; color: rgba(255,255,255,0.45);
                margin-top: 5px;
            }
            .log-line { margin-bottom: 2px; }
            .log-line.success { color: #34d399; }
            .log-line.error   { color: #f87171; }
            .log-line.warn    { color: #fbbf24; }
            .log-line.info    { color: ${tc.c1}; }

            /* Control groups (right col) */
            .ctrl-group { display: flex; flex-direction: column; gap: 4px; }
            .ctrl-label {
                font-size: 8px; font-weight: 700;
                color: rgba(255,255,255,0.3);
                text-transform: uppercase; font-family: 'Orbitron';
                letter-spacing: 0.8px;
            }
            .ctrl-row {
                display: flex; align-items: center; gap: 7px;
                background: ${tc.panelInset};
                border: 1px solid ${tc.selectBorder};
                border-radius: 8px; padding: 7px 10px;
            }
            .ctrl-row-icon { font-size: 14px; flex-shrink:0; width:18px; text-align:center; }

            select#modeSelect {
                flex: 1; background: transparent; border: none;
                color: #fff; font-family: 'Rajdhani'; font-size: 13px;
                font-weight: 600; outline: none; cursor: pointer; padding: 0;
            }
            select#modeSelect option { background: #0d1a3e; color: #fff; }

            .god-input {
                flex: 1; background: transparent; border: none;
                color: #fbbf24; font-family: 'Share Tech Mono';
                font-size: 13px; outline: none; padding: 0;
                -moz-appearance: textfield;
            }
            .god-input::-webkit-inner-spin-button,
            .god-input::-webkit-outer-spin-button { -webkit-appearance: none; }

            .ctrl-static-val {
                color: #fbbf24; font-family: 'Share Tech Mono';
                font-size: 13px; font-weight: 700;
            }

            /* ===== ACTION BUTTON AREA ===== */
            .panel-action {
                padding: 10px 11px;
                border-top: 1px solid ${tc.borderSubtle};
            }
            #fireBtn {
                width: 100%; padding: 13px;
                background: ${tc.floatGradient};
                border: none; border-radius: 10px; color: #fff;
                font-family: 'Orbitron'; font-weight: 900; font-size: 13px;
                cursor: pointer; box-shadow: 0 4px 16px ${tc.glowColor};
                transition: 0.2s; letter-spacing: 0.5px;
            }
            #fireBtn:hover {
                filter: brightness(1.1); transform: translateY(-1px);
                box-shadow: 0 6px 24px ${tc.glowStrong};
            }

            /* ===== FOOTER ===== */
            .footer {
                padding: 7px 13px;
                border-top: 1px solid ${tc.borderSubtle};
                display: flex; justify-content: space-between; align-items: center;
                font-family: 'Share Tech Mono'; font-size: 9px;
                color: rgba(255,255,255,0.15);
            }

            /* ===== SETTINGS OVERLAY ===== */
            #settings-overlay {
                position: absolute; top:0; left:0; right:0; bottom:0;
                background: ${tc.bgPanel}; backdrop-filter: blur(12px);
                z-index: 20; border-radius: 16px;
                display: flex; flex-direction: column; overflow: hidden;
            }
            #settings-overlay.so-hidden { display: none; }
            .so-header {
                padding: 13px 15px; background: ${tc.headerBg};
                border-bottom: 1px solid ${tc.borderSubtle};
                display: flex; align-items: center;
                justify-content: space-between; flex-shrink: 0;
            }
            .so-title { font-family:'Orbitron'; font-size:10.5px; font-weight:700; color:${tc.c1}; }
            #soCloseBtn {
                width:26px; height:26px; border-radius:6px;
                border:1px solid ${tc.border}; background:${tc.glowSubtle};
                color:${tc.c1}; cursor:pointer; display:flex; align-items:center;
                justify-content:center; font-size:12px; transition:0.2s;
            }
            #soCloseBtn:hover { background:rgba(239,68,68,0.15); border-color:rgba(239,68,68,0.5); color:#f87171; }
            .so-body { padding:14px; flex:1; display:flex; flex-direction:column; gap:12px; overflow-y:auto; }
            .so-section-label {
                font-size:9.5px; font-weight:700; color:rgba(255,255,255,0.28);
                text-transform:uppercase; font-family:'Orbitron';
                letter-spacing:1.2px; margin-bottom:2px;
            }
            .theme-cards { display:flex; gap:8px; }
            .theme-card {
                flex:1; cursor:pointer; border-radius:10px;
                border:2px solid rgba(255,255,255,0.07);
                padding:8px 6px; text-align:center;
                transition:all 0.22s; background:rgba(0,0,0,0.3); position:relative;
            }
            .theme-card:hover { transform:translateY(-2px); border-color:rgba(255,255,255,0.18); }
            .theme-card.tc-active { border-color:${tc.c1}; box-shadow:0 0 14px ${tc.glowMid}; }
            .theme-preview { width:100%; height:38px; border-radius:7px; margin-bottom:7px; overflow:hidden; position:relative; }
            .theme-preview-inner { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; }
            .theme-preview-text { font-family:'Orbitron'; font-size:7px; font-weight:700; letter-spacing:1px; opacity:0.9; }
            .theme-label { font-family:'Rajdhani'; font-size:10.5px; font-weight:600; color:rgba(255,255,255,0.6); }
            .theme-card.tc-active .theme-label { color:${tc.c1}; font-weight:700; }
            .theme-card.tc-active::after { content:'✓'; position:absolute; top:5px; right:7px; color:${tc.c1}; font-size:11px; font-weight:900; }
            .so-divider { height:1px; background:linear-gradient(90deg,transparent,${tc.border},transparent); }
            .so-hint { font-size:10px; color:rgba(255,255,255,0.2); font-family:'Share Tech Mono'; text-align:center; line-height:1.6; }
            .so-change-key-btn {
                width:100%; padding:10px;
                background:rgba(239,68,68,0.08);
                border:1px solid rgba(239,68,68,0.35);
                border-radius:8px; color:#f87171;
                font-family:'Orbitron'; font-size:10.5px; font-weight:700;
                cursor:pointer; transition:0.2s; letter-spacing:0.5px;
            }
            .so-change-key-btn:hover { background:rgba(239,68,68,0.18); border-color:rgba(239,68,68,0.6); }

            /* ===== MODAL ===== */
            #tiep-modal-overlay {
                position:fixed!important; top:0!important; left:0!important;
                width:100vw!important; height:100vh!important;
                background:rgba(0,0,0,0.75)!important;
                z-index:2147483646!important;
                display:flex!important; align-items:center!important;
                justify-content:center!important; animation:tlFadeIn 0.2s ease;
            }
            .tiep-modal-box {
                width:320px; max-width:90vw;
                background:${tc.bgPanel};
                border:1px solid ${tc.borderStrong};
                border-radius:16px; padding:26px 22px 22px;
                text-align:center;
                box-shadow:0 0 60px rgba(0,0,0,0.9),inset 0 0 0 1px ${tc.panelInset};
                font-family:'Rajdhani';
            }
            .tiep-modal-icon { font-size:38px; margin-bottom:8px; }
            .tiep-modal-title { font-family:'Orbitron'; font-size:12px; font-weight:700; color:${tc.c1}; margin-bottom:12px; line-height:1.5; }
            .tiep-modal-lines { color:rgba(255,255,255,0.78); font-size:13px; line-height:1.65; margin-bottom:18px; }
            .tiep-modal-lines b { color:#fff; }
            .tiep-modal-ok {
                padding:10px 36px; background:${tc.floatGradient};
                border:none; border-radius:8px; color:#fff;
                font-family:'Orbitron'; font-size:11.5px; font-weight:900;
                cursor:pointer; transition:0.2s; box-shadow:0 4px 16px ${tc.glowColor};
            }
            .tiep-modal-ok:hover { transform:scale(1.06); box-shadow:0 0 24px ${tc.glowColor}; }
            ${tc.fxCSS}
        `;
    }
    function showCustomModal({ icon, title, lines, onOk }) {
        // Inject CSS ngay trong hàm này để modal luôn hiện đúng,
        // kể cả khi được gọi trước createUI() (lúc đăng nhập lần đầu).
        if (!document.getElementById('tiep-modal-style')) {
            const tc = getThemeColors(CURRENT_THEME);
            const ms = document.createElement('style');
            ms.id = 'tiep-modal-style';
            ms.textContent = `
                @keyframes tlModalIn{from{opacity:0;transform:scale(0.92)}to{opacity:1;transform:scale(1)}}
                #tiep-modal-overlay{position:fixed!important;top:0!important;left:0!important;width:100vw!important;height:100vh!important;background:rgba(0,0,0,0.75)!important;z-index:2147483646!important;display:flex!important;align-items:center!important;justify-content:center!important;}
                .tiep-modal-box{width:320px;max-width:90vw;background:${tc.bgPanel};border:1px solid ${tc.borderStrong};border-radius:16px;padding:26px 22px 22px;text-align:center;box-shadow:0 0 60px rgba(0,0,0,0.9),inset 0 0 0 1px ${tc.panelInset};font-family:'Rajdhani',sans-serif;animation:tlModalIn 0.22s ease;}
                .tiep-modal-icon{font-size:38px;margin-bottom:8px;}
                .tiep-modal-title{font-family:'Orbitron',sans-serif;font-size:12px;font-weight:700;color:${tc.c1};margin-bottom:12px;line-height:1.5;}
                .tiep-modal-lines{color:rgba(255,255,255,0.82);font-size:13px;line-height:1.7;margin-bottom:18px;}
                .tiep-modal-lines b{color:#fff;}
                .tiep-modal-ok{padding:10px 36px;background:${tc.floatGradient};border:none;border-radius:8px;color:#fff;font-family:'Orbitron',sans-serif;font-size:11.5px;font-weight:900;cursor:pointer;transition:0.2s;box-shadow:0 4px 16px ${tc.glowColor};}
                .tiep-modal-ok:hover{transform:scale(1.06);box-shadow:0 0 24px ${tc.glowColor};}
            `;
            document.head.appendChild(ms);
        }
        let existing = document.getElementById('tiep-modal-overlay');
        if(existing) existing.remove();
        const overlay = document.createElement('div');
        overlay.id = 'tiep-modal-overlay';
        const linesHTML = (Array.isArray(lines) ? lines : [lines]).map(l => `<div>${l}</div>`).join('');
        overlay.innerHTML = `
            <div class="tiep-modal-box">
                <div class="tiep-modal-icon">${icon || 'ℹ️'}</div>
                <div class="tiep-modal-title">${title || 'Thông báo'}</div>
                <div class="tiep-modal-lines">${linesHTML}</div>
                <button class="tiep-modal-ok" id="tiep-modal-ok-btn">OK</button>
            </div>`;
        document.body.appendChild(overlay);
        const close = () => { overlay.remove(); if(onOk) onOk(); };
        document.getElementById('tiep-modal-ok-btn').onclick = close;
        overlay.onclick = (e) => { if(e.target === overlay) close(); };
    }

    // Modal xác nhận có 2 nút OK / HỦY (dùng cho Đổi key)
    function showConfirmModal({ icon, title, lines, okText, cancelText, onOk }) {
        if (!document.getElementById('tiep-modal-style')) {
            const tc = getThemeColors(CURRENT_THEME);
            const ms = document.createElement('style');
            ms.id = 'tiep-modal-style';
            ms.textContent = `
                @keyframes tlModalIn{from{opacity:0;transform:scale(0.92)}to{opacity:1;transform:scale(1)}}
                #tiep-modal-overlay{position:fixed!important;top:0!important;left:0!important;width:100vw!important;height:100vh!important;background:rgba(0,0,0,0.75)!important;z-index:2147483646!important;display:flex!important;align-items:center!important;justify-content:center!important;}
                .tiep-modal-box{width:320px;max-width:90vw;background:${tc.bgPanel};border:1px solid ${tc.borderStrong};border-radius:16px;padding:26px 22px 22px;text-align:center;box-shadow:0 0 60px rgba(0,0,0,0.9),inset 0 0 0 1px ${tc.panelInset};font-family:'Rajdhani',sans-serif;animation:tlModalIn 0.22s ease;}
                .tiep-modal-icon{font-size:38px;margin-bottom:8px;}
                .tiep-modal-title{font-family:'Orbitron',sans-serif;font-size:12px;font-weight:700;color:${tc.c1};margin-bottom:12px;line-height:1.5;}
                .tiep-modal-lines{color:rgba(255,255,255,0.82);font-size:13px;line-height:1.7;margin-bottom:18px;}
                .tiep-modal-lines b{color:#fff;}
                .tiep-modal-ok{padding:10px 36px;background:${tc.floatGradient};border:none;border-radius:8px;color:#fff;font-family:'Orbitron',sans-serif;font-size:11.5px;font-weight:900;cursor:pointer;transition:0.2s;box-shadow:0 4px 16px ${tc.glowColor};}
                .tiep-modal-ok:hover{transform:scale(1.06);box-shadow:0 0 24px ${tc.glowColor};}
            `;
            document.head.appendChild(ms);
        }
        let existing = document.getElementById('tiep-modal-overlay');
        if(existing) existing.remove();
        const overlay = document.createElement('div');
        overlay.id = 'tiep-modal-overlay';
        const linesHTML = (Array.isArray(lines) ? lines : [lines]).map(l => `<div>${l}</div>`).join('');
        overlay.innerHTML = `
            <div class="tiep-modal-box">
                <div class="tiep-modal-icon">${icon || '❓'}</div>
                <div class="tiep-modal-title">${title || 'Xác nhận'}</div>
                <div class="tiep-modal-lines">${linesHTML}</div>
                <div style="display:flex;gap:10px;justify-content:center;">
                    <button class="tiep-modal-ok" id="tiep-confirm-cancel-btn" style="background:rgba(255,255,255,0.08);box-shadow:none;">${cancelText || 'HỦY'}</button>
                    <button class="tiep-modal-ok" id="tiep-confirm-ok-btn">${okText || 'XÁC NHẬN'}</button>
                </div>
            </div>`;
        document.body.appendChild(overlay);
        const dismiss = () => overlay.remove();
        const confirm = () => { overlay.remove(); if(onOk) onOk(); };
        document.getElementById('tiep-confirm-cancel-btn').onclick = dismiss;
        document.getElementById('tiep-confirm-ok-btn').onclick = confirm;
        overlay.onclick = (e) => { if(e.target === overlay) dismiss(); };
    }

    // Popup thông báo cập nhật — chỉ hiện 1 lần mỗi version
    function showUpdatePopup() {
        try { if(localStorage.getItem(UPDATE_SEEN_KEY)) return; } catch(e) {}
        const existing = document.getElementById('tiep-update-popup');
        if(existing) existing.remove();
        const tc = getThemeColors(CURRENT_THEME);
        if (!document.getElementById('tiep-update-popup-style')) {
            const st = document.createElement('style');
            st.id = 'tiep-update-popup-style';
            st.textContent = `
                @keyframes updSlideIn{from{opacity:0;transform:translateX(-50%) translateY(-18px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
                #tiep-update-popup{position:fixed;top:18px;left:50%;transform:translateX(-50%);width:340px;max-width:92vw;background:${tc.bgPanel};border:1px solid ${tc.borderStrong};border-radius:14px;z-index:2147483645;box-shadow:0 8px 40px rgba(0,0,0,0.85),inset 0 0 0 1px ${tc.panelInset};font-family:'Rajdhani',sans-serif;animation:updSlideIn 0.32s ease;overflow:hidden;}
                #tiep-update-popup .upd-header{display:flex;align-items:center;justify-content:space-between;padding:11px 14px;background:${tc.headerBg};border-bottom:1px solid ${tc.borderSubtle};}
                #tiep-update-popup .upd-title{font-family:'Orbitron',sans-serif;font-size:10px;font-weight:700;color:${tc.c1};display:flex;align-items:center;gap:6px;}
                #tiep-update-popup .upd-badge{font-size:8.5px;background:${tc.floatGradient};color:#fff;border-radius:3px;padding:1px 6px;font-weight:900;}
                #tiep-update-popup .upd-close{width:22px;height:22px;border-radius:50%;border:1px solid rgba(255,255,255,0.15);background:rgba(255,255,255,0.05);color:rgba(255,255,255,0.5);cursor:pointer;font-size:11px;display:flex;align-items:center;justify-content:center;transition:0.2s;line-height:1;}
                #tiep-update-popup .upd-close:hover{background:rgba(217,4,41,0.2);border-color:rgba(217,4,41,0.5);color:#ef233c;}
                #tiep-update-popup .upd-body{padding:11px 14px 13px;}
                #tiep-update-popup .upd-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:5px;}
                #tiep-update-popup .upd-list li{font-size:12.5px;color:rgba(255,255,255,0.78);padding-left:16px;position:relative;line-height:1.45;}
                #tiep-update-popup .upd-list li::before{content:'▸';position:absolute;left:0;color:${tc.c1};}
                #tiep-update-popup .upd-list b{color:#fff;}
            `;
            document.head.appendChild(st);
        }
        const popup = document.createElement('div');
        popup.id = 'tiep-update-popup';
        popup.innerHTML = `
            <div class="upd-header">
                <span class="upd-title">🚀 CẬP NHẬT MỚI <span class="upd-badge">${UPDATE_VERSION}</span></span>
                <button class="upd-close" id="upd-close-btn">✕</button>
            </div>
            <div class="upd-body">
                <ul class="upd-list">
                    <li>🚀 <b>[v3.2]</b> Auto đọc dữ liệu từ <b>window.__kv_q_buf</b> của OLM_user.js loader</li>
                    <li>✅ Bắt được câu hỏi load trước khi script khởi động (không bỏ sót API)</li>
                    <li>✅ Lắng nghe event <b>__kv_qdata</b> real-time + polling 15 giây backup</li>
                </ul>
            </div>`;
        document.body.appendChild(popup);
        const closePopup = () => {
            popup.remove();
            try { localStorage.setItem(UPDATE_SEEN_KEY, '1'); } catch(e) {}
        };
        document.getElementById('upd-close-btn').onclick = closePopup;
        // Tự đóng sau 12 giây nếu user không tương tác
        setTimeout(() => { if(document.getElementById('tiep-update-popup')) closePopup(); }, 12000);
    }

    function applyThemeLive(newTheme) {
        CURRENT_THEME = newTheme;
        localStorage.setItem('_tiep_theme', newTheme);
        // Cập nhật style chính
        const uiStyle = document.getElementById('tiep-ui-style');
        if(uiStyle) uiStyle.textContent = getMainUIStyles();
        const lockStyle = document.getElementById('tiep-lock-style');
        if(lockStyle) lockStyle.textContent = getLockScreenStyles();
        // Restart animation float button
        const fb = document.getElementById('floatBtn');
        if(fb) { fb.style.animation='none'; void fb.offsetWidth; fb.style.animation=''; }
        // Cập nhật theme-fx nếu đang hiển thị lock screen
        const lockPanel = document.getElementById('tiep-lock-panel');
        if(lockPanel) {
            const tc = getThemeColors(CURRENT_THEME);
            const existFx = lockPanel.querySelector('#theme-fx-bar, #theme-fx-petals');
            if(existFx) existFx.remove();
            if(tc.panelExtra) {
                const tmp = document.createElement('div');
                tmp.innerHTML = tc.panelExtra;
                lockPanel.insertBefore(tmp.firstElementChild, lockPanel.firstChild);
            }
        }
    }

    // ========== KIỂM TRA LOẠI KEY ==========
    function isPremiumKey() {
        const t = (KEY_STATUS.type || '').toString().toUpperCase();
        return t === 'PREMIUM' || t === 'VIP' || t === 'UNLIMITED';
    }

    // =====================================================================
    //  BẢO MẬT ENGINE v3.2 - MAX SECURE
    //  Thay thế toàn bộ layer bảo mật cũ bằng:
    //  1. AES-256-GCM (Web Crypto API) thay vì btoa đơn giản
    //  2. PBKDF2 key derivation từ hardware fingerprint
    //  3. SHA-256 integrity hash chống tamper localStorage
    //  4. HWID mạnh hơn (FNV-1a hash + WebGL GPU fingerprint)
    //  5. Rate limiting chống brute-force key
    //  6. Anti-tamper real-time cho KEY_STATUS
    //  7. Periodic check 3 phút (thay vì 5) kèm integrity verify
    //  8. Anti-DevTools phát hiện DevTools đang mở
    // =====================================================================

    // --- 1. HWID MẠNH HƠN ---
    function generateHWID() {
        let gpuHash = '';
        try {
            const canvas = document.createElement('canvas');
            const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
            if (gl) {
                const dbgInfo = gl.getExtension('WEBGL_debug_renderer_info');
                if (dbgInfo) {
                    gpuHash = btoa(
                        gl.getParameter(dbgInfo.UNMASKED_VENDOR_WEBGL) + '|' +
                        gl.getParameter(dbgInfo.UNMASKED_RENDERER_WEBGL)
                    ).replace(/=/g,'').slice(0, 18);
                }
            }
        } catch(e) {}
        if (!gpuHash) {
            try {
                const c = document.createElement('canvas').getContext('2d');
                c.font = '16px Arial'; c.fillText('TT2026_fp', 0, 16);
                gpuHash = c.canvas.toDataURL().slice(-28, -8);
            } catch(e) {}
        }
        const parts = [
            navigator.hardwareConcurrency || 2,
            navigator.deviceMemory || 4,
            screen.width + 'x' + screen.height,
            screen.colorDepth,
            navigator.language || 'vi',
            navigator.platform || 'Win32',
            gpuHash
        ];
        const hwStr = parts.join('|');
        // FNV-1a 32-bit hash (tốt hơn btoa substring)
        let hash = 0x811c9dc5;
        for (let i = 0; i < hwStr.length; i++) {
            hash ^= hwStr.charCodeAt(i);
            hash = Math.imul(hash, 0x01000193);
        }
        return (hash >>> 0).toString(36).padStart(8, '0').slice(0, 16);
    }

    // --- 2. AES-256-GCM KEY DERIVATION ---
    function _getCryptoMaterial() {
        // Gắn với thiết bị: HWID + screen area + language
        const hwid = generateHWID();
        const area = (screen.width * screen.height).toString(16);
        const lang = navigator.language || 'vi';
        return `${hwid}:TT_AES_2026:${area}:${lang}`;
    }

    async function _deriveAESKey(salt) {
        const enc = new TextEncoder();
        const keyMaterial = await crypto.subtle.importKey(
            'raw',
            enc.encode(_getCryptoMaterial()),
            { name: 'PBKDF2' },
            false,
            ['deriveKey']
        );
        return crypto.subtle.deriveKey(
            {
                name: 'PBKDF2',
                salt: enc.encode(salt || 'tiep_aes_v31_salt'),
                iterations: 50000,
                hash: 'SHA-256'
            },
            keyMaterial,
            { name: 'AES-GCM', length: 256 },
            false,
            ['encrypt', 'decrypt']
        );
    }

    // --- 3. ENCRYPT / DECRYPT (async, AES-256-GCM) ---
    async function encryptKey(plaintext) {
        try {
            const key = await _deriveAESKey();
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const enc = new TextEncoder();
            const encrypted = await crypto.subtle.encrypt(
                { name: 'AES-GCM', iv },
                key,
                enc.encode(plaintext)
            );
            const combined = new Uint8Array(12 + encrypted.byteLength);
            combined.set(iv, 0);
            combined.set(new Uint8Array(encrypted), 12);
            return 'v3:' + btoa(String.fromCharCode(...combined));
        } catch(e) {
            // Fallback (WebCrypto unavailable)
            return 'v1:' + btoa(plaintext.split('').reverse().join('') + 'tiep_salt_2026');
        }
    }

    async function decryptKey(ciphertext) {
        if (!ciphertext) return null;
        try {
            if (ciphertext.startsWith('v3:')) {
                const combined = Uint8Array.from(atob(ciphertext.slice(3)), c => c.charCodeAt(0));
                const iv = combined.slice(0, 12);
                const data = combined.slice(12);
                const key = await _deriveAESKey();
                const decrypted = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);
                return new TextDecoder().decode(decrypted);
            }
            // Fallback v1 (legacy)
            if (ciphertext.startsWith('v1:')) {
                const decoded = atob(ciphertext.slice(3));
                if (decoded.endsWith('tiep_salt_2026'))
                    return decoded.replace('tiep_salt_2026', '').split('').reverse().join('');
            }
            // Very old format (no prefix)
            const decoded = atob(ciphertext);
            if (decoded.endsWith('tiep_salt_2026'))
                return decoded.replace('tiep_salt_2026', '').split('').reverse().join('');
            return null;
        } catch(e) { return null; }
    }

    // --- 4. SHA-256 INTEGRITY HASH ---
    async function computeIntegrity(data) {
        try {
            const enc = new TextEncoder();
            const buf = await crypto.subtle.digest('SHA-256', enc.encode(data + '_TT_INT_2026'));
            return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,'0')).join('').slice(0, 32);
        } catch(e) {
            // djb2 fallback
            let h = 5381;
            for (let i = 0; i < data.length; i++) { h = ((h << 5) + h) + data.charCodeAt(i); h |= 0; }
            return Math.abs(h).toString(16).padStart(8,'0');
        }
    }

    // --- 5. RATE LIMITING chống brute-force key ---
    const RATE_LIMIT = {
        attempts: 0,
        lockUntil: 0,
        MAX: 5,
        DELAYS: [3000, 5000, 15000, 30000, 60000, 120000, 300000],
        canAttempt() {
            const now = Date.now();
            if (this.lockUntil > now) return { allowed: false, waitMs: this.lockUntil - now };
            return { allowed: true };
        },
        recordFailure() {
            this.attempts++;
            const idx = Math.min(this.attempts - 1, this.DELAYS.length - 1);
            this.lockUntil = Date.now() + this.DELAYS[idx];
        },
        recordSuccess() { this.attempts = 0; this.lockUntil = 0; }
    };

    // --- 6. ANTI-TAMPER: bảo vệ KEY_STATUS khỏi bị sửa qua console ---
    async function sealKeyStatus() {
        const data = JSON.stringify({
            valid: KEY_STATUS.valid,
            type: KEY_STATUS.type,
            expires_at: KEY_STATUS.expires_at
        });
        _keyIntegrity = await computeIntegrity(data);
    }

    async function verifyKeyStatus() {
        if (!_keyIntegrity) return true; // chưa seal, bỏ qua
        const data = JSON.stringify({
            valid: KEY_STATUS.valid,
            type: KEY_STATUS.type,
            expires_at: KEY_STATUS.expires_at
        });
        const current = await computeIntegrity(data);
        if (current !== _keyIntegrity) {
            console.warn('[SECURE] KEY_STATUS bị can thiệp! Khóa lại tool.');
            wipeAllKeys();
            if (!document.getElementById('tiep-lock-overlay')) {
                buildLockScreen('⛔ Phát hiện can thiệp trái phép! Tool đã bị khóa.');
            }
            const panel = document.getElementById('panel');
            if (panel) panel.remove();
            return false;
        }
        return true;
    }

    // --- 7. LƯU KEY AN TOÀN (async, AES-GCM + integrity hash) ---
    async function saveKeySecurely(key, type, expiresAt) {
        CURRENT_KEY = key;
        KEY_STATUS = { valid: true, type: type, expires_at: expiresAt };
        await sealKeyStatus();

        try {
            const encrypted = await encryptKey(key);
            const metaObj = { type, expiresAt, ts: Date.now() };
            const metaStr = JSON.stringify(metaObj);
            const integrityHash = await computeIntegrity(metaStr);

            localStorage.setItem('_tiep_secure_key', encrypted);
            localStorage.setItem('_tiep_key_meta', btoa(metaStr));       // meta base64
            localStorage.setItem('_tiep_key_chk', integrityHash);         // SHA-256 check
            localStorage.setItem('_tiep_key_type', type);                 // backward compat

            // Session backup (khác IV nên khác ciphertext)
            sessionStorage.setItem('_tiep_s', await encryptKey(key));

            // Cookie bảo mật hơn (SameSite=Strict, giới hạn path)
            const cookiePay = btoa(JSON.stringify({ k: key, t: type }));
            document.cookie = `_ta=${cookiePay}; path=/; max-age=86400; SameSite=Strict`;

            // Xóa key cũ nếu còn
            localStorage.removeItem('tiep_god_key');
            localStorage.removeItem('tiep_key_type');
            localStorage.removeItem('_tiep_expires');
        } catch(e) {
            // Minimal fallback
            try {
                localStorage.setItem('_tiep_secure_key', 'v1:' + btoa(key.split('').reverse().join('') + 'tiep_salt_2026'));
                localStorage.setItem('_tiep_key_type', type);
            } catch(e2) {}
        }
    }

    // --- 8. LẤY KEY (async, kiểm tra integrity trước) ---
    async function getStoredKey() {
        try {
            const encrypted = localStorage.getItem('_tiep_secure_key');
            const metaB64   = localStorage.getItem('_tiep_key_meta');
            const storedChk = localStorage.getItem('_tiep_key_chk');

            // Nếu có đủ bộ integrity mới, verify trước
            if (encrypted && metaB64 && storedChk) {
                try {
                    const metaStr = atob(metaB64);
                    const computedChk = await computeIntegrity(metaStr);
                    if (computedChk !== storedChk) {
                        // Dữ liệu bị tamper → xóa và yêu cầu nhập lại
                        console.warn('[SECURE] Integrity check thất bại! Có thể bị tamper.');
                        ['_tiep_secure_key','_tiep_key_meta','_tiep_key_chk','_tiep_key_type'].forEach(k => {
                            try { localStorage.removeItem(k); } catch(e) {}
                        });
                        return null;
                    }
                    const decrypted = await decryptKey(encrypted);
                    if (decrypted) return decrypted;
                } catch(e) {}
            }

            // Fallback: có key nhưng không có meta (phiên bản cũ)
            if (encrypted) {
                const decrypted = await decryptKey(encrypted);
                if (decrypted) return decrypted;
            }

            // Thử sessionStorage backup
            const sessEnc = sessionStorage.getItem('_tiep_s');
            if (sessEnc) {
                const decrypted = await decryptKey(sessEnc);
                if (decrypted) return decrypted;
            }

            // Thử cookie mới
            let m = document.cookie.match(/(?:^|; )_ta=([^;]*)/);
            if (m && m[1]) {
                try {
                    const d = JSON.parse(atob(m[1]));
                    if (d.k) return d.k;
                } catch(e) {}
            }
            // Thử cookie cũ
            m = document.cookie.match(/(?:^|; )_tiep_auth=([^;]*)/);
            if (m && m[1]) { try { return atob(m[1]); } catch(e) {} }

            // Fallback key cũ nhất
            return localStorage.getItem('tiep_god_key') || null;
        } catch(e) { return null; }
    }

    // --- 9. XÓA TOÀN BỘ DẤU VẾT (nâng cấp) ---
    function wipeAllKeys() {
        CURRENT_KEY = null;
        KEY_STATUS = { valid: false, type: null, expires_at: null };
        _keyIntegrity = null;

        if (CHECK_INTERVAL) { clearInterval(CHECK_INTERVAL); CHECK_INTERVAL = null; }

        const toRemove = [
            '_tiep_secure_key', '_tiep_key_meta', '_tiep_key_chk',
            '_tiep_key_type',   '_tiep_expires',
            'tiep_god_key',     'tiep_key_type'
        ];
        toRemove.forEach(k => {
            try { localStorage.removeItem(k); }   catch(e) {}
            try { sessionStorage.removeItem(k); } catch(e) {}
        });
        try { sessionStorage.removeItem('_tiep_s'); } catch(e) {}
        // Xóa cookies
        ['_tiep_auth','_ta'].forEach(name => {
            document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict`;
        });
    }

    // --- 10. ANTI-DEVTOOLS (phát hiện DevTools đang mở) ---
    function setupAntiDevtools() {
        const THRESHOLD = 160;
        let _dtOpen = false;
        setInterval(() => {
            const wDiff = window.outerWidth  - window.innerWidth;
            const hDiff = window.outerHeight - window.innerHeight;
            if (wDiff > THRESHOLD || hDiff > THRESHOLD) {
                if (!_dtOpen) {
                    _dtOpen = true;
                    console.clear(); // Xóa log để tránh lộ thông tin nhạy cảm
                }
            } else {
                _dtOpen = false;
            }
        }, 1500);
    }
    
    // ONLINE CHECK - Gọi server /api/verify của trang admin để kiểm tra key
    // Server trả về: { valid, status, reason, type, expiresAt, expires_at, message }
    const _apid  = [77,69,78,7,71,69,78,79,7,69,70,71];
    const APP_ID  = _sx(_apid);   // "god-mode-olm" — decoded tại runtime
    
    // ========== SECURE NETWORK MODULE v3.2 MAX ==========================================
    //  Mục tiêu: request body được mã hoá AES-256-GCM — key/hwid/olmName KHÔNG lộ
    //  trên Network tab dù người dùng mở DevTools và xem request payload.
    //
    //  PSK (Pre-Shared Key) được chia thành byte-array XOR — không readable trong source.
    //  Server cần được cập nhật để giải mã _p + verify _ts (xem comment cuối module).
    //  Fallback 3 lớp đảm bảo backward-compat nếu server chưa update:
    //    Layer 1: POST encrypted JSON  →  {_p, _ts, _v:3}
    //    Layer 2: POST plain JSON      →  {key, app, device, olm_user}
    //    Layer 3: GET query params     →  ?key=...&app=...  (last resort)
    // ====================================================================================
    const _secureNet = (() => {
        // PSK "TiepTT26SecureNet_xGod_v32Auth0!" mã hoá XOR — đổi để bảo mật
        const _pkd = [126,67,79,90,126,126,24,28,121,79,73,95,88,79,100,79,94,117,82,109,69,78,117,92,25,24,107,95,94,66,26,11];
        const _pkx = 0x2A;

        function _getPSK() {
            return _pkd.map(c => String.fromCharCode(c ^ _pkx)).join('');
        }

        // Derive AES-256-GCM key từ PSK + 30-second time window (forward secrecy nhẹ)
        async function _deriveNetKey(windowIdx) {
            const enc = new TextEncoder();
            const km = await crypto.subtle.importKey(
                'raw',
                enc.encode(_getPSK()),
                { name: 'PBKDF2' },
                false,
                ['deriveKey']
            );
            return crypto.subtle.deriveKey(
                {
                    name: 'PBKDF2',
                    salt: enc.encode('tt_net_v32_' + windowIdx),
                    iterations: 10000,
                    hash: 'SHA-256'
                },
                km,
                { name: 'AES-GCM', length: 256 },
                false,
                ['encrypt']
            );
        }

        // Trả về encrypted blob {_p, _ts, _v:3} hoặc null nếu WebCrypto không khả dụng
        async function encryptPayload(data) {
            try {
                const ts  = Date.now();
                const tsS = Math.floor(ts / 1000);                   // unix seconds
                const win = Math.floor(ts / 30000);                   // 30s window index
                const key = await _deriveNetKey(win);
                const iv  = crypto.getRandomValues(new Uint8Array(12));
                const enc = new TextEncoder();

                // Thêm _ts vào payload để server verify time window
                const plain = JSON.stringify({ ...data, _ts: tsS });
                const encrypted = await crypto.subtle.encrypt(
                    { name: 'AES-GCM', iv },
                    key,
                    enc.encode(plain)
                );

                // iv (12 bytes) + ciphertext+authTag (N+16 bytes)
                const combined = new Uint8Array(12 + encrypted.byteLength);
                combined.set(iv, 0);
                combined.set(new Uint8Array(encrypted), 12);

                return {
                    _p:  btoa(String.fromCharCode(...combined)),
                    _ts: tsS,
                    _v:  3   // protocol version — server checks this
                };
            } catch(e) {
                return null;   // WebCrypto unavailable — caller falls back
            }
        }

        return { encryptPayload };
        /*
         * ── SERVER-SIDE DECRYPTION NOTE (Node.js / Express) ──────────────────
         * Khi nhận request có body._v === 3:
         *
         * const crypto = require('crypto');
         * const { promisify } = require('util');
         * const pbkdf2 = promisify(crypto.pbkdf2);
         *
         * async function decryptRequest(body) {
         *   if (!body._p || body._v !== 3) return body; // old format
         *   const PSK  = 'TiepTT26SecureNet_xGod_v32Auth0!'; // phải khớp client
         *   const win  = Math.floor(body._ts / 30);
         *   const dk   = await pbkdf2(PSK, 'tt_net_v32_' + win, 10000, 32, 'sha256');
         *   const buf  = Buffer.from(body._p, 'base64');
         *   const iv   = buf.slice(0, 12);
         *   const data = buf.slice(12);
         *   const tag  = data.slice(data.length - 16);
         *   const ct   = data.slice(0, data.length - 16);
         *   const decipher = crypto.createDecipheriv('aes-256-gcm', dk, iv);
         *   decipher.setAuthTag(tag);
         *   const plain = Buffer.concat([decipher.update(ct), decipher.final()]);
         *   return JSON.parse(plain.toString('utf8'));
         *   // → { key, app, device, olm_user, _ts }
         * }
         * ─────────────────────────────────────────────────────────────────────
         */
    })();

    // ── GM_xmlhttpRequest wrapper — bypass CORS hoàn toàn ─────────────────────
    // Violentmonkey/Tampermonkey cung cấp hàm này khi @grant GM_xmlhttpRequest.
    // Không bị browser CORS policy chặn, không cần server có CORS header.
    function _gmXhr(url, method, headers, body, timeoutMs) {
        return new Promise(function(resolve, reject) {
            try {
                if (typeof GM_xmlhttpRequest !== 'function') {
                    return reject(new Error('GM_xmlhttpRequest unavailable'));
                }
                GM_xmlhttpRequest({
                    method:    method || 'GET',
                    url:       url,
                    headers:   headers || {},
                    data:      (body != null) ? body : undefined,
                    timeout:   timeoutMs || 45000,
                    onload:    function(r) {
                        resolve({ ok: r.status >= 200 && r.status < 300, status: r.status, _text: r.responseText });
                    },
                    onerror:   function() { reject(new Error('NetworkError when attempting to fetch resource.')); },
                    ontimeout: function() { reject(new Error('Timeout: Server không phản hồi (>45s)')); },
                    onabort:   function() { reject(new Error('Request bị huỷ')); }
                });
            } catch(e) { reject(e); }
        });
    }

    async function onlineKeyCheck(key, hwid, olmName) {
        // ======================================================================
        // SECURE NETWORK v3.2 FIX — 4-layer fallback, mỗi layer có try/catch
        // độc lập. Lỗi một layer KHÔNG làm ngắt các layer còn lại.
        //
        //  Layer 0: GM_xmlhttpRequest  → bypass CORS hoàn toàn (ưu tiên)
        //  Layer 1: POST encrypted     → native fetch + AbortController riêng
        //  Layer 2: POST plain JSON    → native fetch + AbortController riêng
        //  Layer 3: GET query params   → native fetch + AbortController riêng
        //
        //  Timeout: 45s (Render free tier cold start có thể mất 30-60s)
        //  Bug cũ:  timeout 15s + 1 AbortController dùng chung → abort Layer 1
        //           làm catch bắt toàn bộ, Layer 2/3 không bao giờ chạy được.
        // ======================================================================
        const TIMEOUT   = 45000;  // 45 giây — đủ cho Render free tier cold start
        const endpoint  = DOMAIN_SERVER + _SEC_EP;
        const plainPld  = { key, app: APP_ID, device: hwid, olm_user: olmName };

        function _parse(data) {
            return {
                success:    data.valid === true,
                type:       data.type   || null,
                message:    data.message || data.reason || null,
                expires_at: data.expiresAt || data.expires_at || null
            };
        }

        let encrypted, useEnc, reqBody;
        try {
            encrypted = await _secureNet.encryptPayload(plainPld);
            useEnc    = !!encrypted;
            reqBody   = JSON.stringify(useEnc ? encrypted : plainPld);
        } catch(_e) {
            useEnc  = false;
            reqBody = JSON.stringify(plainPld);
        }

        const hdrEnc   = { 'Content-Type': 'application/json', 'X-Req-V': useEnc ? '3' : '1' };
        const hdrPlain = { 'Content-Type': 'application/json', 'X-Req-V': '1' };
        const getUrl   = `${endpoint}?key=${encodeURIComponent(key)}&app=${encodeURIComponent(APP_ID)}&device=${encodeURIComponent(hwid)}&olm_user=${encodeURIComponent(olmName||'')}`;

        // ── Layer 0: GM_xmlhttpRequest (bypass CORS — không bị browser chặn) ──
        try {
            const r0 = await _gmXhr(endpoint, 'POST', hdrEnc, reqBody, TIMEOUT);
            if (r0.ok) return _parse(JSON.parse(r0._text));

            // Server trả HTTP lỗi (không phải network error) — thử plain JSON
            if (useEnc) {
                const r0b = await _gmXhr(endpoint, 'POST', hdrPlain, JSON.stringify(plainPld), TIMEOUT);
                if (r0b.ok) return _parse(JSON.parse(r0b._text));
            }

            // GET fallback
            const r0c = await _gmXhr(getUrl, 'GET', {}, null, TIMEOUT);
            if (r0c.ok) return _parse(JSON.parse(r0c._text));
            return { success: false, message: `Server trả HTTP ${r0c.status}`, needRetry: false };

        } catch(gmErr) {
            // GM_xmlhttpRequest chưa được grant hoặc bị lỗi → thử native fetch
            console.warn('[SECURE] GM_xhr thất bại, thử native fetch:', gmErr.message);
        }

        // ── Layer 1: POST encrypted payload (native fetch, AbortController riêng) ──
        try {
            const ctrl1 = new AbortController();
            const tid1  = setTimeout(() => ctrl1.abort(), TIMEOUT);
            const r1    = await fetch(endpoint, {
                method: 'POST', mode: 'cors', cache: 'no-cache',
                headers: hdrEnc, body: reqBody, signal: ctrl1.signal
            });
            clearTimeout(tid1);
            if (r1.ok) return _parse(await r1.json());
        } catch(e1) { console.warn('[SECURE] L1 thất bại:', e1.message); }

        // ── Layer 2: POST plain JSON (native fetch, AbortController riêng) ──────
        try {
            const ctrl2 = new AbortController();
            const tid2  = setTimeout(() => ctrl2.abort(), TIMEOUT);
            const r2    = await fetch(endpoint, {
                method: 'POST', mode: 'cors', cache: 'no-cache',
                headers: hdrPlain, body: JSON.stringify(plainPld), signal: ctrl2.signal
            });
            clearTimeout(tid2);
            if (r2.ok) return _parse(await r2.json());
        } catch(e2) { console.warn('[SECURE] L2 thất bại:', e2.message); }

        // ── Layer 3: GET query string — last resort (AbortController riêng) ─────
        try {
            const ctrl3 = new AbortController();
            const tid3  = setTimeout(() => ctrl3.abort(), TIMEOUT);
            const r3    = await fetch(getUrl, {
                method: 'GET', mode: 'cors', cache: 'no-cache', signal: ctrl3.signal
            });
            clearTimeout(tid3);
            if (r3.ok) return _parse(await r3.json());
            throw new Error(`HTTP ${r3.status}`);
        } catch(err) {
            console.error('[SECURE] Tất cả 4 layer thất bại:', err.message);
            return { success: false, message: err.message, needRetry: true };
        }
    }
    
    // Định kỳ kiểm tra key (mỗi 3 phút + integrity check)
    function startPeriodicCheck(key, hwid, olmName, onInvalid) {
        if(CHECK_INTERVAL) clearInterval(CHECK_INTERVAL);
        
        CHECK_INTERVAL = setInterval(async () => {
            // ===== ANTI-TAMPER: verify KEY_STATUS trước khi check =====
            const intOK = await verifyKeyStatus();
            if (!intOK) return; // verifyKeyStatus đã tự xử lý nếu bị tamper

            const result = await onlineKeyCheck(key, hwid, olmName);
            
            if(!result.success) {
                if(CHECK_INTERVAL) { clearInterval(CHECK_INTERVAL); CHECK_INTERVAL = null; }
                wipeAllKeys();
                if(onInvalid) onInvalid(result.message || "Key đã bị admin thu hồi!");
            } else {
                KEY_STATUS.valid = true;
                KEY_STATUS.type  = result.type;
                await sealKeyStatus(); // Re-seal sau mỗi lần verify thành công
            }
        }, 3 * 60 * 1000); // ===== 3 PHÚT thay vì 5 PHÚT =====
    }
    
    // ========== CÁC HÀM GỐC GIỮ NGUYÊN ==========
    function setupAntiDetect() {
        try {
            Object.defineProperty(document, 'hidden', { get: () => false, configurable: true });
            Object.defineProperty(document, 'visibilityState', { get: () => 'visible', configurable: true });
            if (typeof document.hasFocus === 'function') document.hasFocus = () => true;
        } catch(e) {}
    }

    function getUserInfoSafe() { 
        try { 
            const match = document.cookie.match(/(?:^|; )user=([^;]*)/); 
            if (match && match[1]) return JSON.parse(decodeURIComponent(match[1])); 
        } catch (e) {} 
        return null; 
    }
    
    function getOlmUsername() {
        const domInput = document.querySelector('#info-account input.form-control[readonly]');
        if (domInput && domInput.value) return domInput.value.trim();
        const user = getUserInfoSafe();
        if (user && user.username) return user.username;
        if (user && user.name) return user.name;
        return 'KhongXacDinh';
    }

    function generateHWID() { 
        let hwStr = (navigator.hardwareConcurrency || 2) + "|" + (navigator.deviceMemory || 4) + "|" + screen.width + "x" + screen.height + "|" + screen.colorDepth;
        return btoa(hwStr).substring(0, 16); 
    }

    function detectUserID() { return SESSION.meta.id_user || (getUserInfoSafe() ? (getUserInfoSafe()._id || getUserInfoSafe().id) : null); }
    function detectSchoolID(data) { return data?.id_school || window?.p_config?.school_id || getUserInfoSafe()?.id_school || null; }
    function detectGroupID() { const match = window.location.href.match(/\/lop\/[^/]+\.(\d+)/); return (match && match[1]) ? match[1] : null; }
    function ripIdFromUrl() { const match = window.location.pathname.match(/-(\d+)(?:\?|\/|$)/); return (match && match[1]) ? match[1] : null; }

    const SESSION = {
        raw_questions: [],
        meta: { id_user: null, id_cate: null, id_courseware: null, id_school: null, id_group: null, csrf_token: null },
        ready: false,
        auto_mode: 'practice',
        video_length: 900
    };

    function forceGetMeta() {
        if (!SESSION.meta.id_cate) SESSION.meta.id_cate = window?.p_config?.id_cate || ripIdFromUrl();
        if (!SESSION.meta.id_courseware) SESSION.meta.id_courseware = new URLSearchParams(window.location.search).get('i_c');
        if (!SESSION.meta.id_user) SESSION.meta.id_user = detectUserID();
        if (!SESSION.meta.csrf_token) {
            let tokenMeta = document.querySelector('meta[name="csrf-token"]');
            if (tokenMeta) SESSION.meta.csrf_token = tokenMeta.getAttribute('content');
            else SESSION.meta.csrf_token = window.csrf_token;
        }
    }

    // ========== PHẦN LẤY CÂU HỎI & ĐÁP ÁN - LẤY TỪ menu_user.js ==========
    const SECRET_KEY = "1047823200";
    const API_KEYWORDS = ['get-question-of-ids', 'get-question?belongs=1', 'get-question', 'get-test'];

    // Giải mã OLM (từ menu_user.js - dùng TextDecoder chuẩn UTF-8)
    function decryptOLM(base64Str) {
        if (!base64Str) return null;
        try {
            // Ưu tiên dùng CATE_UI nếu có
            if (window.CATE_UI && window.CATE_UI.OlmEncode && typeof window.CATE_UI.OlmEncode.xorDecodeBase64 === 'function') {
                let decoded = window.CATE_UI.OlmEncode.xorDecodeBase64(base64Str);
                if (decoded && decoded.length > 0) return decoded;
            }
            // Fallback: XOR decode từ menu_user.js
            let rawData = atob(base64Str);
            let decrypted = "";
            for (let i = 0; i < rawData.length; i++) {
                decrypted += String.fromCharCode(
                    rawData.charCodeAt(i) ^ SECRET_KEY.charCodeAt(i % SECRET_KEY.length)
                );
            }
            return new TextDecoder('utf-8').decode(
                Uint8Array.from(decrypted, c => c.charCodeAt(0))
            );
        } catch (e) {
            return null;
        }
    }

    // Trích xuất đáp án từ HTML đã giải mã (từ menu_user.js)
    function extractAnswers(htmlContent) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlContent, 'text/html');
        let answers = [];

        // 1. Trắc nghiệm - lấy .correctAnswer
        const correctNodes = doc.querySelectorAll('.correctAnswer');
        if (correctNodes.length > 0) {
            correctNodes.forEach(node =>
                answers.push(node.textContent.replace('||', '').trim())
            );
            return answers;
        }

        // 2. Điền từ - lấy input[data-accept]
        const fillInNodes = doc.querySelectorAll('input[data-accept]');
        if (fillInNodes.length > 0) {
            fillInNodes.forEach(node =>
                answers.push(node.getAttribute('data-accept'))
            );
            return answers;
        }

        // 3. Nối chéo - lấy li có ||
        const listItems = doc.querySelectorAll('li');
        let isMatching = false;
        listItems.forEach(li => {
            let text = li.textContent.trim();
            if (text.includes('||')) {
                isMatching = true;
                answers.push(
                    text.split('||')
                        .map(s => s.trim())
                        .filter(s => s)
                        .join(' ➔ ')
                );
            }
        });
        if (isMatching) return answers;

        return ["Không tự động trích xuất được."];
    }

    // Render câu hỏi & đáp án vào logBox của panel (tích hợp vào UI core.js)
    function renderQuestionsInPanel(rawQuestions) {
        if (!rawQuestions || rawQuestions.length === 0) return;

        const logBox = document.getElementById('logBox');
        if (!logBox) return;

        // Xóa log cũ, hiển thị đáp án
        logBox.innerHTML = '';
        logBox.style.height = 'auto';
        logBox.style.maxHeight = '200px';

        rawQuestions.forEach((item, index) => {
            let htmlDecrypted = decryptOLM(item.content || item.json_content);
            let answers = htmlDecrypted
                ? extractAnswers(htmlDecrypted)
                : ["Lỗi giải mã content"];

            let title = (item.title || `Câu ${index + 1}`).replace(/[&<>"']/g, c => (
                {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]
            ));

            let ansText = answers.map(a =>
                a.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
            ).join(' | ');

            const line = document.createElement('div');
            line.className = 'log-line success';
            line.innerHTML = `<b>Q${index+1}:</b> ${title} → <span style="color:#ffc107;">${ansText}</span>`;
            logBox.appendChild(line);
        });

        logBox.scrollTop = logBox.scrollHeight;
        if(window.addLog) window.addLog(`✅ Đã hiển thị đáp án ${rawQuestions.length} câu!`, 'success');
    }

    // Xử lý response API - kết hợp cả 2 cách (menu_user.js + core.js cũ)
    function handleResponse(url, text) {
        if (!url) return;

        // Kiểm tra keywords từ menu_user.js (ưu tiên)
        const isQApiUrl = API_KEYWORDS.some(k => url.includes(k));
        // Kiểm tra legacy từ core.js cũ
        const isLegacyUrl = url.includes('get-question') || url.includes('get-test') ||
                            text.includes('json_content') || text.includes('"questions"');

        if (!isQApiUrl && !isLegacyUrl) return;

        try {
            const data = JSON.parse(text);
            const qList = data.questions || data.data || data;

            if (Array.isArray(qList) && qList.length > 0) {
                SESSION.raw_questions = qList;
                if (qList[0].id_user) SESSION.meta.id_user = qList[0].id_user;
                SESSION.meta.id_courseware = data.id_courseware || new URLSearchParams(window.location.search).get('i_c');
                SESSION.meta.id_cate = data.id_cate || data.id_exam || ripIdFromUrl();
                SESSION.meta.id_school = detectSchoolID(data);
                SESSION.meta.id_group = detectGroupID();
                let tokenMeta = document.querySelector('meta[name="csrf-token"]');
                SESSION.meta.csrf_token = tokenMeta ? tokenMeta.getAttribute('content') : window.csrf_token;
                SESSION.ready = true;

                if (window.total_time) SESSION.video_length = Math.ceil(window.total_time);
                else if (window.p_config && window.p_config.total_time) SESSION.video_length = Math.ceil(window.p_config.total_time);
                else if (data.total_time) SESSION.video_length = Math.ceil(data.total_time);

                SESSION.auto_mode = 'practice';
                if (data.type == 5 || window.type == 5 || window.location.href.includes('video') || document.querySelector('video') || document.querySelector('iframe[src*="youtube"]')) {
                    SESSION.auto_mode = 'video';
                } else if (data.type_exam == 1 || data.is_exam == 1 || window.is_exam == 1 || document.querySelector('.time-countdown, #submit-test')) {
                    SESSION.auto_mode = 'exam';
                }

                const modeSelect = document.getElementById('modeSelect');
                if(modeSelect) {
                    modeSelect.value = SESSION.auto_mode;
                    modeSelect.dispatchEvent(new Event('change'));
                }
                const stQ = document.getElementById('qCount');
                if(stQ) stQ.innerText = qList.length;
                if (SESSION.auto_mode === 'video' || SESSION.auto_mode === 'exam') {
                    let m = Math.floor(SESSION.video_length / 60);
                    let s = SESSION.video_length % 60;
                    let timeInput = document.getElementById('god-time');
                    if(timeInput) timeInput.value = `${m}.${s.toString().padStart(2, '0')}`;
                }

                if(window.addLog) window.addLog(`Đã nạp xong ${qList.length} câu.`, 'success');

                // Hiển thị đáp án ngay nếu panel đã có
                renderQuestionsInPanel(qList);
            }
        } catch (e) {}
    }

    // Interceptor XHR/Fetch (nâng cấp từ menu_user.js - check status 200)
    const originalOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function(method, url) {
        this._tiep_url = url;
        return originalOpen.apply(this, arguments);
    };
    const originalXHR = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.send = function(body) {
        this.addEventListener('load', function() {
            if (this.status === 200) {
                let currentUrl = this.responseURL || this._tiep_url || this._url || "";
                handleResponse(currentUrl, this.responseText || "");
            }
        });
        return originalXHR.apply(this, arguments);
    };

    const originalFetch = window.fetch;
    window.fetch = async function(...args) {
        const response = await originalFetch.apply(this, args);
        try {
            const clone = response.clone();
            clone.text().then(text => {
                let currentUrl = (typeof args[0] === 'string') ? args[0] : (args[0] instanceof Request ? args[0].url : (response.url || ""));
                handleResponse(currentUrl, text);
            }).catch(() => {});
        } catch(e) {}
        return response;
    };

    // =====================================================================
    //  [v3.2] AUTO DRAIN window.__kv_q_buf
    //  Đọc câu hỏi + đáp án từ buffer mà OLM_user.js loader đã hook
    //  và lưu vào window.__kv_q_buf trước khi script này chạy xong.
    //
    //  3 cơ chế song song:
    //   1. drainBuffer()  — xử lý những item đã có sẵn trong buffer
    //   2. __kv_qdata     — event real-time mỗi khi loader thêm item mới
    //   3. Polling 500ms  — backup trong 15 giây đầu trang tải (API load muộn)
    //
    //  __kv_q_buf_processed  — index đánh dấu để không xử lý trùng item.
    // =====================================================================
    function setupKVBufferReader() {
        try {
            const UW = (typeof unsafeWindow !== 'undefined') ? unsafeWindow : window;

            // Khởi tạo con trỏ nếu chưa có
            if (typeof UW.__kv_q_buf_processed === 'undefined') {
                UW.__kv_q_buf_processed = 0;
            }

            // --- Drain tất cả item chưa xử lý trong buffer ---
            function drainBuffer() {
                try {
                    const buf = UW.__kv_q_buf;
                    if (!Array.isArray(buf) || buf.length === 0) return;
                    const start = UW.__kv_q_buf_processed || 0;
                    if (start >= buf.length) return;
                    for (let i = start; i < buf.length; i++) {
                        try {
                            const item = buf[i];
                            if (item && item.url && item.text) {
                                handleResponse(item.url, item.text);
                            }
                        } catch (e) {}
                    }
                    UW.__kv_q_buf_processed = buf.length;
                } catch (e) {}
            }

            // --- Lắng nghe event real-time từ OLM_user.js (v3.2 broadcast) ---
            try {
                UW.addEventListener('__kv_qdata', function(evt) {
                    try {
                        const item = evt && evt.detail;
                        if (item && item.url && item.text) {
                            handleResponse(item.url, item.text);
                            // Đồng bộ con trỏ để drainBuffer không xử lý lại
                            const buf = UW.__kv_q_buf;
                            if (Array.isArray(buf)) UW.__kv_q_buf_processed = buf.length;
                        }
                    } catch (e) {}
                });
            } catch (e) {}

            // --- Drain ngay (có thể loader đã lưu data trước khi script này load) ---
            drainBuffer();

            // --- Drain lần 2 sau DOM ready (API thường fire ngay sau DOMContentLoaded) ---
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', drainBuffer, { once: true });
            } else {
                setTimeout(drainBuffer, 100);
            }

            // --- Polling ngắn hạn 15 giây đầu để bắt API load muộn ---
            let _kvPollCount = 0;
            const _kvPoll = setInterval(function () {
                drainBuffer();
                if (++_kvPollCount >= 30) clearInterval(_kvPoll); // 30 × 500ms = 15s
            }, 500);

            console.log('[v3.2] __kv_q_buf reader đã khởi động (buffer, event, polling)');
        } catch (e) {}
    }
    setupKVBufferReader();

    function decodeOLM(encodedStr) {
        return decryptOLM(encodedStr);
    }

    function buildParams(sq) {
        let count = sq.count || 4;
        if (sq.type === 6) {
            let orderArr = Array.from(Array(Math.max(count, 15)), (_, k) => k);
            return { js: "", order_l: orderArr, order_r: orderArr };
        } else
            return { js: "", order: Array.from(Array(count), (_, k) => k) };
    }

    function findCorrectInfo(node) {
        let results = [];
        function traverse(n) {
            if (!n) return;
            let subQ_ID = n.id || n._id || (n.props ? n.props.id : null);
            if ((n.type === 'fillme-input' && n.content) || (typeof n.content === 'string' && n.content.includes('data-accept='))) {
                if(n.content.includes('data-accept=')) {
                    const regex = /data-accept="([^"]+)"/g;
                    let match;
                    while ((match = regex.exec(n.content)) !== null) results.push({ type: 4, ans: [match[1]], count: 1, skill: n.id_skill, subId: subQ_ID || ("raw_"+Math.random()), isText: true });
                } else
                    results.push({ type: 4, ans: [n.content], count: 1, skill: n.id_skill, subId: subQ_ID, isText: true });
                return;
            }
            if (n.type === 'olm-list' || (Array.isArray(n.children) && n.children.length > 0)) {
                let options = n.children;
                if (n.name === 'true-false' || n.listType === 'true-false') {
                    results.push({ type: 13, ans: options.map(o => (o.correct == true || o.correct == "true" || o.correct == 1) ? "1" : "0"), count: options.length, skill: n.id_skill, subId: subQ_ID });
                    return;
                }
                if (n.name === 'link-list' || n.listType === 'matching') {
                    results.push({ type: 6, ans: options.map((_, idx) => idx.toString()), count: options.length, skill: n.id_skill, subId: subQ_ID });
                    return;
                }
                if (options.some(c => c.correct !== undefined)) {
                    let trueIndex = options.findIndex(o => o.correct == true || o.correct == "true" || o.correct == 1);
                    results.push({ type: 1, ans: [(trueIndex === -1 ? 0 : trueIndex).toString()], count: options.length, skill: n.id_skill, subId: subQ_ID });
                    return;
                }
            }
            if (Array.isArray(n.children)) n.children.forEach(traverse);
            else if (Array.isArray(n.questions)) n.questions.forEach(traverse);
            else if (Array.isArray(n.items)) n.items.forEach(traverse);
            else if (Array.isArray(n.list)) n.list.forEach(traverse);
            else if (n.root) traverse(n.root);
        }

        let contentToParse = node.json_content || node.content;
        if (typeof contentToParse === 'string' && !contentToParse.trim().startsWith('{') && !contentToParse.trim().startsWith('[')) {
            let decoded = decryptOLM(contentToParse);
            if (decoded) contentToParse = decoded;
        }
        try {
            traverse(typeof contentToParse === 'string' ? JSON.parse(contentToParse) : contentToParse);
        } catch(e) {
            traverse(node);
        }
        if (results.length === 0) results.push({ type: 1, ans: ["0"], count: 4, skill: null, subId: null });
        return results;
    }

    // ========== HÀM HACK ĐIỂM (GIỮ NGUYÊN) ==========
    window.tiepFirePayload = async function() {
        forceGetMeta();
        
        if (!SESSION.meta.id_user || !SESSION.meta.id_cate) {
            alert("Lỗi ID. Hãy chắc chắn bạn đã đăng nhập OLM rồi F5 trang!");
            return false;
        }

        let timeInput = document.getElementById('god-time');
        let timeStr = timeInput ? timeInput.value.toString().trim() : "10.00";
        let timeParts = timeStr.split('.');
        let userMins = parseInt(timeParts[0]) || 0;
        let userSecsStr = timeParts[1] || "0";
        if (userSecsStr.length === 1) userSecsStr += "0";
        let userSecs = parseInt(userSecsStr.substring(0, 2));
        let calculatedSeconds = (userMins * 60) + userSecs;
        if(calculatedSeconds < 30) calculatedSeconds = 120;

        const totalPackages = SESSION.raw_questions.length;
        if(totalPackages === 0) {
            alert("Chưa nạp được đề thi! Vui lòng F5 tải lại trang.");
            return false;
        }

        const modeSelect = document.getElementById('modeSelect');
        const mode = modeSelect ? modeSelect.value : 'practice';
        const isExam = mode === 'exam';
        const isVideo = mode === 'video';
        const now = Math.floor(Date.now() / 1000);
        let timeInit, totalSeconds;

        if (isVideo || isExam) {
            totalSeconds = calculatedSeconds;
            timeInit = now - totalSeconds;
        } else {
            totalSeconds = totalPackages * 15;
            timeInit = now - totalSeconds;
        }

        let params = new URLSearchParams();
        let fakeLog = [];
        
        let max_tn_score = 0;
        let tn_score_calc = 0;
        let tl_max_calc = 0;

        SESSION.raw_questions.forEach((q, i) => {
            const subQuestions = findCorrectInfo(q);
            let sub_count = subQuestions.length;
            let is_tl = (q.q_type == 18 || q.type == 18 || q.q_type == 11);

            let final_score = sub_count;
            if (q.score !== undefined && q.score !== null && q.score !== "") {
                final_score = parseFloat(q.score);
            } else if (q.point !== undefined && q.point !== null && q.point !== "") {
                final_score = parseFloat(q.point);
            }

            if(!isVideo) {
                params.append("quiz_list[]", q.id || q._id);
                params.append(`score_list[${q.id || q._id}]`, final_score);
            }
            
            let skillIDs = [];
            subQuestions.forEach(sq => { if (sq.skill) skillIDs.push(sq.skill); });
            skillIDs = [...new Set(skillIDs)].filter(s => s != null);
            if(!isVideo) skillIDs.forEach(s => params.append("correct_skill[]", s));
            
            if (isVideo || isExam) {
                if (is_tl && isExam) {
                    tl_max_calc += final_score;
                    fakeLog.push({
                        answer: JSON.stringify(["Học sinh đã làm phần tự luận trên máy."]),
                        label: [""],
                        params: "{\"js\":\"\",\"order\":[0]}",
                        correct_skill: [],
                        wrong_skill: [],
                        type: [18],
                        result: [0],
                        idq: parseInt(q.id || q._id),
                        score: final_score,
                        chk: 0
                    });
                } else {
                    max_tn_score += final_score;
                    tn_score_calc += final_score;

                    let ans_list = [], type_list = [], prs_list = [], resArr = [], mresult = [], listIdq = [], lbl_list = [];

                    for (let j = 0; j < sub_count; j++) {
                        let sq = subQuestions[j];
                        
                        if (sq.type === 4 || sq.type === 13 || sq.type === 6) {
                            ans_list.push(JSON.stringify(sq.ans));
                        } else {
                            ans_list.push(JSON.stringify(sq.ans[0] || "0"));
                        }

                        type_list.push(sq.type || 1);
                        prs_list.push(JSON.stringify(buildParams(sq)));
                        
                        resArr.push(1);
                        mresult.push([1]);
                        
                        listIdq.push(sq.subId && sq.subId.toString().length > 5 ? sq.subId : `q${j}`);
                        
                        let lbl = "";
                        if (sq.ans.length === 1 && !isNaN(sq.ans[0]) && sq.type !== 4 && sq.type !== 13) {
                            lbl = ["A","B","C","D","E"][parseInt(sq.ans[0])] || "";
                        }
                        lbl_list.push(lbl);
                    }

                    let logItem = {
                        answer: JSON.stringify(ans_list),
                        label: (sub_count === 1) ? lbl_list : [],
                        labels: lbl_list,
                        params: (sub_count === 1) ? prs_list[0] : JSON.stringify({ js: "", prs: prs_list, order: Array.from(Array(sub_count).keys()) }),
                        correct_skill: skillIDs,
                        wrong_skill: [],
                        type: type_list,
                        result: resArr,
                        mresult: mresult,
                        idq: parseInt(q.id || q._id),
                        score: final_score
                    };

                    if (isExam) {
                        logItem.chk = 1;
                        if (sub_count > 1) logItem.list_idq = listIdq;
                    }
                    
                    if (isVideo) {
                        logItem.marker = q.marker || (i + 1);
                        logItem.id = (q.id || q._id).toString();
                    }

                    fakeLog.push(logItem);
                }
            } else {
                let q_params_arr = [], a_params_arr = [];
                subQuestions.forEach(sq => {
                    q_params_arr.push(JSON.stringify(buildParams(sq)));
                    a_params_arr.push(JSON.stringify(sq.ans));
                });
                fakeLog.push({
                    q_params: JSON.stringify(q_params_arr),
                    a_params: JSON.stringify(a_params_arr),
                    result: 1,
                    correct: 1,
                    wrong: 0,
                    a_index: i,
                    time_spent: Math.floor(Math.random() * 15) + 10
                });
            }
        });

        params.append("id_cate", SESSION.meta.id_cate);
        params.append("id_courseware", SESSION.meta.id_courseware || SESSION.meta.id_cate);
        params.append("id_user", SESSION.meta.id_user);
        params.append("id_grade", window.grade || window.id_grade || "10");
        if(SESSION.meta.id_school) params.append("id_school", SESSION.meta.id_school);
        if(SESSION.meta.id_group) params.append("id_group", SESSION.meta.id_group);
        params.append("type_vip", "530");
        params.append("time_stored", "0");
        params.append("date_end", now);
        params.append("data_log", JSON.stringify(fakeLog));

        if (isVideo) {
            params.append("type", "5");
            params.append("type_exam", "0");
            params.append("total_time", SESSION.video_length);
            params.append("current_time", SESSION.video_length);
            params.append("time_spent", totalSeconds + 2);
            params.append("score_10", "10");
            params.append("totalq", totalPackages);
            params.append("score", tn_score_calc);
            params.append("max_score", max_tn_score);
            params.append("answered", totalPackages);
            params.append("correct", totalPackages);
            params.append("count_problems", totalPackages);
            params.append("percent", "100");
            params.append("pscore", "10");
            params.append("score_status", "10");
            let videoLogObj = {};
            videoLogObj[timeInit] = "start";
            videoLogObj[timeInit + 1] = "start";
            videoLogObj[timeInit + 10] = "reload";
            params.append("log", JSON.stringify(videoLogObj));
            
        } else if (isExam) {
            params.append("time_init", timeInit);
            params.append("time_spent", totalSeconds);
            
            params.append("score", tn_score_calc);
            params.append("max_score", max_tn_score + tl_max_calc);
            params.append("tn_score", tn_score_calc);
            params.append("type_exam", "1");
            params.append("correct", tn_score_calc);
            params.append("wrong", 0);
            
            params.append("name_user", "");
            params.append("tl_score", "0");
            params.append("times", "0");
            params.append("iframe", "false");

            let current_t = timeInit;
            let timeForReading = Math.floor(totalSeconds * 0.1);
            current_t += timeForReading;

            let total_qs = SESSION.raw_questions.length;
            let usableTime = Math.max(10, totalSeconds - timeForReading - 10);
            let baseInterval = usableTime / (total_qs || 1);

            for(let c = 0; c < total_qs; c++) {
                let randomFactor = 0.7 + (Math.random() * 0.6);
                let step = Math.floor(baseInterval * randomFactor);

                current_t += step;
                if (current_t >= timeInit + totalSeconds) current_t = timeInit + totalSeconds - 2;

                params.append(`choose_log[${c}][ind]`, c);
                params.append(`choose_log[${c}][t]`, Math.floor(current_t));
                params.append(`choose_log[${c}][l]`, c + 1);
            }
        } else {
            params.append("time_init", timeInit);
            params.append("time_spent", totalSeconds);
            params.append("time_elapsed", totalSeconds);
            params.append("score", "100");
            params.append("score_10", "10");
            params.append("star", "20");
            params.append("theta", "0");
            params.append("max_score", "100");
            params.append("answered", totalPackages);
            params.append("correct", totalPackages);
            params.append("wrong", "0");
            params.append("missed", "0");
            params.append("count_problems", totalPackages);
            params.append("type", "3");
            params.append("type_exam", "0");

            let practiceLogObj = {};
            practiceLogObj[timeInit] = "start";
            practiceLogObj[timeInit + 1] = "start";
            params.append("log", JSON.stringify(practiceLogObj));
        }

        params.append("count_redo", "0");
        params.append("ended", "1");
        params.append("save_star", "1");

        try {
            if(window.addLog) window.addLog(`Đang gửi dữ liệu bài ${mode} (${userMins}p${userSecs}s)...`, "warn");
            const response = await fetch("/course/teacher-static", {
                method: 'POST',
                headers: {
                    "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
                    "x-csrf-token": SESSION.meta.csrf_token || document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || "",
                    "x-requested-with": "XMLHttpRequest"
                },
                body: params.toString()
            });
            if (!response.ok) {
                if(window.addLog) window.addLog(`❌ Lỗi server: ${response.status}`, "error");
                return false;
            }
            return true;
        } catch(err) {
            if(window.addLog) window.addLog(`❌ Lỗi kết nối máy chủ OLM!`, "error");
            return false;
        }
    };

    // ========== MÀN HÌNH KHÓA NÂNG CAO ==========
    function buildLockScreen(reason) {
        if(document.getElementById('tiep-lock-overlay')) return;
        
        console.log("[SECURE] Tạo màn hình khóa, reason:", reason);
        
        let lockStyle = document.getElementById('tiep-lock-style');
        if(!lockStyle) {
            lockStyle = document.createElement('style');
            lockStyle.id = 'tiep-lock-style';
            document.head.appendChild(lockStyle);
        }
        lockStyle.textContent = getLockScreenStyles();

        const overlay = document.createElement('div');
        overlay.id = 'tiep-lock-overlay';
        const tlFx = getThemeColors(CURRENT_THEME).panelExtra || '';
        overlay.innerHTML = `
            <div id="tiep-lock-panel">
                ${tlFx}
                <div id="tl-header">
                    <span class="tl-brand-name">🚀 THIÊN TAI TÙ TỘI // GOD MODE v3.2</span>
                    <span class="tl-header-tag">MAX SECURE</span>
                </div>
                <div id="tl-body">
                    <div class="tl-left-col">
                        <div class="tl-logo">🎓</div>
                        <div class="tl-left-title">OLM GOD MODE</div>
                        <div class="tl-left-sub">Hệ thống kích hoạt<br>bản quyền v3.2</div>
                        <div class="tl-hwid" id="hwid-display"></div>
                    </div>
                    <div class="tl-right-col">
                        <div class="tl-subtitle">🔐 NHẬP LICENSE KEY ĐỂ KÍCH HOẠT</div>
                        ${reason ? `<div class="tl-warning">⚠️ ${reason}</div>` : ''}
                        <input type="text" class="tl-input" id="input-key" placeholder="Nhập key bản quyền..." autocomplete="off" spellcheck="false">
                        <button class="tl-btn tl-btn-unlock" id="btn-unlock">🔓 KÍCH HOẠT NGAY</button>
                        <button class="tl-btn tl-btn-vip" id="btn-buy">💎 MUA KEY (LIÊN HỆ ADMIN)</button>
                        <div id="error-msg"></div>
                        <div class="tl-footer">🔒 Key được kiểm tra định kỳ • Bảo mật HWID • MAX SECURE v3.2</div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        
        const hwidSpan = document.getElementById('hwid-display');
        if(hwidSpan) hwidSpan.innerText = `🔑 HWID: ${generateHWID()}`;
        
        document.getElementById('btn-buy').onclick = () => {
            window.open(ZALO_LINK, '_blank');
        };
        
        let isVerifying = false;
        document.getElementById('btn-unlock').onclick = async () => {
            if(isVerifying) return;

            // ===== RATE LIMITING: chống brute-force key =====
            const rlCheck = RATE_LIMIT.canAttempt();
            if (!rlCheck.allowed) {
                const waitSec = Math.ceil(rlCheck.waitMs / 1000);
                const errBoxRL = document.getElementById('error-msg');
                errBoxRL.innerText = `⏱️ Quá nhiều lần thử sai! Vui lòng đợi ${waitSec} giây.`;
                errBoxRL.style.display = 'block';
                return;
            }
            
            const inputKey = document.getElementById('input-key').value.trim().toUpperCase();
            const hwid = generateHWID();
            const olmName = getOlmUsername() || 'KhongXacDinh';
            const btn = document.getElementById('btn-unlock');
            const errBox = document.getElementById('error-msg');
            
            if(!inputKey) {
                errBox.innerText = "❌ Vui lòng nhập key!";
                errBox.style.display = 'block';
                return;
            }
            
            isVerifying = true;
            btn.innerHTML = '⏳ ĐANG XÁC THỰC...';
            btn.disabled = true;
            errBox.style.display = 'none';
            
            const result = await onlineKeyCheck(inputKey, hwid, olmName);
            
            if(result.success) {
                RATE_LIMIT.recordSuccess(); // ===== Reset rate limit khi thành công =====
                await saveKeySecurely(inputKey, result.type, result.expires_at); // ===== AWAIT AES-GCM =====
                startPeriodicCheck(inputKey, hwid, olmName, (msg) => {
                    showCustomModal({ icon:'⚠️', title:'KEY ĐÃ BỊ KHÓA!', lines:[msg,'Tool sẽ bị khóa ngay lập tức!'] });
                    if(document.getElementById('tiep-lock-overlay')) return;
                    buildLockScreen(msg);
                    const panel = document.getElementById('panel');
                    if(panel) panel.remove();
                });
                document.getElementById('tiep-lock-overlay').remove();
                const keyTypeDisplay = result.type ? result.type.toUpperCase() : 'THƯỜNG';
                const isPremium = isPremiumKey();
                // Tính dòng thông báo ngày hết hạn / còn lại
                let expiryLine = '';
                if (result.expires_at) {
                    const expDate = new Date(result.expires_at);
                    const daysLeft = Math.ceil((expDate - new Date()) / (1000 * 60 * 60 * 24));
                    const expStr = expDate.toLocaleDateString('vi-VN');
                    if (daysLeft > 0) {
                        expiryLine = `📅 Hết hạn: <b>${expStr}</b> (còn <b>${daysLeft}</b> ngày)`;
                    } else if (daysLeft === 0) {
                        expiryLine = `📅 Hết hạn: <b>Hôm nay</b> (${expStr})`;
                    } else {
                        expiryLine = `📅 Hết hạn: <b>${expStr}</b> <span style="color:#ff4444;">(đã hết hạn)</span>`;
                    }
                }
                if (!isPremium) {
                    showCustomModal({
                        icon: '✅',
                        title: 'KÍCH HOẠT THÀNH CÔNG!',
                        lines: [
                            `Loại key: <b>${keyTypeDisplay}</b>`,
                            ...(expiryLine ? [expiryLine] : []),
                            `<span style="color:#ffc107;">⚠️ Key thường: Chức năng "CHUẨN BỊ 10 ĐIỂM" bị vô hiệu hóa.</span>`,
                            `💎 Nâng cấp lên PREMIUM để dùng đầy đủ tính năng!`
                        ],
                        onOk: () => createUI()
                    });
                } else {
                    showCustomModal({
                        icon: '💎',
                        title: 'KÍCH HOẠT THÀNH CÔNG!',
                        lines: [
                            `Loại key: <b>${keyTypeDisplay}</b> 💎`,
                            ...(expiryLine ? [expiryLine] : []),
                            `🔓 Tất cả tính năng đã được mở khoá!`
                        ],
                        onOk: () => createUI()
                    });
                }
            } else {
                RATE_LIMIT.recordFailure(); // ===== Ghi nhận thất bại, tăng delay =====
                const rlState = RATE_LIMIT.canAttempt();
                let errMsg = result.message || "❌ Key không hợp lệ hoặc đã bị khóa!";
                if (!rlState.allowed) {
                    const waitSec = Math.ceil(rlState.waitMs / 1000);
                    errMsg += ` (Thử lại sau ${waitSec}s)`;
                }
                errBox.innerText = errMsg;
                errBox.style.display = 'block';
                btn.innerHTML = '🔓 KÍCH HOẠT';
                btn.disabled = false;
                isVerifying = false;
            }
        };
    }

    // ========== UI (GIỮ NGUYÊN NHƯNG THÊM HIỂN THỊ LOẠI KEY) ==========
    function createUI() {
        if(document.getElementById('panel')) return;
        
        let uiStyle = document.getElementById('tiep-ui-style');
        if(!uiStyle) {
            uiStyle = document.createElement('style');
            uiStyle.id = 'tiep-ui-style';
            document.head.appendChild(uiStyle);
        }
        uiStyle.textContent = getMainUIStyles();

        let keyType = KEY_STATUS.type || localStorage.getItem('_tiep_key_type') || 'THƯỜNG';
        // Xác định badge theo loại key: THUONG/thường = badge thường, PREMIUM/VIP/UNLIMITED = badge premium
        let badgeClass, badgeIcon;
        const keyTypeUpper = keyType.toString().toUpperCase();
        if (keyTypeUpper === 'UNLIMITED') {
            badgeClass = 'badge unlimited';
            badgeIcon = '🔥 UNLIMITED';
        } else if (keyTypeUpper === 'PREMIUM' || keyTypeUpper === 'VIP') {
            badgeClass = 'badge vip';
            badgeIcon = '💎 PREMIUM';
        } else {
            // Key thường (THUONG, FREE, v.v.)
            badgeClass = 'badge';
            badgeIcon = '🔑 THƯỜNG';
        }

        const tc = getThemeColors(CURRENT_THEME);
        // Build theme cards for settings panel
        const themeList = ['default','gray','pink'];
        const themeCardsHTML = themeList.map(t => {
            const tInfo = getThemeColors(t);
            const isActive = (t === CURRENT_THEME);
            return `<div class="theme-card ${isActive ? 'tc-active' : ''}" data-theme="${t}">
                <div class="theme-preview" style="background:${tInfo.previewBg};border:1px solid ${tInfo.previewBorder};">
                    <div class="theme-preview-inner"><span class="theme-preview-text" style="color:${tInfo.previewText};">${tInfo.themeLabel.replace(/^[^\s]+\s/,'').toUpperCase()}</span></div>
                </div>
                <div class="theme-label">${tInfo.themeLabel}</div>
            </div>`;
        }).join('');

        const container = document.createElement('div');
        container.innerHTML = `
            <button id="floatBtn">⚡</button>
            <div id="panel" class="hidden">
                ${tc.panelExtra || ''}
                <div id="header">
                    <div class="brand">
                        <span class="brand-icon">🚀</span>
                        <span class="brand-name">THIÊN TAI TÙ TỘI // GOD MODE</span>
                        <span class="${badgeClass}">${badgeIcon}</span>
                    </div>
                    <div class="header-right">
                        <button id="settingsBtn" title="Cài đặt giao diện">⚙</button>
                        <span class="hdr-divider"></span>
                        <button id="closeBtn">✕</button>
                    </div>
                </div>

                <!-- SETTINGS OVERLAY -->
                <div id="settings-overlay" class="so-hidden">
                    <div class="so-header">
                        <span class="so-title">⚙ CÀI ĐẶT GIAO DIỆN</span>
                        <button id="soCloseBtn">✕</button>
                    </div>
                    <div class="so-body">
                        <div class="so-section-label">🎨 Chọn màu sắc giao diện</div>
                        <div class="theme-cards">${themeCardsHTML}</div>
                        <div class="so-divider"></div>
                        <div class="so-hint">Áp dụng ngay lập tức cho toàn bộ giao diện<br>kể cả màn hình đăng nhập và thông báo key</div>
                        <div class="so-divider"></div>
                        <div class="so-section-label">🔑 Quản lý key</div>
                        <button id="btnChangeKey" class="so-change-key-btn">🔄 ĐỔI KEY</button>
                        <div class="so-hint" style="margin-top:4px;">Xoá key hiện tại và quay về màn hình đăng nhập</div>
                    </div>
                </div>

                <!-- BODY: HAI CỘT -->
                <div id="body">
                    <!-- CỘT TRÁI: TRẠNG THÁI + LOG -->
                    <div class="panel-left">
                        <div class="sect-title">⚡ Trạng thái hệ thống</div>
                        <div class="status-row">✅ Nạp dữ liệu:&nbsp;<span id="qCount" style="color:#34d399;font-weight:700;">${SESSION.raw_questions.length}</span>&nbsp;câu</div>
                        <div class="status-row">⚡ Chế độ:&nbsp;<span id="detectedMode" style="color:${tc.c1};font-weight:700;">${SESSION.auto_mode.toUpperCase()}</span></div>
                        <div class="status-row">🔑 Key:&nbsp;<span style="color:#fbbf24;">${keyType}</span>${KEY_STATUS.expires_at ? `&nbsp;<span style="color:rgba(255,255,255,0.3);font-size:9px;">(exp: ${new Date(KEY_STATUS.expires_at).toLocaleDateString('vi-VN')})</span>` : ''}</div>
                        <div class="console-wrap" id="logBox"></div>
                    </div>
                    <!-- CỘT PHẢI: ĐIỀU KHIỂN -->
                    <div class="panel-right">
                        <div class="ctrl-group">
                            <div class="ctrl-label">📦 Chế độ vượt rào</div>
                            <div class="ctrl-row">
                                <span class="ctrl-row-icon">🎓</span>
                                <select id="modeSelect">
                                    <option value="practice">Luyện Tập</option>
                                    <option value="exam" selected>Kiểm Tra</option>
                                    <option value="video">Video Quiz</option>
                                </select>
                            </div>
                        </div>
                        <div class="ctrl-group" id="timeConfigWrap">
                            <div class="ctrl-label">⏱ Thời gian làm bài (phút)</div>
                            <div class="ctrl-row">
                                <span class="ctrl-row-icon">⏰</span>
                                <input type="number" step="0.01" class="god-input" id="god-time" value="25.00" placeholder="Phút.Giây">
                            </div>
                        </div>
                        <div class="ctrl-group">
                            <div class="ctrl-label">🎯 Điểm mục tiêu</div>
                            <div class="ctrl-row">
                                <span class="ctrl-row-icon">⭐</span>
                                <span class="ctrl-static-val">10đ</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- NÚT HÀNH ĐỘNG -->
                <div class="panel-action">
                    <button id="fireBtn">▶ CHUẨN BỊ 10 ĐIỂM</button>
                </div>

                <!-- FOOTER -->
                <div class="footer">
                    <span>THIÊN TAI TÙ TỘI © 2026 // MAX SECURE v3.2</span>
                    <div style="width:6px;height:6px;border-radius:50%;background:#34d399;box-shadow:0 0 6px #34d399;animation:blink 1.8s infinite;"></div>
                </div>
            </div>
        `;
        document.body.appendChild(container);

        window.addLog = function(msg, type = 'info') {
            const box = document.getElementById('logBox');
            if(!box) return;
            const line = document.createElement('div');
            line.className = `log-line ${type}`;
            const time = new Date().toLocaleTimeString('vi-VN', {hour:'2-digit',minute:'2-digit',second:'2-digit'});
            line.innerHTML = `[${time}] ${msg}`;
            box.appendChild(line);
            box.scrollTop = box.scrollHeight;
        };

        const floatBtn = document.getElementById('floatBtn');
        const panel = document.getElementById('panel');
        const closeBtn = document.getElementById('closeBtn');
        if (floatBtn) floatBtn.onclick = () => panel.classList.toggle('hidden');
        if (closeBtn) closeBtn.onclick = () => {
            panel.classList.add('hidden');
            const so = document.getElementById('settings-overlay');
            if(so) so.classList.add('so-hidden');
        };

        // ====== SETTINGS PANEL LOGIC ======
        const settingsBtn = document.getElementById('settingsBtn');
        const settingsOverlay = document.getElementById('settings-overlay');
        const soCloseBtn = document.getElementById('soCloseBtn');

        if(settingsBtn && settingsOverlay) {
            settingsBtn.onclick = () => {
                const isOpen = !settingsOverlay.classList.contains('so-hidden');
                settingsOverlay.classList.toggle('so-hidden');
                settingsBtn.classList.toggle('active', !isOpen);
            };
        }
        if(soCloseBtn) {
            soCloseBtn.onclick = () => {
                settingsOverlay.classList.add('so-hidden');
                if(settingsBtn) settingsBtn.classList.remove('active');
            };
        }

        if(settingsOverlay) {
            settingsOverlay.querySelectorAll('.theme-card').forEach(card => {
                card.addEventListener('click', () => {
                    const newTheme = card.dataset.theme;
                    if(newTheme === CURRENT_THEME) {
                        settingsOverlay.classList.add('so-hidden');
                        if(settingsBtn) settingsBtn.classList.remove('active');
                        return;
                    }
                    // Cập nhật active card ngay
                    settingsOverlay.querySelectorAll('.theme-card').forEach(c => {
                        c.classList.toggle('tc-active', c.dataset.theme === newTheme);
                    });
                    // Áp dụng theme
                    applyThemeLive(newTheme);
                    // Cập nhật fx petals trong panel nếu đang hiển thị
                    const existFx = panel.querySelector('#theme-fx-bar, #theme-fx-petals');
                    if(existFx) existFx.remove();
                    const newTc = getThemeColors(newTheme);
                    if(newTc.panelExtra) {
                        const tmp = document.createElement('div');
                        tmp.innerHTML = newTc.panelExtra;
                        const fxEl = tmp.firstElementChild;
                        if(fxEl) panel.insertBefore(fxEl, panel.firstChild);
                    }
                    // Đóng settings sau delay nhỏ
                    setTimeout(() => {
                        settingsOverlay.classList.add('so-hidden');
                        if(settingsBtn) settingsBtn.classList.remove('active');
                    }, 320);
                });
            });
        }

        const modeSelect = document.getElementById('modeSelect');
        const detectedMode = document.getElementById('detectedMode');
        const timeConfigWrap = document.getElementById('timeConfigWrap');
        if (modeSelect) {
            modeSelect.addEventListener('change', function() {
                if (detectedMode) detectedMode.textContent = this.value.toUpperCase();
                // time always visible in new 2-column layout
            });
        }

        let isFiring = false;
        const fireBtn = document.getElementById('fireBtn');
        if (fireBtn) {
            // ========== KIỂM TRA LOẠI KEY CHO NÚT CHUẨN BỊ 10 ĐIỂM ==========
            if (!isPremiumKey()) {
                // Key thường: vô hiệu hóa nút CHUẨN BỊ 10 ĐIỂM
                fireBtn.innerHTML = '🔒 CHUẨN BỊ 10 ĐIỂM (CHỈ PREMIUM)';
                fireBtn.style.background = 'linear-gradient(135deg, #444, #666)';
                fireBtn.style.cursor = 'not-allowed';
                fireBtn.style.opacity = '0.6';
                fireBtn.title = 'Chức năng này chỉ dành cho key PREMIUM. Liên hệ để nâng cấp!';
                fireBtn.onclick = function(e) {
                    e.preventDefault();
                    addLog('🔒 Chức năng này yêu cầu key PREMIUM!', 'error');
                    addLog('💎 Liên hệ admin để nâng cấp key PREMIUM.', 'warn');
                    showCustomModal({ icon:'🔒', title:'YÊU CẦU KEY PREMIUM', lines:['Chức năng "CHUẨN BỊ 10 ĐIỂM" chỉ dành cho key PREMIUM!','Key của bạn là key <b>THƯỜNG</b>.','💎 Liên hệ admin để nâng cấp lên PREMIUM!'] });
                };
            } else {
                // Key PREMIUM: hoạt động bình thường
                fireBtn.onclick = async function(e) {
                    if(isFiring) return;
                    isFiring = true;
                    this.textContent = '⏳ ĐANG XỬ LÝ...';
                    this.style.background = 'linear-gradient(135deg, #555 0%, #666 100%)';
                    this.style.cursor = 'not-allowed';

                    let success = await window.tiepFirePayload();
                    if(success) {
                        this.innerHTML = '✅ HACK THÀNH CÔNG!';
                        this.style.background = 'linear-gradient(135deg, #00b09b, #00e676)';
                        addLog("Đã nộp bài, chuẩn bị tải lại!", "success");
                        setTimeout(() => window.location.reload(), 2500);
                    } else {
                        this.innerHTML = '❌ LỖI! THỬ LẠI';
                        this.style.background = '#ef233c';
                        setTimeout(() => {
                            isFiring = false;
                            this.innerHTML = '💥 CHUẨN BỊ 10 ĐIỂM';
                            this.style.background = '';
                            this.style.cursor = 'pointer';
                        }, 2000);
                    }
                };
            }
        }

        const header = document.getElementById('header');
        let isDragging = false, startX, startY, initLeft, initTop;
        if (header) {
            header.onmousedown = (e) => {
                if(e.target.id === 'closeBtn') return;
                isDragging = true;
                startX = e.clientX;
                startY = e.clientY;
                const r = panel.getBoundingClientRect();
                initLeft = r.left;
                initTop = r.top;
            };
        }
        document.onmousemove = (e) => {
            if(!isDragging) return;
            panel.style.left = (initLeft + e.clientX - startX) + 'px';
            panel.style.top = (initTop + e.clientY - startY) + 'px';
            panel.style.transform = 'none';
        };
        document.onmouseup = () => { isDragging = false; };

        if(SESSION.raw_questions.length > 0) {
            addLog(`Đã nạp sẵn ${SESSION.raw_questions.length} câu từ bộ nhớ!`, "success");
            renderQuestionsInPanel(SESSION.raw_questions);
        }
        addLog(`🔐 Hệ thống bảo mật v3.2 MAX SECURE - Key: ${keyType}`, "success");
        addLog(`⏱️ Tool sẽ tự động kiểm tra key mỗi 3 phút (AES-256-GCM)`, "info");
        if (!isPremiumKey()) {
            addLog(`⚠️ Key thường: Chức năng "CHUẨN BỊ 10 ĐIỂM" bị khoá!`, "warn");
            addLog(`💎 Nâng cấp PREMIUM để mở khoá toàn bộ tính năng.`, "warn");
        } else {
            addLog(`💎 Key PREMIUM: Tất cả tính năng đã được mở khoá!`, "success");
        }

        // ====== NÚT ĐỔI KEY TRONG CÀI ĐẶT ======
        const btnChangeKey = document.getElementById('btnChangeKey');
        if(btnChangeKey) {
            btnChangeKey.onclick = () => {
                showConfirmModal({
                    icon: '🔄',
                    title: 'ĐỔI KEY?',
                    lines: [
                        'Key hiện tại sẽ bị <b>xoá hoàn toàn</b>.',
                        'Bạn sẽ được đưa về màn hình đăng nhập.'
                    ],
                    okText: '🔄 ĐỔI KEY',
                    cancelText: 'HỦY',
                    onOk: () => {
                        if(CHECK_INTERVAL) clearInterval(CHECK_INTERVAL);
                        wipeAllKeys();
                        const panelEl = document.getElementById('panel');
                        if(panelEl) panelEl.remove();
                        const floatBtnEl = document.getElementById('floatBtn');
                        if(floatBtnEl) floatBtnEl.remove();
                        buildLockScreen();
                    }
                });
            };
        }

        // ====== POPUP THÔNG BÁO CẬP NHẬT (1 lần / version) ======
        showUpdatePopup();
    }

    // ========== KHỞI CHẠY VỚI BẢO MẬT v3.2 ==========
    async function initApp() {
        console.log("[SECURE] Khởi động hệ thống bảo mật v3.2 - MAX SECURE");
        setupAntiDetect();
        setupAntiDevtools(); // ===== NEW: phát hiện DevTools =====
        
        const storedKey = await getStoredKey(); // ===== AWAIT: async AES-GCM decrypt + integrity check =====
        const hwid = generateHWID();
        const olmName = getOlmUsername() || 'KhongXacDinh';
        
        if (!storedKey) {
            console.log("[SECURE] Không tìm thấy key -> hiển thị màn hình khóa");
            buildLockScreen();
            return;
        }
        
        console.log("[SECURE] Tìm thấy key đã lưu, đang kiểm tra online...");
        
        const result = await onlineKeyCheck(storedKey, hwid, olmName);
        
        if (result.success) {
            console.log("[SECURE] Key hợp lệ:", result.type);
            await saveKeySecurely(storedKey, result.type, result.expires_at); // ===== AWAIT: AES-GCM encrypt =====
            startPeriodicCheck(storedKey, hwid, olmName, (msg) => {
                showCustomModal({ icon:'⚠️', title:'KEY ĐÃ BỊ KHÓA!', lines:[msg,'Tool sẽ bị khóa ngay lập tức!'] });
                if(document.getElementById('tiep-lock-overlay')) return;
                buildLockScreen(msg);
                const panel = document.getElementById('panel');
                if(panel) panel.remove();
            });
            createUI();
        } else {
            console.log("[SECURE] Key không hợp lệ hoặc đã bị thu hồi:", result.message);
            wipeAllKeys();
            buildLockScreen(result.message || "Key đã hết hạn hoặc bị khóa!");
        }
    }

    // Khởi chạy
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initApp);
    } else {
        initApp();
    }

})();
