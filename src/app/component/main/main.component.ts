import { Component } from '@angular/core';
//import {AfterViewInit} from '@angular/core';
//import { Component, OnInit, AfterViewInit } from '@angular/core';
@Component({
  selector: 'app-main',
  imports: [],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent {
/*  constructor() {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    const track = document.querySelector('.carousel-track') as HTMLElement;
    const slides = document.querySelectorAll<HTMLImageElement>('.carousel-track img');
    const dots = document.querySelectorAll<HTMLElement>('.dot');
    const leftBtn = document.querySelector('.carousel-arrow.left') as HTMLElement;
    const rightBtn = document.querySelector('.carousel-arrow.right') as HTMLElement;

    if (!track || slides.length === 0) return;

    let currentIndex = 0;
    const slideCount = slides.length;
    let autoSlide: any;

    const updateSlidePosition = () => {
      const slideWidth = slides[0].clientWidth;
      track.style.transform = `translateX(-${slideWidth * currentIndex}px)`;

      dots.forEach((dot: HTMLElement, i: number) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    };

    const nextSlide = () => {
      currentIndex = (currentIndex + 1) % slideCount;
      updateSlidePosition();
    };

    const prevSlide = () => {
      currentIndex = (currentIndex - 1 + slideCount) % slideCount;
      updateSlidePosition();
    };

    const startAutoSlide = () => {
      autoSlide = setInterval(nextSlide, 5000);
    };

    const stopAutoSlide = () => {
      clearInterval(autoSlide);
    };

    rightBtn?.addEventListener('click', () => {
      nextSlide();
      stopAutoSlide();
      startAutoSlide();
    });

    leftBtn?.addEventListener('click', () => {
      prevSlide();
      stopAutoSlide();
      startAutoSlide();
    });

    dots.forEach((dot: HTMLElement, index: number) => {
      dot.addEventListener('click', () => {
        currentIndex = index;
        updateSlidePosition();
        stopAutoSlide();
        startAutoSlide();
      });
    });

    updateSlidePosition();
    startAutoSlide();
  }
}
*/
}
