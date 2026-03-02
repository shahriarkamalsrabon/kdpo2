import { useEffect, useRef } from 'react';

/**
 * Custom hook for scroll-based reveal animations.
 * Adds 'revealed' class to elements with reveal-* classes when they enter viewport.
 */
export function useScrollReveal() {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const elements = container.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-zoom');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { root: null, rootMargin: '0px', threshold: 0.15 }
        );

        elements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return containerRef;
}

/**
 * Counter animation hook - animates counting up to a target number  
 */
export function useCounterAnimation() {
    useEffect(() => {
        const counters = document.querySelectorAll('.counter');
        const speed = 200;

        const runCounter = (counter) => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;
                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        };

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        runCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        counters.forEach((counter) => observer.observe(counter));
        return () => observer.disconnect();
    }, []);
}

/**
 * Typed text animation hook
 */
export function useTypedText(elementId, strings, typeSpeed = 60, backSpeed = 30, backDelay = 2000) {
    useEffect(() => {
        const el = document.getElementById(elementId);
        if (!el) return;

        let stringIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let timeoutId;

        const type = () => {
            const current = strings[stringIndex];
            if (isDeleting) {
                el.textContent = current.substring(0, charIndex - 1);
                charIndex--;
            } else {
                el.textContent = current.substring(0, charIndex + 1);
                charIndex++;
            }

            let delta = isDeleting ? backSpeed : typeSpeed;

            if (!isDeleting && charIndex === current.length) {
                delta = backDelay;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                stringIndex = (stringIndex + 1) % strings.length;
                delta = 500;
            }

            timeoutId = setTimeout(type, delta);
        };

        type();
        return () => clearTimeout(timeoutId);
    }, [elementId, strings, typeSpeed, backSpeed, backDelay]);
}
