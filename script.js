// 作品筛选功能
document.addEventListener('DOMContentLoaded', function() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const workItems = document.querySelectorAll('.work-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // 移除所有按钮的active类
            filterBtns.forEach(b => b.classList.remove('active'));
            // 为当前点击的按钮添加active类
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            workItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
    
    // 英雄区域背景图片切换功能
    let currentSlide = 0;
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    const totalSlides = slides.length;
    let slideInterval;
    
    // 切换到指定幻灯片
    function goToSlide(index) {
        // 移除所有幻灯片和点的活动状态
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // 设置当前幻灯片和点
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    
    // 下一张幻灯片
    function nextSlide() {
        let next = currentSlide + 1;
        if (next >= totalSlides) next = 0;
        goToSlide(next);
    }
    
    // 上一张幻灯片
    function prevSlide() {
        let prev = currentSlide - 1;
        if (prev < 0) prev = totalSlides - 1;
        goToSlide(prev);
    }
    
    // 开始自动播放
    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 5000); // 5秒切换一次
    }
    
    // 停止自动播放
    function stopSlideShow() {
        clearInterval(slideInterval);
    }
    
    // 为控制按钮添加事件监听
    document.querySelector('.next-btn').addEventListener('click', () => {
        stopSlideShow();
        nextSlide();
        startSlideShow();
    });
    
    document.querySelector('.prev-btn').addEventListener('click', () => {
        stopSlideShow();
        prevSlide();
        startSlideShow();
    });
    
    // 为点添加事件监听
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            stopSlideShow();
            const slideIndex = parseInt(this.getAttribute('data-index'));
            goToSlide(slideIndex);
            startSlideShow();
        });
    });
    
    // 鼠标悬停时暂停自动播放
    const heroSection = document.querySelector('.hero');
    heroSection.addEventListener('mouseenter', stopSlideShow);
    heroSection.addEventListener('mouseleave', startSlideShow);
    
    // 初始化幻灯片显示
    startSlideShow();
});