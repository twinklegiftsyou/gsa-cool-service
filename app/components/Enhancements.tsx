"use client";
import {useEffect} from "react";

export default function Enhancements(){
  useEffect(()=>{
    const header=document.querySelector("header");
    const toggle=document.querySelector<HTMLButtonElement>(".menu-toggle");
    const nav=document.querySelector<HTMLElement>("#main-nav");
    const onScroll=()=>header?.classList.toggle("scrolled",window.scrollY>12);
    onScroll();
    window.addEventListener("scroll",onScroll,{passive:true});
    const closeMenu=()=>{nav?.classList.remove("open");toggle?.setAttribute("aria-expanded","false");};
    const onToggle=()=>{const open=nav?.classList.toggle("open")??false;toggle?.setAttribute("aria-expanded",String(open));};
    toggle?.addEventListener("click",onToggle);
    nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(!reduce && "IntersectionObserver" in window){
      const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}
      }),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
      document.querySelectorAll(".section .wrap > *, .service, .step, .loc, .form, .faq details").forEach(el=>{
        el.classList.add("reveal");observer.observe(el);
      });
      return ()=>{observer.disconnect();window.removeEventListener("scroll",onScroll);toggle?.removeEventListener("click",onToggle);nav?.querySelectorAll("a").forEach(a=>a.removeEventListener("click",closeMenu));};
    }
    return ()=>{window.removeEventListener("scroll",onScroll);toggle?.removeEventListener("click",onToggle);nav?.querySelectorAll("a").forEach(a=>a.removeEventListener("click",closeMenu));};
  },[]);
  return null;
}
