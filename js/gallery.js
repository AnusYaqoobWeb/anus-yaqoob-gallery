/**
 * NEON GALLERY - JavaScript
 * Interactive Image Gallery with Lightbox, Filters, Search, and Masonry Layout
 */

class NeonGallery {
    constructor() {
        this.gallery = document.getElementById('gallery');
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImg = document.getElementById('lightboxImg');
        this.lightboxTitle = document.getElementById('lightboxTitle');
        this.lightboxCategory = document.getElementById('lightboxCategory');
        this.currentIndex = 0;
        this.filteredImages = [];
        this.allImages = [];
        this.currentFilter = '*';
        this.searchTerm = '';
        this.masonry = null;
        
        // Initialize the gallery
        this.init();
    }

    // Sample image data (In real application, this would come from API)
    getImageData() {
        return [
            { id: 1, src: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=874', title: 'Mountain Forest', category: 'nature', keywords: 'mountain forest trees nature landscape' },
            { id: 2, src: 'https://images.unsplash.com/photo-1581116972164-b89ed0cdf64f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774', title: 'Ocean Sunset', category: 'nature', keywords: 'ocean sunset beach nature water' },
            { id: 3, src: 'https://plus.unsplash.com/premium_photo-1695758787947-0aff87c1f93a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387', title: 'Gourmet Burger', category: 'food', keywords: 'burger food gourmet restaurant meal' },
            { id: 4, src: 'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=937', title: 'Sports Car', category: 'cars', keywords: 'sports car vehicle automotive red' },
            { id: 5, src: 'https://images.unsplash.com/photo-1693318827518-0c8ccbc59593?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387', title: 'River Valley', category: 'nature', keywords: 'river valley mountain nature landscape' },
            { id: 6, src: 'https://plus.unsplash.com/premium_photo-1667682942148-a0c98d1d70db?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870', title: 'Margherita Pizza', category: 'food', keywords: 'pizza margherita italian food cheese' },
            { id: 7, src: 'https://images.unsplash.com/photo-1645848994497-25fc0e1fe8ed?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870', title: 'Modern Laptop', category: 'tech', keywords: 'laptop computer technology modern workspace' },
            { id: 8, src: 'https://images.unsplash.com/photo-1683290578806-488d5b878dfb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870', title: 'Luxury Car', category: 'cars', keywords: ' luxury car automotive silver' },
            { id: 9, src: 'https://plus.unsplash.com/premium_photo-1661962428918-6a57ab674e23?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870', title: 'Desert Sunset', category: 'nature', keywords: 'desert sunset sand nature landscape' },
            { id: 10, src: 'https://plus.unsplash.com/premium_photo-1668146927669-f2edf6e86f6f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870', title: 'Sushi Platter', category: 'food', keywords: 'sushi japanese food platter fresh' },
            { id: 11, src: 'https://images.unsplash.com/photo-1615184697985-c9bde1b07da7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774', title: 'Abstract Art', category: 'art', keywords: 'abstract art colors painting modern' },
            { id: 12, src: 'https://images.unsplash.com/photo-1544896478-d5b709d413c5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870', title: 'Vintage Car', category: 'cars', keywords: ' electric car modern automotive' },
            { id: 13, src: 'https://images.unsplash.com/photo-1521072100039-6052edf01606?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870', title: 'City Lights', category: 'nature', keywords: 'city lights urban night landscape' },
            { id: 14, src: 'https://plus.unsplash.com/premium_photo-1676047258557-de72954cf17c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=439', title: ' Salad', category: 'food', keywords: 'salad  fresh healthy vegetables' },
            { id: 15, src: 'https://images.unsplash.com/photo-1672413514634-4781b15fd89e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=874', title: 'Smartphone Tech', category: 'tech', keywords: 'smartphone mobile technology device modern' },
            { id: 16, src: 'https://images.unsplash.com/photo-1487452066049-a710f7296400?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=871', title: 'Graffiti Wall', category: 'art', keywords: 'graffiti street art urban colorful' },
            { id: 17, src: 'https://images.unsplash.com/photo-1502675135487-e971002a6adb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=388', title: 'Starry Night', category: 'nature', keywords: 'stars night sky nature astronomy' },
            { id: 18, src: 'https://plus.unsplash.com/premium_photo-1664478288635-b9703a502393?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=580', title: 'Pasta Dish', category: 'food', keywords: 'pasta italian food delicious meal' },
            { id: 19, src: 'https://images.unsplash.com/photo-1653387300291-bfa1eeb90e16?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870', title: 'Programming Code', category: 'tech', keywords: 'programming code computer technology developer' },
            { id: 20, src: 'https://images.unsplash.com/photo-1530906358829-e84b2769270f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=773', title: 'Sports car', category: 'cars', keywords: 'sports vehicle automotive speed' },
            { id: 21, src: 'https://plus.unsplash.com/premium_photo-1711136314731-8c3fe1831672?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387', title: 'Digital Art', category: 'art', keywords: 'digital art futuristic cyber neon' },
            { id: 22, src: 'https://images.unsplash.com/photo-1603477849227-705c424d1d80?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774', title: 'Tropical Beach', category: 'nature', keywords: 'beach tropical paradise nature ocean' },
            { id: 23, src: 'https://images.unsplash.com/photo-1602881916963-5daf2d97c06e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=580', title: 'Breakfast Bowl', category: 'food', keywords: 'breakfast bowl healthy fruits nutrition' },
            { id: 24, src: 'https://images.unsplash.com/photo-1603481588273-2f908a9a7a1b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870', title: 'Gaming Setup', category: 'tech', keywords: 'gaming computer setup technology rgb' }
        ];
    }

    // Initialize the gallery
    init() {
        this.allImages = this.getImageData();
        this.filteredImages = [...this.allImages];
        
        // Show loading spinner
        this.showLoading();
        
        // Simulate loading delay for better UX
        setTimeout(() => {
            this.renderGallery();
            this.initEventListeners();
            this.updateStats();
            this.hideLoading();
            this.initMasonry();
        }, 1000);
    }

    // Show loading spinner
    showLoading() {
        const spinner = document.getElementById('loadingSpinner');
        spinner.style.display = 'block';
    }

    // Hide loading spinner
    hideLoading() {
        const spinner = document.getElementById('loadingSpinner');
        spinner.style.display = 'none';
    }

    // Initialize Masonry layout
    initMasonry() {
        if (this.masonry) {
            this.masonry.destroy();
        }
        
        // Apply masonry class for CSS adjustments
        this.gallery.classList.add('masonry');
        
        this.masonry = new Masonry(this.gallery, {
            itemSelector: '.gallery-item',
            columnWidth: '.gallery-item',
            gutter: 24,
            percentPosition: true,
            transitionDuration: '0.3s'
        });
    }

    // Render gallery items
    renderGallery() {
        this.gallery.innerHTML = '';
        
        this.filteredImages.forEach((image, index) => {
            const item = this.createGalleryItem(image, index);
            this.gallery.appendChild(item);
        });

        // Add fade-in animation
        setTimeout(() => {
            document.querySelectorAll('.gallery-item').forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('fade-in');
                }, index * 100);
            });
        }, 50);
    }

    // Create individual gallery item
    createGalleryItem(image, index) {
        const item = document.createElement('div');
        item.className = `gallery-item ${image.category}`;
        item.dataset.index = index;
        
        item.innerHTML = `
            <img src="${image.src}" alt="${image.title}" class="gallery-image" loading="lazy">
            <div class="gallery-overlay">
                <h3 class="gallery-title">${image.title}</h3>
                <span class="gallery-category">${this.capitalizeFirst(image.category)}</span>
            </div>
        `;

        // Add click event for lightbox
        item.addEventListener('click', () => {
            this.openLightbox(index);
        });

        return item;
    }

    // Initialize all event listeners
    initEventListeners() {
        // Filter navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleFilterClick(e.target);
            });
        });

        // Search functionality
        const searchInput = document.getElementById('searchInput');
        const clearSearch = document.getElementById('clearSearch');

        searchInput.addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        clearSearch.addEventListener('click', () => {
            searchInput.value = '';
            this.handleSearch('');
        });

        // Lightbox controls
        document.getElementById('closeBtn').addEventListener('click', () => {
            this.closeLightbox();
        });

        document.getElementById('prevBtn').addEventListener('click', () => {
            this.prevImage();
        });

        document.getElementById('nextBtn').addEventListener('click', () => {
            this.nextImage();
        });

        document.getElementById('lightboxOverlay').addEventListener('click', () => {
            this.closeLightbox();
        });

        // Lightbox actions
        document.getElementById('downloadBtn').addEventListener('click', () => {
            this.downloadImage();
        });

        document.getElementById('shareBtn').addEventListener('click', () => {
            this.shareImage();
        });

        document.getElementById('fullscreenBtn').addEventListener('click', () => {
            this.toggleFullscreen();
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            this.handleKeydown(e);
        });

        // Scroll to top button
        const scrollTopBtn = document.getElementById('scrollTopBtn');
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Handle filter clicks
    handleFilterClick(target) {
        // Update active state
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        target.classList.add('active');

        // Apply filter
        const filter = target.dataset.filter;
        this.currentFilter = filter;
        this.applyFilters();
    }

    // Handle search input
    handleSearch(term) {
        this.searchTerm = term.toLowerCase().trim();
        this.applyFilters();
    }

    // Apply filters and search
    applyFilters() {
        this.filteredImages = this.allImages.filter(image => {
            // Category filter
            const matchesCategory = this.currentFilter === '*' || 
                                  image.category === this.currentFilter.replace('.', '');
            
            // Search filter
            const matchesSearch = !this.searchTerm || 
                                image.keywords.toLowerCase().includes(this.searchTerm) ||
                                image.title.toLowerCase().includes(this.searchTerm) ||
                                image.category.toLowerCase().includes(this.searchTerm);
            
            return matchesCategory && matchesSearch;
        });

        this.renderGallery();
        this.updateStats();
        
        // Reinitialize masonry after filtering
        setTimeout(() => {
            this.initMasonry();
        }, 100);
    }

    // Update statistics
    updateStats() {
        document.getElementById('totalCount').textContent = this.allImages.length;
        document.getElementById('viewingCount').textContent = this.filteredImages.length;
        document.getElementById('resultsCount').textContent = this.filteredImages.length;
        document.getElementById('totalImages').textContent = this.filteredImages.length;
    }

    // Open lightbox
    openLightbox(index) {
        this.currentIndex = index;
        this.updateLightboxContent();
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close lightbox
    closeLightbox() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Navigate to previous image
    prevImage() {
        this.currentIndex = this.currentIndex > 0 ? 
                           this.currentIndex - 1 : 
                           this.filteredImages.length - 1;
        this.updateLightboxContent();
    }

    // Navigate to next image
    nextImage() {
        this.currentIndex = this.currentIndex < this.filteredImages.length - 1 ? 
                           this.currentIndex + 1 : 
                           0;
        this.updateLightboxContent();
    }

    // Update lightbox content
    updateLightboxContent() {
        if (this.filteredImages.length === 0) return;

        const image = this.filteredImages[this.currentIndex];
        
        this.lightboxImg.src = image.src.replace('w=400', 'w=800'); // Higher resolution
        this.lightboxImg.alt = image.title;
        this.lightboxTitle.textContent = image.title;
        this.lightboxCategory.textContent = `Category: ${this.capitalizeFirst(image.category)}`;
        
        document.getElementById('currentIndex').textContent = this.currentIndex + 1;
        document.getElementById('totalImages').textContent = this.filteredImages.length;
    }

    // Handle keyboard navigation
    handleKeydown(e) {
        if (!this.lightbox.classList.contains('active')) return;

        switch(e.key) {
            case 'Escape':
                this.closeLightbox();
                break;
            case 'ArrowLeft':
                this.prevImage();
                break;
            case 'ArrowRight':
                this.nextImage();
                break;
        }
    }

    // Download current image
    downloadImage() {
        const image = this.filteredImages[this.currentIndex];
        const link = document.createElement('a');
        link.href = image.src;
        link.download = `${image.title.replace(/\s+/g, '_')}.jpg`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // Share current image
    shareImage() {
        const image = this.filteredImages[this.currentIndex];
        
        if (navigator.share) {
            navigator.share({
                title: image.title,
                text: `Check out this amazing ${image.category} image: ${image.title}`,
                url: window.location.href
            });
        } else {
            // Fallback for browsers without Web Share API
            const shareText = `Check out this amazing ${image.category} image: ${image.title}`;
            navigator.clipboard.writeText(shareText).then(() => {
                this.showToast('Image link copied to clipboard!');
            });
        }
    }

    // Toggle fullscreen
    toggleFullscreen() {
        const img = this.lightboxImg;
        
        if (!document.fullscreenElement) {
            if (img.requestFullscreen) {
                img.requestFullscreen();
            } else if (img.webkitRequestFullscreen) {
                img.webkitRequestFullscreen();
            } else if (img.msRequestFullscreen) {
                img.msRequestFullscreen();
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen();
            }
        }
    }

    // Show toast notification
    showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--neon-cyan);
            color: var(--dark-bg);
            padding: 1rem 1.5rem;
            border-radius: 25px;
            z-index: 2000;
            animation: slideIn 0.3s ease-out;
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }

    // Utility function to capitalize first letter
    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
}

