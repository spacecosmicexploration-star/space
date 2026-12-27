
/* =====================================
   SPACE — PREMIUM FUTURISTA
===================================== */

:root {
    --blue: #36a8ff;
    --blue-light: #75c8ff;
    --purple: #8765ff;
    --black: #050816;
    --dark: #080d1d;
    --card: #0d1529;
    --white: #f5f8ff;
    --gray: #9aa9c4;
    --border: rgba(130, 170, 255, .13);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    scroll-padding-top: 100px;
}

body {
    background: var(--black);
    color: var(--white);
    font-family: 'Inter', sans-serif;
    overflow-x: hidden;
}

a {
    text-decoration: none;
    color: inherit;
}

button {
    font-family: inherit;
    cursor: pointer;
}

.container {
    width: min(1180px, 90%);
    margin: auto;
}

::selection {
    background: var(--blue);
    color: var(--black);
}

/* =====================================
   FUNDO ESPACIAL
===================================== */

.space-background {
    position: fixed;
    inset: 0;
    z-index: -2;
    pointer-events: none;
    overflow: hidden;
    background: #050816;
}

.background-glow {
    position: absolute;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    filter: blur(130px);
    opacity: .12;
}

.glow-one {
    background: #176fff;
    top: -250px;
    left: -200px;
}

.glow-two {
    background: #753cff;
    right: -250px;
    bottom: -250px;
}

.background-stars {
    position: absolute;
    inset: 0;
    opacity: .35;
    background-image:
        radial-gradient(1px 1px at 20% 30%, white 100%, transparent),
        radial-gradient(1px 1px at 80% 20%, white 100%, transparent),
        radial-gradient(2px 2px at 50% 70%, white 100%, transparent),
        radial-gradient(1px 1px at 90% 80%, white 100%, transparent),
        radial-gradient(1px 1px at 10% 90%, white 100%, transparent);
    background-size: 230px 230px;
}

/* =====================================
   CABEÇALHO
===================================== */

.header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 82px;
    z-index: 1000;
    background: rgba(5, 8, 22, .88);
    backdrop-filter: blur(18px);
    border-bottom: 1px solid var(--border);
}

.header-content {
    width: min(1180px, 90%);
    height: 100%;
    margin: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.logo {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 34px;
    font-weight: 900;
    letter-spacing: 3px;
}

.logo-icon,
.logo-dot {
    color: var(--blue);
}

.logo-icon {
    margin-right: 5px;
}

.navbar {
    display: flex;
    align-items: center;
    gap: 28px;
}

.navbar a {
    color: #aab6cd;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1.2px;
    transition: .3s;
}

.navbar a:hover {
    color: var(--blue);
}

.header-button {
    padding: 13px 18px;
    border: 1px solid rgba(54, 168, 255, .5);
    color: var(--blue-light);
    font-size: 10px;
    font-weight: 900;
    letter-spacing: 1px;
    transition: .3s;
}

.header-button:hover {
    background: var(--blue);
    color: var(--black);
}

.header-button span {
    margin-left: 8px;
}

.menu-toggle {
    display: none;
    background: none;
    border: 0;
    color: white;
    font-size: 25px;
}

/* =====================================
   HERO
===================================== */

.hero {
    min-height: 740px;
    height: 100vh;
    max-height: 950px;
    position: relative;
    display: flex;
    align-items: center;
    overflow: hidden;
    background:
        linear-gradient(90deg, rgba(5,8,22,.98), rgba(5,8,22,.72) 55%, rgba(5,8,22,.3)),
        linear-gradient(0deg, #050816, transparent 50%),
        radial-gradient(ellipse at 75% 40%, #172c65, #080d22 55%, #050816);
}

.hero::before {
    content: "";
    position: absolute;
    width: 650px;
    height: 650px;
    right: 0;
    top: 10%;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(54,168,255,.16), transparent 70%);
    filter: blur(35px);
}

.hero::after {
    content: "";
    position: absolute;
    width: 380px;
    height: 380px;
    right: 12%;
    top: 22%;
    border-radius: 50%;
    border: 1px solid rgba(117,200,255,.08);
    box-shadow:
        0 0 100px rgba(54,168,255,.08),
        inset 0 0 80px rgba(54,168,255,.05);
}

.hero-overlay {
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 75% 40%, transparent, rgba(5,8,22,.3) 75%);
}

.hero-content {
    position: relative;
    z-index: 2;
    padding-top: 70px;
}

.hero-tag {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 11px 15px;
    border: 1px solid rgba(54,168,255,.3);
    background: rgba(54,168,255,.07);
    color: var(--blue-light);
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 2px;
    margin-bottom: 30px;
}

.status-dot {
    display: inline-block;
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: #42e6a4;
    box-shadow: 0 0 12px #42e6a4;
}

.hero-pretitle {
    color: #8ba5ca;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 4px;
    margin-bottom: 18px;
}

.hero h1 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: clamp(65px, 10vw, 125px);
    font-weight: 900;
    line-height: .86;
    letter-spacing: -2px;
    margin-bottom: 30px;
}

