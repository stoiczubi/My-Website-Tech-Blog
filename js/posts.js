// Posts Filtering and Sorting Functionality
document.addEventListener('DOMContentLoaded', function() {
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');
    const postsGrid = document.getElementById('postsGrid');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    let allPosts = [];
    let filteredPosts = [];
    let displayedPosts = [];
    let postsPerLoad = 6;
    let currentDisplayCount = 0;
    
    // Initialize posts data
    function initializePosts() {
        const postCards = postsGrid.querySelectorAll('.post-card');
        allPosts = Array.from(postCards).map(card => ({
            element: card,
            category: card.dataset.category,
            date: new Date(card.dataset.date),
            title: card.querySelector('.post-title').textContent
        }));
        
        filteredPosts = [...allPosts];
        displayedPosts = [...allPosts];
        currentDisplayCount = allPosts.length;
        
        // Hide load more button initially if all posts are displayed
        if (allPosts.length <= postsPerLoad) {
            loadMoreBtn.style.display = 'none';
        }
    }
    
    // Filter posts by category
    function filterPosts() {
        const selectedCategory = categoryFilter.value;
        
        if (selectedCategory === 'all') {
            filteredPosts = [...allPosts];
        } else {
            filteredPosts = allPosts.filter(post => post.category === selectedCategory);
        }
        
        sortPosts();
        displayPosts();
    }
    
    // Sort posts
    function sortPosts() {
        const sortValue = sortFilter.value;
        
        switch (sortValue) {
            case 'date-desc':
                filteredPosts.sort((a, b) => b.date - a.date);
                break;
            case 'date-asc':
                filteredPosts.sort((a, b) => a.date - b.date);
                break;
            case 'title':
                filteredPosts.sort((a, b) => a.title.localeCompare(b.title));
                break;
        }
    }
    
    // Display posts
    function displayPosts() {
        // Clear current display
        postsGrid.innerHTML = '';
        
        // Show first batch of filtered posts
        const postsToShow = filteredPosts.slice(0, postsPerLoad);
        postsToShow.forEach(post => {
            postsGrid.appendChild(post.element);
        });
        
        currentDisplayCount = postsToShow.length;
        
        // Update load more button visibility
        if (filteredPosts.length > postsPerLoad) {
            loadMoreBtn.style.display = 'block';
            loadMoreBtn.textContent = 'Load More Posts';
            loadMoreBtn.disabled = false;
        } else {
            loadMoreBtn.style.display = 'none';
        }
    }
    
    // Load more posts
    function loadMorePosts() {
        const remainingPosts = filteredPosts.slice(currentDisplayCount, currentDisplayCount + postsPerLoad);
        
        remainingPosts.forEach(post => {
            postsGrid.appendChild(post.element);
        });
        
        currentDisplayCount += remainingPosts.length;
        
        // Check if all posts are displayed
        if (currentDisplayCount >= filteredPosts.length) {
            loadMoreBtn.style.display = 'none';
        }
        
        // Re-apply animations to newly loaded posts
        animateNewPosts(remainingPosts);
    }
    
    // Animate newly loaded posts
    function animateNewPosts(posts) {
        posts.forEach((post, index) => {
            const element = post.element;
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
    
    // Event listeners
    categoryFilter.addEventListener('change', filterPosts);
    sortFilter.addEventListener('change', filterPosts);
    loadMoreBtn.addEventListener('click', loadMorePosts);
    
    // Initialize the page
    initializePosts();
    
    // Add smooth scrolling for better UX
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add loading state for filters
    function showLoadingState() {
        postsGrid.style.opacity = '0.6';
        postsGrid.style.pointerEvents = 'none';
    }
    
    function hideLoadingState() {
        postsGrid.style.opacity = '1';
        postsGrid.style.pointerEvents = 'auto';
    }
    
    // Override filter functions to include loading states
    const originalFilterPosts = filterPosts;
    filterPosts = function() {
        showLoadingState();
        setTimeout(() => {
            originalFilterPosts();
            hideLoadingState();
        }, 300);
    };
});