// Advanced features and optimizations
class GalleryEnhancements {
    constructor(gallery) {
        this.gallery = gallery;
        this.init();
    }

    init() {
        this.addLazyLoading();
        this.addTouchGestures();
        this.addImagePreloader();
        this.addAnimations();
    }

    // Add lazy loading for better performance
    addLazyLoading() {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Add touch gesture support for mobile
    addTouchGestures() {
        let startX, startY, endX, endY;

        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });

        document.addEventListener('touchend', (e) => {
            if (!document.getElementById('lightbox').classList.contains('active')) return;

            endX = e.changedTouches[0].clientX;
            endY = e.changedTouches[0].clientY;

            const deltaX = endX - startX;
            const deltaY = endY - startY;

            // Swipe detection
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                if (deltaX > 0) {
                    this.gallery.prevImage(); // Swipe right
                } else {
                    this.gallery.nextImage(); // Swipe left
                }
            }
        });
    }

    // Preload images for smoother transitions
    addImagePreloader() {
        const preloadImage = (src) => {
            const img = new Image();
            img.src = src;
        };

        // Preload next and previous images when lightbox opens
        document.addEventListener('lightboxOpen', (e) => {
            const { currentIndex, images } = e.detail;
            
            // Preload next image
            if (currentIndex < images.length - 1) {
                preloadImage(images[currentIndex + 1].src);
            }
            
            // Preload previous image
            if (currentIndex > 0) {
                preloadImage(images[currentIndex - 1].src);
            }
        });
    }

    // Add entrance animations
    addAnimations() {
        // Staggered animation for gallery items
        const animateItems = () => {
            const items = document.querySelectorAll('.gallery-item');
            items.forEach((item, index) => {
                item.style.animationDelay = `${index * 0.1}s`;
                item.classList.add('animate-in');
            });
        };

        // Trigger animations on scroll
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.gallery-item').forEach(item => {
            scrollObserver.observe(item);
        });
    }
}

// Initialize the gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const gallery = new NeonGallery();
    const enhancements = new GalleryEnhancements(gallery);
    
    // Add performance monitoring
    if (window.performance && window.performance.mark) {
        performance.mark('gallery-init-complete');
    }
    
    console.log('🎨 Neon Gallery initialized successfully!');
    console.log('✨ Features: Lightbox, Filters, Search, Masonry, Touch Gestures');
});

// Add CSS animations for toast notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .animate-in {
        opacity: 0;
        transform: translateY(50px);
        animation: fadeInUp 0.6s ease-out forwards;
    }
    
    @keyframes fadeInUp {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .animate-visible {
        animation-play-state: running;
    }
`;
document.head.appendChild(style);