.hero h1 span {
    color: var(--blue);
    text-shadow: 0 0 35px rgba(54,168,255,.3);
}

.hero-content > p {
    max-width: 510px;
    color: #a9b6d0;
    font-size: 14px;
    line-height: 1.9;
    margin-bottom: 35px;
}

.hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 13px;
}

.primary-button,
.secondary-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 17px 23px;
    font-size: 10px;
    font-weight: 900;
    letter-spacing: 1px;
    transition: .3s;
}

.primary-button {
    background: var(--blue);
    color: var(--black);
    box-shadow: 0 0 25px rgba(54,168,255,.2);
}

.primary-button:hover {
    background: #8bd2ff;
    transform: translateY(-3px);
    box-shadow: 0 0 35px rgba(54,168,255,.4);
}

.secondary-button {
    border: 1px solid rgba(255,255,255,.2);
    color: white;
}

.secondary-button:hover {
    border-color: var(--blue);
    color: var(--blue);
}

.hero-bottom {
    position: absolute;
    bottom: 35px;
    left: 0;
    width: 100%;
    display: flex;
    justify-content: space-between;
    color: #73829e;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 2px;
}

/* =====================================
   INFORMAÇÕES RÁPIDAS
===================================== */

.quick-info {
    position: relative;
    z-index: 3;
    background: #091124;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
}

.quick-info-grid {
    width: min(1180px, 90%);
    margin: auto;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
}

.quick-info-item {
    padding: 30px 20px;
    border-right: 1px solid var(--border);
}

.quick-info-item:first-child {
    border-left: 1px solid var(--border);
}

.info-label {
    display: block;
    color: #7386a8;
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 1.5px;
    margin-bottom: 10px;
}

.quick-info-item strong {
    display: block;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 24px;
    color: var(--blue-light);
}

.quick-info-item small {
    display: block;
    color: #8291ab;
    font-size: 10px;
    margin-top: 6px;
}

/* =====================================
   RELÓGIO MUNDIAL — SPACE
===================================== */

.world-clock-section {
    position: relative;
    padding: 110px 0;
    overflow: hidden;
    background:
        radial-gradient(ellipse at 15% 30%, rgba(54,168,255,.08), transparent 40%),
        radial-gradient(ellipse at 85% 75%, rgba(135,101,255,.08), transparent 40%),
        #070c1b;
    border-bottom: 1px solid var(--border);
}

.world-clock-section::before {
    content: "";
    position: absolute;
    width: 420px;
    height: 420px;
    top: 5%;
    right: -250px;
    border-radius: 50%;
    background: rgba(54,168,255,.09);
    filter: blur(100px);
    pointer-events: none;
}

.world-clock-section .container {
    position: relative;
    z-index: 1;
}

/* Pesquisa */

.world-clock-search {
    position: relative;
    padding: 28px;
    margin-bottom: 28px;
    background:
        linear-gradient(135deg, rgba(17,30,57,.95), rgba(8,15,31,.98));
    border: 1px solid rgba(54,168,255,.22);
    box-shadow: 0 15px 50px rgba(0,0,0,.2);
}

.world-clock-search::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100px;
    height: 2px;
    background: var(--blue);
    box-shadow: 0 0 15px var(--blue);
}

.world-clock-search-info {
    display: flex;
    align-items: center;
    gap: 15px;
    margin-bottom: 23px;
}

.world-clock-search-icon {
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--blue-light);
    font-size: 27px;
    background: rgba(54,168,255,.1);
    border: 1px solid rgba(54,168,255,.2);
}

.world-clock-search-info strong {
    display: block;
    color: var(--white);
    font-size: 11px;
    font-weight: 900;
    letter-spacing: 1.5px;
    margin-bottom: 6px;
}

.world-clock-search-info small {
    color: var(--gray);
    font-size: 11px;
}

.world-clock-input-area {
    display: flex;
    gap: 12px;
}

.world-clock-input-area input {
    flex: 1;
    min-width: 0;
    height: 56px;
    padding: 0 18px;
    outline: none;
    color: white;
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    background: rgba(3,8,20,.7);
    border: 1px solid rgba(130,170,255,.2);
    transition: .3s;
}

.world-clock-input-area input::placeholder {
    color: #71819e;
}

.world-clock-input-area input:focus {
    border-color: var(--blue);
    box-shadow: 0 0 20px rgba(54,168,255,.1);
}

