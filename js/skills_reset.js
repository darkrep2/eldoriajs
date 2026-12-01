'use strict';
/* Oyuncu yetenek sistemi geçiş katmanı: eski ağaç/aktif/pasif verileri temizdir. */
function talPts(){return 0}
function talSpent(){return 0}
function talPv(){}
function talHTML(){return '<div class="skill-reset-empty"><h4>Yetenek sistemi yeniden kuruluyor</h4><p>Henüz etkin bir yetenek ağacı yok.</p></div>'}
function talAct(){return false}
function talMigrate(p){if(!p)return;p.sk={};p.load=[];p.ps={};p.psl=[];p.tal={};p.talFree={};p.skm={}}