.world-clock-input-area button {
    min-width: 155px;
    padding: 0 20px;
    color: #06101f;
    background: var(--blue);
    border: 1px solid var(--blue);
    font-size: 10px;
    font-weight: 900;
    letter-spacing: 1px;
    transition: .3s;
}

.world-clock-input-area button:hover {
    background: var(--blue-light);
    box-shadow: 0 0 25px rgba(54,168,255,.25);
    transform: translateY(-2px);
}

.world-clock-input-area button span {
    margin-left: 8px;
    font-size: 16px;
}

.world-clock-feedback {
    min-height: 15px;
    margin-top: 16px;
    color: #7188aa;
    font-size: 8px;
    font-weight: 800;
    letter-spacing: 1.2px;
    line-height: 1.7;
}

/* Grade de relógios */

.world-clock-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
}

/* Cartões */

.world-clock-card {
    position: relative;
    min-width: 0;
    min-height: 225px;
    padding: 25px;
    overflow: hidden;
    background:
        linear-gradient(145deg, rgba(17,29,55,.98), rgba(7,14,29,.98));
    border: 1px solid rgba(130,170,255,.15);
    transition: .35s;
}

.world-clock-card::before {
    content: "";
    position: absolute;
    width: 170px;
    height: 170px;
    right: -100px;
    top: -100px;
    border-radius: 50%;
    background: rgba(54,168,255,.13);
    filter: blur(35px);
    pointer-events: none;
}

.world-clock-card::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    width: 0;
    height: 2px;
    background: var(--blue);
    box-shadow: 0 0 15px var(--blue);
    transition: .4s;
}

.world-clock-card:hover {
    transform: translateY(-5px);
    border-color: rgba(54,168,255,.45);
    box-shadow: 0 15px 35px rgba(0,0,0,.2);
}

.world-clock-card:hover::after {
    width: 100%;
}

.world-clock-card-top {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
}

.world-clock-live {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #79dcb6;
    font-size: 8px;
    font-weight: 900;
    letter-spacing: 1px;
}

.world-clock-live .status-dot {
    width: 6px;
    height: 6px;
}

.world-clock-card h3 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 29px;
    line-height: 1;
    margin-top: 16px;
    color: white;
}

.world-clock-country {
    margin-top: 7px;
    color: #91a2bf;
    font-size: 10px;
}

.world-clock-globe {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    color: var(--blue-light);
    font-size: 25px;
    background: rgba(54,168,255,.08);
    border: 1px solid rgba(54,168,255,.17);
    border-radius: 50%;
    flex-shrink: 0;
}

.world-clock-time {
    position: relative;
    z-index: 1;
    margin: 26px 0 22px;
    white-space: nowrap;
}

.world-clock-hours {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: clamp(35px, 4vw, 48px);
    font-weight: 700;
    letter-spacing: 2px;
    color: var(--blue-light);
    text-shadow: 0 0 20px rgba(54,168,255,.2);
    font-variant-numeric: tabular-nums;
}

.world-clock-card-bottom {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-top: 16px;
    border-top: 1px solid var(--border);
}

.world-clock-date {
    color: #c0cce0;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: .5px;
}

.world-clock-zone {
    color: #7188aa;
    font-size: 8px;
    overflow-wrap: anywhere;
}

.world-clock-remove {
    position: relative;
    z-index: 2;
    margin-top: 16px;
    padding: 8px 10px;
    color: #ff879b;
    background: rgba(255,75,110,.07);
    border: 1px solid rgba(255,75,110,.2);
    font-size: 8px;
    font-weight: 900;
    letter-spacing: 1px;
    transition: .3s;
}

.world-clock-remove:not(:disabled):hover {
    color: white;
    background: rgba(255,75,110,.2);
    border-color: rgba(255,75,110,.5);
}

.world-clock-remove:disabled {
    color: #6f88a8;
    background: rgba(54,168,255,.06);
    border-color: rgba(54,168,255,.15);
    cursor: default;
}

.world-clock-footer {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 25px;
    color: #7185a5;
    font-size: 8px;
    font-weight: 900;
    letter-spacing: 1.2px;
}

.world-clock-footer span {
    color: var(--blue);
    font-size: 16px;
}

/* =====================================
   VISÃO GERAL
===================================== */

.overview-section {
    padding: 100px 0;
}

.overview-grid {
    display: grid;
    grid-template-columns: 1.4fr 1fr 1fr;
    gap: 17px;
}

.overview-card {
    min-height: 210px;
    padding: 28px;
    position: relative;
    overflow: hidden;
    background: linear-gradient(145deg, #111d39, #091020);
    border: 1px solid var(--border);
    transition: .3s;
}

.overview-card:hover {
    transform: translateY(-5px);
    border-color: rgba(54,168,255,.45);
}

.overview-large {
    grid-row: span 1;
}

.overview-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 28px;
}

.overview-icon {
    font-size: 25px;
    color: var(--blue-light);
}

.overview-label {
    color: #8293b0;
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 1.5px;
}

.overview-card h3 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 30px;
    margin-bottom: 10px;
}

.overview-card p {
    color: var(--gray);
    font-size: 11px;
    line-height: 1.8;
}

/* =====================================
   SEÇÕES GERAIS
===================================== */

.events-section,
.daily-section,
.solar-section,
.rotation-section,
.exploration-section,
.universe-section {
    padding: 110px 0;
}

.section-heading {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 25px;
    margin-bottom: 45px;
}

.eyebrow {
    display: block;
    color: var(--blue);
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 2px;
    margin-bottom: 15px;
}

.section-heading h2 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: clamp(36px, 5vw, 58px);
    font-weight: 900;
    line-height: 1;
    margin-bottom: 15px;
}

.section-heading h2 span {
    color: var(--blue);
}

.section-heading p {
    color: var(--gray);
    font-size: 12px;
    line-height: 1.8;
    max-width: 550px;
}

.section-number {
    color: #52627e;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 2px;
}

/* =====================================
   EVENTOS
===================================== */

.events-section {
    background: rgba(5,8,22,.8);
}

.events-status {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
    color: #8fa3c5;
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 1.5px;
}

.events-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
}

.event-card {
    min-height: 260px;
    padding: 28px;
    background: linear-gradient(145deg, #111c34, #091020);
    border: 1px solid var(--border);
    position: relative;
    overflow: hidden;
    transition: .3s;
}

.event-card::after {
    content: "";
    position: absolute;
    width: 150px;
    height: 150px;
    right: -70px;
    bottom: -70px;
    background: rgba(54,168,255,.1);
    filter: blur(35px);
}

.event-card:hover {
    transform: translateY(-6px);
    border-color: rgba(54,168,255,.5);
}

.event-card-icon {
    font-size: 34px;
    color: var(--blue-light);
    margin-bottom: 25px;
}

.event-category {
    display: block;
    color: var(--blue);
    font-size: 8px;
    font-weight: 900;
    letter-spacing: 1.5px;
    margin-bottom: 12px;
}

.event-card h3 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 28px;
    margin-bottom: 12px;
}

.event-card p {
    color: var(--gray);
    font-size: 11px;
    line-height: 1.8;
}

.section-note {
    margin-top: 22px;
    color: #657795;
    font-size: 10px;
}

/* =====================================
   IMAGEM DO DIA
===================================== */

.daily-section {
    background: #080e20;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
}

.daily-card {
    display: grid;
    grid-template-columns: 1.3fr 1fr;
    min-height: 370px;
    background: #0c162c;
    border: 1px solid var(--border);
    overflow: hidden;
}

.daily-image {
    min-height: 350px;
    background: #101b33;
    position: relative;
    overflow: hidden;
}

.daily-image img {
    width: 100%;
    height: 100%;
    position: absolute;
    inset: 0;
    object-fit: cover;
    transition: .5s;
}

.daily-card:hover .daily-image img {
    transform: scale(1.04);
}

.daily-loading {
    width: 100%;
    height: 100%;
    min-height: 350px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 15px;
    color: var(--blue);
}

.daily-loading span {
    font-size: 55px;
    animation: pulse 2s infinite;
}

.daily-loading p {
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 2px;
}

.daily-content {
    padding: 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.daily-content h3 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 36px;
    line-height: 1.05;
    margin-bottom: 18px;
}

.daily-content > p {
    color: var(--gray);
    font-size: 12px;
    line-height: 1.9;
}

.daily-footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 15px;
    border-top: 1px solid var(--border);
    padding-top: 20px;
    margin-top: 30px;
}

.daily-footer span,
.daily-footer a {
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 1px;
    color: #8394b2;
}

.daily-footer a {
    color: var(--blue);
}

/* =====================================
   SISTEMA SOLAR ANIMADO
===================================== */

.solar-section {
    background: var(--black);
}

.solar-intro {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 30px;
    margin-bottom: 40px;
    padding: 30px;
    background: linear-gradient(110deg, #111d39, #091020);
    border: 1px solid var(--border);
}

.solar-intro-label {
    color: var(--blue);
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 1.5px;
}

.solar-intro h3 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 39px;
    line-height: .95;
    margin-top: 12px;
}

.solar-intro > p {
    max-width: 430px;
    color: var(--gray);
    font-size: 11px;
    line-height: 1.9;
}

.solar-system-visual {
    height: 510px;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 55px;
    background:
        radial-gradient(ellipse at center, rgba(25,57,112,.18), transparent 65%),
        #070c1b;
    border: 1px solid var(--border);
}

.solar-system-center {
    position: absolute;
    width: 80px;
    height: 80px;
    z-index: 5;
}

.sun-visual {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, #fff7b0, #ffbd36 40%, #ff6b16 75%);
    box-shadow:
        0 0 25px #ffae36,
        0 0 65px rgba(255,142,32,.6),
        0 0 120px rgba(255,142,32,.25);
    animation: sun-pulse 4s ease-in-out infinite;
}

.orbit {
    position: absolute;
    left: 50%;
    top: 50%;
    border: 1px solid rgba(117,200,255,.16);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    animation: orbit-spin linear infinite;
}

.orbit-planet {
    position: absolute;
    top: 50%;
    left: 100%;
    border-radius: 50%;
    transform: translate(-50%, -50%);
}

.orbit-one {
    width: 125px;
    height: 125px;
    animation-duration: 7s;
}

.orbit-two {
    width: 175px;
    height: 175px;
    animation-duration: 11s;
}

.orbit-three {
    width: 230px;
    height: 230px;
    animation-duration: 16s;
}

.orbit-four {
    width: 285px;
    height: 285px;
    animation-duration: 22s;
}

.orbit-five {
    width: 350px;
    height: 350px;
    animation-duration: 30s;
}

.orbit-six {
    width: 410px;
    height: 410px;
    animation-duration: 38s;
}

.orbit-seven {
    width: 460px;
    height: 460px;
    animation-duration: 45s;
}

.orbit-eight {
    width: 500px;
    height: 500px;
    animation-duration: 52s;
}

.orbit-mercury {
    width: 7px;
    height: 7px;
    background: #b6aaa0;
}

.orbit-venus {
    width: 10px;
    height: 10px;
    background: #e4bd7c;
}

.orbit-earth {
    width: 12px;
    height: 12px;
    background: #269bff;
    box-shadow: 0 0 10px #269bff;
}

.orbit-mars {
    width: 9px;
    height: 9px;
    background: #d66b4d;
}

.orbit-jupiter {
    width: 18px;
    height: 18px;
    background: #c99a6d;
}

.orbit-saturn {
    width: 16px;
    height: 16px;
    background: #e0c58d;
}

.orbit-uranus {
    width: 13px;
    height: 13px;
    background: #81dce8;
}

.orbit-neptune {
    width: 13px;
    height: 13px;
    background: #376fff;
}

.solar-system-caption {
    position: absolute;
    bottom: 20px;
    left: 0;
    width: 100%;
    text-align: center;
    color: #7185a5;
    font-size: 9px;
    letter-spacing: 1px;
}

.planets-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 17px;
}

.planet-card {
    padding: 25px 20px;
    min-height: 275px;
    background: linear-gradient(150deg, #111a30, #080e1d);
    border: 1px solid var(--border);
    transition: .3s;
    overflow: hidden;
}

.planet-card:hover {
    transform: translateY(-5px);
    border-color: rgba(54,168,255,.45);
}

.planet-visual {
    width: 105px;
    height: 105px;
    margin: 5px auto 25px;
    border-radius: 50%;
    position: relative;
    box-shadow: inset -18px -12px 25px rgba(0,0,0,.5),
                0 0 35px rgba(54,168,255,.08);
}

.mercury {
    background: radial-gradient(circle at 35% 30%, #c5b8a9, #74675e 55%, #38343a);
}

.venus {
    background: radial-gradient(circle at 35% 30%, #ffe3a1, #c58a43 55%, #74452d);
}

.earth {
    background: radial-gradient(circle at 35% 30%, #70d7ff, #1761b6 55%, #071b58);
    box-shadow: inset -18px -12px 25px rgba(0,0,0,.5),
                0 0 30px rgba(35,130,255,.3);
}

.mars {
    background: radial-gradient(circle at 35% 30%, #ffad76, #bb5035 55%, #682a27);
}

.jupiter {
    background: repeating-linear-gradient(
        0deg,
        #a97854 0px,
        #d9b58e 9px,
        #79513d 17px,
        #e1c6a3 25px
    );
}

.saturn {
    background: radial-gradient(circle at 35% 30%, #f3d8a0, #b99b65 60%, #6d5b42);
}

.saturn::after {
    content: "";
    position: absolute;
    width: 155px;
    height: 43px;
    border: 8px solid rgba(204,177,125,.8);
    border-left-color: rgba(204,177,125,.35);
    border-right-color: rgba(204,177,125,.35);
    border-radius: 50%;
    top: 32px;
    left: -25px;
    transform: rotate(-22deg);
}

.uranus {
    background: radial-gradient(circle at 35% 30%, #c4ffff, #66c6d1 55%, #287b9a);
}

.neptune {
    background: radial-gradient(circle at 35% 30%, #78baff, #2359d6 55%, #10245d);
}

.planet-order {
    color: #7286a7;
    font-size: 8px;
    font-weight: 900;
    letter-spacing: 1.5px;
}

.planet-card h3 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 26px;
    margin-top: 8px;
}

.planet-card p {
    color: var(--gray);
    font-size: 10px;
    line-height: 1.7;
    min-height: 35px;
    margin: 8px 0 17px;
}

.planet-button {
    width: 100%;
    background: transparent;
    border: 0;
    border-top: 1px solid var(--border);
    padding-top: 15px;
    color: var(--blue);
    font-size: 8px;
    font-weight: 900;
    letter-spacing: 1px;
    text-align: left;
    transition: .3s;
}

.planet-button:hover {
    color: white;
}

/* =====================================
   ROTAÇÃO E TRANSLAÇÃO
===================================== */

.rotation-section {
    background: #080e20;
    border-top: 1px solid var(--border);
}

.rotation-table-wrap {
    overflow-x: auto;
    border: 1px solid var(--border);
    background: #0b1428;
}

.rotation-table {
    width: 100%;
    min-width: 580px;
    border-collapse: collapse;
}

.rotation-table th,
.rotation-table td {
    padding: 19px 22px;
    text-align: left;
    border-bottom: 1px solid var(--border);
}

.rotation-table thead {
    background: #111e38;
}

.rotation-table th {
    color: var(--blue);
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 1.3px;
}

.rotation-table td {
    color: #b7c4da;
    font-size: 11px;
}

.rotation-table tbody tr {
    transition: .2s;
}

.rotation-table tbody tr:hover {
    background: rgba(54,168,255,.07);
}

.rotation-table tbody tr:last-child td {
    border-bottom: 0;
}

.rotation-table td:first-child {
    color: white;
    font-weight: 800;
}

.rotation-explanation {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-top: 25px;
}

.rotation-explanation > div {
    padding: 27px;
    background: #0d172d;
    border: 1px solid var(--border);
}

.rotation-explanation h3 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 25px;
    margin-bottom: 10px;
}

.rotation-explanation p {
    color: var(--gray);
    font-size: 11px;
    line-height: 1.8;
}

/* =====================================
   UNIVERSO PROFUNDO
===================================== */

.universe-section {
    background: #060a18;
}

.universe-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 18px;
}

.universe-card {
    min-height: 260px;
    position: relative;
    display: flex;
    align-items: flex-end;
    padding: 30px;
    overflow: hidden;
    border: 1px solid var(--border);
    background: #101a31;
    transition: .4s;
}

.universe-card:hover {
    transform: translateY(-5px);
    border-color: rgba(54,168,255,.5);
}

.universe-card::before {
    content: "";
    position: absolute;
    inset: 0;
    transition: .4s;
}

.universe-card:hover::before {
    transform: scale(1.08);
}

.universe-galaxy::before {
    background:
        radial-gradient(ellipse at 65% 30%, rgba(190,130,255,.75), transparent 25%),
        radial-gradient(ellipse at 50% 50%, rgba(54,168,255,.45), transparent 45%),
        linear-gradient(135deg, #171c49, #080b1e);
}

.universe-nebula::before {
    background:
        radial-gradient(circle at 70% 30%, rgba(255,90,180,.5), transparent 35%),
        radial-gradient(circle at 35% 65%, rgba(75,105,255,.6), transparent 45%),
        #0b1028;
}

.universe-blackhole::before {
    background:
        radial-gradient(circle at 55% 40%, #000 0 12%, transparent 13%),
        radial-gradient(ellipse at 55% 40%, transparent 12%, #ff9d55 13%, #8e3bff 17%, transparent 23%),
        linear-gradient(135deg, #080b1b, #20133b);
}

.universe-stars::before {
    background:
        radial-gradient(2px 2px at 20% 30%, white 100%, transparent),
        radial-gradient(2px 2px at 80% 20%, white 100%, transparent),
        radial-gradient(2px 2px at 60% 70%, white 100%, transparent),
        radial-gradient(1px 1px at 30% 80%, white 100%, transparent),
        linear-gradient(135deg, #101a38, #050816);
}

.universe-card-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(0deg, rgba(4,7,19,.98), transparent 85%);
    z-index: 1;
}

.universe-card-content {
    position: relative;
    z-index: 2;
}

.universe-card-content h3 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 32px;
    margin-bottom: 8px;
}

.universe-card-content p {
    max-width: 380px;
    color: #b0bed4;
    font-size: 11px;
    line-height: 1.8;
}

/* =====================================
   EXPLORAÇÃO ESPACIAL
===================================== */

.exploration-section {
    background: var(--black);
}

.exploration-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
}

.exploration-card {
    position: relative;
    padding: 35px 28px;
    min-height: 300px;
    background: linear-gradient(145deg, #111b32, #090f1e);
    border: 1px solid var(--border);
    overflow: hidden;
    transition: .3s;
}

.exploration-card:hover {
    transform: translateY(-5px);
    border-color: rgba(54,168,255,.5);
}

.exploration-number {
    display: block;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 65px;
    font-weight: 900;
    color: rgba(54,168,255,.12);
    position: absolute;
    top: 12px;
    right: 20px;
}

.exploration-card .eyebrow {
    margin-top: 30px;
}

.exploration-card h3 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 30px;
    margin-bottom: 15px;
}

.exploration-card p {
    color: var(--gray);
    font-size: 11px;
    line-height: 1.9;
    margin-bottom: 25px;
}

.exploration-card a {
    display: inline-block;
    color: var(--blue);
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 1px;
}

.exploration-card a:hover {
    color: white;
}

/* =====================================
   BANNER FINAL
===================================== */

.universe-banner {
    min-height: 350px;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
    background:
        radial-gradient(ellipse at 80% 50%, rgba(54,168,255,.22), transparent 45%),
        linear-gradient(110deg, #080d20, #111b39);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
}

.universe-banner::after {
    content: "";
    position: absolute;
    width: 300px;
    height: 300px;
    right: 8%;
    border: 1px solid rgba(117,200,255,.2);
    border-radius: 50%;
    box-shadow: 0 0 70px rgba(54,168,255,.12);
}

.universe-banner-content {
    position: relative;
    z-index: 2;
    max-width: 650px;
}

.universe-banner-content h2 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: clamp(42px, 6vw, 70px);
    line-height: .95;
    margin-bottom: 20px;
}

.universe-banner-content p {
    color: var(--gray);
    font-size: 12px;
    line-height: 1.8;
    margin-bottom: 25px;
}

/* =====================================
   RODAPÉ
===================================== */

.footer {
    background: #030611;
    border-top: 1px solid var(--border);
    padding-top: 60px;
}

.footer-content {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr;
    gap: 50px;
    padding-bottom: 55px;
}

.footer-brand p {
    max-width: 270px;
    color: #7788a6;
    font-size: 11px;
    line-height: 1.9;
    margin-top: 15px;
}

.footer-links {
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.footer-links span {
    color: var(--blue);
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 1.5px;
    margin-bottom: 5px;
}

.footer-links a {
    color: #8e9db7;
    font-size: 11px;
    transition: .3s;
}

.footer-links a:hover {
    color: var(--blue);
}

.footer-bottom {
    min-height: 65px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    border-top: 1px solid var(--border);
    color: #64738d;
    font-size: 8px;
    font-weight: 800;
    letter-spacing: 1px;
}

/* =====================================
   ANIMAÇÕES
===================================== */

@keyframes pulse {
    0%, 100% {
        opacity: .5;
        transform: scale(.95);
    }
    50% {
        opacity: 1;
        transform: scale(1.08);
    }
}

@keyframes orbit-spin {
    from {
        transform: translate(-50%, -50%) rotate(0deg);
    }
    to {
        transform: translate(-50%, -50%) rotate(360deg);
    }
}

@keyframes sun-pulse {
    0%, 100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.07);
    }
}

/* =====================================
   RESPONSIVIDADE
===================================== */

@media (max-width: 1000px) {
    .navbar {
        gap: 15px;
    }

    .navbar a {
        font-size: 9px;
    }

    .planets-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .overview-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .overview-large {
        grid-column: span 2;
    }

    .exploration-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .solar-system-visual {
        transform: none;
    }

    .world-clock-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 750px) {
    .header {
        height: 72px;
    }

    .menu-toggle {
        display: block;
        order: 3;
    }

    .header-button {
        display: none;
    }

    .navbar {
        position: absolute;
        top: 72px;
        left: 0;
        width: 100%;
        display: none;
        flex-direction: column;
        align-items: flex-start;
        gap: 0;
        padding: 12px 5% 20px;
        background: #080e20;
        border-bottom: 1px solid var(--border);
    }

    .navbar.open {
        display: flex;
    }

    .navbar a {
        width: 100%;
        padding: 15px 0;
        border-bottom: 1px solid var(--border);
        font-size: 10px;
    }

    .hero {
        min-height: 690px;
        height: 90vh;
    }

    .hero h1 {
        font-size: clamp(60px, 13vw, 90px);
    }

    .hero-bottom {
        bottom: 25px;
    }

    .quick-info-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .quick-info-item:nth-child(3) {
        border-left: 1px solid var(--border);
    }

    .quick-info-item {
        border-bottom: 1px solid var(--border);
    }

    .events-grid,
    .exploration-grid {
        grid-template-columns: 1fr;
    }

    .daily-card {
        grid-template-columns: 1fr;
    }

    .daily-image {
        min-height: 280px;
    }

    .solar-intro {
        flex-direction: column;
        align-items: flex-start;
    }

    .events-section,
    .daily-section,
    .solar-section,
    .rotation-section,
    .exploration-section,
    .universe-section,
    .world-clock-section {
        padding: 80px 0;
    }

    .rotation-explanation {
        grid-template-columns: 1fr;
    }

    .universe-grid {
        grid-template-columns: 1fr;
    }

    .footer-content {
        grid-template-columns: 1fr 1fr;
    }

    .footer-brand {
        grid-column: 1 / -1;
    }

    .solar-system-visual {
        height: 390px;
    }

    .orbit-eight {
        width: 370px;
        height: 370px;
    }

    .orbit-seven {
        width: 340px;
        height: 340px;
    }

    .orbit-six {
        width: 305px;
        height: 305px;
    }

    .orbit-five {
        width: 270px;
        height: 270px;
    }

    .orbit-four {
        width: 235px;
        height: 235px;
    }

    .orbit-three {
        width: 195px;
        height: 195px;
    }

    .orbit-two {
        width: 150px;
        height: 150px;
    }

    .orbit-one {
        width: 110px;
        height: 110px;
    }
}

@media (max-width: 600px) {
    .world-clock-grid {
        grid-template-columns: 1fr;
    }

    .world-clock-search {
        padding: 21px;
    }

    .world-clock-input-area {
        flex-direction: column;
    }

    .world-clock-input-area input {
        width: 100%;
        height: 53px;
    }

    .world-clock-input-area button {
        width: 100%;
        min-height: 51px;
    }

    .world-clock-card {
        min-height: 215px;
    }

    .world-clock-hours {
        font-size: 43px;
    }
}

@media (max-width: 480px) {
    .container {
        width: 90%;
    }

    .hero {
        min-height: 650px;
    }

    .hero h1 {
        font-size: 58px;
    }

    .hero-content > p {
        font-size: 12px;
    }

    .hero-tag {
        font-size: 7px;
        letter-spacing: 1px;
    }

    .hero-actions {
        flex-direction: column;
        align-items: stretch;
    }

    .hero-actions a {
        text-align: center;
    }

    .hero-bottom {
        font-size: 7px;
        letter-spacing: 1px;
    }

    .quick-info-item {
        padding: 22px 12px;
    }

    .quick-info-item strong {
        font-size: 20px;
    }

    .section-heading {
        flex-direction: column;
        gap: 12px;
    }

    .section-heading h2 {
        font-size: 39px;
    }

    .overview-grid {
        grid-template-columns: 1fr;
    }

    .overview-large {
        grid-column: auto;
    }

    .planets-grid {
        grid-template-columns: 1fr 1fr;
        gap: 10px;
    }

    .planet-card {
        padding: 18px 13px;
    }

    .planet-visual {
        width: 80px;
        height: 80px;
    }

    .saturn::after {
        width: 120px;
        height: 35px;
        left: -20px;
        top: 22px;
    }

    .planet-card h3 {
        font-size: 23px;
    }

    .daily-content {
        padding: 25px;
    }

    .daily-content h3 {
        font-size: 30px;
    }

    .solar-intro {
        padding: 22px;
    }

    .solar-system-visual {
        height: 330px;
    }

    .orbit-eight {
        width: 310px;
        height: 310px;
    }

    .orbit-seven {
        width: 285px;
        height: 285px;
    }

    .orbit-six {
        width: 260px;
        height: 260px;
    }

    .orbit-five {
        width: 235px;
        height: 235px;
    }

    .orbit-four {
        width: 210px;
        height: 210px;
    }

    .orbit-three {
        width: 175px;
        height: 175px;
    }

    .orbit-two {
        width: 140px;
        height: 140px;
    }

    .orbit-one {
        width: 105px;
        height: 105px;
    }

    .solar-system-center {
        width: 55px;
        height: 55px;
    }

    .footer-content {
        grid-template-columns: 1fr 1fr;
        gap: 30px 15px;
    }

    .footer-bottom {
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        padding: 20px 0;
        line-height: 1.8;
    }

    .universe-banner-content h2 {
        font-size: 45px;
    }

    .universe-card {
        min-height: 220px;
    }

    .world-clock-card {
        padding: 22px;
    }

    .world-clock-hours {
        font-size: 40px;
    }

    .world-clock-search-info small {
        font-size: 10px;
    }
}

/* =====================================
   ACESSIBILIDADE
===================================== */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        scroll-behavior: auto !important;
        animation-duration: .01ms !important;
        transition-duration: .01ms !important;
    }
}
